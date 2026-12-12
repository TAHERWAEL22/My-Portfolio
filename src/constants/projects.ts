import React from "react";
import {
  BrainCircuit,
  QrCode,
  ClipboardCheck,
  ShieldCheck,
  ShoppingCart,
  Mic,
  Lock,
  Calculator,
  Globe,
  Heart,
  Stethoscope,
} from "lucide-react";

export type ProjectGroup = "professional" | "personal" | "university";

export interface Project {
  id: string;
  group: ProjectGroup;
  title: string;
  image?: string;
  description: string;
  longDescription?: string;
  tags: string[];
  icon: any;
  color: string;
  link: string;
  github: string;
  documentation?: {
    summary: string;
    techStack: string[];
    features: string[];
    architecture: string;
    codeSnippet?: string;
  };
}

export const projects: Project[] = [
  {
    id: "aria",
    group: "personal",
    title: "ARIA - AI Gym Coach",
    image: "/aria-dashboard.png",
    description:
      "An AI fitness coach. You set a goal and it writes a workout plan, breaks down calories and macros, and keeps a chat that remembers the conversation. A Flask app on Vercel with a static front end and Google's Gemini API doing the coaching.",
    tags: ["AI", "Gemini API", "Python", "Flask", "Vercel"],
    icon: BrainCircuit,
    color: "border-cyber-orange/50",
    link: "https://ai-gym-coach-v2.vercel.app/",
    github: "https://github.com/TAHERWAEL22/AI-Gym-Coach-V2",
    documentation: {
      summary:
        "ARIA is an AI fitness coach. A visitor sets a goal and gets a workout plan, a nutrition breakdown and a chat that keeps the thread of the conversation. It is a small Flask service deployed as a Python serverless function on Vercel, with a static HTML, CSS and JavaScript front end served from the same function, and Google's Gemini API doing the coaching. The API key lives only in the server environment.",
      techStack: [
        "Python and Flask, deployed as a Vercel serverless function",
        "Static front end in HTML, CSS and JavaScript, no build step",
        "Google Gemini API (models/gemini-flash-latest by default)",
        "SQLite for local state",
        "Vercel",
      ],
      features: [
        "Workout plans: builds a plan from the goal and the details the visitor gives it.",
        "Nutrition: estimates calories and macros and suggests meals around them.",
        "A chat that remembers: keeps the conversation so follow-up questions work.",
        "Server-side key: the Gemini key never reaches the browser, with an origin allowlist and per-caller rate limits.",
      ],
      architecture:
        "One Vercel Python function (app.py, with the application in api/index.py) serves both the JSON API and the static files in frontend/. There is deliberately no vercel.json rewrite: a rewrite made the function receive the rewritten path and answer 404 to every request. The front end is plain JavaScript, and the database is SQLite under /tmp, so it resets when the function restarts.",
    },
  },
  {
    id: "zawqna",
    group: "professional",
    title: "Zawqna (ذوقنا)",
    image: "/zawqna.webp",
    description:
      "A digital QR menu for restaurants and cafés, live at zawqna.com and built for restaurants in Saudi Arabia and Egypt. Every table carries a printed code that opens the menu in the guest's phone browser with no app, a change made in the dashboard reaches the guest within a minute, and orders arrive on the restaurant's own WhatsApp with no commission. A team project; I work on the platform itself.",
    tags: ["Next.js", "QR menus", "WhatsApp ordering", "Arabic-first"],
    icon: QrCode,
    color: "border-cyber-orange/50",
    link: "https://zawqna.com",
    github: "",
    documentation: {
      summary:
        "Zawqna is a digital QR menu for restaurants and cafés, live at zawqna.com and built for restaurants in Saudi Arabia and Egypt. Each table carries a printed code that opens that restaurant's menu in the guest's phone browser, with no app to install, and anything the restaurant changes in the dashboard reaches the open menu within a minute while the printed code stays the same. The guest builds the order inside the menu and it arrives on the restaurant's own WhatsApp as one message with the items, the total and the table. A team project: I work on the platform itself.",
      techStack: [
        "Next.js",
        "One public menu page per restaurant",
        "Arabic-first, English toggle",
        "Print-ready per-table QR codes",
        "WhatsApp order handoff",
        "Restaurant dashboard",
      ],
      features: [
        "Live menu, fixed code: a price, a sold-out dish or a finished offer changes on the guest's phone within a minute, and the code printed on the table never changes.",
        "Sold out in one tap: mark a dish unavailable, change a price or end an offer in the dashboard and every open menu follows without a refresh.",
        "Orders on WhatsApp: the guest sends one message with the items, the total, the name and the table number. No commission, and no new device in the kitchen.",
        "Four menu designs: Card, Market, Showcase and Classic, each carrying the restaurant's logo, colour and font.",
        "Print-ready table codes: banner, table-tent and menu-slip designs, exported from the dashboard's sharing page.",
        "Stats: visits, the most viewed and most ordered dishes, peak hours and which table the visit came from, kept as aggregate numbers only, with no guest names, phone numbers or addresses stored.",
        "Two markets: prices in riyals or pounds, opening hours in the city's own time zone, and a first month free with no card.",
      ],
      architecture:
        "One web app serves every restaurant: the platform holds the menu data and renders a public menu page per restaurant at /menu/<restaurant>, and a signed-in dashboard is where the owner edits items, prices, photos, themes and table codes. Each table's QR code points at the restaurant's menu page with the table encoded in it, so an order arrives already tagged with the table it came from. Nothing but the link is printed, which is why a menu change costs nothing and needs no reprint.",
    },
  },
  {
    id: "zamak",
    group: "professional",
    title: "Zemamk (زمامك) - QA & Security Testing",
    image: "/zemamk.webp",
    description:
      "Quality assurance and security testing for a Saudi client's web platform, live at zemamk.com. I tested it end to end: the site's functions and pages, how fast they load and respond, and the security side. Testing only, not development.",
    tags: ["QA", "Performance testing", "Security review", "Client work"],
    icon: ClipboardCheck,
    color: "border-cyber-blue/50",
    link: "https://zemamk.com/",
    github: "",
    documentation: {
      summary:
        "QA and security testing for a Saudi client's web platform, Zemamk (زمامك), live at zemamk.com. The work was testing, not development: going through the site the way a real visitor would, checking that each page and each function does what it is supposed to do, measuring how the pages load and respond, and looking at the security side. The platform and its code belong to the client, so there is nothing of it to publish here.",
      techStack: [
        "Functional testing",
        "Performance testing",
        "Security review",
        "Client work, testing only",
      ],
      features: [
        "Functional testing: the site's pages and its main flows, checked one by one against what they are meant to do.",
        "Performance: how quickly the pages load and respond, and where they slow down.",
        "Security review: the common web weaknesses, from how the site handles input to pages that should sit behind a sign-in and data it should not expose.",
        "Testing only, not development: I did not develop the platform or change its code, and none of it is published here.",
      ],
      architecture:
        "There is no code of mine to show here, because the work was testing, not building. The platform runs on the client's side and I worked against it from the outside, the way a visitor and then a tester would, which is also why there is no repository link on this page: the code belongs to the client. The site itself is public, so the page links to it for reference.",
    },
  },
  {
    id: "strex-suite",
    group: "university",
    title: "STREX + VaultGuard Suite",
    description:
      "A local desktop suite that puts two security tools behind one interface: STREX, an AI agent that scans a target for weaknesses, and VaultGuard, a local key vault and file scanner. I designed and built the combined suite and its interface from scratch, and extended STREX substantially on top of its open-source engine. Built on strix (Apache-2.0) and on VaultGuard by Amir Elnagaar.",
    tags: ["Python", "FastAPI", "Local desktop app"],
    icon: Lock,
    color: "border-cyber-blue/50",
    link: "",
    github: "",
    documentation: {
      summary:
        "One product that brings two security tools together under a single dashboard in Arabic and English. STREX does autonomous AI penetration testing: give it a target and it probes it inside a Docker sandbox, then reports what it finds. VaultGuard is a file-security toolkit: AES-256-GCM encryption, RSA signatures, an anomaly model over the activity log, a sensitive-data scanner and a password lab. I designed and built the combined suite and its interface from scratch, and extended STREX substantially on top of its open-source engine. Built on strix (Apache-2.0) and on VaultGuard by Amir Elnagaar.",
      techStack: [
        "Python with FastAPI, bound to 127.0.0.1 only",
        "A local desktop app served at http://127.0.0.1:8787",
        "Docker for the STREX scanning sandbox",
        "A configured LLM for the STREX scanning part",
        "Built on strix (Apache-2.0) and on VaultGuard by Amir Elnagaar",
      ],
      features: [
        "Dashboard: a security score, operation counters, findings by severity and one merged activity feed for both tools.",
        "Encrypt and decrypt: AES-256-GCM with PBKDF2 at 600k iterations.",
        "Sign and verify: RSA-2048 PSS key pairs for signing files and checking them.",
        "Sensitive data scan: emails, card numbers (Luhn), Egyptian national IDs, phone numbers and leaked secrets.",
        "AI Security Center: an Isolation Forest model flags suspicious windows in the activity log, such as repeated failed decryptions.",
        "STREX scans: launch a scan, watch the live console, and browse history, findings and full reports.",
        "Accessibility: Arabic RTL and English, keyboard navigation, ARIA labels, high-contrast and large-text modes.",
      ],
      architecture:
        "A FastAPI application that runs on the machine it is installed on and listens on 127.0.0.1 only, so there is nothing to open from the internet. Files, keys and scan history stay under data/ on that machine. The STREX part shells out to the STREX engine inside Docker; everything VaultGuard does works without Docker or a model key. Both original repositories stay unchanged; this is the combined product.",
    },
  },
  {
    id: "sanad",
    group: "professional",
    title: "Sanad (سند)",
    description:
      "An assistance platform for people with disabilities: someone posts a request for help, and a nearby volunteer, or a doctor such as a physiotherapist or speech therapist, accepts it. A Flutter app, a FastAPI and PostgreSQL backend, and a Next.js admin dashboard, in Arabic and English. Credited to Team Sanad.",
    tags: ["Flutter", "FastAPI", "PostgreSQL", "Next.js", "Firebase"],
    icon: Mic,
    color: "border-cyber-orange/50",
    link: "",
    github: "",
    documentation: {
      summary:
        "Sanad is an assistance platform for people with disabilities, built with a team and credited to Team Sanad. Someone who needs help posts a request; a nearby volunteer, or a doctor with a specialty such as physiotherapy or speech therapy, accepts it, talks to them, and is rated afterwards. It is three pieces: a Flutter app for Android and the web, a FastAPI and PostgreSQL backend, and a Next.js admin dashboard.",
      techStack: [
        "Flutter (Dart) for the Android and web app",
        "FastAPI with PostgreSQL for the API",
        "Next.js 15 for the admin dashboard",
        "Firebase Cloud Messaging for push, off by default",
        "Docker Compose for local PostgreSQL",
      ],
      features: [
        "Four account types: individual, volunteer, doctor and admin, each with its own screens.",
        "Voice-first: requests can be spoken, and a blind-user mode reads the screen aloud with large, high-contrast text.",
        "Arabic and English: the whole app switches language with one tap.",
        "The request flow: post, accept, chat, an optional recorded voice call, then rate the helper.",
        "Admin review: the dashboard checks registration documents, approves or rejects accounts, and tracks reports.",
      ],
      architecture:
        "Three parts share one API: the Flutter client, the FastAPI service and the Next.js admin app. The backend refuses to start without a real SECRET_KEY, a super-admin password of at least 12 characters and an explicit origin allowlist. The single super admin is defined in environment variables rather than the database, and the app never creates admin accounts.",
    },
  },
  {
    id: "helal",
    group: "personal",
    title: "Helal Store",
    description:
      "An e-commerce platform on Next.js 14 and Supabase: product search and filtering, a cart and checkout, and a private admin dashboard with live order alerts, stock tracking and sales figures. Products load in bulk from Excel or CSV with Arabic or English headers. Experimental, not deployed publicly.",
    tags: ["Next.js 14", "Supabase", "TypeScript", "Tailwind CSS"],
    icon: ShoppingCart,
    color: "border-cyber-blue/50",
    link: "",
    github: "https://github.com/TAHERWAEL22/HELAL-STORE",
    documentation: {
      summary:
        "Helal Store is an e-commerce platform: a storefront with search and filtering, a cart and checkout, and a private admin dashboard. New orders appear in the dashboard immediately with a visual and a sound alert and move through pending, preparing, shipped and delivered. Products can be loaded in bulk from Excel or CSV, with Arabic or English column headers mapped automatically. It is experimental and not deployed publicly.",
      techStack: [
        "Next.js 14 App Router",
        "Supabase for PostgreSQL, auth and realtime",
        "TypeScript and Tailwind CSS",
        "Twilio for order messages",
        "SQL migrations checked into the repo",
      ],
      features: [
        "Real-time orders: a new order shows up in the dashboard at once, with a sound alert.",
        "Inventory: initial stock, current stock and sold quantities tracked per product.",
        "Bulk upload: Excel or CSV import that cleans prices and maps Arabic or English headers.",
        "A separate admin area: orders, stock and sales figures behind a sign-in.",
      ],
      architecture:
        "Next.js App Router with Supabase as the database, auth and realtime layer. SQL migrations in the repo define products, orders and the row-level policies that protect them. The admin dashboard is a separate signed-in surface from the storefront. The Supabase project is paused, so the store is not publicly reachable.",
    },
  },
  {
    id: "clinic",
    group: "university",
    title: "Advanced Clinic Management System",
    description:
      "A Windows desktop app for a small clinic: patient records, doctors, appointments with a reschedule window, a dashboard and a monthly earnings report. WPF on .NET 8 with Entity Framework Core over a local SQLite database.",
    tags: ["C#", "WPF", ".NET 8", "Entity Framework Core", "SQLite"],
    icon: ShieldCheck,
    color: "border-cyber-blue/50",
    link: "",
    github: "",
    documentation: {
      summary:
        "A Windows desktop application for a small clinic: patient records, doctors and their patients, appointments with a reschedule window, a dashboard home screen and a monthly earnings report. Everything lives in one local SQLite file, so it runs on a single PC without a server.",
      techStack: [
        "C# and WPF (XAML) on .NET 8",
        "Entity Framework Core",
        "SQLite",
        "appsettings.json for the connection string",
      ],
      features: [
        "Patients: add, edit and browse patient records with full details.",
        "Doctors: manage doctors and assign patients to them.",
        "Appointments: book and reschedule, with a reschedule window.",
        "Earnings: a monthly report and a dashboard home view.",
      ],
      architecture:
        "A single WPF application over Entity Framework Core and SQLite. The database file is created on first run in the app's working directory, and the connection string in appsettings.json moves it. There is no server component, so the data stays on the machine it runs on.",
    },
  },
  {
    id: "ccs-chest-xray",
    group: "university",
    title: "CCS - Chest X-ray effusion screener",
    description:
      "A course project for a computational cognitive science class: a MobileNetV2 network estimates the probability of pleural effusion from a chest radiograph, and a Streamlit page turns that number into a decision with a loss matrix and a prevalence prior you can move with sliders. Trained on a 4,032-image slice of NIH ChestX-ray14, 0.838 ROC AUC on 849 held-out images. A student project, not a medical device.",
    tags: ["Python", "PyTorch", "MobileNetV2", "Streamlit", "Medical imaging"],
    icon: Stethoscope,
    color: "border-cyber-blue/50",
    link: "",
    github: "",
    documentation: {
      summary:
        "A course project for AI315, Computational Cognitive Science. A small convolutional network estimates the posterior probability of pleural effusion from one chest radiograph, and a single Streamlit page turns that posterior into a decision using a loss matrix and a prevalence prior the reader can move with sliders. The repository says plainly what it is: a student project, not a medical device, and not for use on patients.",
      techStack: [
        "Python",
        "PyTorch and torchvision, MobileNetV2 transfer learning",
        "Streamlit for the dashboard",
        "scikit-learn for the metrics and calibration",
        "Grad-CAM for the heatmap on the dashboard",
        "NIH ChestX-ray14 images, split by patient",
      ],
      features: [
        "A posterior, not a yes or no: the network returns a probability of pleural effusion from one image.",
        "Risk-weighted decision: the dashboard combines that posterior with a loss matrix and a prevalence prior set by sliders.",
        "Measured, not claimed: 0.838 ROC AUC and 0.435 average precision on 849 held-out images, with the 0.209 calibration error published next to them.",
        "Grad-CAM: the dashboard shows which part of the image moved the score.",
        "Human comparison: a second page collects human confidence ratings to compare against the model.",
      ],
      architecture:
        "src/prepare_data.py builds the labels, a 224px image cache and patient-level splits, so no patient appears in two splits. src/train.py fine-tunes MobileNetV2 with one sigmoid output and a resumable checkpoint; src/evaluate.py writes the test metrics, calibration and error examples into reports/, and app/dashboard.py serves the one page that reads them. The README states the limits: the subset is 4,032 images from 1,335 patients, labels come from report text rather than a radiologist re-reading, and at the maximum-F1 threshold the model misses 45 of 82 effusions.",
    },
  },
  {
    id: "portfolio",
    group: "personal",
    title: "This portfolio site",
    image: "/portfolio-site.webp",
    description:
      "The site you are reading: a Next.js 14 single page with animated project pages, and a chat assistant that answers visitor questions from one knowledge file in the repo. The Gemini key stays on the server, with rate limits on the endpoint.",
    tags: ["Next.js 14", "TypeScript", "Tailwind CSS", "Gemini API", "Vercel"],
    icon: Globe,
    color: "border-cyber-orange/50",
    link: "https://my-portfolio-phi-seven-74.vercel.app/",
    github: "https://github.com/TAHERWAEL22/My-Portfolio",
    documentation: {
      summary:
        "This site. A single-page portfolio in Next.js with a case-study page for each project, and a chat assistant that answers visitor questions about Taher. The assistant reads from one knowledge file in the repo, so it can only say what is written there, and the Gemini key stays in the server environment.",
      techStack: [
        "Next.js 14 App Router with TypeScript",
        "Tailwind CSS and Framer Motion",
        "Gemini API through a server route",
        "Vercel",
      ],
      features: [
        "Case-study pages: every card opens a page with the stack, the features and how the thing is put together.",
        "Assistant: answers in English or Egyptian Arabic, from the knowledge file only.",
        "Server-side key: the Gemini key never reaches the browser.",
        "Guardrails: 8 questions per visitor per 10 minutes and 700-character messages.",
      ],
      architecture:
        "App Router pages plus one server route (app/api/chat) that builds the system prompt from src/lib/assistant-knowledge.ts, rate limits per caller and calls Gemini. Deployed on Vercel, with security headers set in vercel.json.",
    },
  },
  {
    id: "accounting-office",
    group: "personal",
    title: "Accounting office system",
    description:
      "An office system built for my family's accounting office, مكتب محاسبة وائل طاهر: clients with their fixed monthly amounts, a monthly statement for every client in one action, receipts with camera capture, and automatic backups. One office PC runs it; the other machines and phones open it over the office Wi-Fi.",
    tags: ["Node.js", "JavaScript", "SQLite"],
    icon: Calculator,
    color: "border-gray-500/50",
    link: "",
    github: "",
    documentation: {
      summary:
        "An office system for my family's accounting office, مكتب محاسبة وائل طاهر. It keeps clients with their fixed monthly amounts, issues the month's statement for every client at once, records receipts (a paper receipt can be photographed with a phone camera) and backs the data up automatically. It runs as a small Node server on one office PC; the other machines and phones open it over the office Wi-Fi.",
      techStack: [
        "Node.js with no external libraries",
        "SQLite database file",
        "Plain HTML, CSS and JavaScript front end",
        "An optional Cloudflare Tunnel for access from outside the office",
      ],
      features: [
        "Clients and monthly amounts: a client list with fixed monthly figures, importable from CSV.",
        "Monthly statements: one action issues the month's statement for every client.",
        "Receipts: record a receipt and photograph the paper copy from a phone on the same network.",
        "Backups: an automatic backup on every start, keeping the last 30.",
      ],
      architecture:
        "One Node process (server.js) with no dependencies serves the interface and keeps everything under data/: the SQLite database, uploaded files and backups. A password set in settings is required before the system accepts a connection from outside the office network. It records and prints; the official tax invoices are still issued through the Egyptian Tax Authority system, not here.",
    },
  },
  {
    id: "wedding-invitation",
    group: "personal",
    title: "Wedding invitation site",
    image: "/wedding-invitation.webp",
    description:
      "An interactive wedding invitation built for a couple: one animated Arabic page with their details and music, in plain HTML, CSS and JavaScript, deployed as a static site on Vercel.",
    tags: ["HTML", "CSS", "JavaScript", "Vercel"],
    icon: Heart,
    color: "border-gray-500/50",
    link: "https://ziad-and-amani-wedding.vercel.app/",
    github: "https://github.com/TAHERWAEL22/ziad-and-amani-wedding",
    documentation: {
      summary:
        "A wedding invitation page built for a couple. One animated Arabic page carries the invitation, their details and the music, in plain HTML, CSS and JavaScript, and it is deployed as a static site on Vercel so the couple can send a link to their guests.",
      techStack: ["HTML", "CSS", "JavaScript", "Vercel static hosting"],
      features: [
        "One page: the invitation, the couple's details and the music on a single scrolling page.",
        "Made to be shared: a link the couple can send to guests.",
      ],
      architecture:
        "A single HTML file with an mp3 beside it and a vercel.json for hosting. No build step and no server: Vercel serves the file as it is.",
    },
  },
];
