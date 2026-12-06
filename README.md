# Taher Wael — Portfolio

Personal portfolio site for Taher Wael: AI engineer and cybersecurity
specialist. Dark, animated single-page design with project detail pages.

## Tech Stack

- [Next.js 14](https://nextjs.org/) (App Router) + TypeScript
- Tailwind CSS
- Framer Motion animations, lucide-react icons

## Local Development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build & Deploy

```bash
npm run build
npm start
```

Deployed on Vercel (`vercel.json` included).

## AI chat assistant

A floating "Ask about Taher" assistant answers visitor questions about his
projects, skills, education and experience. It is powered by Google's Gemini
API through a server-side route (`src/app/api/chat/route.ts`); the key never
reaches the browser.

1. Create a free key at https://aistudio.google.com/apikey
2. Locally: put `GEMINI_API_KEY=...` in `.env.local`
3. On Vercel: Project -> Settings -> Environment Variables -> add
   `GEMINI_API_KEY` for Production and Preview, then redeploy.

Without a key the endpoint reports `{ available: false }` and the widget does
not render, so the site behaves exactly as before.

What it says about Taher lives in `src/lib/assistant-knowledge.ts`. Edit that
file to change the assistant's knowledge; the system prompt there forbids it
from inventing employers, dates, credentials or skills.

Guardrails: 8 questions per visitor per 10 minutes, 250 questions per day per
server instance, 700-character messages, 10-message history, 400-token replies,
same-origin only, and generic error messages with no internals.

## Structure

```
src/
  app/               App Router pages (home + /projects/[id])
  components/        Navbar, Footer, WhatsAppButton, sections/*
  constants/         projects.ts - project data shown on the site
  lib/               utilities, assistant knowledge base
  app/api/chat/      server-side Gemini chat endpoint
```
