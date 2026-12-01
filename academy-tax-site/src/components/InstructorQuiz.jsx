import { useState } from "react";

/* 강사 근로자 여부 자가진단 (vanilla js/checklist.js 앞부분) */

const QUESTIONS = [
  "출근 · 퇴근 시간이 학원에서 정해져 있나요?",
  "배정된 수업을 강사가 거절하기 어렵나요?",
  "수업 내용 · 진도 · 교재를 학원이 구체적으로 정해 주나요?",
  "강의 외에 상담 · 관리 · 회의 같은 업무도 해야 하나요?",
  "학원 복무규정(지각 · 결근 시 불이익 등)을 따라야 하나요?",
  "수업 시수와 관계없이 매달 정해진 금액을 받나요?",
  "다른 학원에서 강의하는 것이 사실상 금지되어 있나요?",
];

const LEVELS = [
  { max: 1, title: "사업소득(프리랜서)으로 볼 여지가 큰 편입니다", text: "다만 계약서와 실제 근무 방식이 일치하는지는 확인해 두세요." },
  { max: 3, title: "판단이 애매한 구간입니다", text: "근로자로 볼 만한 요소가 섞여 있습니다. 계약 형태와 근무 방식을 함께 검토하는 것이 안전합니다." },
  { max: Infinity, title: "근로자로 볼 가능성이 높습니다", text: "3.3% 원천징수로 처리 중이라면 원천세·4대보험·퇴직금 리스크가 있을 수 있습니다. 상담을 권합니다." },
];

export default function InstructorQuiz() {
  const [answers, setAnswers] = useState({}); // { q1: "y", q2: "n", ... }
  const total = QUESTIONS.length;
  const answered = Object.keys(answers).length;
  const yes = Object.values(answers).filter((v) => v === "y").length;

  let title, text;
  if (answered < total) {
    title = `${answered} / ${total}문항 답변`;
    text = "모든 문항에 답하면 결과가 나옵니다.";
  } else {
    const lv = LEVELS.find((l) => yes <= l.max);
    title = `‘예’ ${yes}개 — ${lv.title}`;
    text = lv.text;
  }

  const set = (name, value) => setAnswers((a) => ({ ...a, [name]: value }));

  return (
    <div className="card quiz reveal" id="quiz">
      <ol>
        {QUESTIONS.map((q, i) => {
          const name = `q${i + 1}`;
          return (
            <li key={name}>
              <span className="q">{q}</span>
              <div className="yn chips">
                <label><input type="radio" name={name} value="y" checked={answers[name] === "y"} onChange={() => set(name, "y")} /><span>예</span></label>
                <label><input type="radio" name={name} value="n" checked={answers[name] === "n"} onChange={() => set(name, "n")} /><span>아니요</span></label>
              </div>
            </li>
          );
        })}
      </ol>
      <div className="quiz__result" id="quizResult" aria-live="polite">
        <strong>{title}</strong>
        <div className="meter"><i id="quizMeter" style={{ width: `${(yes / total) * 100}%` }}></i></div>
        <p className="muted" style={{ margin: "0" }}>{text}</p>
      </div>
    </div>
  );
}
