import { Link } from "react-router";
import { SERVICES } from "../data/nav.js";

// 업무 상세 페이지의 옆 메뉴 (vanilla의 {{services-aside}})
export default function ServicesAside({ current, topic }) {
  return (
    <>
      <div className="card card--flat">
        <h4>업무 분야</h4>
        <ul>{SERVICES.map(([f, l]) => (
          <li key={f}><Link to={`/services/${f}`} aria-current={f === current ? "page" : undefined}>{l}</Link></li>
        ))}</ul>
      </div>
      <div className="card cta-card">
        <h4>이 업무, 상담받아 보세요</h4>
        <p>첫 상담은 무료입니다.</p>
        <Link className="btn btn--sm btn--block" to={`/contact.html?topic=${encodeURIComponent(topic || "")}`}>상담 신청</Link>
      </div>
    </>
  );
}
