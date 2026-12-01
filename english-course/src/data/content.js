/* 원본 index.html에 마크업으로 들어 있던 반복 콘텐츠 — 문구 그대로 */

export const NAV_LINKS = [
  ["#courses", "강의"],
  ["#method", "학습 방식"],
  ["#teachers", "강사진"],
  ["#reviews", "수강 후기"],
  ["#pricing", "수강료"],
  ["#faq", "FAQ"],
];

export const FILTERS = [
  ["all", "전체"],
  ["conversation", "회화"],
  ["business", "비즈니스"],
  ["exam", "시험 대비"],
  ["kids", "주니어"],
];

export const HERO_STATS = [
  { count: 12400, label: "누적 수강생" },
  { count: 96, suffix: "%", label: "수강 만족도" },
  { count: 38, label: "개설 강의" },
];

export const TYPED_WORDS = ["말해보세요", "자신 있게", "회의에서", "여행지에서"];

export const STEPS = [
  { num: "01", title: "레벨 진단", text: "말하기·듣기 1:1 진단으로 지금 수준과 약점을 찾습니다." },
  { num: "02", title: "소그룹 수업", text: "최대 6명. 수업 시간의 70%를 직접 말하는 데 씁니다." },
  { num: "03", title: "매일 복습 과제", text: "녹음 과제에 강사가 24시간 안에 발음·문장 피드백을 줍니다." },
  { num: "04", title: "성과 리포트", text: "4주마다 변화를 수치로 보여주고 다음 목표를 함께 정합니다." },
];

export const TEACHERS = [
  { avatar: "EM", colors: ["#ff8a5b", "#ffcf5b"], name: "Emily Carter", role: "회화 · 발음 담당", bio: "미국 출신, TESOL 자격. 10년간 한국 성인 학습자를 가르쳤습니다." },
  { avatar: "김", colors: ["#4f7cff", "#7be0ff"], name: "김지훈", role: "비즈니스 영어 담당", bio: "외국계 기업 12년 근무. 회의·이메일·발표 실전 표현을 다룹니다." },
  { avatar: "DA", colors: ["#21c08b", "#b6f36a"], name: "Daniel Brooks", role: "스피킹 시험 담당", bio: "영국 출신. OPIc·IELTS 스피킹 채점 기준에 맞춘 훈련을 진행합니다." },
  { avatar: "박", colors: ["#b06bff", "#ff7bd5"], name: "박서연", role: "문법 · 토익 담당", bio: "영어교육 석사. 헷갈리는 문법을 회화 예문으로 풀어 설명합니다." },
];

export const REVIEWS = [
  { stars: "★★★★★", text: "\"해외 출장 가서 처음으로 통역 없이 미팅을 끝냈어요. 회의 표현을 상황별로 연습한 게 컸습니다.\"", by: "— 이○○ 님 · 비즈니스 회화 수강" },
  { stars: "★★★★★", text: "\"OPIc IM2에서 IH로 올랐습니다. 녹음 과제 피드백이 정말 꼼꼼했어요.\"", by: "— 정○○ 님 · OPIc 집중반 수강" },
  { stars: "★★★★★", text: "\"영어만 나오면 얼어붙었는데, 6명 소그룹이라 부담 없이 말할 수 있었어요.\"", by: "— 최○○ 님 · 기초 회화 수강" },
  { stars: "★★★★☆", text: "\"아이가 수업 날을 기다려요. 게임처럼 진행해서 영어를 놀이로 받아들입니다.\"", by: "— 한○○ 님 학부모 · 주니어 스피킹" },
];

export const PLANS = [
  { name: "Basic", desc: "온라인 녹화 강의", monthly: 49000, full: 124950, features: ["전 강의 녹화본 무제한", "주간 단어·표현 자료", "커뮤니티 Q&A"] },
  { name: "Standard", featured: true, badge: "가장 많이 선택", desc: "주 2회 소그룹 라이브", monthly: 189000, full: 481950, features: ["Basic 전체 포함", "주 2회 라이브 수업 (최대 6명)", "녹음 과제 24시간 피드백", "4주 성과 리포트"] },
  { name: "Premium", desc: "1:1 집중 코칭", monthly: 390000, full: 994500, features: ["Standard 전체 포함", "주 2회 1:1 수업", "개인 맞춤 커리큘럼", "시험·면접 모의 테스트"] },
];

export const FAQS = [
  { q: "완전 초보도 들을 수 있나요?", a: "네. 알파벳과 기초 단어만 알면 '기초 회화' 강의부터 시작할 수 있습니다. 레벨 진단 후 반을 배정합니다." },
  { q: "수업을 놓치면 어떻게 하나요?", a: "모든 라이브 수업은 녹화되어 당일 밤에 올라갑니다. 월 2회까지 다른 시간대 반으로 보강 참여도 가능합니다." },
  { q: "환불 규정이 궁금합니다.", a: "첫 수업 전에는 전액 환불, 이후에는 남은 기간에 비례해 환불합니다. 일시불 결제는 할인 전 금액 기준으로 계산합니다." },
  { q: "수업은 어떤 도구로 진행되나요?", a: "PC·모바일 브라우저에서 바로 접속하는 화상 강의실을 씁니다. 별도 프로그램 설치는 필요 없습니다." },
];
