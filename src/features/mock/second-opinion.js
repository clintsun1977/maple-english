import { coachEnabled } from "../vocabulary/coach.js";

export function bindReview(panel, id, transcript, signal) {
  if (!coachEnabled() || transcript.length > 500) return;
  const action = document.createElement("button");
  const note = document.createElement("small");
  action.textContent = "请 Claude 复核内容";
  note.textContent = "仅发送本题文字与回答转写，不发送录音。可能产生 API 费用。";
  note.className = "muted";
  panel.append(action, note);
  action.onclick = async () => {
    action.disabled = true;
    action.textContent = "正在复核…";
    try {
      const response = await fetch("/api/coach/mock", {
        method: "POST",
        mode: "same-origin",
        redirect: "error",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, transcript }),
        signal: AbortSignal.any([signal, AbortSignal.timeout(35000)]),
      });
      if (!response.ok) throw new Error();
      const review = await response.json();
      if (signal.aborted || !panel.isConnected) return;
      const title = document.createElement("b");
      title.textContent = "Claude · " + review.verdict;
      const reason = document.createElement("p");
      reason.textContent = review.reason + " " + review.tip;
      panel.replaceChildren(title, reason);
    } catch {
      if (signal.aborted) return;
      action.disabled = false;
      action.textContent = "复核失败，重试";
    }
  };
}
