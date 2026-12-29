import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const root = fileURLToPath(new URL("../", import.meta.url));
const dist = path.join(root, "dist");
const siteUrl = "https://rafaysiddiqui.vercel.app";
const projectSource = await readFile(
  path.join(root, "src/data/projects.ts"),
  "utf8",
);
const { outputText, diagnostics } = ts.transpileModule(projectSource, {
  compilerOptions: {
    module: ts.ModuleKind.ESNext,
    target: ts.ScriptTarget.ES2022,
  },
  reportDiagnostics: true,
});

const errors = diagnostics.filter(
  (diagnostic) => diagnostic.category === ts.DiagnosticCategory.Error,
);
if (errors.length) {
  throw new Error(
    ts.formatDiagnosticsWithColorAndContext(errors, {
      getCurrentDirectory: () => root,
      getCanonicalFileName: (fileName) => fileName,
      getNewLine: () => "\n",
    }),
  );
}

const { projects } = await import(
  `data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`
);
const pageMetadata = JSON.parse(
  await readFile(path.join(root, "src/data/pageMetadata.json"), "utf8"),
);
const template = await readFile(path.join(dist, "index.html"), "utf8");

function escapeAttribute(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function setMeta(html, attribute, key, content) {
  const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const tagPattern = new RegExp(
    `<meta\\b(?=[^>]*\\b${attribute}="${escapedKey}")[^>]*>`,
    "gi",
  );
  let count = 0;
  const updated = html.replace(tagPattern, (tag) => {
    count += 1;
    if (count > 1) return "";
    if (!/\bcontent="[^"]*"/i.test(tag)) {
      throw new Error(
        `Missing content attribute for meta ${attribute}="${key}"`,
      );
    }
    return tag.replace(
      /\bcontent="[^"]*"/i,
      `content="${escapeAttribute(content)}"`,
    );
  });
  if (count !== 1) {
    throw new Error(`Expected one meta ${attribute}="${key}", found ${count}`);
  }
  return updated;
}

// Static fallback inside #root: real heading, summary and contact links in
// the server HTML so crawlers that do not run JavaScript still see the
// page's H1, CTA and contact details. React replaces it on mount.
function fallbackHtml(page) {
  const heading =
    page.path === "/"
      ? "Rafay Siddiqui — Frontend & Web Developer"
      : page.path === "/work"
        ? "Selected Work — Rafay Siddiqui"
        : page.title.replace(/ \| Rafay Siddiqui$/, "");
  const esc = (v) =>
    escapeAttribute(v).replaceAll("'", "&#39;");
  return (
    `<!--fallback:start--><main style="min-height:100vh;background:#0d0e0b;color:#f4f1e8;font-family:Inter,system-ui,sans-serif;padding:4rem 1.5rem;box-sizing:border-box">` +
    `<p style="font-family:monospace;font-size:.8rem;letter-spacing:.15em;color:#c8f542;text-transform:uppercase">Hyderabad, Pakistan · Frontend Developer at Sidz Solution</p>` +
    `<h1 style="font-size:2.5rem;line-height:1.1;margin:1rem 0">${esc(heading)}</h1>` +
    `<p style="max-width:42rem;color:#a8a496;line-height:1.6">${esc(page.description)}</p>` +
    `<p style="margin-top:2rem"><a href="/work" style="color:#0d0e0b;background:#c8f542;padding:.75rem 1.5rem;border-radius:999px;text-decoration:none;font-weight:600">View my work</a> ` +
    `<a href="mailto:rafaysiddiqui713@gmail.com" style="color:#f4f1e8;padding:.75rem 1.5rem;border:1px solid rgba(244,241,232,.25);border-radius:999px;text-decoration:none">Email me</a></p>` +
    `<p style="margin-top:2rem;color:#a8a496"><a href="/" style="color:#c8f542">Home</a> · <a href="https://github.com/RafayDev123" style="color:#c8f542">GitHub</a> · <a href="https://www.linkedin.com/in/muhmmadrafay/" style="color:#c8f542">LinkedIn</a> · <a href="mailto:rafaysiddiqui713@gmail.com" style="color:#c8f542">rafaysiddiqui713@gmail.com</a></p>` +
    `</main><!--fallback:end-->`
  );
}

function withPageMetadata(page, { indexable = true } = {}) {
  const title = escapeAttribute(page.title);
  let html = template.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${title}</title>`,
  );
  if (!html.includes(`<title>${title}</title>`)) {
    throw new Error("Could not update document title");
  }

  html = setMeta(html, "name", "description", page.description);
  html = setMeta(
    html,
    "name",
    "robots",
    indexable ? "index, follow" : "noindex, nofollow",
  );
  html = setMeta(html, "property", "og:title", page.title);
  html = setMeta(html, "property", "og:description", page.description);
  html = setMeta(html, "property", "og:url", `${siteUrl}${page.path}`);
  html = setMeta(html, "name", "twitter:title", page.title);
  html = setMeta(html, "name", "twitter:description", page.description);
  html = html.replace(/\b(?:href|src)="\.\//g, (prefix) => prefix.replace("./", "/"));

  const fallbackPattern = /<!--fallback:start-->[\s\S]*?<!--fallback:end-->/;
  if (!fallbackPattern.test(html)) {
    throw new Error("Static fallback markers missing from template");
  }
  html = html.replace(fallbackPattern, fallbackHtml(page));

  const canonicalPattern = /<link\b(?=[^>]*\brel="canonical")[^>]*>/gi;
  const canonicals = [...html.matchAll(canonicalPattern)];
  if (indexable) {
    if (canonicals.length !== 1) {
      throw new Error(`Expected one canonical link, found ${canonicals.length}`);
    }
    html = html.replace(
      canonicalPattern,
      `<link rel="canonical" href="${escapeAttribute(`${siteUrl}${page.path}`)}" />`,
    );
  } else {
    html = html.replace(canonicalPattern, "");
  }
  return html;
}

const pages = [
  pageMetadata.home,
  pageMetadata.work,
  ...projects.map((project) => ({
    title: `${project.title} | Rafay Siddiqui`,
    description: project.description,
    path: `/work/${project.slug}`,
  })),
];
const paths = new Set();
for (const page of pages) {
  if (paths.has(page.path)) throw new Error(`Duplicate SEO route: ${page.path}`);
  paths.add(page.path);
  if (!page.title || !page.description || !page.path.startsWith("/")) {
    throw new Error(`Invalid SEO metadata for route: ${page.path}`);
  }
  if (
    page.path.startsWith("/work/") &&
    !/^\/work\/[a-z0-9]+(?:-[a-z0-9]+)*$/.test(page.path)
  ) {
    throw new Error(`Invalid project route: ${page.path}`);
  }
  const routePath = page.path === "/" ? "" : page.path.slice(1);
  const outputPath = path.join(dist, routePath, "index.html");
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, withPageMetadata(page));
}

const notFoundPage = {
  title: "Page Not Found | Rafay Siddiqui",
  description: "This page doesn't exist.",
  path: "/404",
};
await writeFile(
  path.join(dist, "404.html"),
  withPageMetadata(notFoundPage, { indexable: false }),
);

const xmlEscape = (value) =>
  value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...pages.map(
    (page) => `  <url><loc>${xmlEscape(`${siteUrl}${page.path}`)}</loc></url>`,
  ),
  "</urlset>",
  "",
].join("\n");
await writeFile(path.join(dist, "sitemap.xml"), sitemap);
