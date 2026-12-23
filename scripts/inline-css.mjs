// Inlines the built CSS bundle into dist/index.html so first render is not
// blocked on a separate stylesheet request (PageSpeed: render-blocking
// requests). The CSS is ~46KB raw / ~9KB gzip, so inlining costs little
// and removes a round trip from the critical path. Runs before
// generate-seo-pages.mjs, whose per-route copies inherit the inline CSS.
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const dist = path.join(root, "dist");
const indexPath = path.join(dist, "index.html");

let html = await readFile(indexPath, "utf8");
const linkMatch = html.match(
  /<link[^>]*rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/,
);
if (!linkMatch) {
  console.log("inline-css: no stylesheet link found, skipping");
  process.exit(0);
}

const cssPath = path.join(dist, linkMatch[1]);
const css = await readFile(cssPath, "utf8");
html = html.replace(linkMatch[0], `<style>${css}</style>`);
await writeFile(indexPath, html);
console.log(
  `inline-css: inlined ${linkMatch[1]} (${css.length} bytes) into index.html`,
);
