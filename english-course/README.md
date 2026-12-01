# Speak Up English (React)

`vanilla/english-course`(HTML·CSS·JS 한 페이지 사이트)를 Vite + React 19로 옮긴 버전입니다. 화면과 문구, 동작은 원본과 같습니다.

## 실행 방법

```
npm install        # 처음 한 번
npm run dev        # 개발 서버 (http://localhost:5173)
npm run build      # 배포용 빌드 → dist/ (정적 HTML 미리 생성 포함)
npm run preview    # 빌드 결과 미리 보기
```

`npm run build`는 세 단계로 진행됩니다.
1. 브라우저용 빌드 (`dist/`)
2. 서버 렌더용 빌드 (`dist-ssr/`, 임시)
3. `scripts/prerender.mjs`가 페이지를 HTML로 그려 `dist/index.html`에 넣고 `dist-ssr/`를 지움

그래서 `dist/index.html`에는 본문이 처음부터 들어 있고(검색 노출에 유리), 브라우저에서는 React가 그 위에 기능을 연결합니다(hydrate).
`dist/` 폴더를 그대로 아무 정적 호스팅에 올리면 됩니다. 경로는 상대 경로라 하위 폴더에 두어도 동작합니다.

## 구조

```
index.html                 head(제목·설명·폰트)와 #root
src/
  main.jsx                 진입점 (빌드본은 hydrate, 개발 서버는 새로 렌더)
  entry-server.jsx         빌드 때 HTML을 만드는 서버 렌더 진입점
  App.jsx                  섹션 조립, 모달·신청 양식 공유 상태
  style.css                원본 style.css 그대로
  data/
    courses.js             강의 목록(COURSES), 분류 이름(CATEGORY_NAMES)
    quiz.js                레벨 테스트 문제(QUIZ), 결과(RESULTS)
    content.js             메뉴, 필터, 학습 단계, 강사, 후기, 요금제, FAQ 문구
  components/
    Header.jsx             스크롤 그림자, 모바일 메뉴, 현재 섹션 표시
    Hero.jsx               타이핑 문구, 숫자 카운트업
    Courses.jsx            강의 카드 + 분류 필터
    CourseModal.jsx        강의 상세 모달 (Esc·바깥 클릭으로 닫기, 배경 스크롤 잠금)
    LevelTest.jsx          3분 레벨 테스트
    ReviewSlider.jsx       후기 슬라이더 (5초 자동 넘김, 점, 스와이프)
    Pricing.jsx            월 결제 / 12주 일시불 전환, 요금제 미리 선택
    ApplyForm.jsx          상담 신청 양식 (검증, 전화번호 하이픈)
    StaticSections.jsx     학습 방식, 강사진, FAQ, 바닥글, 맨 위로 버튼
  hooks/
    useReveal.js           스크롤 등장 애니메이션
    useScrollY.js          스크롤 위치
scripts/prerender.mjs      빌드 후 정적 HTML 삽입
```

## 고칠 때

- 문구·강의·가격은 `src/data/`에서 고칩니다.
- 디자인은 `src/style.css`에서 고칩니다. 클래스 이름은 원본과 같습니다.
- 신청 양식은 실제로 전송하지 않습니다. `ApplyForm.jsx`의 `// 실제 서비스에서는 여기서 서버로 전송합니다.` 자리에 전송 코드를 넣으세요.
