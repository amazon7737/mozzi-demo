import "./win11.css";
import "./style.css";
import pets from "./pets.json";
import { CURSOR } from "./icons.js";
import { SEARCH, CHEVRON, BATTERY, XMARK, ROTATE, HOUSE } from "./w11-svg.js";
import { STEPS, SOPHIE_QUESTION } from "./steps.js";

const W = 1920, H = 1080;
const DOWNLOAD_URL = import.meta.env.VITE_DOWNLOAD_URL;
const DOWNLOAD_ICON = `<svg class="dl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><g class="dl-arrow"><path d="M12 3.5v11"/><path d="m7 10 5 5 5-5"/></g><path d="M4.5 20h15"/></svg>`;
const RELEASES_API = "https://api.github.com/repos/team-poem/mozzi/releases?per_page=30";
const FALLBACK_EXE = "https://github.com/team-poem/mozzi/releases/download/v0.2.37/Mozzi_0.2.37_x64-portable.exe";

async function downloads() {
  try {
    const res = await fetch(RELEASES_API, { headers: { Accept: "application/vnd.github+json" } });
    const releases = res.ok ? (await res.json()).filter((r) => !r.draft && !r.prerelease) : [];
    const asset = (r, suffix) => r.assets.find((a) => a.name.endsWith(suffix))?.browser_download_url;
    const win = releases.length ? asset(releases[0], "-portable.exe") : undefined;
    const mac = releases.map((r) => asset(r, ".dmg")).find(Boolean);
    return { win: DOWNLOAD_URL || win || FALLBACK_EXE, mac: mac ?? null };
  } catch {
    return { win: DOWNLOAD_URL || FALLBACK_EXE, mac: null };
  }
}
const APP_SCREENS = ["d0", "d1-detail", "d1", "d2-detail", "d2-list", "d2"];
const DESKTOP = [
  ["bin", "Recycle Bin", "img/icon/bin0.png"],
  ["explorer", "File Explorer", "img/icon/explorer.png"],
  ["store", "Store", "img/icon/store.png"],
  ["browser", "Browser", "img/icon/edge.png"],
  ["aphendo", "Mozzi", "mozzi.png"],
];
const TASKBAR = [["settings", "img/icon/settings.png"], ["explorer", "img/icon/explorer.png"], ["browser", "img/icon/edge.png"], ["store", "img/icon/store.png"], ["app", "mozzi.png"]];
const img = (src, w) => `<img width="${w}" src="/${src}" alt="">`;

const browserChrome = (tabs, url) => `
  <div class="toolbar" data-float="true" data-noinvert="false">
    <div class="topInfo flex flex-grow items-center" data-float="true"><div class="uicon">${img("img/icon/edge.png", 14)}</div><div class="appFullName text-xss">Browser</div></div>
    <div class="actbtns flex items-center"><div class="uicon">${img("img/icon/ui/minimize.png", 12)}</div><div class="snapbox h-full"><div class="uicon">${img("img/icon/ui/maximize.png", 12)}</div></div><div class="uicon closeBtn">${img("img/icon/ui/close.png", 14)}</div></div>
  </div>
  <div class="windowScreen flex flex-col">
    <div class="overTool flex"><div class="uicon"><img width="14" src="/img/icon/edge.png" alt="" style="margin:0 6px"></div>${tabs.map((t) => `<div class="btab"><div>${t}</div><div class="uicon">${XMARK}</div></div>`).join("")}</div>
    <div class="restWindow flex-grow flex flex-col">
      <div class="addressBar w-full h-10 flex items-center">
        <div class="uicon edgenavicon"><img width="14" src="/img/icon/ui/left.png" alt="" style="margin:0 8px"></div>
        <div class="uicon edgenavicon"><img width="14" src="/img/icon/ui/right.png" alt="" style="margin:0 8px"></div>
        <div class="uicon fa14">${ROTATE}</div><div class="uicon fa18">${HOUSE}</div>
        <div class="addCont relative flex items-center"><input class="w-full h-6 px-4" type="text" readonly value="${url}"><div class="uicon z-1"><img width="14" src="/img/icon/ui/google.png" alt="" style="margin:0 10px"></div></div>
      </div>
      <div class="w-full bookbar py-2"><div class="flex"><div class="flex items-center ml-2 mr-1"><div class="uicon mr-1">${img("img/icon/ui/mail.png", 16)}</div><div class="text-xs">믹스커피 메일</div></div><div class="flex items-center ml-2 mr-1"><div class="uicon mr-1">${img("img/icon/ui/link.png", 16)}</div><div class="text-xs">믹스커피 그룹웨어</div></div></div></div>`;
