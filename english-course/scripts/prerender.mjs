// 빌드 후처리: SSR 번들로 App을 HTML 문자열로 그려 dist/index.html의 <!--app--> 자리에 넣습니다.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distHtml = path.join(root, "dist", "index.html");
const ssrDir = path.join(root, "dist-ssr");

const { render } = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href);

const template = fs.readFileSync(distHtml, "utf8");
if (!template.includes("<!--app-->")) throw new Error("dist/index.html에 <!--app--> 자리가 없습니다");
fs.writeFileSync(distHtml, template.replace("<!--app-->", render()), "utf8");

// 서버용 번들은 배포에 필요 없으므로 지웁니다.
fs.rmSync(ssrDir, { recursive: true, force: true });
console.log("미리 생성 완료: dist/index.html");
