import { useEffect, useState } from "react";
import { Link } from "react-router";
import site from "../site.config.js";
import { SERVICES } from "../data/nav.js";

export default function Footer() {
  // 연도는 방문 시점 기준. 미리 생성한 HTML과 어긋나지 않게 마운트 후 채웁니다.
  const [year, setYear] = useState("");
  useEffect(() => setYear(String(new Date().getFullYear())), []);

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div>
            <div className="logo logo--light"><span className="logo__mark" aria-hidden="true">{site.name[0]}</span><span className="logo__text">{site.name}<small>{site.tagline}</small></span></div>
            <p className="footer__info">대표세무사 {site.ceo} · 사업자등록번호 {site.bizNo}<br />{site.address}<br />전화 {site.phone} · {site.email}</p>
          </div>
          <div>
            <h4>업무 분야</h4>
            <ul>{SERVICES.map(([f, l]) => <li key={f}><Link to={`/services/${f}`}>{l}</Link></li>)}</ul>
          </div>
          <div>
            <h4>학원 세무 정보</h4>
            <ul>
              <li><Link to="/calendar.html">세무 일정</Link></li>
              <li><Link to="/tools.html">계산기 · 자가진단</Link></li>
              <li><Link to="/insights/index.html">칼럼</Link></li>
              <li><Link to="/faq.html">자주 묻는 질문</Link></li>
            </ul>
          </div>
          <div>
            <h4>사무실</h4>
            <ul>
              <li><Link to="/about.html">사무실 소개</Link></li>
              <li><Link to="/fee.html">수수료 안내</Link></li>
              <li><Link to="/contact.html">상담 신청 · 오시는 길</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer__bottom">
          <p>이 사이트의 내용은 일반적인 안내이며, 개별 사안은 상담을 통해 확인하시기 바랍니다.</p>
          <p><Link to="/privacy.html">개인정보처리방침</Link> · © <span id="year">{year}</span> {site.name}</p>
        </div>
      </div>
    </footer>
  );
}
