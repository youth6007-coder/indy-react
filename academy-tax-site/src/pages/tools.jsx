import { Link } from "react-router";
import WithholdingCalculator from "../components/WithholdingCalculator.jsx";
import InstructorQuiz from "../components/InstructorQuiz.jsx";
import PrepChecklist from "../components/PrepChecklist.jsx";

export const meta = {
  path: "tools.html",
  nav: "tools",
  title: "계산기 · 자가진단",
  desc: "학원 원장님을 위한 무료 도구. 강사료 3.3% 원천징수 계산기, 강사 근로자 여부 자가진단, 사업장현황신고 준비물 체크리스트.",
  eyebrow: "바로 써 보는 도구",
  heroTitle: "계산기 · 자가진단",
  heroLead: "상담 전에 직접 확인해 보세요. 입력한 내용은 어디에도 전송되지 않습니다.",
  crumbs: "계산기 · 자가진단",
  heroExtra: (
    <>
      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "24px" }}>
        <a className="btn btn--sm" href="#calc-section">원천징수 계산기</a>
        <a className="btn btn--sm btn--ghost" href="#quiz-section">강사 근로자 자가진단</a>
        <a className="btn btn--sm btn--ghost" href="#prep-section">사업장현황신고 준비물</a>
      </div>
    </>
  ),
};

export default function Page() {
  return (
    <>
    <section className="section" id="calc-section">
      <div className="container tool">
        <div className="tool__copy reveal">
          <p className="eyebrow">도구 1 · 계산기</p>
          <h2>강사료 원천징수 계산기</h2>
          <p>
            프리랜서(사업소득) 강사에게 강사료를 줄 때는 소득세 3%와 지방소득세 0.3%(소득세의 10%)를 떼고 지급합니다. 뗀 세금은 다음 달 10일까지 신고 · 납부합니다.
          </p>
          <ul className="check-list">
            <li>
              <strong>세전 금액 기준</strong>
              : 약속한 강사료에서 세금을 뗀 실수령액을 계산합니다.
            </li>
            <li>
              <strong>실수령액 기준</strong>
              : “손에 300만 원”처럼 실수령액을 정했을 때 세전 금액을 거꾸로 계산합니다.
            </li>
          </ul>
          <p className="note">
            ※ 근로자에 해당하는 강사는 근로소득 간이세액표가 적용되므로 이 계산과 다릅니다.
            <br />
            근거: 소득세법 §129①3호, 지방세법 §103의13 (2026.11. 시행 기준)
          </p>
        </div>
        <WithholdingCalculator />
      </div>
    </section>
    <section className="section section--white" id="quiz-section">
      <div className="container tool">
        <div className="tool__copy reveal">
          <p className="eyebrow">도구 2 · 자가진단</p>
          <h2>우리 강사, 근로자일까?</h2>
          <p>국세청은 계약서 이름이 아니라 실제 근무 방식을 종합해서 근로소득인지 사업소득인지 판단합니다. 강사 한 분을 떠올리고 답해 보세요.</p>
          <p>‘예’가 많을수록 근로자로 볼 가능성이 커집니다. 근로자로 보면 원천세뿐 아니라 4대보험 · 퇴직금 문제도 함께 생깁니다.</p>
          <p className="note">※ 참고용 진단이며 법적 판단이 아닙니다. 판단 요소는 소득세과-0673(2011.8.2.) 등 국세청 해석을 바탕으로 정리했습니다.</p>
          <Link className="link-arrow" to="/services/payroll.html">강사 원천세 · 4대보험 업무 보기</Link>
        </div>
        <InstructorQuiz />
      </div>
    </section>
    <section className="section" id="prep-section">
      <div className="container tool">
        <div className="tool__copy reveal">
          <p className="eyebrow">도구 3 · 체크리스트</p>
          <h2>사업장현황신고 준비물</h2>
          <p>매년 2월 10일 사업장현황신고 전에 챙겨야 할 자료입니다. 체크한 내용은 이 브라우저에만 저장되어, 다음에 열어도 그대로 남아 있습니다.</p>
          <Link className="link-arrow" to="/services/business-report.html">사업장현황신고 업무 보기</Link>
        </div>
        <PrepChecklist />
      </div>
    </section>
    </>
  );
}
