import { $, esc, toast } from "../../core/dom.js";
import { currentUser, progress } from "../../core/store.js";
import { speak, stopSpeech } from "../../speech/index.js";
import { ALL_WORDS, IDIOM_LIST } from "../vocabulary/catalog.js";
import { courseIndex, everydayIndex, normalize, referenceIndex, search } from "./search.js";
import { showDetail, showForms, sourceName } from "./detail.js";

const pageSize = 20;
const samples = ["present", "滑雪", "figure out", "LOL", "break a leg"];
let lessons, reference, loading;

// 不把任何个人生词放到公用索引中。补充词典单独分包，首次打开时才加载。
async function loadReference() {
  const { default: data, notice } = await import("../../content/dictionary/reference.js");
  reference = { ...referenceIndex(data, lessons), notice };
}

function resultRow(item, i) {
  return `<button type="button" class="lookup-row" data-result="${i}">
    <span><b lang="en">${esc(item.word)}</b><span class="lookup-source">${esc(sourceName(item))}</span></span>
    <span class="lookup-meaning">${esc(item.zh || "未填写释义")}</span>
  </button>`;
}

export function initDictionary() {
  const dialog = $("#dictionary");
  const input = $("#lookupQuery");
  const content = $("#lookupContent");
  const status = $("#lookupStatus");
  const scroll = $("#lookupScroll");
  let words, saved, results, selected, timer, failed;
  let count = pageSize;

  function linkForms() {
    // 只关联当前用户的检索副本，不把生词写回公用词典。
    for (const entry of words) {
      if (entry.card?.tag === "mine") entry.forms = reference.formsByKey.get(entry.key);
    }
  }

  function render(keepDetail) {
    const { hits, exact, suggested, roots } = results;
    const q = normalize(input.value);
    const item = selected || exact;
    const pending = !reference && !failed;
    const retry = failed
      ? '补充词典未载入，仍可查课程词。<button type="button" data-retry>重试</button>'
      : "";
    status.innerHTML = retry || (pending ? "正在加载补充词典…" : "");
    if (!input.value.trim()) {
      content.innerHTML = `<h3>试试这样查</h3>
        <div class="lookup-samples">${samples.map((word) => `<button type="button" data-sample>${word}</button>`).join("")}</div>
        <p class="muted">可查所有课程、专题、俗语和我的生词。${reference ? "已载入英汉词典，可用中文反查英文。" : ""}</p>`;
    } else if (!hits.length) {
      content.innerHTML = pending
        ? ""
        : '<h3>没有找到匹配的词条</h3><p class="muted">请检查拼写，或试试更短的关键词。</p>';
    } else {
      if (!status.textContent && !selected)
        status.textContent = suggested ? "没有完全匹配的词，你想查的是…" : `找到 ${hits.length} 个词条`;
      const back = selected ? '<button type="button" data-back>‹ 返回结果</button>' : "";
      const form = roots?.includes(item)
        ? `<div class="lookup-form-word"><button data-form type="button">▶ ${esc(q)}</button> 原形为 <b lang="en">${esc(item.word)}</b></div>`
        : "";
      const detail = item ? `${form}<article id="lookupDetail"></article>` : "";
      const more = hits.length > count ? '<button type="button" data-more>显示更多</button>' : "";
      const rows = hits
        .slice(0, count)
        .map((hit, i) => (hit === item ? "" : resultRow(hit, i)))
        .join("");
      const list = selected ? "" : `${item && rows ? "<h3>其他匹配</h3>" : ""}${rows}${more}`;
      content.innerHTML = back + detail + list;
      if (keepDetail) {
        $("#lookupDetail").replaceWith(keepDetail);
        showForms(keepDetail, item);
      } else if (item) showDetail($("#lookupDetail"), item, saved);
    }
    if (reference) {
      const credit = document.createElement("details");
      credit.className = "lookup-license";
      credit.innerHTML = `<summary>英汉词典来源 · ECDICT</summary><div lang="en">${esc(reference.notice)}</div>`;
      content.append(credit);
    }
    scroll.scrollTop = 0;
  }
  function lookup() {
    clearTimeout(timer);
    selected = null;
    count = pageSize;
    results = search(words, input.value, reference);
    render();
  }
  async function prepare() {
    failed = false;
    try {
      loading ??= loadReference();
      await loading;
    } catch {
      loading = undefined;
      failed = true;
    }
    if (!dialog.open) return;
    if (reference) linkForms();
    if (selected) {
      status.textContent = "";
      showForms($("#lookupDetail"), selected);
      return;
    }
    // 词典后台加载完成时，保留已选词性、拆读进度和正在使用的跟读按钮。
    const next = search(words, input.value, reference);
    const active = next.exact && next.exact === results.exact ? $("#lookupDetail", content) : null;
    const top = scroll.scrollTop;
    results = next;
    render(active);
    if (active) scroll.scrollTop = top;
  }
  function open() {
    if (!currentUser || !$("#login").hidden || $("dialog[open]")) return;
    if ($("#mockRecord") && $("#mockPlay")?.disabled) return toast("请先完成这次录音。");
    stopSpeech();
    input.value = "";
    dialog.showModal();
    input.focus();
    lessons ??= [...courseIndex([...ALL_WORDS, ...IDIOM_LIST]), ...everydayIndex()];
    words = [...courseIndex(progress.custom), ...lessons];
    if (reference) linkForms();
    saved = new Set(progress.custom.map((card) => card.w.toLowerCase()));
    lookup();
    if (!reference) prepare();
  }
  $("#openDictionary").onclick = open;
  $("#closeDictionary").onclick = () => dialog.close();
  dialog.onclose = () => {
    if (dialog.open) return;
    clearTimeout(timer);
    stopSpeech();
    input.value = "";
    words = saved = selected = results = null;
    content.replaceChildren();
  };
  input.oninput = (event) => {
    clearTimeout(timer);
    if (event.isComposing) return;
    stopSpeech();
    timer = setTimeout(lookup, 90);
  };
  input.oncompositionend = () => {
    clearTimeout(timer);
    timer = setTimeout(lookup, 90);
  };
  $("#lookupForm").onsubmit = (event) => {
    event.preventDefault();
    lookup();
    input.blur();
    if (!results.exact && !results.suggested) $("[data-result]", content)?.focus();
  };
  scroll.onclick = (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    const data = button.dataset;
    if ("retry" in data) {
      status.textContent = "正在加载补充词典…";
      prepare();
    } else if ("sample" in data) {
      input.value = button.textContent;
      lookup();
    } else if ("form" in data) speak(normalize(input.value));
    else if ("result" in data || "back" in data || "more" in data) {
      stopSpeech();
      const previous = selected ? results.hits.indexOf(selected) : count;
      if ("more" in data) count += pageSize;
      selected = results.hits[data.result];
      render();
      const target = selected ? "[data-back]" : `[data-result="${previous}"]`;
      $(target, content)?.focus();
    }
  };
}
