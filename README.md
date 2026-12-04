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

Deployed on Vercel (`vercel.json` included). No environment variables are
required today; `.env.example` documents where future keys (contact form,
analytics) would go.

## Structure

```
src/
  app/               App Router pages (home + /projects/[id])
  components/        Navbar, Footer, WhatsAppButton, sections/*
  constants/         projects.ts - project data shown on the site
  lib/               utilities
```
