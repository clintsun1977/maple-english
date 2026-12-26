import { esc } from "../../core/dom.js";
import { lessons } from "../../content/pronunciation.js";
import { weekly } from "./history.js";

function rate(counts) {
  if (!counts?.total) return '<span class="muted">—</span>';
  const matches = counts.total - counts.issues;
  return `<b>${Math.round((100 * matches) / counts.total)}%</b><small class="muted">${matches} / ${counts.total}</small>`;
}

export function report(history, name) {
  const { current, previous, lifetime } = weekly(history);
  const risk = (id) => (current[id]?.issues || 0) / ((current[id]?.total || 0) + 3);
  const rows = lessons
    .filter(({ id }) => lifetime[id]?.total)
    .sort((a, b) => risk(b.id) - risk(a.id))
    .map(({ id, label, sounds }) => {
      const caption = sounds?.length === 1 ? "重点 /" + sounds[0] + "/" : "";
      return `<tr><th scope="row"><button data-drill="${id}">${esc(label)} ›</button>
        <small class="muted">${caption || "共评估 " + lifetime[id].total + " 次"}</small></th>
        <td>${rate(previous[id])}</td><td>${rate(current[id])}</td><td>${rate(lifetime[id])}</td></tr>`;
    });
  return `<div class="card drill-report">
    <h3>${esc(name)} 的发音档案</h3>
    ${
      rows.length
        ? `<p class="muted">点项目名称就能练习。数字表示与示范接近的次数和可判断的总次数。</p>
    <table><thead><tr><th scope="col">练习项目</th><th scope="col">上周</th><th scope="col">本周</th><th scope="col">累计</th></tr></thead>
    <tbody>${rows.join("")}</tbody></table>
    <p class="muted small">每周一重新统计。一次跟读可以包含多个音、重音词或停顿位置。只统计能可靠判断的项目，空白表示暂无记录。</p>`
        : `<p>完成一次例句跟读后，这里就会开始记录发音、重音和断句的变化。</p>
    <button class="primary" data-drill="">开始今日练习</button>`
    }
    <p class="muted small">只保留统计数据和练习进度，关闭跟读后清除录音。</p>
  </div>`;
}
