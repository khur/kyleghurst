export type Product = {
  name: string;
  url: string;
  tagline: string;
  metrics: string[];
  tech: string[];
};

export const products: Product[] = [
  {
    name: "Parrot Scoring",
    url: "https://parrotscoring.com",
    tagline:
      "High school sports scoring and stats platform. Coaches score games live in the school portal, athletic directors run leagues and tournaments, and fans follow along on the web and in the mobile app.",
    metrics: [
      "1,500 downloads",
      "400 weekly active users",
      "live with schools",
      "overnight agent drafts PRs",
    ],
    tech: ["expo", "supabase", "astro", "react"],
  },
  {
    name: "Mynarch",
    url: "",
    tagline:
      "Desktop financial analysis tool built on a fork of VS Code. Ingests bank and card statements, categorizes transactions, and produces P&Ls and financial statements — and the data never leaves the machine.",
    metrics: [
      "claude builds from schema only",
      "local models analyze",
      "every ai answer comes from a deterministic report",
    ],
    tech: ["code-oss", "typescript", "sqlite", "claude", "ollama"],
  },
  {
    name: "noine",
    url: "https://www.noine.app",
    tagline:
      "Audio clip sharing for iMessage — send short sound bites as reactions in a conversation. Like Giphy, but for audio.",
    metrics: ["live on the app store", "imessage app + web"],
    tech: ["sveltekit", "swift", "supabase", "vercel"],
  },
  {
    name: "Ready Set Bracket",
    url: "https://readysetbracket.com",
    tagline:
      "Sport-agnostic tournament and league platform. Sports are plugins and the engine never reads a raw score, so a pickleball bracket and a Ryder Cup-style golf side event run on the same core.",
    metrics: ["sports as plugins", "pure engine · no i/o", "one login across sports"],
    tech: ["next.js", "drizzle", "supabase", "pnpm workspaces"],
  },
  {
    name: "Pickleball Plus",
    url: "https://pickleballplusapp.com",
    tagline:
      "Native iOS app for pickleball players, with a global court database harvested at zero API cost.",
    metrics: [
      "1,500 → 20,000 monthly active users",
      "8,500 → 22,600 courts worldwide",
      "zero api cost",
    ],
    tech: ["swift", "firebase", "google places", "overpass"],
  },
  {
    name: "Neglect Detector",
    url: "",
    tagline:
      "Daily pipeline that finds iOS apps with real users and no one maintaining them. Facts are stored first and scored with plain arithmetic; an LLM writes the research brief, and a person makes every call.",
    metrics: [
      "fetch → parse → score → alert",
      "versioned, re-runnable scoring",
      "human verdicts train the next score",
    ],
    tech: ["typescript", "postgres", "drizzle", "claude api", "react"],
  },
  {
    name: "JSON VIZ",
    url: "https://jsonviz.com",
    tagline:
      "Connect, transform, and chart live data with no backend code. Point it at REST, GraphQL, WebSocket, or SSE, shape the response with a chain of transforms, and drop it on a dashboard.",
    metrics: [
      "ai drafts connectors from a plain-english goal",
      "self-corrects from runtime errors",
      "pg_cron scheduled refresh",
    ],
    tech: ["react", "supabase", "highcharts", "claude api"],
  },
  {
    name: "Flip It Golf",
    url: "https://flipitgolf.com",
    tagline:
      "Multiplayer iOS side game played on top of a real round of golf — call coin-flip wagers shot-by-shot, win the flip, your opponent re-hits.",
    metrics: [
      "soft launched on ios · 2026",
      "2v2 + free-for-all",
      "offline-first · venmo / cashapp settle-up",
    ],
    tech: ["swift", "ios", "astro", "deep-links"],
  },
  {
    name: "Pickleballverse",
    url: "https://pickleballverse.com",
    tagline:
      "Pro pickleball data platform — players, matches, ratings, tournaments, and leagues resolved into canonical entities, refreshed nightly, and visualized on the web.",
    metrics: ["nightly refresh pipeline", "entity resolution", "published json apis"],
    tech: ["python", "postgres", "react", "tanstack query"],
  },
  {
    name: "Desk Side Records",
    url: "https://desksiderecords.com",
    tagline:
      "Instrumental sessions for the workday. A local toolkit takes each session from idea to a YouTube-ready video — music generation, stem splitting, and chaptering all run on one Mac.",
    metrics: ["local music models", "human picks, fixes, and mixes"],
    tech: ["python", "demucs", "astro", "cloudflare workers"],
  },
];
