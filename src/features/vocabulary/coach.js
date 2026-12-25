import { $, esc } from "../../core/dom.js";
import { localServer } from "../../core/device.js";
import { listeningTip } from "./listening-tip.js";

const cache = new Map();
let service;
export const coachEnabled = () => !!service?.enabled;
let session = new AbortController();

export function clearCoachCache() {
  session.abort();
  session = new AbortController();
  cache.clear();
}

export async function initCoach() {
  if (!localServer) return;
  const status = $("#coachStatus");
  try {
    const response = await fetch("/api/coach", {
      mode: "same-origin",
      redirect: "error",
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok || !response.headers.get("content-type")?.includes("application/json")) return;
    service = await response.json();
    status.textContent = service.enabled
      ? `发音教练已配置 ${service.model}。「分析这句」只发英文原句。「请 Claude 点评」还会发送转写、词句匹配、节奏与音素差异，不发送录音。按 API 用量计费。`
      : "词卡提供本地发音提示。要添加 Sonnet 讲解，请在 .env.local 中配置 ANTHROPIC_API_KEY 并重启。";
  } catch {
    status.textContent = "暂时无法连接讲解服务，仍可使用本地发音提示。";
  }
}

// 相同例句只在本次学习中缓存。合并快速翻卡后重复点击产生的请求。
function getHints(text) {
  if (cache.has(text)) return cache.get(text);
  const request = fetch("/api/coach", {
    method: "POST",
    mode: "same-origin",
    redirect: "error",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
    signal: AbortSignal.any([session.signal, AbortSignal.timeout(35000)]),
  })
    .then(async (res) => {
      const result = await res.json();
      if (!res.ok) return { error: result.error };
      return result;
    })
    .catch(() => ({ error: "连接失败，请稍后再试。" }));
  request.then((result) => {
    if (!result?.stress && cache.get(text) === request) cache.delete(text);
  });
  if (cache.size >= 100) cache.delete(cache.keys().next().value);
  cache.set(text, request);
  return request;
}

function showHints(panel, text, { stress, linking, intonation }) {
  // 始终保留原句和标点，只给原文中的完整单词加重音标记。
  const tokens = text.split(/([\p{Script=Latin}0-9]+(?:['’.-][\p{Script=Latin}0-9]+)*)/gu);
  const marked = tokens
    .map((word) => (stress.includes(word) ? `<mark>${esc(word)}</mark>` : esc(word)))
    .join("");
  panel.innerHTML = `<p><b>重读</b><span lang="en">${marked}</span></p>
    <p><b>衔接</b>${esc(linking)}</p><p><b>语调</b>${esc(intonation)}</p>`;
}

export function bindCoach(toggle, panel, text) {
  const hint = document.createElement("p");
  hint.textContent = listeningTip(text);
  panel.append(hint);
  let offered = false;
  toggle.onclick = () => {
    panel.hidden = !panel.hidden;
    toggle.setAttribute("aria-expanded", String(!panel.hidden));
    if (panel.hidden) return;
    if (service?.enabled && !offered && [...text].length <= 500) {
      offered = true;
      const row = document.createElement("div");
      row.className = "coach-request";
      row.innerHTML = `<button>分析这句</button><span class="muted small">将这句英文发给 Claude，可能产生 API 费用。</span>`;
      panel.append(row);
      const button = $("button", row);
      async function display(request) {
        button.disabled = true;
        button.textContent = "分析中…";
        const result = await request;
        if (!panel.isConnected) return;
        if (result?.stress) showHints(panel, text, result);
        else {
          $("span", row).textContent = result?.error || "暂时无法分析，请重试。";
          button.textContent = "重试";
          button.disabled = false;
        }
        if (!panel.hidden) panel.scrollIntoView({ block: "nearest" });
      }
      button.onclick = () => display(getHints(text));
      if (cache.has(text)) display(cache.get(text));
    }
    panel.scrollIntoView({ block: "nearest" });
  };
}
