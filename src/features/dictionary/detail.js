import { $, $$, esc } from "../../core/dom.js";
import { parts } from "../../content/pos/index.js";
import { partIpa } from "../../content/senses/sounds.js";
import { extraOf, TAGS, wordAudio } from "../vocabulary/catalog.js";
import { addWord, renderDeck } from "../vocabulary/library.js";
import { sentenceHTML, speakExample } from "../vocabulary/example.js";
import { stressHTML } from "../vocabulary/word-sound.js";
import { speak } from "../../speech/index.js";

export function sourceName(item) {
  if (!item.card) return item.senses ? "日常英语" : "英汉词典";
  return item.card.idiom ? "俗语" : TAGS[item.card.tag] || "单词";
}

function definition(item, sense, i) {
  const { pos, zh, ex, exZh } = sense;
  const ipa = partIpa(item.card || { tag: "mine", w: item.word }, pos);
  const part = parts[pos];
  const button = part
    ? `<button type="button" class="word-pos" data-sense="${i}" aria-label="听${part[1]}读音">
    <span class="pos-name">${part.join(" ")}</span>${ipa ? `<span class="pos-ipa">/${esc(ipa)}/</span>` : ""}
  </button>`
    : "";
  const sentence = ex
    ? `<button type="button" class="lookup-example" data-example="${i}" lang="en" title="听例句"><span aria-hidden="true">▶</span> ${sentenceHTML({ w: item.word, ex }, true)}</button>`
    : "";
  return `<section class="lookup-sense">
    <h4>${button} ${esc(zh || "未填写释义")}</h4>
    ${ipa ? stressHTML(ipa) : ""}
    ${sentence}
    ${exZh ? `<div class="muted">${esc(exZh)}</div>` : ""}
  </section>`;
}

// 只在点播时合成，不为输入过程中命中的每个词预读例句，也不覆盖学习卡的最近例句。
export function showDetail(el, item, saved) {
  const { card, word, senses, zh } = item;
  const extra = card ? extraOf(card) : {};
  const ipa = extra.ipa && !partIpa(card) ? `<span class="lookup-ipa">${esc(extra.ipa)}</span>` : "";
  const english = extra.en ? `<div class="lookup-english" lang="en">${esc(extra.en)}</div>` : "";
  const meanings = senses
    ? senses.map((sense, i) => definition(item, sense, i)).join("")
    : zh
        .split(/；(?=[a-z]+\. )/)
        .map((line) => `<p>${esc(line)}</p>`)
        .join("");
  el.innerHTML = `<div class="lookup-term">
      <h3 lang="en">${esc(word)}</h3>
      <button type="button" data-pronounce>▶ 发音</button>
      <span class="lookup-source">${esc(sourceName(item))}</span>
    </div>${ipa}${english}${meanings}
    ${!card && !item.inCourse ? '<button type="button" data-save-word>＋ 加入我的生词</button>' : ""}`;
  const buttons = $$("[data-sense]", el);
  let current = 0;
  function select(i) {
    current = i;
    for (const button of buttons)
      button.setAttribute("aria-pressed", String(Number(button.dataset.sense) === i));
  }
  function play() {
    const sense = senses?.[current];
    return speak(wordAudio(card || { tag: "mine", w: word }, sense?.pos));
  }
  select(0);
  $("[data-pronounce]", el).onclick = play;
  for (const button of buttons)
    button.onclick = () => {
      select(Number(button.dataset.sense));
      play();
    };
  for (const button of $$("[data-example]", el))
    button.onclick = () => {
      select(Number(button.dataset.example));
      const ex = senses[current].ex;
      if (card) speakExample({ ...card, ex, line: current ? undefined : card.line });
      else speakExample({ w: word, ex });
    };
  const save = $("[data-save-word]", el);
  if (!save) return;
  function update() {
    save.disabled = saved.has(word.toLowerCase());
    save.textContent = save.disabled ? "已加入我的生词" : "＋ 加入我的生词";
  }
  update();
  save.onclick = () => {
    const [first, ...more] = senses || [{ zh }];
    if (!addWord(word, first.zh, first.ex || "", first.pos || "", { exZh: first.exZh, senses: more })) return;
    saved.add(word.toLowerCase());
    update();
    if (document.body.dataset.tab === "vocab") renderDeck();
  };
}
