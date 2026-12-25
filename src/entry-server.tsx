import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App.tsx";
import { aiPractices } from "./data/ai-practices";
import { experience } from "./data/experience";
import { products } from "./data/products";
import { sideProjects } from "./data/side-projects";

export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>
  );
}

// Plain-text summary for AI assistants, built from the same data the page
// renders so the two can't drift apart.
export function llmsTxt() {
  const project = (p: { name: string; url?: string; tagline: string }) =>
    p.url ? `- [${p.name}](${p.url}): ${p.tagline}` : `- ${p.name}: ${p.tagline}`;
  const current = experience[0];

  return [
    "# Kyle Hurst",
    "",
    `> ${current.role} at ${current.company}, based in Sandy, UT. A decade shipping production systems across consumer mobile, fintech, and crypto analytics; now building AI-native products and the agent workflows behind them.`,
    "",
    "## How I build with AI",
    "",
    ...aiPractices.map((p) => `- ${p.title} (${p.seenIn}): ${p.body}`),
    "",
    "## Products",
    "",
    ...products.map(project),
    "",
    "## Side projects",
    "",
    ...sideProjects.map(project),
    "",
    "## Experience",
    "",
    ...experience.map(
      (e) => `- ${e.start} to ${e.end}: ${e.role}, ${e.company}`
    ),
    "",
    "## Contact",
    "",
    "- [Site](https://kyleghurst.com/)",
    "- [LinkedIn](https://www.linkedin.com/in/kyleghurst/)",
    "- [GitHub](https://github.com/khur)",
    "",
  ].join("\n");
}
