import { useEffect } from "react";

/* 스크롤 등장 애니메이션 — 원본과 같이 문서 안의 .reveal 순서대로 4개씩 80ms 간격 지연 */
export function useReveal() {
  useEffect(() => {
    const els = [...document.querySelectorAll(".reveal")];
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el, i) => {
      el.style.transitionDelay = `${(i % 4) * 80}ms`;
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
}
