import { $ } from "../../core/dom.js";
import { localServer } from "../../core/device.js";
import { releaseIdleVoice } from "../../speech/web-voice.js";
import {
  keepRecognitionReady,
  prepareRecognition,
  recognitionReady,
  scoringReady,
} from "./web-recognition.js";

// 只保留模型准备任务，不保存要打开的练习，也不在下载完成回调里请求麦克风。
let preparation, notice;
const wait = "请等跟读模型加载完成后再开始录音。";

function report(message) {
  $("#shadowStatus").textContent = message;
  $("#shadowSetup").textContent = message + "（首次约 530 MB，建议连接 Wi-Fi）";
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
    const enhanced = scoringReady();
    const status = enhanced ? "单词发音与重音评分已就绪" : "基础跟读已就绪，增强评分暂不可用";
    const cache = saved ? "跟读模型已保存在这台设备。" : "浏览器未能完整保存模型，下次打开可能需要重新下载。";
    $("#shadowStatus").textContent = enhanced
      ? status + "。" + cache
      : status + "。可继续练习，刷新网页可重试加载增强评分。";
    $("#shadowSetup").textContent = status + "。";
    button.hidden = true;
    notice.textContent = status + "，再点一次即可开始录音。";
  } catch (error) {
    const message = /[\u4e00-\u9fff]/.test(error.message)
      ? error.message
      : "跟读模型加载失败，请检查网络和设备可用空间。";
    $("#shadowStatus").textContent = message;
    $("#shadowSetup").textContent = "跟读模型未就绪，可在「设置」或例句下方重试。";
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
  $("#shadowSetup").hidden = false;
  $("#prepareRecognition").onclick = prepare;
  // 在登录页就开始预加载，不等待用户点按，也不阻塞词卡和朗读。
  keepRecognitionReady(prepare);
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
      : button.closest(".example-actions, .line, .dict-answer, .drill-controls, .mock-response") || button;
  anchor.after(notice);
  prepare();
  report($("#shadowStatus").textContent);
  notice.scrollIntoView({ block: "nearest" });
  return false;
}
