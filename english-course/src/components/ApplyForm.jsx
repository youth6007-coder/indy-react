import { useRef, useState } from "react";
import { COURSES } from "../data/courses.js";

const validators = {
  name: (v) => (v.trim().length >= 2 ? "" : "이름을 2자 이상 입력해주세요."),
  phone: (v) => (/^01[016789]-?\d{3,4}-?\d{4}$/.test(v.trim()) ? "" : "휴대폰 번호 형식을 확인해주세요."),
  course: (v) => (v ? "" : "관심 강의를 선택해주세요."),
};

// 전화번호 자동 하이픈
const formatPhone = (value) => {
  const d = value.replace(/\D/g, "").slice(0, 11);
  return d.length < 4 ? d : d.length < 8 ? `${d.slice(0, 3)}-${d.slice(3)}` : `${d.slice(0, 3)}-${d.slice(3, d.length - 4)}-${d.slice(-4)}`;
};

/* 무료 상담 신청 양식. 관심 강의(course)와 요금제(plan)는 모달·수강료 영역에서도 바꾸므로 App이 관리합니다. */
export default function ApplyForm({ course, setCourse, plan, setPlan }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState({ name: "", phone: "", course: "" });
  const [agreeInvalid, setAgreeInvalid] = useState(false);
  const [success, setSuccess] = useState("");
  const refs = { name: useRef(null), phone: useRef(null), course: useRef(null), agree: useRef(null) };

  const validate = (field, value) => {
    const msg = validators[field](value);
    setErrors((e) => ({ ...e, [field]: msg }));
    return !msg;
  };

  // 오류 표시 중인 칸만 입력할 때마다 다시 검사 (원본: input 이벤트)
  const revalidateIfInvalid = (field, value) => {
    if (errors[field]) validate(field, value);
  };

  function onSubmit(e) {
    e.preventDefault();
    setSuccess("");

    const values = { name, phone, course };
    const results = Object.keys(validators).map((n) => [n, validate(n, values[n])]);
    setAgreeInvalid(!agree);

    const firstInvalid = results.find(([, ok]) => !ok)?.[0] ?? (!agree ? "agree" : null);
    if (firstInvalid) {
      refs[firstInvalid].current.focus();
      return;
    }

    const picked = COURSES.find((c) => c.id === course);
    // 실제 서비스에서는 여기서 서버로 전송합니다.
    setSuccess(`${name.trim()}님, '${picked.title}' 상담 신청이 접수되었습니다. 곧 연락드릴게요! 🎉`);
    setName("");
    setPhone("");
    setCourse("");
    setPlan("Standard");
    setMessage("");
    setAgree(false);
  }

  const cls = (field) => (errors[field] ? "is-invalid" : undefined);

  return (
    <section className="section section--cta" id="apply">
      <div className="container container--narrow">
        <div className="section__head reveal">
          <p className="eyebrow">Free consultation</p>
          <h2>무료 상담 신청</h2>
          <p>남겨주시면 하루 안에 연락드려 레벨 진단 일정을 잡아드립니다.</p>
        </div>
        <form className="form reveal" id="applyForm" noValidate onSubmit={onSubmit}>
          <div className="form__row">
            <label htmlFor="name">이름</label>
            <input
              ref={refs.name} id="name" name="name" type="text" placeholder="홍길동" required className={cls("name")}
              value={name}
              onChange={(e) => { setName(e.target.value); revalidateIfInvalid("name", e.target.value); }}
              onBlur={(e) => validate("name", e.target.value)}
            />
            <p className="form__error">{errors.name}</p>
          </div>
          <div className="form__row">
            <label htmlFor="phone">연락처</label>
            <input
              ref={refs.phone} id="phone" name="phone" type="tel" placeholder="010-1234-5678" required className={cls("phone")}
              value={phone}
              onChange={(e) => {
                // 원본 순서 그대로: 입력값으로 먼저 재검사한 뒤 하이픈 형식으로 바꿉니다.
                revalidateIfInvalid("phone", e.target.value);
                setPhone(formatPhone(e.target.value));
              }}
              onBlur={(e) => validate("phone", e.target.value)}
            />
            <p className="form__error">{errors.phone}</p>
          </div>
          <div className="form__row">
            <label htmlFor="course">관심 강의</label>
            <select
              ref={refs.course} id="course" name="course" required className={cls("course")}
              value={course}
              onChange={(e) => { setCourse(e.target.value); revalidateIfInvalid("course", e.target.value); }}
              onBlur={(e) => validate("course", e.target.value)}
            >
              <option value="">선택해주세요</option>
              {COURSES.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
            </select>
            <p className="form__error">{errors.course}</p>
          </div>
          <div className="form__row">
            <label htmlFor="plan">희망 요금제</label>
            <select id="plan" name="plan" value={plan} onChange={(e) => setPlan(e.target.value)}>
              <option>Basic</option>
              <option>Standard</option>
              <option>Premium</option>
            </select>
          </div>
          <div className="form__row form__row--full">
            <label htmlFor="message">하고 싶은 말 (선택)</label>
            <textarea id="message" name="message" rows="3" placeholder="영어를 배우려는 목적, 희망 시간대 등을 적어주세요." value={message} onChange={(e) => setMessage(e.target.value)}></textarea>
          </div>
          <label className={`form__check${agreeInvalid ? " is-invalid" : ""}`}>
            <input ref={refs.agree} type="checkbox" id="agree" required checked={agree} onChange={(e) => setAgree(e.target.checked)} /> 개인정보 수집·이용에 동의합니다.
          </label>
          <button type="submit" className="btn btn--block">상담 신청하기</button>
          <p className="form__success" id="formSuccess" role="status" aria-live="polite">{success}</p>
        </form>
      </div>
    </section>
  );
}
