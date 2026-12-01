import { useEffect, useRef, useState } from "react";
import { REVIEWS } from "../data/content.js";

/* 후기 슬라이더 — 5초마다 자동으로 넘기고, 직접 넘기면 타이머를 처음부터 다시 셉니다. */
export default function ReviewSlider() {
  const [index, setIndex] = useState(0);
  const [restartKey, setRestartKey] = useState(0);
  const startX = useRef(null);
  const n = REVIEWS.length;

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % n), 5000);
    return () => clearInterval(timer);
  }, [restartKey, n]);

  // 이동 후 자동 넘김 타이머를 다시 시작. 연속 클릭에도 맞도록 함수형 갱신을 씁니다.
  const move = (fn) => {
    setIndex((cur) => ((fn(cur) % n) + n) % n);
    setRestartKey((k) => k + 1);
  };
  const go = (i) => move(() => i);
  const step = (d) => move((cur) => cur + d);

  return (
    <section className="section" id="reviews">
      <div className="container">
        <div className="section__head reveal">
          <p className="eyebrow">Reviews</p>
          <h2>수강생 후기</h2>
        </div>
        <div className="slider reveal">
          <button className="slider__btn slider__btn--prev" id="prevReview" aria-label="이전 후기" onClick={() => step(-1)}>‹</button>
          <div className="slider__viewport">
            <div
              className="slider__track"
              id="reviewTrack"
              style={{ transform: `translateX(-${index * 100}%)` }}
              onTouchStart={(e) => (startX.current = e.touches[0].clientX)}
              onTouchEnd={(e) => {
                if (startX.current === null) return;
                const dx = e.changedTouches[0].clientX - startX.current;
                if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
                startX.current = null;
              }}
            >
              {REVIEWS.map((r) => (
                <blockquote className="review" key={r.by}>
                  <p className="review__stars">{r.stars}</p>
                  <p>{r.text}</p>
                  <footer>{r.by}</footer>
                </blockquote>
              ))}
            </div>
          </div>
          <button className="slider__btn slider__btn--next" id="nextReview" aria-label="다음 후기" onClick={() => step(1)}>›</button>
          <div className="slider__dots" id="reviewDots">
            {REVIEWS.map((r, i) => (
              <button key={r.by} aria-label={`${i + 1}번째 후기`} className={i === index ? "is-active" : undefined} onClick={() => go(i)}></button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