const TEST_DOCS = [
  { src: "doc1.png", tab: "2026 동계 블렌더 연수 운영 계획(안)", url: "https://gw.mixcoffee.ac.kr/board/plan/2026-winter" },
  { src: "doc2.png", tab: "메일 · 4분기 원두 블렌딩 실적 자료 제출 요청", url: "https://mail.mixcoffee.ac.kr/mail/view?id=20261214-1005" },
  { src: "doc3.png", tab: "블렌딩팀 단체방", url: "https://talk.mixcoffee.ac.kr/room/blending" },
  { src: "doc4.png", tab: "2027학년도 1학기 시그니처 블렌드 개설 신청 안내", url: "https://gw.mixcoffee.ac.kr/approval/doc/01234" },
  { src: "doc5.png", tab: "주간 블렌딩 회의록", url: "https://gw.mixcoffee.ac.kr/board/minutes/20261214" },
];

document.body.dataset.theme = "dark";
const stage = document.getElementById("stage");
stage.innerHTML = `
<div class="background" style="background-image:url(/img/wallpaper/img0.jpg)"></div>
<div class="desktop"><div class="desktopCont">${DESKTOP.map(([id, label, src]) => `<div class="dskApp" tabindex="0" data-icon="${id}"><div class="uicon dskIcon" data-pr="true">${img(src, 36)}</div><div class="appName">${label}</div></div>`).join("")}</div></div>
<section class="win browser edgeBrowser floatTab dpShad" data-size="full" data-win="browser">
${browserChrome(["메일 · 커피혁신지원사업 회의자료", "블렌딩교과목 개설 신청 안내"], "https://mail.mixcoffee.ac.kr/mail/view  |  https://gw.mixcoffee.ac.kr/approval/doc/00248")}
      <div class="panes">
        <div class="pane mail"><iframe data-doc="mail" src="/docs/mail.html" width="1458" height="904" tabindex="-1" title="메일"></iframe></div>
        <div class="pane notice"><iframe data-doc="notice" src="/docs/notice.html" width="672" height="912" tabindex="-1" title="공문"></iframe></div>
      </div>
    </div>
  </div>
</section>
<section class="win app" data-win="app">${APP_SCREENS.map((n) => `<iframe data-screen="${n}" src="/app/${n}.html" width="616" height="1032" title="Mozzi"></iframe>`).join("")}</section>
<section class="win sophie" data-win="sophie"><iframe src="/sophie.html" width="420" height="640" title="쏘피"></iframe></section>
<div class="pets">${["eaty", "norty", "weaty", "sophie"].map((c) => `<div>${pets[c]}</div>`).join("")}</div>
<div class="bubble"></div>
<div class="freeze" hidden><div class="bigso">${pets.sophie}</div><div class="sobub"><span>지금 <span class="swap"><span class="old">플레이<i></i><i></i></span><span class="new">일하기</span></span> 하시려면 눌러주세요~</span><button type="button" class="work">${DOWNLOAD_ICON}<span>지금 <span class="swap late"><span class="old">플레이<i></i><i></i></span><span class="new">일하기</span></span></span></button></div><button type="button" class="testdata">테스트 데이터 보기</button></div>
<div class="os" hidden><div class="os-card" role="dialog" aria-modal="true" aria-labelledby="os-title"><button type="button" class="os-close" aria-label="닫기">${XMARK}</button><h2 id="os-title">어떤 컴퓨터에서 쓰시나요?</h2><div class="os-pick"><button type="button" data-os="win">${DOWNLOAD_ICON}Windows</button><button type="button" data-os="mac">${DOWNLOAD_ICON}Mac</button></div></div></div>
<section class="testview edgeBrowser floatTab" data-size="full" hidden>${browserChrome([""], "")}
      <div class="tv-page">${TEST_DOCS.map((d) => `<img src="/img/test/${d.src}" alt="${d.tab}" hidden>`).join("")}</div>
    </div>
  </div>
  <div class="tv-nav"><button type="button" class="tv-btn tv-prev" aria-label="이전"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="m11 6-6 6 6 6"/></svg></button><span class="tv-count"></span><button type="button" class="tv-btn tv-next" aria-label="다음"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg></button></div>
</section>
<div class="marks"></div>
<div class="spot"></div>
<div class="arrow" hidden><div><svg viewBox="0 0 40 48" aria-hidden="true"><path d="M13 3h14v22h10L20 45 3 25h10z" fill="#ffd23f" stroke="#1d1530" stroke-width="2.5" stroke-linejoin="round"/></svg></div></div>
<div class="hint">${CURSOR}<div class="tip">더블클릭</div></div>
<div class="taskbar"><div class="taskcont">
  <div class="tasksCont" data-side="center"><div class="tsbar">
    <div class="uicon tsIcon widget">${img("img/icon/widget.png", 24)}</div>
    <div class="uicon tsIcon">${img("img/icon/home.png", 24)}</div>
    <div class="uicon tsIcon searchIcon">${SEARCH}</div>
    ${TASKBAR.map(([id, src]) => `<div class="uicon tsIcon" data-task="${id}" data-open="false" data-active="false">${img(src, 24)}</div>`).join("")}
  </div></div>
  <div class="taskright">
    <div class="px-2 hvlight flex"><div class="uicon">${CHEVRON}</div></div>
    <div class="my-1 px-1 hvlight flex rounded"><div class="uicon taskIcon">${img("img/icon/ui/wifi.png", 16)}</div><div class="uicon taskIcon">${img("img/icon/ui/audio3.png", 16)}</div><div class="uicon taskIcon">${BATTERY}</div></div>
    <div class="taskDate m-1 rounded hvlight"><div>9:12 AM</div><div>12/7/26</div></div>
    <div class="uicon graybd my-4"></div>
  </div>
</div></div>
<div class="capture"></div>
<nav class="nav"><span class="count"></span><button type="button" data-go="prev" aria-label="이전 단계">◀</button><button type="button" data-go="next" aria-label="다음 단계">▶</button><button type="button" data-go="first">처음부터</button></nav>`;

