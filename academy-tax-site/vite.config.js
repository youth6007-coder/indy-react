import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// 개발 서버에서 /about.html, /services/opening.html 같은 주소를 React 앱(index.html)으로 보냅니다.
// (빌드 결과물에는 페이지마다 실제 .html 파일이 생성되므로 이 처리가 필요 없습니다.)
const htmlRoutes = {
  name: "html-routes",
  configureServer(server) {
    server.middlewares.use((req, _res, next) => {
      const p = (req.url || "").split("?")[0];
      if ((p.endsWith(".html") && p !== "/index.html") || (p.endsWith("/") && p !== "/")) {
        req.url = "/index.html";
      }
      next();
    });
  },
};

export default defineConfig({
  plugins: [react(), htmlRoutes],
});
