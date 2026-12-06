import { NextResponse } from "next/server";
import { buildSystemPrompt } from "@/lib/assistant-knowledge";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Portfolio chat endpoint.
 *
 * The Gemini key lives only in the server environment (GEMINI_API_KEY). The
 * browser never sees it. Every request is validated, rate limited per caller,
 * and any upstream failure comes back as a generic message with no internals.
 */

const MODEL = process.env.GEMINI_MODEL || "gemini-3.8-flash";
const API_ROOT = "https://generativelanguage.googleapis.com/v1beta/models";

const MAX_MESSAGES = 10;
const MAX_MESSAGE_CHARS = 700;
const MAX_OUTPUT_TOKENS = 400;
const UPSTREAM_TIMEOUT_MS = 20_000;

const WINDOW_MS = 10 * 60 * 1000;
const PER_CALLER_LIMIT = 8;
const DAILY_LIMIT = 250;

type ChatMessage = { role: "user" | "assistant"; content: string };

// In-memory counters. They reset on a cold start and are per instance, which is
// fine for a personal site: they stop a single visitor or script from draining
// the free tier, and the daily cap protects the key even when traffic spreads.
const callerHits = new Map<string, number[]>();
let dailyCount = 0;
let dailyStamp = "";

function callerId(request: Request): string {
  // Vercel sets x-real-ip / x-forwarded-for at the edge; a client cannot forge
  // the value Vercel reports.
  const real = request.headers.get("x-real-ip");
  if (real) return real.trim();
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return "unknown";
}

function takeSlot(id: string): { ok: true } | { ok: false; retryAfter: number } {
  const now = Date.now();
  const today = new Date(now).toISOString().slice(0, 10);
  if (today !== dailyStamp) {
    dailyStamp = today;
    dailyCount = 0;
  }
  if (dailyCount >= DAILY_LIMIT) return { ok: false, retryAfter: 3600 };

  const recent = (callerHits.get(id) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= PER_CALLER_LIMIT) {
    callerHits.set(id, recent);
    const retryAfter = Math.max(1, Math.ceil((WINDOW_MS - (now - recent[0])) / 1000));
    return { ok: false, retryAfter };
  }

  recent.push(now);
  callerHits.set(id, recent);
  dailyCount += 1;

  if (callerHits.size > 2000) {
    callerHits.forEach((times, key) => {
      if (!times.some((t) => now - t < WINDOW_MS)) callerHits.delete(key);
    });
  }
  return { ok: true };
}

function originAllowed(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true; // same-origin navigations and non-browser clients
  const host = request.headers.get("host");
  try {
    if (host && new URL(origin).host === host) return true;
  } catch {
    return false;
  }
  const extra = (process.env.CHAT_ALLOWED_ORIGINS ?? "")
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);
  return extra.includes(origin);
}

function parseMessages(input: unknown): ChatMessage[] | null {
  if (!Array.isArray(input) || input.length === 0) return null;
  const cleaned: ChatMessage[] = [];
  for (const raw of input.slice(-MAX_MESSAGES)) {
    if (!raw || typeof raw !== "object") return null;
    const { role, content } = raw as { role?: unknown; content?: unknown };
    if (role !== "user" && role !== "assistant") return null;
    if (typeof content !== "string") return null;
    const text = content.trim().slice(0, MAX_MESSAGE_CHARS);
    if (!text) continue;
    cleaned.push({ role, content: text });
  }
  if (cleaned.length === 0) return null;
  if (cleaned[cleaned.length - 1].role !== "user") return null;

  // Gemini expects alternating turns, so merge anything consecutive.
  const merged: ChatMessage[] = [];
  for (const message of cleaned) {
    const last = merged[merged.length - 1];
    if (last && last.role === message.role) last.content += `\n\n${message.content}`;
    else merged.push({ ...message });
  }
  return merged;
}

type GeminiPayload = {
  candidates?: { content?: { parts?: { text?: string }[] }; finishReason?: string }[];
  promptFeedback?: { blockReason?: string };
};

export async function GET() {
  return NextResponse.json(
    { available: Boolean(process.env.GEMINI_API_KEY) },
    { headers: { "Cache-Control": "no-store" } },
  );
}

export async function POST(request: Request) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "not_configured" }, { status: 503 });
  }

  if (!originAllowed(request)) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  const messages = parseMessages((payload as { messages?: unknown })?.messages);
  if (!messages) {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  const slot = takeSlot(callerId(request));
  if (!slot.ok) {
    return NextResponse.json(
      { error: "rate_limited", retry_after: slot.retryAfter },
      { status: 429, headers: { "Retry-After": String(slot.retryAfter) } },
    );
  }

  const contents = messages.map((message) => ({
    role: message.role === "assistant" ? "model" : "user",
    parts: [{ text: message.content }],
  }));

  let upstream: Response;
  try {
    upstream = await fetch(`${API_ROOT}/${MODEL}:generateContent`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: buildSystemPrompt() }] },
        contents,
        generationConfig: {
          temperature: 0.6,
          topP: 0.9,
          maxOutputTokens: MAX_OUTPUT_TOKENS,
        },
      }),
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    });
  } catch (error) {
    console.error("[chat] upstream request failed", error);
    return NextResponse.json({ error: "unavailable" }, { status: 502 });
  }

  if (upstream.status === 429) {
    return NextResponse.json({ error: "busy" }, { status: 503 });
  }
  if (!upstream.ok) {
    const detail = await upstream.text().catch(() => "");
    console.error("[chat] upstream error", upstream.status, detail.slice(0, 400));
    return NextResponse.json({ error: "unavailable" }, { status: 502 });
  }

  const data = (await upstream.json().catch(() => null)) as GeminiPayload | null;
  if (!data) {
    console.error("[chat] unreadable upstream body");
    return NextResponse.json({ error: "unavailable" }, { status: 502 });
  }
  if (data.promptFeedback?.blockReason) {
    return NextResponse.json({ error: "blocked" }, { status: 422 });
  }

  const reply = (data.candidates?.[0]?.content?.parts ?? [])
    .map((part) => part.text ?? "")
    .join("")
    .trim();

  if (!reply) {
    console.error("[chat] empty reply", data.candidates?.[0]?.finishReason);
    return NextResponse.json({ error: "unavailable" }, { status: 502 });
  }

  return NextResponse.json({ reply }, { headers: { "Cache-Control": "no-store" } });
}
