// Renders the app to static HTML and injects it into dist/index.html so
// crawlers and no-JS clients get the full page. Runs after both vite builds.
import { createHash } from "node:crypto";
import { readFile, writeFile, appendFile, rm } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const htmlPath = path.join(root, "dist/index.html");
const ssrDir = path.join(root, "dist-ssr");
const placeholder = '<div id="root"></div>';

const { render, llmsTxt } = await import(
  pathToFileURL(path.join(ssrDir, "entry-server.js")).href
);

const html = await readFile(htmlPath, "utf8");
if (!html.includes(placeholder)) {
  throw new Error(`prerender: ${placeholder} not found in dist/index.html`);
}

const markup = render();
await writeFile(
  htmlPath,
  html.replace(placeholder, () => `<div id="root">${markup}</div>`)
);
await writeFile(path.join(root, "dist/llms.txt"), llmsTxt());

// Content-Security-Policy. Inline scripts are allowed by hash, computed here
// from the built HTML so an edit to one can't silently break the policy.
// JSON-LD blocks are data, not script, and need no entry.
const inlineScripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
const hashes = inlineScripts.map(
  ([, body]) => `'sha256-${createHash("sha256").update(body).digest("base64")}'`
);
const csp = [
  "default-src 'none'",
  `script-src 'self' ${hashes.join(" ")}`.trim(),
  "style-src 'self'",
  "font-src 'self'",
  "img-src 'self' data:",
  "connect-src 'self'",
  "base-uri 'self'",
  "form-action 'none'",
  "frame-ancestors 'none'",
].join("; ");
// The 404 page carries its own inline <style>, so the policy is scoped to
// the home page rather than every path.
await appendFile(
  path.join(root, "dist/_headers"),
  `\n/\n  Content-Security-Policy: ${csp}\n`
);

await rm(ssrDir, { recursive: true, force: true });

console.log(`csp: ${hashes.length} inline script hash(es)`);
console.log(`prerendered dist/index.html (${markup.length} bytes of markup)`);
