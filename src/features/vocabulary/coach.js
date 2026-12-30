import { $ } from "../../core/dom.js";
import { localServer } from "../../core/device.js";

let service;
export const coachEnabled = () => !!service?.enabled;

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
      ? `发音教练已配置 ${service.model}。点击「请 Claude 点评」会发送英文原句、转写、词句匹配、节奏与音素差异，不发送录音。按 API 用量计费。`
      : "跟读由本机评分。要添加 Claude 点评，请在 .env.local 中配置 ANTHROPIC_API_KEY 并重启。";
  } catch {
    status.textContent = "暂时无法连接点评服务，仍可使用本机跟读评分。";
  }
}
