import { useEffect, useRef, useState } from "react";
import { COURSES } from "../data/courses.js";
import { QUIZ, RESULTS } from "../data/quiz.js";

/* 3분 레벨 테스트 — 답을 고르면 정답·오답 표시 후 0.9초 뒤 다음 문제 */
export default function LevelTest({ onDetail }) {
  const [qIndex, setQIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState(null);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const done = qIndex >= QUIZ.length;
  const barWidth = done ? "100%" : `${(qIndex / QUIZ.length) * 100}%`;

  function choose(i) {
    if (picked !== null) return;
    setPicked(i);
    if (i === QUIZ[qIndex].answer) setScore((s) => s + 1);
    timer.current = setTimeout(() => {
      setPicked(null);
      setQIndex((q) => q + 1);
    }, 900);
  }

  function retry() {
    setQIndex(0);
    setScore(0);
    setPicked(null);
  }

  let body;
  if (!done) {
    const item = QUIZ[qIndex];
    body = (
      <>
        <p className="quiz__count">{qIndex + 1} / {QUIZ.length}</p>
        <p className="quiz__q">{item.q}</p>
        <div className="quiz__options">
          {item.options.map((o, i) => {
            let cls = "quiz__option";
            if (picked !== null && i === item.answer) cls += " is-correct";
            else if (picked === i) cls += " is-wrong";
            return (
              <button key={`${qIndex}-${i}`} className={cls} data-i={i} disabled={picked !== null} onClick={() => choose(i)}>
                {o}
              </button>
            );
          })}
        </div>
      </>
    );
  } else {
    const result = [...RESULTS].reverse().find((r) => score >= r.min);
    const course = COURSES.find((c) => c.id === result.course);
    body = (
      <div className="quiz__result">
        <p className="quiz__score">{score} / {QUIZ.length}</p>
        <h3>추천 레벨: {result.label}</h3>
        <p>{result.text}<br />추천 강의는 <strong>{course.icon} {course.title}</strong>입니다.</p>
        <button className="btn" data-detail={course.id} onClick={() => onDetail(course)}>추천 강의 보기</button>
        <button className="btn btn--ghost" data-retry="" onClick={retry}>다시 풀기</button>
      </div>
    );
  }

  return (
    <section className="section" id="level-test">
      <div className="container container--narrow">
        <div className="section__head reveal">
          <p className="eyebrow">Level test</p>
          <h2>3분 레벨 테스트</h2>
          <p>5문제를 풀면 맞는 강의를 추천해드려요.</p>
        </div>
        <div className="quiz reveal" id="quiz">
          <div className="quiz__progress"><div className="quiz__bar" id="quizBar" style={{ width: barWidth }}></div></div>
          <div id="quizBody">{body}</div>
        </div>
      </div>
    </section>
  );
}
