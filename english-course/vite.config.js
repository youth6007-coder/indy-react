import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base: "./" — 빌드 결과를 아무 폴더에 두고 열어도 경로가 맞도록 상대 경로로 만듭니다.
export default defineConfig({
  base: "./",
  plugins: [react()],
});
