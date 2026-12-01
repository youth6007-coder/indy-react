// src/pages 아래의 모든 페이지를 모아 라우트 목록을 만듭니다.
// 각 페이지는 `export const meta`(vanilla 머리말)와 기본 컴포넌트를 내보냅니다.
const modules = import.meta.glob("./pages/**/*.jsx", { eager: true });

export const routes = Object.values(modules)
  .map((m) => ({ meta: m.meta, Page: m.default, url: "/" + m.meta.path }))
  .sort((a, b) => a.url.localeCompare(b.url));

// 페이지 제목 (vanilla build.js와 동일한 규칙)
export function pageTitle(meta, site) {
  return meta.title ? `${meta.title} | ${site.name}` : `${site.name} | ${site.tagline}`;
}
