import { Link } from "react-router";

// 페이지 상단 제목 영역. 머리말 crumbs 형식: "업무 분야|services/index.html; 개원 · 사업자등록"
export default function PageHero({ meta }) {
  if (!meta.heroTitle) return null;
  const crumbs = (meta.crumbs || "").split(";").map((c) => c.trim()).filter(Boolean).map((c) => c.split("|").map((x) => x.trim()));
  return (
    <section className="page-hero">
      <div className="container">
        <ol className="crumbs" aria-label="현재 위치">
          <li><Link to="/index.html">홈</Link></li>
          {crumbs.map(([label, href]) => href
            ? <li key={label}><Link to={"/" + href}>{label}</Link></li>
            : <li key={label} aria-current="page">{label}</li>)}
        </ol>
        {meta.eyebrow && <p className="eyebrow">{meta.eyebrow}</p>}
        <h1>{meta.heroTitle}</h1>
        {meta.heroLead && <p>{meta.heroLead}</p>}
        {meta.heroExtra}
      </div>
    </section>
  );
}
