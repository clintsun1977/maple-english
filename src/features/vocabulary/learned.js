import { $, $$, toast } from "../../core/dom.js";
import { progress, save } from "../../core/store.js";
import { prefetchSpeech, stopSpeech } from "../../speech/index.js";
import { IDIOM_CATS } from "../../content/index.js";
import { allWords, isIdiom } from "./deck.js";
import { keyOf, IDIOM_LIST, TAGS, matchesWord } from "./catalog.js";
import { listWord, wordHTML, answerHTML, showCardTop } from "./card.js";
import { stopReading } from "./pronunciation-guide.js";
import { bindWordSounds, playListWord, selectedPart } from "./word-sound.js";
import { bindRelations, wordTools } from "./relations.js";
import { bindExample, cardAudio, exampleLine } from "./example.js";
import { buildQueue } from "./practice.js";
// ---------- 已学：自由复习 ----------
let learnedKind = "all",
  learnedOrder = [],
  learnedPos = 0,
  learnedRevealed = false;
function learnedAll() {
  const src =
    learnedKind === "words"
      ? allWords()
      : learnedKind === "idioms"
        ? IDIOM_LIST
        : [...allWords(), ...IDIOM_LIST];
  return src.filter((w) => progress.cards[keyOf(w)]);
}
function shuffleLearned() {
  learnedOrder = learnedAll();
  for (let i = learnedOrder.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [learnedOrder[i], learnedOrder[j]] = [learnedOrder[j], learnedOrder[i]];
  }
  learnedPos = 0;
  learnedRevealed = false;
}
function renderLearned() {
  if (!learnedOrder.length || learnedPos >= learnedOrder.length) shuffleLearned();
  const el = $("#learnedFlash"),
    dock = $("#learnedDock"),
    n = learnedOrder.length;
  stopReading(el);
  $("#learnedInfo").textContent = n ? `第 ${learnedPos + 1} / ${n} 个` : "";
  const spacer = `<button class="dock-spacer" tabindex="-1" aria-hidden="true">·</button>`;
  if (!n) {
    stopSpeech();
    el.innerHTML = `<div style="font-size:48px">📭</div><h2>还没有学过的${learnedKind === "idioms" ? "俗语" : learnedKind === "words" ? "单词" : "内容"}</h2><p class="muted">先去「单词」或「俗语」学几个，再回来复习。</p>`;
    dock.innerHTML = "";
    dock.classList.remove("pre");
    renderLearnedList();
    return;
  }
  const w = learnedOrder[learnedPos];
  const cat = (w.idiom ? IDIOM_CATS : TAGS)[w.tag] || w.tag;
  let html = wordTools(w, (w.idiom ? "💬 俗语" : "📖 单词") + " · " + cat) + wordHTML(w);
  let dk = `<button id="lPlay">🔊 发音</button>`;
  if (learnedRevealed) {
    html += answerHTML(w, "lEx");
    dk +=
      (w.ex ? `<button id="lExPlay">🔈 例句</button>` : spacer) +
      `<button class="rate-btn r0" id="lAgain">没记住<small>加入复习队列</small></button><button class="primary" id="lNext">下一个 →</button>`;
  } else {
    // 占位按钮和"没记住"一样高，显示答案前后每个按钮位置不变
    dk += `<button class="primary" id="lReveal">显示答案</button><button class="rate-btn dock-spacer" tabindex="-1" aria-hidden="true">没记住<small>-</small></button><button id="lNext">下一个 →</button>`;
  }
  const initial = learnedRevealed ? selectedPart(el) : undefined;
  el.innerHTML = html;
  const reading = bindWordSounds(el, w, initial);
  bindRelations(el, w, reading);
  dock.innerHTML = dk;
  dock.classList.toggle("pre", !learnedRevealed);
  $("#lPlay").onclick = reading.play;
  const upcoming = cardAudio(learnedOrder[learnedPos + 1]);
  if ($("#lReveal"))
    $("#lReveal").onclick = () => {
      learnedRevealed = true;
      renderLearned();
      $("#lExPlay")?.click();
    };
  bindExample(w, "lEx", upcoming, reading);
  if ($("#lAgain"))
    $("#lAgain").onclick = () => {
      progress.cards[keyOf(w)].due = Date.now();
      save();
      if (!!w.idiom === isIdiom()) buildQueue();
      toast("已加入复习队列");
      learnedPos++;
      learnedRevealed = false;
      renderLearned();
      showCardTop(el);
    };
  $("#lNext").onclick = () => {
    learnedPos++;
    learnedRevealed = false;
    renderLearned();
    showCardTop(el);
  };
  if (!learnedRevealed) {
    reading.play();
    if (w.ex) prefetchSpeech(exampleLine(w));
  }
  renderLearnedList();
}
function renderLearnedList() {
  const all = learnedAll().sort(
    (a, b) => (progress.cards[keyOf(b)].t0 || 0) - (progress.cards[keyOf(a)].t0 || 0),
  );
  const q = $("#learnedSearch").value.trim().toLowerCase();
  const hit = all.filter((w) => matchesWord(w, q));
  const list = hit.slice(0, 300);
  $("#learnedCount").textContent = all.length;
  $("#learnedShown").textContent =
    hit.length > list.length
      ? `共 ${hit.length} 个，显示最近学的 ${list.length} 个，可用搜索查找`
      : `共 ${hit.length} 个，最近学的在前`;
  $("#learnedList").innerHTML =
    list
      .map((w) => {
        return `<div class="deckitem">${listWord(w)}<span class="st muted">${w.idiom ? "俗语" : "单词"}</span></div>`;
      })
      .join("") || `<p class="muted">还没有内容</p>`;
}
export function initLearned() {
  $("#learnedKind").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    learnedKind = b.dataset.k;
    $$("#learnedKind button").forEach((x) => x.classList.toggle("active", x === b));
    shuffleLearned();
    renderLearned();
  });
  $("#learnedShuffle").onclick = () => {
    shuffleLearned();
    renderLearned();
    toast("已打乱顺序");
  };
  $("#learnedSearch").addEventListener("input", renderLearnedList);
  $("#learnedList").addEventListener("click", (e) => {
    const s = e.target.closest("[data-say]");
    if (s) playListWord(s);
  });
}

export { shuffleLearned, renderLearned };
