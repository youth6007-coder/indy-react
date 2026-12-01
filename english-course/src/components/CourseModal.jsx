import { useEffect, useRef } from "react";
import { CATEGORY_NAMES } from "../data/courses.js";

/* 강의 상세 모달. 닫힌 뒤에도 마지막 내용은 남겨 두어 사라지는 전환이 원본처럼 보이게 합니다. */
export default function CourseModal({ course, open, onClose, onApply }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    closeRef.current.focus();
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <div className={`modal${open ? " is-open" : ""}`} id="modal" aria-hidden={String(!open)}>
      <div className="modal__backdrop" data-close="" onClick={onClose}></div>
      <div className="modal__dialog" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
        <button ref={closeRef} className="modal__close" data-close="" aria-label="닫기" onClick={onClose}>×</button>
        <div id="modalContent">
          {course && (
            <>
              <div className="modal__tags">
                <span>{CATEGORY_NAMES[course.category]}</span>
                <span>{course.level}</span>
                <span>{course.weeks}주 · {course.perWeek}</span>
              </div>
              <h3 id="modalTitle">{course.icon} {course.title}</h3>
              <p>{course.desc}</p>
              <h4>커리큘럼</h4>
              <ol>{course.curriculum.map((item) => <li key={item}>{item}</li>)}</ol>
              <a href="#apply" className="btn btn--block" data-apply={course.id} onClick={() => onApply(course.id)}>이 강의 상담 신청</a>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