const $ = (s) => stage.querySelector(s);
const wins = { browser: $('[data-win="browser"]'), app: $('[data-win="app"]'), sophie: $('[data-win="sophie"]') };
const loaded = new Map();
const watchLoad = (frame) => { loaded.set(frame, new Promise((r) => frame.addEventListener("load", () => r(frame.contentDocument), { once: true }))); };
stage.querySelectorAll("iframe").forEach((f) => {
  watchLoad(f);
  f.addEventListener("load", () => {
    const doc = f.contentDocument;
    doc.addEventListener("click", (e) => e.target.closest("a,button,label,input[type=checkbox]") && e.preventDefault(), true);
    doc.addEventListener("submit", (e) => e.preventDefault(), true);
  });
});
const appFrame = (n) => wins.app.querySelector(`[data-screen="${n}"]`);
const sophieFrame = wins.sophie.querySelector("iframe");

let scale = 1;
function fit() {
  scale = Math.min(innerWidth / W, innerHeight / H);
  stage.style.transform = `translate(${(innerWidth - W * scale) / 2}px, ${(innerHeight - H * scale) / 2}px) scale(${scale})`;
}
addEventListener("resize", fit);
fit();

const toStage = (clientX, clientY) => {
  const r = stage.getBoundingClientRect();
  return [(clientX - r.left) / scale, (clientY - r.top) / scale];
};
function rectIn(frame, el) {
  const f = frame.getBoundingClientRect(), s = stage.getBoundingClientRect(), e = el.getBoundingClientRect();
  const k = f.width / frame.offsetWidth;
  return [(f.left - s.left + e.left * k) / scale, (f.top - s.top + e.top * k) / scale, (e.width * k) / scale, (e.height * k) / scale];
}
async function boxIn(doc, from, to) {
  const frame = stage.querySelector(`[data-doc="${doc}"]`);
  const d = await loaded.get(frame);
  const [ax, ay, aw] = rectIn(frame, d.querySelector(from));
  const [bx, by, bw, bh] = rectIn(frame, d.querySelector(to));
  const pane = frame.parentElement.getBoundingClientRect(), s = stage.getBoundingClientRect();
  const left = Math.max(Math.min(ax, bx), (pane.left - s.left) / scale + 8), right = Math.min(Math.max(ax + aw, bx + bw), (pane.right - s.left) / scale - 8);
  return [Math.round(left), Math.round(ay - 6), Math.round(right - left), Math.round(by + bh - ay + 12)];
}
const pointAt = ([x, y, w, h], below = y < 90) => {
  const a = $(".arrow");
  a.hidden = false;
  a.classList.toggle("up", below);
  Object.assign(a.style, { left: `${x + w / 2}px`, top: `${below ? y + h + 14 : y - 14}px` });
};
const place = (el, [x, y, w, h]) => Object.assign(el.style, { left: `${x}px`, top: `${y}px`, width: `${w}px`, height: `${h}px` });
const buttonByText = (doc, text) => [...doc.querySelectorAll("button")].find((b) => b.textContent.trim() === text && b.getBoundingClientRect().width > 0);

