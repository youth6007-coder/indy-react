import { useState } from "react";
import { PLANS } from "../data/content.js";

/* 수강료 — 월 결제 / 12주 일시불 전환. 선택하기를 누르면 신청 양식의 요금제를 미리 고릅니다. */
export default function Pricing({ onPickPlan }) {
  const [full, setFull] = useState(false);

  return (
    <section className="section section--tint" id="pricing">
      <div className="container">
        <div className="section__head reveal">
          <p className="eyebrow">Pricing</p>
          <h2>수강료</h2>
          <div className="billing-toggle">
            <span>월 결제</span>
            <button className="switch" id="billingSwitch" role="switch" aria-checked={String(full)} aria-label="12주 일시불 할인 보기" onClick={() => setFull(!full)}><span></span></button>
            <span>12주 일시불 <em>15% 할인</em></span>
          </div>
        </div>
        <div className="price-grid">
          {PLANS.map((p) => (
            <article className={`price${p.featured ? " price--featured" : ""} reveal`} key={p.name}>
              {p.badge && <p className="price__badge">{p.badge}</p>}
              <h3>{p.name}</h3>
              <p className="price__desc">{p.desc}</p>
              <p className="price__amount">
                <strong data-monthly={p.monthly} data-full={p.full}>{(full ? p.full : p.monthly).toLocaleString("ko-KR")}</strong>
                <span className="price__unit">{full ? "원 / 12주" : "원 / 월"}</span>
              </p>
              <ul>
                {p.features.map((f) => <li key={f}>{f}</li>)}
              </ul>
              <a href="#apply" className={`btn${p.featured ? "" : " btn--ghost"} btn--block`} data-plan={p.name} onClick={() => onPickPlan(p.name)}>선택하기</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
