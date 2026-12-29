import { $, $$, esc } from "../../core/dom.js";
import { parts } from "../../content/pos/index.js";
import { partIpa } from "../../content/senses/sounds.js";
import { extraOf, TAGS, keyOf, pronunciation } from "../vocabulary/catalog.js";
import { addWord, renderDeck } from "../vocabulary/library.js";
import { exampleHTML, bindSentence } from "../vocabulary/example.js";
import { stressHTML, bindWordSounds } from "../vocabulary/word-sound.js";
import { readingHTML } from "../vocabulary/pronunciation-guide.js";
import { bindPractice } from "../shadow/practice.js";
import { bindRelations } from "../vocabulary/relations.js";
import { speak } from "../../speech/index.js";
import { lookupSenses, practiceLine, studyCard, usageFor } from "./study.js";

export function sourceName(item) {
  if (!item.card) return item.senses ? "日常英语" : "英汉词典";
  return item.card.idiom ? "俗语" : TAGS[item.card.tag] || "单词";
}

function definition(card, { pos, zh }, i) {
  const ipa = partIpa(card, pos);
  const part = parts[pos];
  const button = part
    ? `<button type="button" class="word-pos" data-sense="${i}" data-read-pos="${pos}" aria-label="听${part[1]}读音">
    <span class="pos-name">${part.join(" ")}</span>${ipa ? `<span class="pos-ipa">/${esc(ipa)}/</span>` : ""}
  </button>`
    : "";
  return `<section class="lookup-sense">
    <h4>${button} ${esc(zh || "未填写释义")}</h4>
    ${ipa ? stressHTML(ipa) : ""}
    <div data-usage="${i}"></div>
  </section>`;
}

function showExample(el, card, sense, i, reading, shared = false) {
  const box = $(`[data-usage="${i}"]`, el);
  const id = "lookupEx" + i;
  const line = { ...card, ...sense, line: i ? undefined : card.line };
  box.innerHTML = exampleHTML(line, id, line.exZh, true);
  const button = $(".ex", box);
  button.classList.add("lookup-example");
  button.dataset.example = i;
  const key = i
    ? "sense:" + keyOf(card) + ":" + sense.pos
    : (el.dataset.separate ? "lookup:" : "card:") + keyOf(card);
  bindSentence(line, id, [], key, () => {
    if (!shared) reading.select(sense.pos);
  });
}

function bindSave(button, card, saved) {
  if (!button) return;
  const key = card.w.toLowerCase();
  function update() {
    button.disabled = saved.has(key);
    button.textContent = button.disabled ? "已加入我的生词" : "＋ 加入我的生词";
  }
  update();
  button.onclick = () => {
    const { w, zh, ex, pos, ...rest } = card;
    if (!addWord(w, zh, ex || "", pos || "", rest)) return;
    saved.add(key);
    update();
    if (document.body.dataset.tab === "vocab") renderDeck();
  };
}

// 语料只为当前词条加载。切换输入、关闭弹窗后不再写入旧节点。
async function loadUsage(el, card, reading, saved) {
  const container = $('[data-usage="0"]', el);
  const save = $("[data-save-word]", el);
  if (save) save.disabled = true;
  container.innerHTML = '<span class="muted small" role="status">正在查找例句…</span>';
  const sample = await usageFor(card.w);
  if (!el.isConnected) return;
  Object.assign(card, { practiceLine: false }, sample || practiceLine(card.w));
  showExample(el, card, card, 0, reading, true);
  if (!sample) {
    const retry = document.createElement("button");
    retry.textContent = "用法例句未载入，点此重试";
    retry.onclick = () => loadUsage(el, card, reading, saved);
    container.append(retry);
  }
  bindSave(save, card, saved);
}

export function showForms(el, item) {
  if (!item.forms?.length || $(".lookup-forms", el)) return;
  const forms = document.createElement("div");
  forms.className = "lookup-forms";
  forms.innerHTML = `<span>词形</span>${item.forms.map((form) => `<button type="button" lang="en" data-read-form>${esc(form)}</button>`).join("")}`;
  for (const button of $$("[data-read-form]", forms)) button.onclick = () => speak(button.textContent);
  el.insertBefore(forms, $("[data-save-word]", el));
}

// 输入过程中不调用示范合成或麦克风。课程例句复用原来的记录键、角色和发音提示。
export function showDetail(el, item, saved) {
  const { word } = item;
  const senses = lookupSenses(item);
  const card = studyCard(item, senses);
  // 同名补充词条的语料和课程原句不同，应各自记录成绩。
  if (item.inCourse) el.dataset.separate = "true";
  const extra = extraOf(card);
  const ipa = extra.ipa && !partIpa(card) ? `<div class="lookup-ipa">${esc(extra.ipa)}</div>` : "";
  const english = extra.en ? `<div class="lookup-english" lang="en">${esc(extra.en)}</div>` : "";
  const relations = card.idiom
    ? ""
    : `<button data-relation="synonyms" aria-haspopup="dialog">近义词</button><button data-relation="antonyms" aria-haspopup="dialog">反义词</button>`;
  const needsUsage = !item.senses || (card.tag === "mine" && !card.ex && !senses.some((s) => s.ex));
  const commonExample = card.source || card.practiceLine || needsUsage;
  el.innerHTML = `<div class="lookup-term">
      <h3 lang="en">${esc(word)}</h3>
      <button type="button" data-pronounce>▶ 发音</button>
      <span class="lookup-source">${esc(sourceName(item))}</span>
    </div>${ipa}
    <div class="lookup-tools">${relations}<button data-word-practice hidden></button></div>
    <div class="lookup-reading">${readingHTML(card)}</div>
    ${english}
    ${senses.map((sense, i) => definition(card, sense, i)).join("")}
    ${commonExample ? '<div class="lookup-context"></div>' : ""}
    ${!item.card && !item.inCourse ? '<button type="button" data-save-word>＋ 加入我的生词</button>' : ""}`;
  if (commonExample) $(".lookup-context", el).append($('[data-usage="0"]', el));
  const practice = $("[data-word-practice]", el);
  const reading = bindWordSounds(el, card, undefined, (pos) => {
    bindPractice(practice, {
      key: "word:" + keyOf(card) + ":" + (pos || ""),
      text: word,
      pronounce: () => pronunciation(card),
      wordIpa: partIpa(card, pos),
      wordOnly: true,
    });
  });
  $("[data-pronounce]", el).onclick = reading.play;
  showForms(el, item);
  bindRelations(el, card, reading, senses);
  if (needsUsage) {
    loadUsage(el, card, reading, saved);
    return;
  }
  for (const [i, sense] of senses.entries()) {
    if (sense.ex) showExample(el, card, sense, i, reading, commonExample);
  }
  bindSave($("[data-save-word]", el), card, saved);
}