let current = -1;
let sent = false;
let cleanup = () => {};
let shown = { browser: false, app: false, sophie: false };

function setWindow(name, on) {
  const el = wins[name];
  if (on && !shown[name]) { el.hidden = false; el.classList.remove("closing"); el.classList.add("opening"); }
  if (!on && shown[name]) { el.classList.remove("opening"); el.classList.add("closing"); setTimeout(() => { if (!shown[name]) el.hidden = true; }, 260); }
  if (!on && !shown[name]) el.hidden = true;
  shown[name] = on;
}

function renderNav(i) {
  $(".nav .count").textContent = `${i + 1} / ${STEPS.length}`;
  $('[data-go="prev"]').disabled = i === 0;
  $('[data-go="next"]').disabled = i === STEPS.length - 1;
}

async function go(i) {
  if (i < 0 || i >= STEPS.length) return;
  cleanup();
  cleanup = () => {};
  current = i;
  const { scene, target } = STEPS[i];

  setWindow("app", !!scene.app);
  setWindow("browser", !!scene.browser);
  setWindow("sophie", !!scene.sophie);
  APP_SCREENS.forEach((n) => { appFrame(n).hidden = n !== scene.app; });
  $('[data-task="app"]').dataset.active = !!scene.app;
  $('[data-task="app"]').dataset.open = !!scene.app;
  $('[data-task="browser"]').dataset.open = !!scene.browser;
  $(".pets").classList.add("show");
  $(".pets").classList.toggle("grown", !!scene.freeze);
  const freeze = $(".freeze");
  freeze.hidden = !scene.freeze;
  if (scene.freeze) { freeze.classList.remove("play"); void freeze.offsetWidth; freeze.classList.add("play"); }
  const bubble = $(".bubble");
  bubble.classList.remove("show");
  bubble.textContent = STEPS[i].guide;
  void bubble.offsetWidth;
  bubble.classList.toggle("show", !!STEPS[i].guide);
  $(".marks").innerHTML = "";
  $(".spot").hidden = true;
  $(".arrow").hidden = true;
  $(".hint").hidden = true;
  $(".capture").hidden = true;
  stage.querySelectorAll(".dskIcon").forEach((s) => s.classList.remove("glow"));
  renderNav(i);

  if (scene.sophie === "ask") await resetSophie();
  if (scene.sophie === "asked" && !sent) { await resetSophie(); answer(SOPHIE_QUESTION); }
  sent = false;
  if (scene.marks) markTexts(scene.marks);
  bind[target.kind](target);
}

