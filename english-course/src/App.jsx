import { useCallback, useRef, useState } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Courses from "./components/Courses.jsx";
import CourseModal from "./components/CourseModal.jsx";
import LevelTest from "./components/LevelTest.jsx";
import ReviewSlider from "./components/ReviewSlider.jsx";
import Pricing from "./components/Pricing.jsx";
import ApplyForm from "./components/ApplyForm.jsx";
import { Method, Teachers, Faq, Footer, ToTop } from "./components/StaticSections.jsx";
import { useReveal } from "./hooks/useReveal.js";
import { useScrollY } from "./hooks/useScrollY.js";

export default function App() {
  const y = useScrollY();
  useReveal();

  // 모달 상태 — 열기 전 포커스를 기억했다가 닫으면 되돌립니다.
  const [modalCourse, setModalCourse] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const lastFocus = useRef(null);

  // 신청 양식의 관심 강의·요금제 (모달과 수강료 영역에서도 바꿈)
  const [course, setCourse] = useState("");
  const [plan, setPlan] = useState("Standard");

  const openModal = useCallback((c) => {
    lastFocus.current = document.activeElement;
    setModalCourse(c);
    setModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setModalOpen(false);
    document.body.style.overflow = "";
    if (lastFocus.current) lastFocus.current.focus();
  }, []);

  const applyFromModal = useCallback((id) => {
    setCourse(id);
    closeModal();
  }, [closeModal]);

  return (
    <>
      <Header scrolled={y > 10} />
      <main id="top">
        <Hero />
        <Courses onOpen={openModal} />
        <Method />
        <LevelTest onDetail={openModal} />
        <Teachers />
        <ReviewSlider />
        <Pricing onPickPlan={setPlan} />
        <Faq />
        <ApplyForm course={course} setCourse={setCourse} plan={plan} setPlan={setPlan} />
      </main>
      <Footer />
      <ToTop visible={y > 600} />
      <CourseModal course={modalCourse} open={modalOpen} onClose={closeModal} onApply={applyFromModal} />
    </>
  );
}
