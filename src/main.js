import { $, $$ } from "./core/dom.js";
import { initLayout } from "./core/layout.js";
import { rememberExample } from "./core/examples.js";
import { clearAudioCache } from "./speech/audio.js";
import { initSpeech } from "./speech/index.js";
import { initLogin } from "./features/login.js";
import { initSettings, bindSettings } from "./features/settings.js";
import { initHome, applyFocus, renderHome } from "./features/home.js";
import { initDict, renderDict } from "./features/listen.js";
import { initDictionary } from "./features/dictionary/index.js";
import { initSpeaking, resetScene, renderSpeak, stopScene } from "./features/speaking/index.js";
import { openMock } from "./features/mock/index.js";
import { initVocabulary, openWordTopic, setDeck, renderVocabulary } from "./features/vocabulary/index.js";
import { renderTopics } from "./features/vocabulary/topics.js";
import { isInternetTopic } from "./features/vocabulary/catalog.js";
import { initCoach, clearCoachCache } from "./features/vocabulary/coach.js";
import { canPractice, initShadow } from "./features/shadow/practice.js";
import { initPronunciation, renderPronunciation } from "./features/pronunciation/index.js";
import { initLearned, shuffleLearned, renderLearned } from "./features/vocabulary/learned.js";
import { localServer } from "./core/device.js";
import { mountViews } from "./core/views.js";
import { EXAMS, isExam } from "./content/topics.js";

await mountViews();
if (!localServer) {
  const sections = Object.keys(EXAMS.casi.sections).length;
  $("#home .hero-text p").textContent =
    `「网络语」可以一起练流行语和缩写，枪牌和 CASI 各有 ${sections} 个考场场景。` +
    (canPractice ? "点「模拟考试」用英语作答，检查内容和发音。" : "点「考官问答」听问题和示范。");
}
if (!canPractice) {
  $$(".practice-only").forEach((el) => (el.hidden = true));
  $("#shadowStatus").textContent = "要录音跟读，请打开 Maple English 网页版或电脑完整版。";
}

function showTab(navTab, detail = "") {
  if (navTab === "pronounce" && !canPractice) navTab = "home";
  const exam = isExam(navTab);
  const mock = canPractice && exam && detail === "mock";
  const t = mock ? "speak" : navTab === "idioms" || exam ? "vocab" : navTab;
  if (exam && !mock) {
    if (detail !== "basics" && !Object.hasOwn(EXAMS[navTab].sections, detail)) detail = "";
    setDeck(navTab, detail || "all");
  } else if (navTab === "vocab") {
    detail = openWordTopic(detail);
  } else if (!mock) {
    if (navTab === "idioms") setDeck("idioms");
    if (t !== "speak" && t !== "pronounce" && t !== "listen") detail = "";
  }
  document.body.dataset.tab = t;
  const activeTab = exam || (navTab === "vocab" && isInternetTopic(detail)) ? "topics" : navTab;
  $$("#tabs button").forEach((b) => {
    const active = b.dataset.tab === activeTab;
    b.classList.toggle("active", active);
    if (active) b.setAttribute("aria-current", "page");
    else b.removeAttribute("aria-current");
  });
  $$(".page").forEach((p) => p.classList.toggle("active", p.id === t));
  stopScene();
  if (t === "home") renderHome();
  if (t === "topics") renderTopics();
  if (t === "vocab") renderVocabulary();
  if (t === "listen") detail = renderDict(detail);
  if (t === "learned") {
    shuffleLearned();
    renderLearned();
  }
  if (mock) openMock(navTab, showTab);
  else if (t === "speak") renderSpeak(detail);
  if (t === "pronounce") renderPronunciation(detail);
  history.replaceState(null, "", "#" + navTab + (detail ? "/" + detail : ""));
  window.scrollTo(0, 0);
  $("#tabs .active").scrollIntoView({ block: "nearest", inline: "nearest" });
}
$("#tabs").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (b) showTab(b.dataset.tab);
});

function restoreProfile(tab, detail) {
  clearAudioCache();
  clearCoachCache();
  rememberExample("");
  resetScene();
  bindSettings();
  applyFocus();
  showTab(tab, detail);
}

initLayout();
const speechReady = Promise.all([initSpeech(), canPractice && initShadow()]).then(
  ([speechError, shadowError]) => {
    const message = speechError || shadowError;
    if (!message) return;
    const warning = document.createElement("div");
    warning.className = "tipbox";
    warning.setAttribute("role", "alert");
    warning.textContent = message + " ";
    const retry = document.createElement("button");
    retry.textContent = "刷新重试";
    retry.onclick = () => location.reload();
    warning.append(retry);
    $("main").prepend(warning);
  },
);
if (localServer) initCoach();
initHome(showTab);
initVocabulary(showTab);
initDictionary();
initLearned();
initDict();
initSpeaking(showTab);
if (canPractice) initPronunciation(showTab);
initSettings(() => restoreProfile("home"));
initLogin(async () => {
  await speechReady;
  const [tab, ...parts] = location.hash.slice(1).split("/");
  const detail = tab === "speak" ? parts.join("/") : parts[0];
  restoreProfile(isExam(tab) || $$("#tabs button").some((b) => b.dataset.tab === tab) ? tab : "home", detail);
});
