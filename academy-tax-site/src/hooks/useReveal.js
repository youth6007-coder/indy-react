import { useEffect } from "react";

// 등장 애니메이션 (vanilla common.js): 화면에 들어온 .reveal 요소에 .in을 붙입니다.
// 페이지가 바뀔 때마다(key) 새 페이지의 요소를 다시 관찰합니다.
export default function useReveal(key) {
  useEffect(() => {
    const items = document.querySelectorAll(".reveal:not(.in)");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { threshold: 0.1 });
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [key]);
}
