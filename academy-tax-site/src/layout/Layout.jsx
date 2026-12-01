import { useEffect, useLayoutEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import site from "../site.config.js";
import { pageTitle } from "../routes.js";
import useScrollY from "../hooks/useScrollY.js";
import useReveal from "../hooks/useReveal.js";
import Header from "./Header.jsx";
import PageHero from "./PageHero.jsx";
import CtaBand from "./CtaBand.jsx";
import Footer from "./Footer.jsx";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

function setMeta(selector, value) {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute("content", value);
}

// vanilla build.js가 페이지마다 붙이던 머리글 · 히어로 · CTA · 바닥글 · 상담 버튼
export default function Layout({ meta, children }) {
  const { pathname, hash } = useLocation();
  const y = useScrollY();
  const [fabShow, setFabShow] = useState(false);

  // 제목 · 설명 · 현재 메뉴. 미리 생성한 HTML에는 빌드 때 이미 들어가 있고, 페이지 이동 시 여기서 바꿉니다.
  useEffect(() => {
    const title = pageTitle(meta, site);
    document.title = title;
    setMeta('meta[name="description"]', meta.desc || "");
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', meta.desc || "");
    document.body.dataset.page = meta.nav || "";
  }, [meta]);

  // 페이지를 옮기면 맨 위로, 주소에 #id가 있으면 그 위치로
  useIsoLayoutEffect(() => {
    const id = decodeURIComponent(hash.slice(1));
    const target = id && document.getElementById(id);
    if (target) target.scrollIntoView();
    else if (!id) window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);

  // 플로팅 상담 버튼: 500px 넘게 내리면 보이고, 상담 양식(#contact)이 화면에 들어오면 숨김
  useEffect(() => {
    const contact = document.getElementById("contact");
    const hideNearForm = contact && contact.getBoundingClientRect().top < window.innerHeight;
    setFabShow(y > 500 && !hideNearForm);
  }, [y, pathname]);

  useReveal(pathname);

  return (
    <>
      <Header page={meta.nav} scrolled={y > 10} />
      <main id="main">
        <PageHero meta={meta} />
        {children}
        {meta.cta !== "no" && <CtaBand />}
      </main>
      <Footer />
      {meta.fab !== "no" && <Link to="/contact.html" className={`fab${fabShow ? " show" : ""}`} aria-label="상담 신청">상담</Link>}
    </>
  );
}
