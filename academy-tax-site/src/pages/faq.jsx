import FaqList from "../components/FaqList.jsx";

export const meta = {
  path: "faq.html",
  nav: "faq",
  title: "자주 묻는 질문",
  desc: "학원 개원, 사업장현황신고, 부가가치세 면세, 강사 원천세, 종합소득세, 법인전환까지 학원 원장님들이 자주 묻는 세무 질문을 모았습니다.",
  eyebrow: "자주 묻는 질문",
  heroTitle: "원장님들이 자주 묻는 질문",
  heroLead: "분류를 고르거나 궁금한 단어로 검색해 보세요. 여기 없는 질문은 상담으로 편하게 물어 주세요.",
  crumbs: "자주 묻는 질문",
};

export default function Page() {
  return (
    <>
    <section className="section">
      <div className="container container--narrow">
        <FaqList />
        <p className="note" style={{ marginTop: "30px" }}>답변은 2026년 11월 시행 법령 기준의 일반적인 안내이며, 개별 사안은 사실관계에 따라 달라질 수 있습니다.</p>
      </div>
    </section>
    </>
  );
}
