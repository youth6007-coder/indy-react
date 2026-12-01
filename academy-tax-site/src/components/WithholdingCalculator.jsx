import { useState } from "react";

/* 강사료 원천징수 계산기 (vanilla js/calculator.js) */

const won = (n) => `${Math.max(0, Math.floor(n)).toLocaleString("ko-KR")}원`;

// 소득세 3%, 지방소득세는 소득세의 10%. 각각 10원 미만 절사
export const fromGross = (g) => {
  const tax = Math.floor((g * 0.03) / 10) * 10;
  const local = Math.floor((tax * 0.1) / 10) * 10;
  return { gross: g, tax, local, net: g - tax - local };
};

// 실수령액에서 세전 금액 역산
export const fromNet = (n) => {
  let g = Math.round(n / 0.967);
  let r = fromGross(g);
  while (r.net < n) { g += 1; r = fromGross(g); }
  while (g > 0 && fromGross(g - 1).net >= n) { g -= 1; r = fromGross(g); }
  return r;
};

export default function WithholdingCalculator() {
  const [mode, setMode] = useState("gross");
  const [amount, setAmount] = useState("");

  const v = Number(amount.replace(/[^\d]/g, "")) || 0;
  const r = mode === "gross" ? fromGross(v) : fromNet(v);

  const onAmount = (e) => {
    const digits = e.target.value.replace(/[^\d]/g, "").slice(0, 12);
    setAmount(digits ? Number(digits).toLocaleString("ko-KR") : "");
  };

  return (
    <form className="card reveal" id="calcForm" onSubmit={(e) => e.preventDefault()}>
      <div className="toggle" role="radiogroup" aria-label="계산 기준">
        <label><input type="radio" name="mode" value="gross" checked={mode === "gross"} onChange={() => setMode("gross")} /> <span>세전 금액 기준</span></label>
        {" "}
        <label><input type="radio" name="mode" value="net" checked={mode === "net"} onChange={() => setMode("net")} /> <span>실수령액 기준</span></label>
      </div>
      <label className="field">
        <span id="amountLabel">{mode === "gross" ? "세전 강사료 (원)" : "강사 실수령액 (원)"}</span>
        {" "}
        <input type="text" inputMode="numeric" id="amount" placeholder="예: 3,000,000" autoComplete="off" value={amount} onChange={onAmount} />
      </label>
      <dl className="result">
        <div><dt>세전 지급액</dt><dd id="rGross">{won(r.gross)}</dd></div>
        <div><dt>소득세 (3%)</dt><dd id="rTax">{won(r.tax)}</dd></div>
        <div><dt>지방소득세 (0.3%)</dt><dd id="rLocal">{won(r.local)}</dd></div>
        <div className="result__total"><dt>강사 실수령액</dt><dd id="rNet">{won(r.net)}</dd></div>
      </dl>
      <p className="note">세액은 10원 미만을 절사한 단순 계산입니다.</p>
    </form>
  );
}
