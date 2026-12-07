const MAIL_BOX = { doc: "mail", from: ".subj", to: ".due" };
const NOTICE_BOX = { doc: "notice", from: ".row.subj", to: ".items > div:nth-child(3)" };
const SOPHIE_QUESTION = "이번 주에 해야 할 일 알려줘";

export const SOPHIE_REPLY = "앱을 다운로드하여 기능을 누려보세요~";
export { SOPHIE_QUESTION };

export const STEPS = [
  {
    title: "바탕화면의 Aphendo를 더블클릭해요",
    items: ["Windows를 켠 첫 화면", "반짝이는 Aphendo 아이콘을 두 번 눌러 열기"],
    say: "먼저 Aphendo를 엽니다.",
    scene: {},
    target: { kind: "icon", id: "aphendo" },
  },
  {
    title: "이번엔 Browser를 더블클릭해요",
    items: ["Aphendo가 오른쪽에 열림, 아직 업무가 없음", "캐릭터들이 작업표시줄 위에 나타남", "반짝이는 Browser를 두 번 눌러 열기"],
    say: "업무 메일과 공문을 열어 보겠습니다.",
    scene: { app: "e0", pets: true },
    target: { kind: "icon", id: "browser" },
  },
  {
    title: "반짝이는 캡처 버튼을 눌러요",
    items: ["왼쪽 브라우저 하나를 나눠 메일과 공문을 띄움", "먼저 메일 업무부터 캡처"],
    say: "옮겨 적지 않고 캡처로 넣습니다.",
    scene: { app: "e0", browser: true, pets: true },
    target: { kind: "app", text: "캡처" },
  },
  {
    title: "점선 박스를 따라 마우스로 끌어요",
    items: ["메일 제목부터 작성기한까지 박스를 그리기", "손을 떼면 뜨는 반짝이는 완료를 눌러요"],
    say: "12/7 10시까지인 회의자료 요청입니다.",
    scene: { app: "e0", browser: true, pets: true },
    target: { kind: "capture", ...MAIL_BOX },
  },
  {
    title: "업무가 하나 생겼어요",
    items: ["업무명, 발신자, 제출방법, 기한이 채워짐", "내용을 확인하고 반짝이는 저장을 눌러요"],
    say: "기한이 오늘 10시라 중요도도 높게 잡혔습니다.",
    scene: { app: "e1-detail", browser: true, pets: true, bubble: "메일에서 업무 1건을 뽑았어요" },
    target: { kind: "app", text: "저장" },
  },
  {
    title: "이번엔 공문을 캡처해요",
    items: ["오늘(7일) 칸에 업무 1건", "반짝이는 캡처 버튼을 다시 눌러요"],
    say: "같은 방법으로 공문도 넣습니다.",
    scene: { app: "e1", browser: true, pets: true },
    target: { kind: "app", text: "캡처" },
  },
  {
    title: "점선 박스를 따라 마우스로 끌어요",
    items: ["공문 제목부터 가~다 항목(기간, 서류, 방법)까지 박스를 그리기", "손을 떼면 뜨는 반짝이는 완료를 눌러요"],
    say: "12/18까지 전자공문으로 내는 신청입니다.",
    scene: { app: "e1", browser: true, pets: true },
    target: { kind: "capture", ...NOTICE_BOX },
  },
  {
    title: "두 번째 업무도 생겼어요",
    items: ["제출서류와 제출방법이 칸마다 들어감", "내용을 확인하고 반짝이는 저장을 눌러요"],
    say: "메일과 공문 두 건이 모두 들어갔습니다.",
    scene: { app: "e2-detail", browser: true, pets: true, bubble: "공문에서 업무 1건을 뽑았어요" },
    target: { kind: "app", text: "저장" },
  },
  {
    title: "목록에 두 건이 들어갔어요",
    items: ["반짝이는 일간을 눌러요"],
    say: "캡처 두 번으로 업무 등록 끝.",
    noteAt: "bottom",
    scene: { app: "e2-list", browser: true, pets: true, marks: ["커피혁신지원사업 추진실무위원회 회의자료 작성", "2027학년도 1학기 블렌딩교과목 개설 신청"] },
    target: { kind: "app", text: "일간" },
  },
  {
    title: "오늘 할 일만 모아 봐요",
    items: ["12월 7일 업무 1건", "반짝이는 주간을 눌러요"],
    say: "오늘 10시까지인 회의자료가 맨 위에 있습니다.",
    scene: { app: "e2-day", browser: true, pets: true },
    target: { kind: "app", text: "주간" },
  },
  {
    title: "이번 주 할 일을 봐요",
    items: ["월요일부터 금요일까지 한눈에", "반짝이는 쏘피를 눌러요"],
    say: "캐릭터가 쏘피를 소개합니다.",
    scene: { app: "e2-week", browser: true, pets: true, bubble: "쏘피와 대화해보세요!" },
    target: { kind: "app", text: "쏘피" },
  },
  {
    title: "쏘피에게 업무를 물어봐요",
    items: ["질문을 입력하고 엔터"],
    say: "이번 주에 해야 할 일을 물어봅니다.",
    scene: { app: "e2-week", browser: true, pets: true, sophie: "ask" },
    target: { kind: "ask" },
  },
  {
    title: "쏘피가 답했어요",
    items: ["반짝이는 닫기를 눌러요"],
    say: "",
    scene: { app: "e2-week", browser: true, pets: true, sophie: "reply" },
    target: { kind: "sophie", label: "쏘피 닫기" },
  },
  {
    title: "반짝이는 폴더를 더블클릭해요",
    items: ["Aphendo 설치 파일을 바로 받기"],
    say: "",
    scene: { pets: true, folder: true, bubble: "더 많은 기능을 보고 싶으시면 다운로드 후에 직접 사용해보세요!" },
    target: { kind: "icon", id: "folder" },
  },
];
