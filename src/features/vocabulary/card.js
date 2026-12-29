import { $, esc } from "../../core/dom.js";
import { exampleHTML } from "./example.js";
import { ORIGINS } from "../../content/index.js";
import { partCode, parts } from "../../content/pos/index.js";
import { otherSenses, sensesFor } from "../../content/senses/index.js";
import { extraOf, keyOf, pronunciation } from "./catalog.js";
import { readingHTML } from "./pronunciation-guide.js";
// 俗语来源（中文介绍），显示在答案下方
const originHtml = (w) => {
  const o = w.idiom ? ORIGINS[w.w.toLowerCase()] : "";
  return o ? `<div class="origin"><span class="origin-h">📜 来源</span>${esc(o)}</div>` : "";
};
function badge(pos, compact = false) {
  const part = parts[pos];
  if (!part) return "";
  const [abbreviation, name] = part;
  return `<span class="word-pos" title="${name}"><span lang="en">${abbreviation}</span>${compact ? "" : " " + name}</span>`;
}

export function partHTML(w, compact = false, primaryOnly = false) {
  const first = badge(partCode(w), compact);
  if (primaryOnly) return first;
  const more = otherSenses(w);
  if (!more.length) return first;
  return `<span class="word-parts">${first}${more.map(({ pos }) => badge(pos, compact)).join("")}</span>`;
}

function listWord(w) {
  const x = extraOf(w);
  const ipa = x.ipa ? `<span class="muted small ipa-sm">${esc(x.ipa)}</span>` : "";
  const full = x.say ? `<small class="full-form">${esc(x.en)}</small>` : "";
  const senses = sensesFor(w, x);
  if (senses.length > 1) {
    const meanings = senses.map(({ pos, zh }) => `<span>${badge(pos, true)} ${esc(zh)}</span>`).join("");
    return `<span class="list-term"><b lang="en" data-say="${esc(pronunciation(w))}">${esc(w.w)}</b>${ipa}</span>
      <button type="button" class="list-meanings" data-senses="${esc(keyOf(w))}" aria-haspopup="dialog">
        ${meanings}${full}<span class="sense-link">查看例句 ›</span>
      </button>`;
  }
  return `<span class="list-term"><b lang="en" data-say="${esc(pronunciation(w))}">${esc(w.w)}</b>${partHTML(w, true)}</span>${ipa}<span class="muted">${esc(w.zh)}${full}</span>`;
}

// 一张卡有多组用法时，读完最后一组后翻到下一张，让词头重新可见。
export function showCardTop(el) {
  const offset = el.getBoundingClientRect().top - $(".topbar").getBoundingClientRect().bottom - 8;
  if (offset < 0) window.scrollBy(0, offset);
}

export function wordHTML(w) {
  const x = extraOf(w);
  let html = `<div class="word-line"><span lang="en" class="word${w.idiom ? " idiom" : ""}">${esc(w.w)}</span>${partHTML(w)}</div>`;
  if (x.ipa) html += `<div class="ipa">${esc(x.ipa)}</div>`;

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
        <h3>${badge(pos)} <span lang="zh">${esc(zh)}</span></h3>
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
