import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DEFAULT_IMAGE, SITE_NAME, pages, pageUrl, schemaForPage } from "../src/seo.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const dist = path.join(root, "dist");
const indexPath = path.join(dist, "index.html");
const basePath = (process.env.VITE_BASE_PATH || "/").replace(/\/$/, "");
const assetPath = (asset) => `${basePath}${asset}`;

const escapeHtml = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

const buildHead = (page) => {
  const canonical = pageUrl(page);
  const schema = JSON.stringify(schemaForPage(page));
  return `    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(page.title)}</title>
    <meta name="description" content="${escapeHtml(page.description)}" />
    <meta name="keywords" content="${escapeHtml(page.keywords)}" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <meta name="author" content="Kubotal" />
    <link rel="canonical" href="${canonical}" />
    <link rel="icon" href="${assetPath("/favicon.svg")}" type="image/svg+xml" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="${SITE_NAME}" />
    <meta property="og:locale" content="fr_FR" />
    <meta property="og:title" content="${escapeHtml(page.title)}" />
    <meta property="og:description" content="${escapeHtml(page.description)}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${DEFAULT_IMAGE}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(page.title)}" />
    <meta name="twitter:description" content="${escapeHtml(page.description)}" />
    <meta name="twitter:image" content="${DEFAULT_IMAGE}" />
    <script type="application/ld+json" id="kubotal-route-schema">${schema}</script>`;
};

const replaceHead = (html, page) => {
  const headAssets = html.match(/<script[^>]+src="[^"]*\/assets\/[^"]+\.js"[^>]*><\/script>|<link[^>]+href="[^"]*\/assets\/[^"]+\.css"[^>]*>/g) ?? [];
  return html.replace(/<head>[\s\S]*?<\/head>/, `<head>\n${buildHead(page)}\n    ${headAssets.join("\n    ")}\n  </head>`);
};

const html = await readFile(indexPath, "utf8");

for (const page of Object.values(pages)) {
  const pageHtml = replaceHead(html, page);
  if (page.path === "/") {
    await writeFile(indexPath, pageHtml);
    continue;
  }
  const outDir = path.join(dist, page.path.slice(1));
  await mkdir(outDir, { recursive: true });
  await writeFile(path.join(outDir, "index.html"), pageHtml);
}

console.log(`Generated ${Object.keys(pages).length} SEO route HTML files.`);
