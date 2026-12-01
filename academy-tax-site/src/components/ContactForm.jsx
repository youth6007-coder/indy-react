import { Fragment, useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router";

/* 상담 신청 양식 (vanilla js/contact-form.js) */

const TOPICS = [
  ["개원", "개원 상담"],
  ["기장", "기장 대행"],
  ["사업장현황신고", "사업장현황신고"],
  ["종합소득세", "종합소득세"],
  ["원천세", "강사 원천세 · 4대보험"],
  ["법인전환", "법인전환 · 확장"],
];

// 전화번호 자동 하이픈 (02 지역번호 처리 포함)
export const formatPhone = (value) => {
  const d = value.replace(/\D/g, "").slice(0, 11);
  return d.length < 4 ? d
    : d.length < 8 ? `${d.slice(0, 3)}-${d.slice(3)}`
    : d.startsWith("02") ? `${d.slice(0, 2)}-${d.slice(2, d.length - 4)}-${d.slice(-4)}`
    : `${d.slice(0, 3)}-${d.slice(3, d.length - 4)}-${d.slice(-4)}`;
};

export default function ContactForm() {
  const [searchParams] = useSearchParams();
  const [phone, setPhone] = useState("");
  const [topics, setTopics] = useState([]);
  const [errors, setErrors] = useState({ name: "", phone: "", agree: "" });
  const [done, setDone] = useState(false);
  const formRef = useRef(null);
  const doneRef = useRef(null);

  // 다른 페이지에서 ?topic=법인전환 처럼 넘어오면 해당 관심 업무를 미리 체크
  useEffect(() => {
    const topic = searchParams.get("topic");
    if (topic && TOPICS.some(([v]) => v === topic)) setTopics((t) => (t.includes(topic) ? t : [...t, topic]));
  }, [searchParams]);

  useEffect(() => { if (done) doneRef.current.focus(); }, [done]);

  const toggleTopic = (v) => setTopics((t) => (t.includes(v) ? t.filter((x) => x !== v) : [...t, v]));

  const onSubmit = (e) => {
    e.preventDefault();
    const form = formRef.current;
    const next = {
      name: form.name.value.trim() ? "" : "성함을 입력해 주세요.",
      phone: phone.replace(/\D/g, "").length < 9 ? "연락 가능한 번호를 입력해 주세요." : "",
      agree: form.agree.checked ? "" : "개인정보 수집·이용에 동의해 주세요.",
    };
    setErrors(next);

    if (next.name || next.phone || next.agree) {
      (next.name ? form.name : next.phone ? form.phone : form.agree).focus();
      return;
    }

    const data = {
      name: form.name.value.trim(),
      phone,
      type: form.type.value,
      staff: form.staff.value,
      method: form.method.value,
      topics: TOPICS.map(([v]) => v).filter((v) => topics.includes(v)),
      message: form.message.value.trim(),
    };
    // TODO: 실제 운영 시 이메일 발송 서비스(Formspree 등)나 서버 API로 data를 전송하세요.
    console.log("상담 신청", data);

    form.reset();
    setPhone("");
    setTopics([]);
    setDone(true);
  };

  const field = (key) => `field${errors[key] ? " invalid" : ""}`;

  return (
    <form className="card form reveal" id="contactForm" noValidate ref={formRef} onSubmit={onSubmit}>
      <div className="form__row">
        <label className={field("name")}>
          <span>
            성함{" "}
            <b aria-hidden="true">*</b>
          </span>
          {" "}
          <input type="text" name="name" required autoComplete="name" />
          {" "}
          <small className="err">{errors.name}</small>
        </label>
        {" "}
        <label className={field("phone")}>
          <span>
            연락처{" "}
            <b aria-hidden="true">*</b>
          </span>
          {" "}
          <input type="tel" name="phone" required placeholder="010-0000-0000" autoComplete="tel" value={phone} onChange={(e) => setPhone(formatPhone(e.target.value))} />
          {" "}
          <small className="err">{errors.phone}</small>
        </label>
      </div>
      <div className="form__row">
        <label className="field">
          <span>사업 형태</span>
          <select name="type">
            <option>입시 · 보습 학원</option>
            <option>예체능 학원</option>
            <option>어학원</option>
            <option>직업기술 학원</option>
            <option>교습소</option>
            <option>공부방 (개인과외교습자)</option>
            <option>개원 예정</option>
            <option>기타</option>
          </select>
        </label>
        {" "}
        <label className="field">
          <span>강사 · 직원 수</span>
          <select name="staff">
            <option>없음 (원장 단독)</option>
            <option>1–3명</option>
            <option>4–10명</option>
            <option>11명 이상</option>
          </select>
        </label>
      </div>
      <fieldset className="field chips">
        <legend>관심 업무 (복수 선택)</legend>
        {TOPICS.map(([v, label], i) => (
          <Fragment key={v}>
            {i > 0 && " "}
            <label>
              <input type="checkbox" name="topic" value={v} checked={topics.includes(v)} onChange={() => toggleTopic(v)} />
              <span>{label}</span>
            </label>
          </Fragment>
        ))}
      </fieldset>
      <label className="field">
        <span>희망 상담 방식</span>
        <select name="method">
          <option>전화 상담</option>
          <option>화상 상담</option>
          <option>방문 상담</option>
        </select>
      </label>
      {" "}
      <label className="field">
        <span>문의 내용</span>
        <textarea name="message" rows="5" placeholder="현재 상황이나 궁금한 점을 적어 주세요. 예: 강사 5명, 모두 3.3%로 처리 중인데 괜찮은지 궁금합니다."></textarea>
      </label>
      {" "}
      <label className="agree">
        <input type="checkbox" name="agree" required />
        {" "}
        <span>
          상담을 위한 개인정보 수집 · 이용에 동의합니다. (성함, 연락처 / 상담 종료 후 파기){" "}
          <a href="/privacy.html" target="_blank" rel="noopener">자세히</a>
        </span>
      </label>
      {" "}
      <small className="err" id="agreeErr">{errors.agree}</small>
      {" "}
      <button type="submit" className="btn btn--block">상담 신청하기</button>
      <p className="form__done" id="formDone" tabIndex="-1" hidden={!done} ref={doneRef}>신청이 접수되었습니다. 곧 연락드리겠습니다.</p>
    </form>
  );
}
