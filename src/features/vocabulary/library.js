import { $, $$, esc, askConfirm, toast } from "../../core/dom.js";
import { progress, save } from "../../core/store.js";
import { lastEx } from "../../core/examples.js";
import { stopSpeech } from "../../speech/index.js";
import { playListWord } from "./word-sound.js";
import { filtersFor, allWords, deckFilter, filterDeck, vocabDeck, studyDeck, studyTopic } from "./deck.js";
import { extraOf, keyOf, matchesWord } from "./catalog.js";
import { isExam } from "../../content/topics.js";
import { parts } from "../../content/pos/index.js";
import { otherSenses } from "../../content/senses/index.js";
import { initSenseDialog, initSenseForm } from "./word-senses.js";
import { exampleLine, playableSentenceHTML } from "./example.js";
import { listWord } from "./card.js";
import { bindReading, readingHTML, stopReading } from "./pronunciation-guide.js";
function renderDeck() {
  const tags = [["all", "全部"], ...filtersFor()];
  $("#deckFilters").innerHTML = tags
    .map(([k, n]) => `<button data-f="${k}" class="${k === deckFilter ? "active" : ""}">${n}</button>`)
    .join("");
  const q = $("#deckSearch").value.trim().toLowerCase();
  const pool = studyDeck();
  const all = pool.filter((w) => (deckFilter === "all" || w.tag === deckFilter) && matchesWord(w, q));
  // 搜整词时把词条放在例句里提到它的其他结果之前。
  if (q) all.sort((a, b) => Number(b.w.toLowerCase() === q) - Number(a.w.toLowerCase() === q));
  const list = isExam(vocabDeck) || studyTopic === "internet" ? all : all.slice(0, 200);
  $("#deckCount").textContent = pool.length;
  $("#deckShown").textContent =
    all.length > list.length
      ? `共 ${all.length} 个，显示前 ${list.length} 个，可用搜索查找`
      : `共 ${all.length} 个`;
  const now = Date.now();
  $("#deckList").innerHTML =
    list
      .map((w) => {
        const c = progress.cards[keyOf(w)];
        const st = !c
          ? `<span class="muted">未学</span>`
          : c.iv >= 21
            ? `<span style="color:var(--ok)">已掌握</span>`
            : c.due <= now
              ? `<span style="color:var(--accent)">待复习</span>`
              : `<span class="muted">${new Date(c.due).toLocaleDateString()} 复习</span>`;
        const del =
          w.tag === "mine" ? `<button class="del" data-del="${esc(w.w)}" title="删除">✕</button>` : "";
        if (isExam(vocabDeck)) {
          const { en, who } = exampleLine(w);
          return `<div class="exam-entry">
            <div class="deckitem">${listWord(w)}${st}</div>
            <button class="exam-line" data-say="${esc(en)}"${who ? ` data-who="${who}"` : ""} lang="en">${playableSentenceHTML(w)}</button>
            <div class="muted small">${esc(extraOf(w).exZh)}</div>
          </div>`;
        }
        return `<div class="deckitem">${listWord(w)}<span class="st">${st}</span>${del}</div>`;
      })
      .join("") || `<p class="muted">还没有内容</p>`;
}
export function addWord(w, zh, ex, pos, extra) {
  w = w.trim();
  if (!w) return false;
  if (allWords().some((x) => x.w.toLowerCase() === w.toLowerCase() || keyOf(x) === w.toLowerCase())) {
    toast(`"${w}" 已在词库中`);
    return false;
  }
  progress.custom.push({ w, zh: zh.trim(), ex: ex.trim(), tag: "mine", pos, ...extra });
  save();
  return true;
}

function openAddWord() {
  stopSpeech();
  $("#addW").value = $("#addZh").value = $("#addEx").value = $("#addPos").value = "";
  $("#addDlg").returnValue = "";
  $("#addReading").replaceChildren();
  $("#pasteExBox").hidden = !lastEx;
  $("#pasteExText").textContent = lastEx.length > 70 ? lastEx.slice(0, 70) + "…" : lastEx;
  $("#addDlg").showModal();
}
export function initLibrary(onChange) {
  for (const [code, [abbreviation, name]] of Object.entries(parts))
    $("#addPos").add(new Option(`${abbreviation} ${name}`, code));
  initSenseDialog();
  const senseForm = initSenseForm();
  $("#deckFilters").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b) {
      filterDeck(b.dataset.f);
      renderDeck();
    }
  });
  $("#deckSearch").addEventListener("input", () => renderDeck());
  $("#deckList").addEventListener("click", async (e) => {
    const s = e.target.closest("[data-say]");
    if (s) playListWord(s, { who: s.dataset.who });
    const d = e.target.closest("[data-del]");
    if (d && (await askConfirm(`删除生词 "${d.dataset.del}"？`))) {
      const removed = progress.custom.find((w) => w.w === d.dataset.del);
      if (removed) {
        for (const { pos } of otherSenses(removed))
          delete progress.shadow["sense:" + keyOf(removed) + ":" + pos];
        for (const pos of [removed.pos, ...otherSenses(removed).map((sense) => sense.pos)])
          delete progress.shadow["word:" + keyOf(removed) + ":" + (pos || "")];
      }
      progress.custom = progress.custom.filter((w) => w.w !== d.dataset.del);
      delete progress.cards[d.dataset.del.toLowerCase()];
      delete progress.shadow["card:" + d.dataset.del.toLowerCase()];
      save();
      onChange();
    }
  });
  $$(".add-word-btn").forEach(
    (b) =>
      (b.onclick = () => {
        senseForm.reset();
        openAddWord();
      }),
  );
  let previewTimer;
  const preview = $("#addReading");
  function clearPreview() {
    clearTimeout(previewTimer);
    stopReading(preview);
    preview.replaceChildren();
  }
  $("#addW").oninput = () => {
    clearPreview();
    const text = $("#addW").value.trim();
    if (!text) return;
    previewTimer = setTimeout(() => {
      const words = allWords();
      const key = text.toLowerCase();
      const word = words.find((entry) => entry.w === text) ||
        words.find((entry) => entry.w.toLowerCase() === key) || { w: text, tag: "mine" };
      preview.innerHTML = readingHTML(word);
      bindReading(preview, word);
    }, 250);
  };
  $("#pasteEx").onclick = () => {
    $("#addEx").value = lastEx;
  };
  $("#addDlg").addEventListener("close", () => {
    clearPreview();
    if ($("#addDlg").returnValue !== "ok") return;
    if (
      addWord($("#addW").value, $("#addZh").value, $("#addEx").value, $("#addPos").value, senseForm.read())
    ) {
      toast("已添加到单词，会作为新词出现");
      onChange();
    }
  });
}

export { renderDeck };
