import { useEffect, useRef, useState } from "react";
import { HERO_STATS, TYPED_WORDS } from "../data/content.js";

/* 타이핑 문구 — 첫 단어로 시작해 2.5초 뒤부터 지우고 쓰기를 반복 */
function Typed() {
  const [text, setText] = useState(TYPED_WORDS[0]);

  useEffect(() => {
    let w = 0;
    let c = TYPED_WORDS[0].length;
    let deleting = true;
    let timer;

    function tick() {
      const word = TYPED_WORDS[w];
      c += deleting ? -1 : 1;
      setText(word.slice(0, c));

      let delay = deleting ? 70 : 140;
      if (!deleting && c === word.length) {
        deleting = true;
        delay = 2000;
      } else if (deleting && c === 0) {
        deleting = false;
        w = (w + 1) % TYPED_WORDS.length;
        delay = 300;
      }
      timer = setTimeout(tick, delay);
    }
    timer = setTimeout(tick, 2500);
    return () => clearTimeout(timer);
  }, []);

  return <span className="highlight" id="typed">{text}</span>;
}

/* 숫자 카운트업 — 60% 이상 보이면 1.5초 동안 0에서 목표값까지 */
function CountUp({ count, suffix = "" }) {
  const ref = useRef(null);
  const [text, setText] = useState("0");

  useEffect(() => {
    let raf;
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const start = performance.now();
          const duration = 1500;
          const step = (now) => {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setText(Math.round(count * eased).toLocaleString("ko-KR") + suffix);
            if (p < 1) raf = requestAnimationFrame(step);
          };
          raf = requestAnimationFrame(step);
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.6 }
    );
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [count, suffix]);

  return (
    <strong ref={ref} data-count={count} data-suffix={suffix || undefined}>
      {text}
    </strong>
  );
}

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero__inner">
        <div className="hero__text reveal">
          <p className="eyebrow">2027 봄학기 모집 중</p>
          <h1>읽고 듣기만 하던 영어,<br />이제 <Typed /></h1>
          <p className="hero__desc">원어민·한국인 강사가 함께하는 수준별 소그룹 강의.<br />하루 30분, 12주 안에 입이 트이는 경험을 만듭니다.</p>
          <div className="hero__actions">
            <a href="#courses" className="btn">강의 둘러보기</a>
            <a href="#level-test" className="btn btn--ghost">3분 레벨 테스트</a>
          </div>
          <ul className="hero__stats">
            {HERO_STATS.map((s) => (
              <li key={s.label}><CountUp count={s.count} suffix={s.suffix} /><span>{s.label}</span></li>
            ))}
          </ul>
        </div>
        <div className="hero__visual reveal" aria-hidden="true">
          <div className="bubble bubble--1">How was your weekend?</div>
          <div className="bubble bubble--2">It was great! I went hiking 🏔️</div>
          <div className="bubble bubble--3">Nice! Where did you go?</div>
          <div className="hero__card">
            <p className="hero__card-label">오늘의 표현</p>
            <p className="hero__card-en">"I'm on the fence."</p>
            <p className="hero__card-ko">아직 결정을 못 했어요.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
