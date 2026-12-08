const MAIL_BOX = { doc: "mail", from: ".subj", to: ".due" };
const NOTICE_BOX = { doc: "notice", from: ".row.subj", to: ".items > div:nth-child(3)" };

export const SOPHIE_QUESTION = "이번 주에 해야 할 일 알려줘";
export const SOPHIE_REPLY = "앱을 다운로드하여 기능을 누려보세요~";

export const STEPS = [
  {
    guide: "바탕화면의 Aphendo를 더블클릭해 주세요!",
    scene: {},
    target: { kind: "icon", id: "aphendo" },
  },
  {
    guide: "이번엔 브라우저를 더블클릭해서 메일과 공문을 열어 주세요!",
    scene: { app: "d0" },
    target: { kind: "icon", id: "browser" },
  },
  {
    guide: "반짝이는 캡처 버튼을 눌러 주세요!",
    scene: { app: "d0", browser: true },
    target: { kind: "app", text: "캡처" },
  },
  {
    guide: "점선을 따라 메일을 끌어서 박스를 그리고 완료를 눌러 주세요!",
    scene: { app: "d0", browser: true },
    target: { kind: "capture", ...MAIL_BOX },
  },
  {
    guide: "메일에서 업무를 뽑았어요, 확인하고 저장을 눌러 주세요!",
    scene: { app: "d1-detail", browser: true },
    target: { kind: "app", text: "저장" },
  },
  {
    guide: "이번엔 공문을 넣을 차례예요, 캡처 버튼을 눌러 주세요!",
    scene: { app: "d1", browser: true },
    target: { kind: "app", text: "캡처" },
  },
  {
    guide: "점선을 따라 공문을 끌어서 박스를 그리고 완료를 눌러 주세요!",
    scene: { app: "d1", browser: true },
    target: { kind: "capture", ...NOTICE_BOX },
  },
  {
    guide: "공문에서도 업무를 뽑았어요, 확인하고 저장을 눌러 주세요!",
    scene: { app: "d2-detail", browser: true },
    target: { kind: "app", text: "저장" },
  },
  {
    guide: "업무 두 건이 들어갔어요, 이제 쏘피를 눌러 대화해보세요!",
    scene: { app: "d2-list", browser: true, marks: ["커피혁신지원사업 추진실무위원회 회의자료 작성", "2027학년도 1학기 블렌딩교과목 개설 신청"] },
    target: { kind: "app", text: "쏘피" },
  },
  {
    guide: "궁금한 업무를 입력하고 엔터를 눌러 주세요!",
    scene: { app: "d2", browser: true, sophie: "ask" },
    target: { kind: "ask" },
  },
  {
    guide: "쏘피가 답했어요, 닫기를 눌러 주세요!",
    scene: { app: "d2", browser: true, sophie: "reply" },
    target: { kind: "sophie", label: "쏘피 닫기" },
  },
  {
    guide: "더 많은 기능을 보고 싶으시면 다운로드 후에 직접 사용해보세요!",
    scene: { folder: true },
    target: { kind: "icon", id: "folder" },
  },
];
