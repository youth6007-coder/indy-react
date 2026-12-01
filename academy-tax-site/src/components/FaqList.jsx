import { Children, Fragment, isValidElement, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import { FAQ_GROUPS } from "../data/faqData.jsx";

/* FAQ 분류 필터 + 검색 (vanilla js/faq.js) */

const TABS = [
  ["all", "전체"],
  ["개원", "개원"],
  ["신고", "신고 · 부가세"],
  ["인건비", "강사 · 인건비"],
  ["절세", "종합소득세 · 절세"],
  ["법인", "법인 · 확장"],
  ["이용", "상담 · 이용"],
];

// JSX 답변에서 글자만 뽑기 (검색용)
function textOf(node) {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement(node)) return Children.toArray(node.props.children).map(textOf).join("");
  return "";
}

const INDEX = FAQ_GROUPS.map((g) => ({
  ...g,
  items: g.items.map((it) => ({ ...it, text: (it.q + textOf(it.a)).toLowerCase() })),
}));

export default function FaqList() {
  const { hash } = useLocation();
  const [current, setCurrent] = useState("all");
  const [query, setQuery] = useState("");
  const detailsRefs = useRef({});

  // 주소에 #개원 같은 분류가 있으면 해당 분류로 시작
  useEffect(() => {
    const h = decodeURIComponent(hash.slice(1));
    if (TABS.some(([f]) => f === h)) setCurrent(h);
  }, [hash]);

  const q = query.trim().toLowerCase();
  const visible = INDEX.map((g) => ({
    ...g,
    items: g.items.map((it) => ({ ...it, show: (current === "all" || g.cat === current) && (!q || it.text.includes(q)) })),
  }));
  const shown = visible.reduce((n, g) => n + g.items.filter((it) => it.show).length, 0);

  // 검색어가 있으면 걸린 질문을 펼침
  useEffect(() => {
    if (!q) return;
    visible.forEach((g) => g.items.forEach((it) => {
      const el = detailsRefs.current[it.q];
      if (it.show && el) el.open = true;
    }));
  });

  return (
    <>
      <div className="tabs" role="group" aria-label="질문 분류">
        {TABS.map(([f, label], i) => (
          <Fragment key={f}>
            {i > 0 && " "}
            <button type="button" className="chip" data-filter={f} aria-pressed={current === f} onClick={() => setCurrent(f)}>{label}</button>
          </Fragment>
        ))}
      </div>
      <label className="field faq-search">
        <span className="sr-only" style={{ position: "absolute", left: "-9999px" }}>질문 검색</span>
        {" "}
        <input type="search" id="faqSearch" placeholder="예: 현금영수증, 반기납부, 공부방" value={query} onChange={(e) => setQuery(e.target.value)} />
      </label>
      <div className="accordion" id="faqList">
        {visible.map((g) => {
          const count = g.items.filter((it) => it.show).length;
          return (
            <div className="faq-group" data-cat={g.cat} key={g.cat} hidden={count === 0}>
              <h2>{g.title}</h2>
              {g.items.map((it) => (
                <details key={it.q} hidden={!it.show} ref={(el) => { detailsRefs.current[it.q] = el; }}>
                  <summary>{it.q}</summary>
                  <div>{it.a}</div>
                </details>
              ))}
            </div>
          );
        })}
      </div>
      <p className="faq-empty" id="faqEmpty" hidden={shown > 0}>
        찾는 질문이 없습니다.{" "}
        <Link className="link-arrow" to="/contact.html">상담으로 물어보기</Link>
      </p>
    </>
  );
}
