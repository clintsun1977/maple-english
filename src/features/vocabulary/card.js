import { $, esc } from "../../core/dom.js";
import { exampleHTML } from "./example.js";
import { ORIGINS } from "../../content/index.js";
import { partCode, parts } from "../../content/pos/index.js";
import { otherSenses, sensesFor } from "../../content/senses/index.js";
import { extraOf, keyOf } from "./catalog.js";
import { partIpa } from "../../content/senses/sounds.js";
import { partButton, soundAttributes, stressHTML } from "./word-sound.js";
import { readingHTML } from "./pronunciation-guide.js";
// 俗语来源（中文介绍），显示在答案下方
const originHtml = (w) => {
  const o = w.idiom ? ORIGINS[w.w.toLowerCase()] : "";
  return o ? `<div class="origin"><span class="origin-h">📜 来源</span>${esc(o)}</div>` : "";
};
export function partHTML(w, compact = false, primaryOnly = false) {
  const first = partButton(w, partCode(w), compact);
  if (primaryOnly) return first;
  const more = otherSenses(w);
  if (!more.length) return first;
  return `<span class="word-parts${partIpa(w) ? " has-variants" : ""}">${first}${more.map(({ pos }) => partButton(w, pos, compact)).join("")}</span>`;
}

function listWord(w) {
  const x = extraOf(w);
  const ipa = x.ipa && !partIpa(w) ? `<span class="muted small ipa-sm">${esc(x.ipa)}</span>` : "";
  const term = `<b lang="en" ${soundAttributes(w)}>${esc(w.w)}</b>`;
  const full = x.say ? `<small class="full-form">${esc(x.en)}</small>` : "";
  const senses = sensesFor(w, x);
  if (senses.length > 1) {
    const meanings = senses
      .map(
        ({ pos, zh }) => `<span class="list-use">${partButton(w, pos, true)} <span>${esc(zh)}</span></span>`,
      )
      .join("");
    return `<span class="list-term">${term}${ipa}</span>
      <div class="list-meanings">
        ${meanings}${full}<button type="button" class="sense-link" data-senses="${esc(keyOf(w))}" aria-haspopup="dialog">查看例句 ›</button>
      </div>`;
  }
  return `<span class="list-term">${term}${partHTML(w, true)}</span>${ipa}<span class="muted">${esc(w.zh)}${full}</span>`;
}

// 一张卡有多组用法时，读完最后一组后翻到下一张，让词头重新可见。
export function showCardTop(el) {
  const offset = el.getBoundingClientRect().top - $(".topbar").getBoundingClientRect().bottom - 8;
  if (offset < 0) window.scrollBy(0, offset);
}

export function wordHTML(w) {
  const x = extraOf(w);
  let html = `<div class="word-line"><span lang="en" class="word${w.idiom ? " idiom" : ""}">${esc(w.w)}</span>${partHTML(w)}</div>`;
  if (x.ipa && !partIpa(w)) html += `<div class="ipa">${esc(x.ipa)}</div>`;

  return html + readingHTML(w);
}
export function answerHTML(w, id) {
  const x = extraOf(w);
  const senses = sensesFor(w, x);
  const definition = x.en ? `<div class="en-def"><span class="tagpill">EN</span> ${esc(x.en)}</div>` : "";
  if (senses.length > 1) {
    const sections = senses.map(({ pos, zh, ex, exZh }, i) => {
      const exampleId = i ? `${id}-${pos}` : id;
      const sentence = ex ? exampleHTML({ ...w, ex }, exampleId, exZh, true) : "";
      return `<section class="word-sense" data-pos="${pos}" aria-label="${parts[pos][1]}">
        <h3>${partButton(w, pos)} <span lang="zh">${esc(zh)}</span></h3>
        ${stressHTML(partIpa(w, pos))}
        ${i === 0 ? definition : ""}
        ${sentence}
      </section>`;
    });
    return `<div class="word-senses">${sections.join("")}</div>`;
  }
  let html = "";
  html += `<div class="zh">${esc(w.zh || "（未填写释义）")}</div>`;
  html += definition;
  if (w.ex) html += exampleHTML(w, id, senses[0].exZh);
  html += originHtml(w);

  return html;
}

export { listWord };
