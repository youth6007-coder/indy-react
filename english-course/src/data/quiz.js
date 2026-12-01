/* ===== 레벨 테스트 데이터 (vanilla/english-course/script.js 그대로) ===== */
export const QUIZ = [
  {
    q: "\"Nice to meet you.\"에 가장 자연스러운 대답은?",
    options: ["Nice to meet you, too.", "Yes, I meet you.", "I'm nice.", "Thank you meet."],
    answer: 0,
  },
  {
    q: "빈칸에 알맞은 것은? \"I ___ to the gym yesterday.\"",
    options: ["go", "went", "have gone", "going"],
    answer: 1,
  },
  {
    q: "\"Could you give me a hand?\"의 뜻은?",
    options: ["손을 보여주시겠어요?", "박수를 쳐 주시겠어요?", "좀 도와주시겠어요?", "악수해 주시겠어요?"],
    answer: 2,
  },
  {
    q: "빈칸에 알맞은 것은? \"If I ___ more time, I would travel more.\"",
    options: ["have", "will have", "had", "am having"],
    answer: 2,
  },
  {
    q: "회의에서 \"Let's table this for now.\"가 뜻하는 것은?",
    options: ["지금 바로 결정합시다.", "이 안건은 일단 미룹시다.", "표로 정리합시다.", "책상을 옮깁시다."],
    answer: 1,
  },
];

export const RESULTS = [
  { min: 0, label: "입문", text: "기초부터 탄탄하게 시작해요.", course: "basic-talk" },
  { min: 2, label: "초중급", text: "기본기는 있어요. 이제 말하는 연습이 필요해요.", course: "travel" },
  { min: 4, label: "중급 이상", text: "실전 상황에서 자신 있게 쓰는 단계로 가요.", course: "free-talk" },
];
