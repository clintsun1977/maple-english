import { $ } from "../../core/dom.js";
import { localServer } from "../../core/device.js";
import { releaseIdleVoice } from "../../speech/web-voice.js";
import { prepareRecognition, recognitionReady } from "./web-recognition.js";

// 只保留模型准备任务，不保存要打开的练习，也不在下载完成回调里请求麦克风。
let preparation, notice;
const wait = "请等跟读模型加载完成后再打开录音跟读。";

function report(message) {
  $("#shadowStatus").textContent = message;
  if (notice.isConnected) notice.textContent = message + " · " + wait;
}

async function load() {
  releaseIdleVoice();
  const button = $("#prepareRecognition");
  button.hidden = false;
  button.disabled = true;
  button.textContent = "正在准备…";
  document.body.classList.add("loading-recognition");
  try {
    const saved = await prepareRecognition(report);
    $("#shadowStatus").textContent = saved
      ? "跟读模型已保存在这台设备。打开例句，点「录音跟读」开始。"
      : "跟读模型已就绪。浏览器未能保存模型，下次打开可能需要重新下载。";
    button.hidden = true;
    notice.textContent = "跟读模型已就绪，再点一次即可开始录音。";
  } catch (error) {
    const message = /[\u4e00-\u9fff]/.test(error.message)
      ? error.message
      : "跟读模型加载失败，请检查网络和设备可用空间。";
    $("#shadowStatus").textContent = message;
    notice.textContent = message + " 再点一次可重试。";
    button.textContent = "重试加载";
  } finally {
    document.body.classList.remove("loading-recognition");
    button.disabled = false;
    preparation = null;
  }
}

function prepare() {
  preparation ??= load();
}

export function initPreparation() {
  notice = document.createElement("p");
  notice.id = "shadowLoadNotice";
  notice.setAttribute("role", "status");
  $("#webPractice").hidden = false;
  $("#prepareRecognition").onclick = prepare;
}

// 保留 Safari 的用户手势，只有就绪后的新一次点击可以进入录音。
export function allowPractice(button) {
  if (localServer) return true;
  if (recognitionReady()) {
    notice.remove();
    return true;
  }
  const anchor =
    button.id === "shadowRecord"
      ? $("#shadowActivity")
      : button.closest(".example-actions, .line, .dict-answer") || button;
  anchor.after(notice);
  prepare();
  report($("#shadowStatus").textContent);
  notice.scrollIntoView({ block: "nearest" });
  return false;
}
