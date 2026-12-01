// 빌드 후처리: 페이지마다 완성된 HTML 파일을 미리 만들고 sitemap.xml · robots.txt를 생성합니다.
// npm run build 의 마지막 단계에서 실행됩니다. (vanilla _src/build.js의 역할)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.join(ROOT, "dist");
const SSR = path.join(ROOT, "dist-ssr");

const { render, routes, pageTitle, site } = await import(pathToFileURL(path.join(SSR, "entry-server.js")).href);
const template = fs.readFileSync(path.join(DIST, "index.html"), "utf8");

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const setContent = (html, attr, value) =>
  html.replace(new RegExp(`(<meta ${attr} content=")[^"]*(")`), `$1${esc(value)}$2`);

const built = [];
for (const { meta, url } of routes) {
  const title = pageTitle(meta, site);
  let html = template
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
    .replace("<body>", `<body data-page="${esc(meta.nav || "")}">`)
    .replace("<!--app-->", render(url));
  html = setContent(html, 'name="description"', meta.desc || "");
  html = setContent(html, 'property="og:site_name"', site.name);
  html = setContent(html, 'property="og:title"', title);
  html = setContent(html, 'property="og:description"', meta.desc || "");

  const out = path.join(DIST, meta.path);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html, "utf8");
  built.push(meta.path);
}

// sitemap.xml · robots.txt (vanilla와 같은 형식)
const urls = built.sort().map((p) => `  <url><loc>${site.siteUrl}/${p.replace(/index\.html$/, "")}</loc></url>`).join("\n");
fs.writeFileSync(path.join(DIST, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, "utf8");
fs.writeFileSync(path.join(DIST, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${site.siteUrl}/sitemap.xml\n`, "utf8");

fs.rmSync(SSR, { recursive: true, force: true });
console.log(`${built.length}개 페이지 생성:\n  ` + built.join("\n  "));
