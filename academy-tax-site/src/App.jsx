import { Route, Routes } from "react-router";
import { routes } from "./routes.js";
import Layout from "./layout/Layout.jsx";

const page = ({ meta, Page }) => <Layout meta={meta}><Page /></Layout>;
const byUrl = Object.fromEntries(routes.map((r) => [r.url, r]));

// 주소는 vanilla와 같은 .html 주소를 그대로 씁니다. (예: /about.html, /services/opening.html)
export default function App() {
  return (
    <Routes>
      {routes.map((r) => <Route key={r.url} path={r.url} element={page(r)} />)}
      {/* 폴더 주소는 그 폴더의 index.html과 같은 페이지 */}
      <Route path="/" element={page(byUrl["/index.html"])} />
      <Route path="/services/" element={page(byUrl["/services/index.html"])} />
      <Route path="/insights/" element={page(byUrl["/insights/index.html"])} />
      <Route path="*" element={page(byUrl["/index.html"])} />
    </Routes>
  );
}
