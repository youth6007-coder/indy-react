import { Link } from "react-router";

export const meta = {
  path: "insights/index.html",
  nav: "insights",
  title: "칼럼",
  desc: "학원 원장님을 위한 세무 칼럼. 사업장현황신고, 강사 인건비, 학원 감면·공제까지 실무에서 자주 생기는 문제를 정리합니다.",
  eyebrow: "칼럼",
  heroTitle: "학원 원장님을 위한 세무 이야기",
  heroLead: "상담에서 자주 받는 질문을 글로 정리했습니다. 글마다 근거 조문과 해석례를 함께 적어 둡니다.",
  crumbs: "칼럼",
};

export default function Page() {
  return (
    <>
    <section className="section">
      <div className="container">
        <div className="grid grid--3">
          <Link className="card post-card reveal" to="/insights/business-report-mistakes.html">
            <span className="tag">사업장현황신고</span>
            <h3>사업장현황신고, 원장님들이 자주 하는 실수 5가지</h3>
            <p>학원은 이 신고에 가산세가 없습니다. 그런데도 정확히 해야 하는 이유와, 매년 반복되는 실수를 정리했습니다.</p>
            <time dateTime="2026-11">2026년 11월</time>
          </Link>
          {" "}
          <Link className="card post-card reveal" to="/insights/instructor-income-type.html">
            <span className="tag">인건비</span>
            <h3>프리랜서 강사, 3.3%로 처리해도 괜찮을까</h3>
            <p>계약서보다 실제 근무 방식이 기준입니다. 국세청이 보는 판단 요소와 학원에서 점검할 것.</p>
            <time dateTime="2026-11">2026년 11월</time>
          </Link>
          {" "}
          <Link className="card post-card reveal" to="/insights/academy-tax-credits.html">
            <span className="tag">절세</span>
            <h3>입시학원도 세금 감면을 받을 수 있을까</h3>
            <p>중소기업 감면은 안 되지만 고용 세액공제는 됩니다. 학원이 받을 수 있는 것과 없는 것을 나눠 봅니다.</p>
            <time dateTime="2026-11">2026년 11월</time>
          </Link>
        </div>
        <p className="note" style={{ textAlign: "center", marginTop: "36px" }}>
          새 글은 계속 추가됩니다. 다루었으면 하는 주제가 있다면{" "}
          <Link className="link-arrow" to="/contact.html">알려 주세요</Link>
        </p>
      </div>
    </section>
    </>
  );
}
