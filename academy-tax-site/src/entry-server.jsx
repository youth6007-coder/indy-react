import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import App from "./App.jsx";

export { routes, pageTitle } from "./routes.js";
export { default as site } from "./site.config.js";

// 빌드 때 페이지 하나를 HTML 문자열로 만듭니다 (scripts/prerender.mjs에서 사용)
export function render(url) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>
  );
}
