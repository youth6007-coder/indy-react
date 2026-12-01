import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import TAX_SCHEDULE from "../data/scheduleData.js";

// 일정 한 줄 (vanilla calendar.js의 itemHTML)
export function ScheduleItem({ it, detailed }) {
  return (
    <li>
      <span className="date">{it.date}</span>
      <span className="task">
        <strong>{it.title}{it.key && <em className="badge">중요</em>}</strong>
        <span>{it.desc}</span>
        {detailed && it.prep && (
          <details><summary>준비할 자료</summary><ul>{it.prep.map((p) => <li key={p}>{p}</li>)}</ul></details>
        )}
        {detailed && it.link && <Link className="more" to={it.link}>관련 업무 보기 →</Link>}
      </span>
    </li>
  );
}

const MONTHS = Array.from({ length: 12 }, (_, i) => i + 1);

// 세무 일정 페이지: 월 탭 + 그 달의 일정. 주소의 #3월 같은 값으로 시작 월을 정합니다.
// 이번 달은 방문 시점 기준이라 마운트 후에 그립니다. (vanilla도 JS로 채움)
export default function TaxCalendar() {
  const { hash } = useLocation();
  const navigate = useNavigate();
  const [nowMonth, setNowMonth] = useState(null);
  const [month, setMonth] = useState(null);
  const monthsRef = useRef(null);

  const select = (m) => {
    setMonth(m);
    navigate({ hash: `${m}월` }, { replace: true, preventScrollReset: true });
  };

  useEffect(() => {
    const now = new Date().getMonth() + 1;
    setNowMonth(now);
    const fromHash = parseInt(decodeURIComponent(hash.slice(1)), 10);
    select(fromHash >= 1 && fromHash <= 12 ? fromHash : now);
    // 처음 한 번만 주소를 읽습니다.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onKeyDown = (e) => {
    if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
    const cur = Number(document.activeElement.dataset.m) || nowMonth;
    const next = e.key === "ArrowRight" ? (cur % 12) + 1 : ((cur + 10) % 12) + 1;
    select(next);
    monthsRef.current.querySelector(`[data-m="${next}"]`).focus();
  };

  const items = month ? [...TAX_SCHEDULE.byMonth[month], ...TAX_SCHEDULE.everyMonth] : [];

  return (
    <>
      <div className="months reveal" role="tablist" aria-label="월 선택" id="months" ref={monthsRef} onKeyDown={onKeyDown}>
        {nowMonth && MONTHS.map((m) => {
          const cls = ["month-btn"];
          if (TAX_SCHEDULE.byMonth[m].some((i) => i.key)) cls.push("has-key");
          if (m === nowMonth) cls.push("now");
          if (m === month) cls.push("active");
          return (
            <button
              key={m}
              type="button"
              className={cls.join(" ")}
              data-m={m}
              role="tab"
              aria-controls="monthPanel"
              aria-selected={m === month}
              tabIndex={m === month ? 0 : -1}
              title={m === nowMonth ? "이번 달" : undefined}
              onClick={() => select(m)}
            >{m}월</button>
          );
        })}
      </div>
      <div className="month-panel reveal" id="monthPanel" role="tabpanel" aria-live="polite">
        {month && (
          <>
            <h3>{month}월 학원 세무 일정</h3>
            <ul className="sched">{items.map((it) => <ScheduleItem key={it.date + it.title} it={it} detailed />)}</ul>
          </>
        )}
      </div>
    </>
  );
}

// 홈 미리보기: 이번 달 주요 일정 + 매월 원천세
export function ThisMonthPreview() {
  const [nowMonth, setNowMonth] = useState(null);
  useEffect(() => setNowMonth(new Date().getMonth() + 1), []);
  const items = nowMonth ? [...TAX_SCHEDULE.byMonth[nowMonth], TAX_SCHEDULE.everyMonth[0]] : [];
  return (
    <div className="month-panel month-panel--compact reveal" id="thisMonth" aria-live="polite">
      {nowMonth && (
        <>
          <h3>{nowMonth}월에 챙길 일</h3>
          <ul className="sched">{items.map((it) => <ScheduleItem key={it.date + it.title} it={it} detailed={false} />)}</ul>
        </>
      )}
    </div>
  );
}
