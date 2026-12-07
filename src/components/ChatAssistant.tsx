"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, Send, Sparkles, X } from "lucide-react";
import { cn } from "@/lib/utils";

type Message = { role: "user" | "assistant"; content: string };

/** Renders the model's light markdown: bold, inline code, bare links, bullets and headings. */
function renderInline(text: string, keyPrefix: string): React.ReactNode[] {
  const pattern = /(\*\*[^*\n]+\*\*|`[^`\n]+`|https?:\/\/[^\s<>()]+)/g;
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let index = 0;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) nodes.push(text.slice(lastIndex, match.index));
    const token = match[0];
    if (token.startsWith("**")) {
      nodes.push(
        <strong key={`${keyPrefix}-b${index++}`} className="font-semibold text-white">
          {token.slice(2, -2)}
        </strong>,
      );
    } else if (token.startsWith("`")) {
      nodes.push(
        <code key={`${keyPrefix}-c${index++}`} className="rounded bg-black/40 px-1 py-0.5 font-mono text-[0.85em] text-cyber-orange">
          {token.slice(1, -1)}
        </code>,
      );
    } else {
      const href = token.replace(/[.,;:]+$/, "");
      const trailing = token.slice(href.length);
      nodes.push(
        <a
          key={`${keyPrefix}-l${index++}`}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="break-words text-cyber-orange underline underline-offset-2 hover:text-white"
        >
          {href}
        </a>,
      );
      if (trailing) nodes.push(trailing);
    }
    lastIndex = match.index + token.length;
  }
  if (lastIndex < text.length) nodes.push(text.slice(lastIndex));
  return nodes;
}

function Markdown({ text }: { text: string }) {
  const blocks: React.ReactNode[] = [];
  let paragraph: string[] = [];
  let list: { ordered: boolean; items: string[] } | null = null;

  const flushParagraph = () => {
    if (paragraph.length === 0) return;
    const key = `p${blocks.length}`;
    blocks.push(
      <p key={key} className="mb-2 last:mb-0">
        {renderInline(paragraph.join(" "), key)}
      </p>,
    );
    paragraph = [];
  };

  const flushList = () => {
    const current = list;
    if (!current) return;
    const key = `l${blocks.length}`;
    const items = current.items.map((item, itemIndex) => (
      <li key={`${key}-i${itemIndex}`}>{renderInline(item, `${key}-i${itemIndex}`)}</li>
    ));
    blocks.push(
      current.ordered ? (
        <ol key={key} className="mb-2 list-decimal space-y-1 pl-5 last:mb-0">
          {items}
        </ol>
      ) : (
        <ul key={key} className="mb-2 list-disc space-y-1 pl-5 last:mb-0">
          {items}
        </ul>
      ),
    );
    list = null;
  };

  for (const rawLine of text.split("\n")) {
    const line = rawLine.trim();
    if (!line) {
      flushParagraph();
      flushList();
      continue;
    }
    const heading = /^#{1,6}\s+(.*)$/.exec(line);
    const bullet = /^[-*\u2022]\s+(.*)$/.exec(line);
    const ordered = /^\d+[.)]\s+(.*)$/.exec(line);

    if (bullet || ordered) {
      flushParagraph();
      const isOrdered = Boolean(ordered);
      if (!list || list.ordered !== isOrdered) {
        flushList();
        list = { ordered: isOrdered, items: [] };
      }
      list?.items.push((bullet ?? ordered)?.[1] ?? "");
      continue;
    }

    flushList();

    if (heading) {
      flushParagraph();
      const key = `h${blocks.length}`;
      blocks.push(
        <p key={key} className="mb-1 font-semibold text-white">
          {renderInline(heading[1], key)}
        </p>,
      );
      continue;
    }

    paragraph.push(line);
  }

  flushParagraph();
  flushList();

  return <>{blocks}</>;
}

const SUGGESTIONS = [
  "What does Taher build?",
  "What's his tech stack?",
  "طاهر بيبني إيه؟",
  "إيه التقنيات اللي بيشتغل بيها؟",
];

const GREETING =
  "Hi. I'm Taher's AI assistant. Ask me anything about his projects, skills, education or experience - in English or Arabic.\n\nأهلاً. أنا المساعد الذكي بتاع طاهر. اسألني عن مشاريعه ومهاراته وخبراته، بالعربي أو بالإنجليزي.";

