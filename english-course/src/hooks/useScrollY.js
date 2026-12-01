import { useEffect, useState } from "react";

/* 현재 스크롤 위치. 서버 렌더와 첫 하이드레이션은 0으로 시작하고 마운트 후 실제 값으로 맞춥니다. */
export function useScrollY() {
  const [y, setY] = useState(0);
  useEffect(() => {
    const onScroll = () => setY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return y;
}
