import { STEPS, TEACHERS, FAQS } from "../data/content.js";

/* 학습 방식 */
export function Method() {
  return (
    <section className="section section--tint" id="method">
      <div className="container">
        <div className="section__head reveal">
          <p className="eyebrow">How it works</p>
          <h2>12주, 이렇게 진행됩니다</h2>
        </div>
        <ol className="steps">
          {STEPS.map((s) => (
            <li className="step reveal" key={s.num}>
              <span className="step__num">{s.num}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* 강사진 */
export function Teachers() {
  return (
    <section className="section section--tint" id="teachers">
      <div className="container">
        <div className="section__head reveal">
          <p className="eyebrow">Teachers</p>
          <h2>함께할 강사진</h2>
        </div>
        <div className="teacher-grid">
          {TEACHERS.map((t) => (
            <article className="teacher reveal" key={t.name}>
              <div className="teacher__avatar" style={{ "--c1": t.colors[0], "--c2": t.colors[1] }}>{t.avatar}</div>
              <h3>{t.name}</h3>
              <p className="teacher__role">{t.role}</p>
              <p>{t.bio}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 자주 묻는 질문 */
export function Faq() {
  return (
    <section className="section" id="faq">
      <div className="container container--narrow">
        <div className="section__head reveal">
          <p className="eyebrow">FAQ</p>
          <h2>자주 묻는 질문</h2>
        </div>
        <div className="faq reveal">
          {FAQS.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 바닥글 */
export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <a href="#top" className="logo">Speak<span>Up</span></a>
        <p>© 2026 SpeakUp English. 예시용 웹사이트입니다.</p>
      </div>
    </footer>
  );
}

/* 맨 위로 버튼 */
export function ToTop({ visible }) {
  return (
    <button
      className={`to-top${visible ? " is-visible" : ""}`}
      id="toTop"
      aria-label="맨 위로"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      ↑
    </button>
  );
}
