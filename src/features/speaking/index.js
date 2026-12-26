import { $, $$, esc } from "../../core/dom.js";
import { localServer } from "../../core/device.js";
import { progress, save } from "../../core/store.js";
import { DAY, dateKey } from "../../core/dates.js";
import { prefetchSpeech, speak, stopSpeech } from "../../speech/index.js";
import { SCENARIOS, SCENE_CATS } from "../../content/index.js";
import { EXAMS, isExam } from "../../content/topics.js";
import { bindPractice, canPractice } from "../shadow/practice.js";
import { renderInterview } from "./interview.js";
import { stopMock } from "../mock/index.js";
// ---------- 口语情景 ----------
// 今日推荐：一个没练过的新情景 + 一个 3 天以上没练的旧情景
function todayScenes() {
  const fresh = SCENARIOS.find((s) => !progress.sceneDone[s.id]);
  const limit = dateKey(new Date(Date.now() - 3 * DAY));
  const old = SCENARIOS.filter((s) => progress.sceneDone[s.id] && progress.sceneDone[s.id] <= limit).sort(
    (a, b) => progress.sceneDone[a.id].localeCompare(progress.sceneDone[b.id]),
  )[0];
  return { fresh, old };
}
let openScene,
  sceneId = null,
  sceneCat = "all",
  hideEn = false,
  playlist = null;
