import { Link } from "react-router";
import site, { tel } from "../site.config.js";
import ContactForm from "../components/ContactForm.jsx";

export const meta = {
  path: "contact.html",
  nav: "contact",
  title: "상담 신청",
  desc: "학원 세무 무료 상담 신청. 영업일 기준 1일 안에 세무사가 직접 연락드립니다. 전화·화상·방문 상담 가능.",
  cta: "no",
  fab: "no",
  eyebrow: "상담 신청",
  heroTitle: "첫 상담은 무료입니다",
  heroLead: "남겨 주시면 영업일 기준 1일 안에 세무사가 직접 연락드립니다.",
  crumbs: "상담 신청",
};

export default function Page() {
  return (
    <>
    <section className="section" id="contact">
      <div className="container contact__inner">
        <ContactForm />
        <div className="reveal">
          <div className="card" style={{ marginBottom: "22px" }}>
            <h3>연락처</h3>
            <ul className="info-list">
              <li>
                <strong>전화</strong>
                <a href={`tel:` + tel}>{site.phone}</a>
              </li>
              <li>
                <strong>이메일</strong>
                <a href={`mailto:` + site.email}>{site.email}</a>
              </li>
              <li>
                <strong>주소</strong>
                <span>{site.address}</span>
              </li>
              <li>
                <strong>상담 시간</strong>
                <span>{site.hours}</span>
              </li>
            </ul>
            <Link className="link-arrow" to="/about.html#location" style={{ marginTop: "10px" }}>오시는 길 · 지도</Link>
          </div>
          <div className="card card--cream">
            <h3>상담 전에 준비하면 좋은 것</h3>
            <ul className="check-list">
              <li>최근 종합소득세 · 사업장현황신고 신고서</li>
              <li>대략적인 월 매출과 결제수단 비율</li>
              <li>강사 · 직원 수와 지급 방식 (3.3% / 근로자)</li>
              <li>임대차계약서 (개원 상담 시)</li>
            </ul>
            <p className="note">준비가 안 되어도 괜찮습니다. 상담하면서 필요한 것을 알려 드립니다.</p>
          </div>
        </div>
      </div>
    </section>
    <section className="section section--white">
      <div className="container">
        <div className="section__head reveal">
          <p className="eyebrow">상담 이후</p>
          <h2>신청하시면 이렇게 진행됩니다</h2>
        </div>
        <ol className="steps">
          <li className="step reveal">
            <span className="step__no">1</span>
            <h3>연락</h3>
            <p>영업일 1일 안에 세무사가 직접 전화드립니다.</p>
          </li>
          <li className="step reveal">
            <span className="step__no">2</span>
            <h3>현황 진단</h3>
            <p>신고 내역과 매출 · 인건비 구조를 함께 봅니다.</p>
          </li>
          <li className="step reveal">
            <span className="step__no">3</span>
            <h3>제안서</h3>
            <p>업무 범위 · 수수료 · 일정을 문서로 드립니다.</p>
          </li>
          <li className="step reveal">
            <span className="step__no">4</span>
            <h3>시작</h3>
            <p>수임 동의와 자료 연동 후 바로 관리를 시작합니다.</p>
          </li>
        </ol>
      </div>
    </section>
    </>
  );
}
