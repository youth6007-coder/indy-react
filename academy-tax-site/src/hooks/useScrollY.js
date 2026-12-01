import { useEffect, useState } from "react";

// 현재 스크롤 위치. 서버 렌더링과 첫 렌더에서는 0이고, 마운트 후 실제 값으로 바뀝니다.
export default function useScrollY() {
  const [y, setY] = useState(0);
  useEffect(() => {
    const onScroll = () => setY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return y;
}
