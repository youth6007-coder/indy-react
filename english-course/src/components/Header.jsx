import { useEffect, useState } from "react";
import { NAV_LINKS } from "../data/content.js";

/* 헤더: 스크롤 그림자, 모바일 메뉴, 현재 섹션 표시 */
export default function Header({ scrolled }) {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setCurrent(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    document.querySelectorAll("main section[id]").forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const close = () => setOpen(false);

  return (
    <header className={`header${scrolled ? " is-scrolled" : ""}`} id="header">
      <div className="container header__inner">
        <a href="#top" className="logo">Speak<span>Up</span></a>
        <nav className={`nav${open ? " is-open" : ""}`} id="nav" aria-label="주 메뉴">
          {NAV_LINKS.map(([href, label]) => (
            <a key={href} href={href} className={current === href.slice(1) ? "is-current" : undefined} onClick={close}>
              {label}
            </a>
          ))}
          <a href="#apply" className="btn btn--small" onClick={close}>무료 상담</a>
        </nav>
        <button
          className={`menu-toggle${open ? " is-open" : ""}`}
          id="menuToggle"
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
          aria-expanded={String(open)}
          onClick={() => setOpen(!open)}
        >
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>
  );
}