async function markTexts(texts) {
  const frame = appFrame(STEPS[current].scene.app);
  const doc = await loaded.get(frame);
  for (const t of texts) {
    const el = [...doc.querySelectorAll("*")].find((e) => e.children.length === 0 && e.textContent.trim() === t && e.getBoundingClientRect().x > 250);
    const row = el?.closest("li,button,[role=button]") || el?.parentElement?.parentElement;
    if (!row) continue;
    const m = document.createElement("div");
    m.className = "mark";
    place(m, rectIn(frame, row));
    $(".marks").append(m);
  }
}

function spotOn(frame, el, onHit) {
  const spot = $(".spot");
  const follow = () => { const r = rectIn(frame, el); place(spot, r); pointAt(r); };
  follow();
  spot.hidden = false;
  const hit = (e) => { e.preventDefault(); e.stopPropagation(); onHit(); };
  el.addEventListener("click", hit);
  const timer = setInterval(follow, 300);
  return () => { el.removeEventListener("click", hit); clearInterval(timer); };
}

const bind = {
  icon({ id }) {
    const btn = $(`[data-icon="${id}"]`);
    const span = btn.querySelector(".dskIcon");
    span.classList.add("glow");
    const ir = span.getBoundingClientRect();
    const [ix, iy] = toStage(ir.left, ir.top);
    pointAt([ix, iy, ir.width / scale, ir.height / scale], true);
    const hint = $(".hint");
    hint.hidden = false;
    const r = btn.getBoundingClientRect();
    const [hx, hy] = toStage(r.left, r.top);
    hint.style.left = `${hx + 62}px`;
    hint.style.top = `${hy + 22}px`;
    const open = () => go(current + 1);
    const tap = (e) => { if (e.pointerType === "touch") open(); };
    btn.addEventListener("dblclick", open);
    btn.addEventListener("click", tap);
    cleanup = () => { btn.removeEventListener("dblclick", open); btn.removeEventListener("click", tap); };
  },
  async app({ text }) {
    const step = current;
    const frame = appFrame(STEPS[step].scene.app);
    const doc = await loaded.get(frame);
    if (step !== current) return;
    const el = buttonByText(doc, text);
    if (el) cleanup = spotOn(frame, el, () => go(step + 1));
  },
  async sophie({ label }) {
    const step = current;
    const doc = await loaded.get(sophieFrame);
    if (step !== current) return;
    const el = doc.querySelector(`[aria-label="${label}"]`);
    if (el) cleanup = spotOn(sophieFrame, el, () => go(step + 1));
  },
  async ask() {
    const step = current;
    const doc = await loaded.get(sophieFrame);
    if (step !== current) return;
    const ta = doc.querySelector("textarea");
    const send = doc.querySelector("button[type=submit]");
    let typed = 0;
    const typer = setInterval(() => {
      ta.value = SOPHIE_QUESTION.slice(0, ++typed);
      onInput();
      if (typed >= SOPHIE_QUESTION.length) { clearInterval(typer); ta.focus(); }
    }, 110);
    const stopTyping = () => clearInterval(typer);
    const fire = () => {
      const q = ta.value.trim();
      if (!q) { ta.focus(); return; }
      answer(q);
      sent = true;
      setTimeout(() => step === current && go(step + 1), 800);
    };
    const onKey = (e) => { stopTyping(); if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); fire(); } };
    const onInput = () => { send.disabled = !ta.value.trim(); };
    const examples = [...doc.querySelectorAll(".sophie-examples button")];
    const pick = (e) => { stopTyping(); ta.value = e.currentTarget.textContent.trim(); onInput(); ta.focus(); };
    ta.addEventListener("keydown", onKey);
    ta.addEventListener("input", onInput);
    examples.forEach((b) => b.addEventListener("click", pick));
    const off = spotOn(sophieFrame, send, fire);
    cleanup = () => { stopTyping(); off(); ta.removeEventListener("keydown", onKey); ta.removeEventListener("input", onInput); examples.forEach((b) => b.removeEventListener("click", pick)); };
  },
  work() {
    const btn = $(".freeze .work");
    const testBtn = $(".freeze .testdata");
    const os = $(".os");
    const mac = $('[data-os="mac"]');
    const tv = $(".testview");
    const frames = [...tv.querySelectorAll(".tv-page img")];
    const closeBox = tv.querySelector(".closeBtn");
    const links = downloads();
    mac.disabled = true;
    links.then(({ mac: url }) => { mac.hidden = !url; mac.disabled = false; });
    let closing;
    let doc = 0;
    const close = () => {
      if (os.hidden || os.classList.contains("out")) return;
      os.classList.add("out");
      closing = setTimeout(() => { os.hidden = true; os.classList.remove("out"); btn.focus(); }, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 160);
    };
    const open = () => {
      clearTimeout(closing);
      os.classList.remove("out");
      os.hidden = false;
      $('[data-os="win"]').focus();
    };
    const pick = async (e) => {
      const which = e.target.closest("[data-os]")?.dataset.os;
      if (which) { const url = (await links)[which]; if (url) location.href = url; close(); }
      else if (e.target === os || e.target.closest(".os-close")) close();
    };
    const show = (i) => {
      doc = (i + TEST_DOCS.length) % TEST_DOCS.length;
      frames.forEach((f, k) => { f.hidden = k !== doc; f.classList.remove("enter"); });
      void frames[doc].offsetWidth;
      frames[doc].classList.add("enter");
      tv.querySelector(".btab > div").textContent = TEST_DOCS[doc].tab;
      tv.querySelector(".addCont input").value = TEST_DOCS[doc].url;
      tv.querySelector(".tv-count").textContent = `${doc + 1} / ${TEST_DOCS.length}`;
    };
    const openTv = () => { tv.hidden = false; show(doc); tv.querySelector(".tv-next").focus(); };
    const closeTv = () => { tv.hidden = true; testBtn.focus(); };
    const tvClick = (e) => {
      if (e.target.closest(".tv-next")) show(doc + 1);
      else if (e.target.closest(".tv-prev")) show(doc - 1);
      else if (e.target.closest(".closeBtn")) closeTv();
    };
    const onKey = (e) => {
      if (!tv.hidden) {
        if (e.key === "Escape") closeTv();
        if (e.key === "ArrowRight" || e.key === " ") { e.preventDefault(); show(doc + 1); }
        if (e.key === "ArrowLeft") show(doc - 1);
      } else if (e.key === "Escape") close();
    };
    closeBox.setAttribute("role", "button");
    closeBox.setAttribute("aria-label", "닫기");
    closeBox.tabIndex = 0;
    btn.addEventListener("click", open);
    testBtn.addEventListener("click", openTv);
    os.addEventListener("click", pick);
    tv.addEventListener("click", tvClick);
    addEventListener("keydown", onKey);
    cleanup = () => {
      clearTimeout(closing);
      os.hidden = true;
      os.classList.remove("out");
      tv.hidden = true;
      btn.removeEventListener("click", open);
      testBtn.removeEventListener("click", openTv);
      os.removeEventListener("click", pick);
      tv.removeEventListener("click", tvClick);
      removeEventListener("keydown", onKey);
    };
  },
  async capture({ doc, from, to }) {
    const step = current;
    const box = await boxIn(doc, from, to);
    if (step === current) cleanup = startCapture(box);
  },
};