function renderSpeak(route = "") {
  const [requestedId, mode, round] = route.split("/");
  const requested = requestedId && SCENARIOS.find((s) => s.id === requestedId);
  if (requested) {
    sceneId = requested.id;
    sceneCat = requested.cat;
  }
  const interview = mode === "qa" && requested && isExam(requested.cat);
  $("#scenes").hidden = !!interview;
  const back = $("#backToExam");
  if (interview) {
    back.hidden = false;
    back.textContent = "← 返回" + EXAMS[requested.cat].title + "词卡";
    renderInterview(requested, Number(round), openScene);
    return;
  }
  const { fresh, old } = todayScenes();
  if (!sceneId || !SCENARIOS.some((s) => s.id === sceneId)) sceneId = (fresh || old || SCENARIOS[0]).id;
  const doneN = SCENARIOS.filter((s) => progress.sceneDone[s.id]).length;
  const pick = (s, label) =>
    s
      ? `<button class="scene ${s.id === sceneId ? "active" : ""}" data-s="${s.id}"><small>${label}</small><span class="ic">${s.icon}</span> ${esc(s.title)}</button>`
      : "";
  const cats = [["all", "全部"], ...SCENE_CATS]
    .map(([k, n]) => `<button data-c="${k}" class="${k === sceneCat ? "active" : ""}">${n}</button>`)
    .join("");
  const list = SCENARIOS.filter((s) => sceneCat === "all" || s.cat === sceneCat);
  const summary = isExam(sceneCat)
    ? ""
    : canPractice
      ? `<div class="today-scenes">${pick(fresh, "🆕 今日新情景")}${pick(old, "🔁 今日复习")}
      <div class="muted small">已练 ${doneN} / ${SCENARIOS.length} 个情景</div></div>`
      : `<p class="muted small">选一个情景，听整段对话，也可以逐句慢听、跟读。</p>`;
  $("#scenes").innerHTML = `${summary}
    <div class="filters">${cats}</div>
    <div class="scene-grid">${list
      .map(
        (s) => `<button class="scene ${s.id === sceneId ? "active" : ""}" data-s="${s.id}">
      <span class="ic">${s.icon}</span> ${esc(s.title)}${progress.sceneDone[s.id] ? " ✅" : ""}<small>${s.lines.filter((l) => l.who === "you").length} 句要说</small></button>`,
      )
      .join("")}</div>`;
  const sc = SCENARIOS.find((s) => s.id === sceneId);
  const exam = EXAMS[sc.cat];
  back.hidden = !exam;
  if (exam) back.textContent = "← " + exam.title + " · " + exam.sections[sc.id.slice(sc.cat.length + 1)];
  $("#dialog").innerHTML = `
    <div class="row" style="justify-content:space-between;margin-bottom:8px">
      <h3 style="margin:0">${sc.icon} ${esc(sc.title)}</h3>
      <div class="row">
        ${exam ? '<button id="startInterview">考官问答</button>' : ""}
        <label class="small"><input type="checkbox" id="hideEn" ${hideEn ? "checked" : ""} style="width:auto"> 隐藏英文（挑战模式）</label>
        <button id="playAll">${playlist ? "■ 停止" : "▶ 整段播放"}</button>
      </div>
    </div>
    <p class="muted small">${exam ? "考场模拟对话。听考官怎么问，试着用英语回答。" : "🧑 是对方，🙋 是你。"}${canPractice ? "先听示范，再点「录音跟读」。" : ""}挑战模式下只看中文，试着自己说出英文。</p>
    ${sc.lines
      .map(
        (l, i) => `
      <div class="line ${l.who}" data-i="${i}">
        <div class="who${exam ? " exam-role" : ""}">${exam ? (l.who === "you" ? "你" : "考官") : l.who === "you" ? "🙋" : "🧑"}</div>
        <div class="body">
          <div class="en ${hideEn ? "hidden" : ""}" title="${hideEn ? "点击显示" : ""}">${esc(l.en)}</div>
          <div class="zhline">${esc(l.zh)}</div>
        </div>
        <div class="acts">
          ${canPractice && l.who === "you" ? `<button class="rec" data-rec="${i}" hidden>🎙 录音跟读</button>` : ""}
          <button data-play="${i}">🔊 ${l.who === "you" ? "示范" : "听"}</button>
          <button data-slow="${i}">🐢 慢速</button>
        </div>
      </div>`,
      )
      .join("")}`;
  const lines = sc.lines;
  if (exam) $("#startInterview").onclick = () => openScene(sc.id + "/qa");
  if (!localServer && !playlist) prefetchSpeech(null, lines[0], lines[1]);
  $$("#dialog [data-play]").forEach((b) => (b.onclick = () => playLine(lines[+b.dataset.play])));
  $$("#dialog [data-slow]").forEach((b) => (b.onclick = () => playLine(lines[+b.dataset.slow], 0.7)));
  $$("#dialog [data-rec]").forEach((b) => {
    // 从整段示范切到跟读时保留当前行，避免异步播放完成后重绘录音区。
    b.addEventListener("click", () => {
      if (!playlist) return;
      playlist = null;
      stopSpeech();
      $("#playAll").textContent = "▶ 整段播放";
      $$("#dialog .line").forEach((row) => (row.style.outline = ""));
    });
    const i = +b.dataset.rec,
      box = $(".body", b.closest(".line"));
    const onPass = () => {
      $(".en", box).classList.remove("hidden");
      progress.sceneDone[sc.id] = dateKey();
      save();
    };
    bindPractice(b, {
      key: "scene:" + sc.id + ":" + i,
      text: lines[i].en,
      who: lines[i].who,
      upcoming: lines.slice(i + 1, i + 3),
      onPass,
    });
  });
  $$("#dialog .en.hidden").forEach((el) => (el.onclick = () => el.classList.remove("hidden")));
  $("#hideEn").onchange = (e) => {
    hideEn = e.target.checked;
    renderSpeak();
  };

  $("#playAll").onclick = async () => {
    if (playlist) {
      stopScene();
      renderSpeak();
      return;
    }
    const current = Symbol();
    playlist = current;
    renderSpeak();
    for (let i = 0; i < lines.length && playlist === current; i++) {
      $$("#dialog .line").forEach(
        (el) => (el.style.outline = Number(el.dataset.i) === i ? "2px solid var(--accent)" : ""),
      );
      const playing = speak(lines[i].en, 1, { who: lines[i].who });
      if (!localServer && lines[i + 1]) prefetchSpeech(lines[i + 1], lines[i + 2]);
      if (!(await playing)) break;
      if (i + 1 < lines.length) await new Promise((r) => setTimeout(r, 280));
    }
    if (playlist === current) {
      playlist = null;
      renderSpeak();
    }
  };
}
function playLine({ en, who }, rate) {
  if (playlist) {
    stopScene();
    renderSpeak();
  }
  return speak(en, rate, { who });
}
export function stopScene() {
  stopMock();
  playlist = null;
  stopSpeech();
}
export function resetScene() {
  sceneId = null;
  sceneCat = "all";
  hideEn = false;
}
export function initSpeaking(showTab) {
  openScene = (route) => showTab("speak", route);
  $("#backToExam").onclick = () => {
    const scene = SCENARIOS.find((s) => s.id === sceneId);
    showTab(scene.cat, scene.id.slice(scene.cat.length + 1));
  };
  $("#scenes").addEventListener("click", (e) => {
    const c = e.target.closest("[data-c]");
    if (c) {
      stopScene();
      sceneCat = c.dataset.c;
      if (sceneCat !== "all") sceneId = SCENARIOS.find((s) => s.cat === sceneCat).id;
      history.replaceState(null, "", "#speak" + (sceneCat === "all" ? "" : "/" + sceneId));
      renderSpeak();
      return;
    }
    const b = e.target.closest("[data-s]");
    if (!b) return;
    stopScene();
    sceneId = b.dataset.s;
    history.replaceState(null, "", "#speak/" + sceneId);
    renderSpeak();
    $("#dialog").scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

export { renderSpeak };
