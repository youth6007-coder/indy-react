import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App.jsx";

/* 빌드 때 정적 HTML을 미리 만들기 위한 서버 렌더 진입점 (scripts/prerender.mjs가 사용) */
export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>
  );
}
