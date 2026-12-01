import { Link } from "react-router";
import site, { tel } from "../site.config.js";

export default function CtaBand() {
  return (
    <section className="cta-band">
      <div className="container cta-band__inner">
        <div>
          <h2>우리 학원 상황, 한 번 점검받아 보세요</h2>
          <p>첫 상담은 무료입니다. 세무사가 직접 연락드립니다.</p>
        </div>
        <div className="cta-band__btns">
          <Link to="/contact.html" className="btn">상담 신청</Link>
          {" "}
          <a href={`tel:${tel}`} className="btn btn--ghost">{site.phone}</a>
        </div>
      </div>
    </section>
  );
}
