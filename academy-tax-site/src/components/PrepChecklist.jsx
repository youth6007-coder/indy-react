import { useEffect, useState } from "react";

/* 사업장현황신고 준비물 체크리스트 — 브라우저에 저장 (vanilla js/checklist.js 뒷부분)
   저장 키는 vanilla와 같아서 기존에 체크해 둔 내용이 그대로 이어집니다. */

const KEY = "baeum-prep-v1";

const ITEMS = [
  ["card", "카드 매출 내역", "카드사 · 결제대행(PG)사 연간 매출"],
  ["cashreceipt", "현금영수증 발급 내역", "홈택스에서 조회 가능"],
  ["bank", "수강료 입금 계좌 거래내역", "1월 1일 ~ 12월 31일"],
  ["cash", "현금 수강료 기록", "현금영수증을 발급하지 않은 현금 포함"],
  ["refund", "환불 내역", "중도 퇴원 · 수강 취소"],
  ["invoice", "받은 계산서 · 세금계산서", "교재 · 인테리어 · 임차료 등"],
  ["rent", "임대차계약서", "보증금 · 월세 · 관리비"],
  ["payroll", "연간 인건비 총액", "근로자 급여 + 강사료"],
  ["taxable", "과세 매출 여부 확인", "교구 · 문구 등 수업료 외 판매가 있었는지"],
];

export default function PrepChecklist() {
  const [done, setDone] = useState([]);
  const [loaded, setLoaded] = useState(false);

  // 저장된 체크 불러오기 (브라우저에서만)
  useEffect(() => {
    let saved = [];
    try { saved = JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (_) { saved = []; }
    setDone(Array.isArray(saved) ? saved : []);
    setLoaded(true);
  }, []);

  // 바뀔 때마다 저장
  useEffect(() => {
    if (!loaded) return;
    try { localStorage.setItem(KEY, JSON.stringify(ITEMS.map(([v]) => v).filter((v) => done.includes(v)))); } catch (_) { /* 저장 불가 환경 */ }
  }, [done, loaded]);

  const toggle = (v) => setDone((d) => (d.includes(v) ? d.filter((x) => x !== v) : [...d, v]));
  const count = ITEMS.filter(([v]) => done.includes(v)).length;

  return (
    <div className="card reveal">
      <p className="progress-text" id="prepProgress" aria-live="polite">{loaded ? `${count} / ${ITEMS.length} 준비 완료` : ""}</p>
      <ul className="prep-list" id="prepList">
        {ITEMS.map(([v, label, sub]) => (
          <li key={v}><label><input type="checkbox" value={v} checked={done.includes(v)} onChange={() => toggle(v)} /><span>{label}<small>{sub}</small></span></label></li>
        ))}
      </ul>
      <button type="button" className="btn btn--line btn--sm" id="prepReset" style={{ marginTop: "16px" }} onClick={() => setDone([])}>모두 지우기</button>
    </div>
  );
}
