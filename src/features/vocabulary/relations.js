import { $, $$, esc } from "../../core/dom.js";
import { relationsFor } from "../../content/relations/index.js";
import { primaryMeaning, sensesFor } from "../../content/senses/index.js";
import { speak, stopSpeech } from "../../speech/index.js";
import { extraOf } from "./catalog.js";
import { partButton, playListWord } from "./word-sound.js";
import { VOCAB_TOPICS } from "../../content/topics.js";
import { partCode } from "../../content/pos/index.js";
import { relatedWords } from "../dictionary/related.js";

const kinds = { synonyms: "近义词", antonyms: "反义词" };

export function wordTools(card, label, visible = true) {
  const tag = `<span class="tagpill">${esc(label)}</span>`;
  if (!visible || card.idiom) return tag;
  return `<div class="word-tools">${tag}<div>${Object.entries(kinds)
    .map(
      ([kind, title]) =>
        `<button type="button" data-relation="${kind}" aria-haspopup="dialog">${title}</button>`,
    )
    .join("")}</div></div>`;
}

function renderList(list, card, kind, entries, pos) {
  let hint =
    kind === "synonyms"
      ? '<div class="muted small">含近义词和相近说法，具体用法要看语境。点词听发音。</div>'
      : "";
  if (!entries.length) {
    hint = `<div class="muted">这个词义暂未收录合适的${kinds[kind]}。</div>`;
    // 只作补充，不能把单词的定义当成可互换的同义词。
    const { en, say } = extraOf(card);
    if (kind === "synonyms" && en && pos === partCode(card)) {
      hint += `<strong>${say ? "缩写全称" : "英文释义"}</strong>`;
      entries = [{ word: en, zh: primaryMeaning(card) }];
    }
  }
  list.innerHTML =
    hint +
    entries
      .map(
        ({ word, zh }) => `<button type="button" class="related-word">
          <span lang="en">${esc(word)}</span><span class="muted">${esc(zh)}</span>
          <span aria-hidden="true">🔊</span></button>`,
      )
      .join("");
  $$("button", list).forEach((button, i) => {
    button.onclick = () => speak(entries[i].word);
  });
}

let requestId = 0;
async function showRelations(card, kind, sense) {
  const pos = sense?.pos || partCode(card);
  const request = ++requestId;
  const dialog = $("#wordRelations");
  const list = $("#relationList");
  const tabs = $$("#relationKinds button");
  let results;
  function select(next) {
    stopSpeech();
    kind = next;
    for (const tab of tabs) {
      const selected = tab.dataset.kind === kind;
      tab.setAttribute("aria-pressed", selected);
      tab.classList.toggle("active", selected);
    }
    if (results) renderList(list, card, kind, results[kind], pos);
  }
  $("#relationTitle").textContent = card.w;
  $("#relationPart").innerHTML = partButton(card, pos);
  const part = $("#relationPart .word-pos");
  if (part) part.onclick = () => playListWord(part);
  $("#relationMeaning").textContent = sense?.zh || primaryMeaning(card) || "";
  list.textContent = "正在查找…";
  for (const tab of tabs) tab.onclick = () => select(tab.dataset.kind);
  select(kind);
  dialog.onclose = stopSpeech;
  dialog.showModal();
  tabs.find((tab) => tab.dataset.kind === kind).focus();
  try {
    results =
      (sense || card.tag === "mine") && !Object.hasOwn(VOCAB_TOPICS, card.tag)
        ? await relatedWords(card.w, pos)
        : await relationsFor(card);
  } catch {
    if (dialog.open && request === requestId) list.textContent = "词义关系加载失败，请检查网络后重试。";
    return;
  }
  if (dialog.open && request === requestId) renderList(list, card, kind, results[kind], pos);
}

export function bindRelations(el, card, reading, senses) {
  for (const button of $$("[data-relation]", el))
    button.onclick = () => {
      const selected =
        senses || (card.tag === "mine" || reading.pos !== partCode(card) ? sensesFor(card) : null);
      showRelations(
        card,
        button.dataset.relation,
        selected?.find((s) => s.pos === reading.pos),
      );
    };
}
