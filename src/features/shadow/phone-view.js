import { $, $$, esc } from "../../core/dom.js";

function table({ word, phones, index }, selected) {
  const symbol = (value) => (value ? "/" + esc(value) + "/" : "—");
  const rows = phones.map(({ expected, heard, state }) => {
    const note =
      state === "match"
        ? "✓ 接近"
        : state === "uncertain"
          ? "待确认"
          : !expected
            ? "多读"
            : !heard
              ? "可能漏读"
              : "需留意";
    return `<tr class="phone-${state}"><td>${symbol(expected)}</td><td>${symbol(heard)}</td><td>${note}</td></tr>`;
  });
  return `<section class="phone-report" data-phone-report="${index}" ${selected ? "" : "hidden"}>
    <div><b lang="en">${esc(word)}</b>
      <button type="button" data-rhythm-index="${index}">▶ 听我和示范</button></div>
    <table><thead><tr><th scope="col">示范音</th><th scope="col">我的音</th><th scope="col">对照</th></tr></thead>
    <tbody>${rows.join("")}</tbody></table>
    <p class="muted small">按发音先后排列。弱读、连读可能与词典不同，待确认的音不直接判错。</p>
  </section>`;
}

export function wordBreakdown(sounds, comparison) {
  if (!sounds.evidence.length) return "";
  const source = sounds.review ? "已用逐词模型复核" : "按示范音素对比";
  const reports = sounds.words.filter(({ phones }) => phones.length);
  const initial = reports.find(({ index }) => sounds.problemIndices.includes(index)) ?? reports[0];
  const words = sounds.evidence.map(({ word, credit, focus }, index) => {
    const [style, symbol, label] = focus
      ? ["attention", "↻", "建议回听"]
      : credit >= 0.8
        ? ["match", "✓", "接近示范"]
        : ["", "·", "暂不判断"];
    return `<button type="button" class="${style}" data-word-index="${index}" data-listen-word="${esc(word)}" aria-current="${initial?.index === index}" aria-label="慢听 ${esc(word)}，${label}">${symbol} <span lang="en">${esc(word)}</span></button>`;
  });
  return `<details class="shadow-words">
    <summary>逐词发音 <span class="muted">${source}</span></summary>
    <p class="small muted">点词查看每个音。${comparison?.marked ? "红词可对比录音，其他词可慢听。" : "点单词还可以慢听示范。"}</p>
    <div>${words.join("")}</div>
    ${reports.map((entry) => table(entry, entry === initial)).join("")}
  </details>`;
}

export function bindPhoneReport(out) {
  for (const button of $$("[data-listen-word]", out)) {
    button.addEventListener("click", () => {
      const idx = button.dataset.wordIndex;
      for (const choice of $$("[data-listen-word]", out))
        choice.setAttribute("aria-current", String(button === choice));
      for (const report of $$("[data-phone-report]", out)) report.hidden = report.dataset.phoneReport !== idx;
      $(".phone-report:not([hidden])", out)?.scrollIntoView({ block: "nearest" });
    });
  }
}
