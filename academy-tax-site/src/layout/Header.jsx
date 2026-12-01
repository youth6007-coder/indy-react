import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import site from "../site.config.js";
import { NAV } from "../data/nav.js";

export default function Header({ page, scrolled }) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // 페이지를 옮기면 모바일 메뉴 닫기
  useEffect(() => setOpen(false), [pathname]);

  // Esc로 메뉴 닫기
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const current = (key) => (key === page ? "page" : undefined);

  return (
    <>
      <a className="skip" href="#main">본문 바로가기</a>
      <header className={`header${scrolled ? " scrolled" : ""}`}>
        <div className="container header__inner">
          <Link to="/index.html" className="logo" aria-label={`${site.name} 홈`}>
            <span className="logo__mark" aria-hidden="true">{site.name[0]}</span>
            <span className="logo__text">{site.name}<small>{site.tagline}</small></span>
          </Link>
          <nav className={`nav${open ? " open" : ""}`} id="nav" aria-label="주요 메뉴">
            {NAV.map(([key, href, label]) => (
              <Link key={key} to={href} data-nav={key} aria-current={current(key)} onClick={() => setOpen(false)}>{label}</Link>
            ))}
            <Link to="/contact.html" className="btn btn--sm" data-nav="contact" aria-current={current("contact")} onClick={() => setOpen(false)}>상담 신청</Link>
          </nav>
          <button
            className="nav-toggle"
            id="navToggle"
            aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
            aria-expanded={open}
            aria-controls="nav"
            onClick={() => setOpen((o) => !o)}
          >
            <span></span><span></span><span></span>
          </button>
        </div>
      </header>
    </>
  );
}