const ChatAssistant = () => {
  const [available, setAvailable] = useState(false);
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: GREETING },
  ]);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/chat")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled) setAvailable(Boolean(data?.available));
      })
      .catch(() => {
        if (!cancelled) setAvailable(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, pending, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const send = useCallback(
    async (text: string) => {
      const question = text.trim().slice(0, 700);
      if (!question || pending) return;

      const outgoing: Message[] = [
        ...messages,
        { role: "user", content: question },
      ];
      const history = outgoing.filter(
        (message) =>
          !(
            message.role === "assistant" &&
            message.content === GREETING &&
            messages.length === 1
          ),
      );

      setMessages((current) => [...current, { role: "user", content: question }]);
      setDraft("");
      setError(null);
      setPending(true);

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: history }),
        });
        const data = await res.json().catch(() => null);

        if (res.ok && typeof data?.reply === "string") {
          setMessages((current) => [...current, { role: "assistant", content: data.reply }]);
        } else if (res.status === 429) {
          setError("You've sent a lot of messages. Give it a few minutes and try again.");
        } else if (res.status === 503) {
          setError("The assistant is busy right now. Try again in a moment, or message Taher directly.");
        } else {
          setError("Something went wrong on my side. Try again, or email Taher directly.");
        }
      } catch {
        setError("I couldn't reach the server. Check your connection and try again.");
      } finally {
        setPending(false);
      }
    },
    [messages, pending],
  );

  if (!available) return null;

  return (
    <>
      <motion.button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? "Close the AI assistant" : "Ask the AI assistant about Taher"}
        aria-expanded={open}
        className="fixed bottom-6 left-6 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-cyber-orange/40 bg-cyber-darkBlue text-cyber-orange shadow-[0_0_20px_rgba(255,107,0,0.25)] transition-shadow hover:shadow-[0_0_30px_rgba(255,107,0,0.45)]"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 1.2 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
      >
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <X className="h-6 w-6" />
            </motion.span>
          ) : (
            <motion.span key="bot" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
              <Bot className="h-6 w-6" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-label="AI assistant about Taher Wael"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-3 bottom-24 z-50 flex max-h-[70vh] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0A192F]/95 shadow-2xl backdrop-blur-md sm:inset-x-auto sm:left-6 sm:h-[520px] sm:w-[380px] sm:max-h-[calc(100vh-8rem)]"
          >
            <header className="flex items-start justify-between gap-3 border-b border-white/10 px-5 py-4">
              <div>
                <p className="flex items-center gap-2 text-sm font-bold text-white">
                  <Sparkles className="h-4 w-4 text-cyber-orange" />
                  Ask about Taher
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  AI assistant. Answers from his real projects and background.
                  <span dir="rtl" className="block">
                    مساعد ذكي، بيجاوب من مشاريعه وخبراته الحقيقية.
                  </span>
                </p>
              </div>
            </header>

            <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-4" aria-live="polite">
              {messages.map((message, index) => (
                <div
                  key={`${message.role}-${index}`}
                  dir="auto"
                  className={cn(
                    "max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed",
                    message.role === "user"
                      ? "ml-auto whitespace-pre-wrap bg-cyber-orange text-white"
                      : "border border-white/10 bg-white/5 text-gray-200",
                  )}
                >
                  {message.role === "assistant" ? (
                    <Markdown text={message.content} />
                  ) : (
                    message.content
                  )}
                </div>
              ))}

              {pending && (
                <div className="flex w-16 items-center justify-center gap-1 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  {[0, 1, 2].map((dot) => (
                    <motion.span
                      key={dot}
                      className="h-1.5 w-1.5 rounded-full bg-cyber-orange"
                      animate={{ opacity: [0.25, 1, 0.25] }}
                      transition={{ duration: 1.1, repeat: Infinity, delay: dot * 0.18 }}
                    />
                  ))}
                </div>
              )}

              {error && (
                <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs text-red-300">
                  {error}
                </p>
              )}

              {messages.length === 1 && !pending && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {SUGGESTIONS.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => send(suggestion)}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-gray-400 transition-colors hover:border-cyber-orange/40 hover:text-white"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <form
              onSubmit={(event) => {
                event.preventDefault();
                send(draft);
              }}
              className="border-t border-white/10 p-3"
            >
              <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 focus-within:border-cyber-orange/50">
                <input
                  ref={inputRef}
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  placeholder="Ask about projects, skills, experience..."
                  maxLength={700}
                  dir="auto"
                  className="flex-1 bg-transparent text-sm text-white placeholder:text-gray-600 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={pending || !draft.trim()}
                  aria-label="Send question"
                  className="rounded-lg bg-cyber-orange p-2 text-white transition-opacity disabled:opacity-40"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-2 text-center text-[10px] text-gray-600">
                AI assistant. For anything personal, email{" "}
                <a href="mailto:taherwael236@gmail.com" className="text-gray-500 hover:text-cyber-orange">
                  taherwael236@gmail.com
                </a>
              </p>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatAssistant;