async function resetSophie() {
  watchLoad(sophieFrame);
  sophieFrame.contentWindow.location.reload();
  const doc = await loaded.get(sophieFrame);
  const ta = doc.querySelector("textarea");
  ta.value = "";
  ta.textContent = "";
  doc.querySelector("button[type=submit]").disabled = true;
}

function answer(question) {
  const doc = sophieFrame.contentDocument;
  doc.querySelector(".sophie-welcome")?.remove();
  const ta = doc.querySelector("textarea");
  ta.value = "";
  doc.querySelector("button[type=submit]").disabled = true;
  const turn = doc.createElement("article");
  turn.className = "sophie-turn";
  const user = doc.createElement("p");
  user.className = "sophie-user-message";
  user.textContent = question;
  const thinking = doc.createElement("p");
  thinking.className = "sophie-thinking";
  thinking.textContent = "관련 업무를 살펴보고 있어요.";
  turn.append(user, thinking);
  doc.querySelector(".sophie-log").append(turn);
}

function startCapture([x, y, w, h]) {
  const cap = $(".capture");
  cap.hidden = false;
  cap.innerHTML = `
    <div class="dim"></div>
    <div class="guide"></div>
    <div class="ghost" style="--w:${w}px;--h:${h}px"><div class="ghost-sel"></div><div class="ghost-cur">${CURSOR}<div class="tip">끌어서 박스 그리기</div></div></div>
    <div class="sel" hidden></div>
    <div class="size" hidden></div>
    <div class="bar" hidden><button type="button" data-a="cancel">취소</button><button type="button" class="ok glow" data-a="ok">완료 (Enter)</button></div>
    <div class="top">원하는 모니터에서 끌어서 영역 선택 → 완료<button type="button" data-a="esc">✕ 캡처 취소 (Esc)</button></div>`;
  const q = (s) => cap.querySelector(s);
  place(q(".guide"), [x - 2, y - 2, w + 4, h + 4]);
  place(q(".ghost-sel"), [x, y, 0, 0]);
  Object.assign(q(".ghost-cur").style, { left: `${x - 4}px`, top: `${y - 4}px` });
  const step = current;
  let start = null, box = null;

  const reset = () => { q(".dim").hidden = false; q(".ghost").hidden = false; q(".sel").hidden = true; q(".size").hidden = true; q(".bar").hidden = true; box = null; };
  const draw = ([a, b], [c, d]) => {
    box = [Math.min(a, c), Math.min(b, d), Math.abs(c - a), Math.abs(d - b)];
    place(q(".sel"), box);
    const size = q(".size");
    size.textContent = `${Math.round(box[2])} × ${Math.round(box[3])}`;
    Object.assign(size.style, { left: `${box[0]}px`, top: `${Math.max(0, box[1] - 26)}px` });
  };
  const down = (e) => {
    if (e.button !== 0 || e.target.closest("button")) return;
    start = toStage(e.clientX, e.clientY);
    q(".dim").hidden = true; q(".ghost").hidden = true; q(".bar").hidden = true;
    q(".sel").hidden = false; q(".size").hidden = false;
    draw(start, start);
    cap.setPointerCapture(e.pointerId);
  };
  const move = (e) => { if (start) draw(start, toStage(e.clientX, e.clientY)); };
  const up = () => {
    if (!start) return;
    start = null;
    if (!box || box[2] < 24 || box[3] < 24) { reset(); return; }
    const bar = q(".bar");
    bar.hidden = false;
    const below = box[1] + box[3] + 52 < H - 48;
    Object.assign(bar.style, { left: `${Math.max(8, box[0] + box[2] - 176)}px`, top: `${below ? box[1] + box[3] + 8 : box[1] + box[3] - 48}px` });
    bar.classList.remove("pop"); void bar.offsetWidth; bar.classList.add("pop");
  };
  const done = () => go(step + 1);
  const cancel = () => go(step - 1);
  const click = (e) => {
    const a = e.target.closest("[data-a]")?.dataset.a;
    if (a === "ok") done();
    else if (a === "cancel") reset();
    else if (a === "esc") cancel();
  };
  const key = (e) => {
    if (e.key === "Enter" && !q(".bar").hidden) done();
    if (e.key === "Escape") cancel();
  };
  cap.addEventListener("pointerdown", down);
  cap.addEventListener("pointermove", move);
  cap.addEventListener("pointerup", up);
  cap.addEventListener("click", click);
  addEventListener("keydown", key);
  return () => {
    cap.removeEventListener("pointerdown", down);
    cap.removeEventListener("pointermove", move);
    cap.removeEventListener("pointerup", up);
    cap.removeEventListener("click", click);
    removeEventListener("keydown", key);
    cap.hidden = true;
    cap.innerHTML = "";
  };
}

stage.addEventListener("click", (e) => {
  const to = e.target.closest("[data-go]")?.dataset.go;
  if (to === "prev") go(current - 1);
  if (to === "next") go(current + 1);
  if (to === "first") go(0);
});
addEventListener("keydown", (e) => {
  if (STEPS[current]?.target.kind === "capture" || e.target.closest?.("textarea") || !$(".os").hidden || !$(".testview").hidden) return;
  if (e.key === "ArrowRight") go(current + 1);
  if (e.key === "ArrowLeft") go(current - 1);
});

go(0);
