import { useState } from "react";
import { COURSES, CATEGORY_NAMES } from "../data/courses.js";
import { FILTERS } from "../data/content.js";

/* 강의 목록 + 분류 필터. 필터를 바꾸면 카드가 모두 새로 그려져 등장 애니메이션이 다시 재생됩니다(원본과 동일). */
export default function Courses({ onOpen }) {
  const [filter, setFilter] = useState("all");
  const list = filter === "all" ? COURSES : COURSES.filter((c) => c.category === filter);

  return (
    <section className="section" id="courses">
      <div className="container">
        <div className="section__head reveal">
          <p className="eyebrow">Courses</p>
          <h2>목표에 맞는 강의를 고르세요</h2>
          <p>입문부터 고급까지, 목적별로 나눈 강의입니다.</p>
        </div>
        <div className="filters reveal" role="tablist" aria-label="강의 분류">
          {FILTERS.map(([key, label]) => (
            <button
              key={key}
              className={`filter${filter === key ? " is-active" : ""}`}
              data-filter={key}
              role="tab"
              aria-selected={String(filter === key)}
              onClick={() => setFilter(key)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="course-grid" id="courseGrid">
          {list.map((c, i) => (
            <article
              key={`${filter}-${c.id}`}
              className="course"
              style={{ "--c1": c.colors[0], "--c2": c.colors[1], animationDelay: `${i * 60}ms` }}
            >
              <div className="course__top">
                <span className="course__icon" aria-hidden="true">{c.icon}</span>
                <span className="course__level">{c.level}</span>
              </div>
              <div className="course__body">
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
                <div className="course__meta">
                  <span>🗓 {c.weeks}주</span>
                  <span>⏱ {c.perWeek}</span>
                  <span>🏷 {CATEGORY_NAMES[c.category]}</span>
                </div>
                <button className="course__more" data-id={c.id} onClick={() => onOpen(c)}>커리큘럼 보기 →</button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
