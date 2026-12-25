import { $, $$ } from "./core/dom.js";
import { initLayout } from "./core/layout.js";
import { rememberExample } from "./core/examples.js";
import { clearAudioCache } from "./speech/audio.js";
import { initSpeech } from "./speech/index.js";
import { initLogin } from "./features/login.js";
import { initSettings, bindSettings } from "./features/settings.js";
import { initHome, applyFocus, renderHome } from "./features/home.js";
import { initDict, renderDict } from "./features/listen.js";
import { initSpeaking, resetScene, renderSpeak, stopScene } from "./features/speaking/index.js";
import { initVocabulary, setDeck, renderVocabulary } from "./features/vocabulary/index.js";
import { initCoach, clearCoachCache } from "./features/vocabulary/coach.js";
import { initShadow } from "./features/shadow/practice.js";
import { initLearned, shuffleLearned, renderLearned } from "./features/vocabulary/learned.js";
import { localServer } from "./core/device.js";
import { mountViews } from "./core/views.js";

await mountViews();
if (!localServer) {
  $$(".desktop-only").forEach((el) => (el.hidden = true));
  $("#home .hero-text p").textContent =
    "首次使用 Kokoro 朗读需联网下载约 105 MB，浏览器会缓存模型。下载期间可先听首批示范。";
  $("#shadowStatus").textContent = "网页版支持慢听和留白跟读。录音评分请使用电脑完整版。";
}

function showTab(t) {
  const navTab = t; // 导航高亮用：俗语也是单词页，只是换成俗语库
  if (t === "idioms") {
    setDeck("idioms");
    t = "vocab";
  } else if (t === "vocab") setDeck("words");
  document.body.dataset.tab = t;
  $$("#tabs button").forEach((b) => b.classList.toggle("active", b.dataset.tab === navTab));
  $$(".page").forEach((p) => p.classList.toggle("active", p.id === t));
  stopScene();
  if (t === "home") renderHome();
  if (t === "vocab") renderVocabulary();
  if (t === "listen") renderDict();
  if (t === "learned") {
    shuffleLearned();
    renderLearned();
  }
  if (t === "speak") renderSpeak();
  history.replaceState(null, "", "#" + navTab);
}
$("#tabs").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (b) showTab(b.dataset.tab);
});

function restoreProfile(tab) {
  clearAudioCache();
  clearCoachCache();
  rememberExample("");
  resetScene();
  bindSettings();
  applyFocus();
  showTab(tab);
}

initLayout();
const speechReady = Promise.all([initSpeech(), localServer && initShadow()]).then(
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
initLearned();
initDict();
initSpeaking();
initSettings(() => restoreProfile("home"));
initLogin(async () => {
  await speechReady;
  const tab = location.hash.slice(1);
  restoreProfile($$("#tabs button").some((b) => b.dataset.tab === tab) ? tab : "home");
});
