import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App.jsx";
import "./styles/base.css";
import "./styles/components.css";
import "./styles/pages.css";

// JS가 켜지면 등장 애니메이션을 쓰도록 표시 (vanilla common.js와 동일)
document.documentElement.classList.remove("no-js");

const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

const root = document.getElementById("root");
// 빌드 결과물에는 미리 생성한 HTML이 들어 있으므로 이어받고(hydrate), 개발 서버에서는 새로 그립니다.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
