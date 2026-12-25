import { $, toast } from "../../core/dom.js";
import { localServer } from "../../core/device.js";
import { progress, save, today } from "../../core/store.js";
import { selectedVoice, speak, stopSpeech } from "../../speech/index.js";
import { capture } from "./recorder.js";
import { analyzeReference, decodeSpeech, hear } from "./audio.js";
import { analyzeSpeech } from "./prosody.js";
import { assess, updateHistory } from "./assessment.js";
import { showResult } from "./feedback.js";
import { prepareRecognition } from "./web-recognition.js";
import { releaseIdleVoice } from "../../speech/web-voice.js";

export const canPractice = localServer || import.meta.env?.MODE === "pages";
let available = false;
let preparation;

function reportPreparation(message) {
  $("#shadowStatus").textContent = message;
  $("#shadowPreparation").textContent = message;
}

// 预下载和第一次录音共用准备任务。退出时只保留公开模型下载，不保留录音。
async function setupRecognition() {
  releaseIdleVoice();
  const button = $("#prepareRecognition");
  button.disabled = true;
  button.textContent = "正在准备…";
  reportPreparation("正在检查这台设备上的跟读模型…");
  try {
    const saved = await prepareRecognition(reportPreparation);
    reportPreparation(
      saved
        ? "跟读模型已保存在这台设备。打开例句，点「录音跟读」开始。"
        : "跟读模型已就绪。浏览器未能保存模型，下次打开可能需要重新下载。",
    );
    button.hidden = true;
    return true;
  } catch (error) {
    reportPreparation(
      /[\u4e00-\u9fff]/.test(error.message)
        ? error.message
        : "跟读模型下载失败，请检查网络和设备可用空间后重试。",
    );
    button.textContent = "重试下载";
    button.disabled = false;
    button.hidden = false;
    return false;
  }
}

function prepare(signal) {
  preparation ??= setupRecognition().finally(() => {
    // 后台线程空闲一段时间会自动释放，下次练习重新确认状态。
    preparation = null;
  });
  if (!signal) return preparation;
  // 用户关闭后让本次练习立即释放录音，不等大文件全部下完。
  const cancelled = new Promise((resolve) =>
    signal.addEventListener("abort", () => resolve(false), { once: true }),
  );
  return Promise.race([preparation, cancelled]);
}

function canRecord() {
  return (
    navigator.mediaDevices?.getUserMedia &&
    window.MediaRecorder &&
    window.AudioContext &&
    window.OfflineAudioContext
  );
}

export async function initShadow() {
  const status = $("#shadowStatus");
  const unavailable = "本机跟读服务未就绪。请重新启动 Maple English 完整版后刷新重试。";
  function fail(message) {
    available = false;
    status.textContent = message;
    return message;
  }
  if (!localServer) {
    available = true;
    $("#webPractice").hidden = false;
    $("#prepareRecognition").onclick = () => prepare();
    return;
  }
  if (!canRecord()) {
    return fail("此浏览器无法录音。请使用新版 Chrome 打开本机地址后重试。");
  }
  try {
    const res = await fetch("/api/listen", {
      mode: "same-origin",
      redirect: "error",
      signal: AbortSignal.timeout(5000),
    });
    const info = res.ok && (await res.json());
    if (!info?.enabled || !info.phonemes) return fail(unavailable);
    available = true;
    status.textContent =
      "本地词句和音素识别已就绪。点「录音跟读」开麦。录音仅供本机分析和回听，退出练习即清除。";
  } catch {
    return fail(unavailable);
  }
}

function messageFor(error) {
  const errors = {
    NotAllowedError: "未获得麦克风权限，请在浏览器和系统设置中允许使用麦克风后重试。",
    NotFoundError: "找不到麦克风。连接设备后再试。",
    NotReadableError: "无法读取麦克风，请检查设备是否被其他程序占用。",
    TimeoutError: "本地识别超时，请稍后再试。",
    EncodingError: "无法解码录音，请使用新版 Safari 或 Chrome 再试。",
  };
  return (
    errors[error.name] ||
    (/[\u4e00-\u9fff]/.test(error.message)
      ? error.message
      : "未能处理这段录音，请检查麦克风和跟读模型后重试。")
  );
}

export function bindPractice(button, { key, text, pronounce = (s) => s, onPass }) {
  if (!available) {
    button.hidden = true;
    return;
  }
  button.hidden = false;
  const label = () => {
    button.textContent = progress.shadow[key]?.passed ? "✓ 已通过 · 再练" : "🎙 录音跟读";
  };
  label();
  button.onclick = () =>
    openPractice({
      key,
      text,
      pronounce,
      onPass() {
        label();
        onPass?.();
      },
    });
}

function openPractice({ key, text, pronounce, onPass }) {
  const dialog = $("#shadow");
  const record = $("#shadowRecord"),
    finish = $("#shadowFinish"),
    activity = $("#shadowActivity");
  const out = $("#shadowResult"),
    setup = $("#shadowPreparation"),
    meter = $("#shadowMeter");
  const demo = $("#shadowDemo"),
    slow = $("#shadowSlow"),
    mine = $("#shadowMine");
  const session = new AbortController();
  const spoken = pronounce(text);
  const voice = selectedVoice();
  if (!voice) return toast("请先在设置中检查朗读服务，再开始跟读。");
  const owner = progress;
  let round,
    stop,
    recordingURL,
    playback,
    referenceTask,
    counted = false;
  const buttons = (busy) => {
    demo.disabled = slow.disabled = busy;
    mine.disabled = busy || !recordingURL;
  };
  const stopPlayback = () => {
    stopSpeech();
    playback?.pause();
    playback = null;
    mine.textContent = "听我的";
  };
  const clearRecording = () => {
    stopPlayback();
    if (recordingURL) URL.revokeObjectURL(recordingURL);
    recordingURL = undefined;
  };
  function exit() {
    session.abort();
    round?.abort();
    clearRecording();
    out.replaceChildren();
    $("#shadowTarget").textContent = "";
    for (const b of [$("#shadowClose"), demo, slow, mine, finish, record]) b.onclick = null;
    dialog.onclose = null;
    if (dialog.open) dialog.close();
  }
  function play(text, rate) {
    stopPlayback();
    speak(text, 1, { rate });
  }

  function display(heard, recording, reference, signal) {
    const result = assess({ text, spoken, heard, recording, reference });
    const previous = progress.shadow[key];
    const history = updateHistory(previous, result);
    progress.shadow[key] = history;
    if (result.passed && !counted) {
      counted = true;
      today().speak++;
      progress.speakStats.n++;
      progress.speakStats.sum += result.score;
      onPass();
    }
    save();
    activity.textContent = "";
    finish.hidden = !result.passed;
    showResult(
      out,
      { text, heard, recording, reference, result, previous, history },
      (chunk) => play(pronounce(chunk), 0.8),
      signal,
    );
  }

  async function start() {
    round?.abort();
    round = new AbortController();
    const { signal } = round;
    clearRecording();
    out.hidden = finish.hidden = meter.hidden = setup.hidden = true;
    out.replaceChildren();
    buttons(true);
    record.disabled = true;
    record.textContent = "准备中…";
    record.classList.remove("recording");
    activity.textContent = "请允许使用麦克风，看到「正在录音」后开始读。";
    try {
      if (!canRecord())
        throw new Error("此页面无法打开麦克风。请在新版 Safari 或 Chrome 中通过 HTTPS 打开网页版。");
      let models;
      const blob = await capture({
        signal,
        onStart(end) {
          stop = end;
          record.textContent = "■ 我读完了";
          record.classList.add("recording");
          record.disabled = false;
          activity.textContent = "正在录音 · 读完停一下会自动结束";
          $("#shadowLevel").value = 0;
          $("#shadowTime").textContent = "0 / 20 秒";
          meter.hidden = false;
          // 麦克风授权成功后才开始自动下载，避免拒绝授权也消耗流量。
          if (!localServer) {
            models = prepare(signal);
            setup.hidden = false;
            models.then(() => {
              if (!signal.aborted) setup.hidden = true;
            });
          }
          // 本机示范也做一次转写，减少专名、缩写被识别模型听错带来的干扰。
          if (!referenceTask) {
            const reference = async () => {
              if (models && !(await models)) return null;
              session.signal.throwIfAborted();
              return analyzeReference(text, spoken, voice, session.signal);
            };
            referenceTask = reference().catch(() => null);
          }
        },
        onLevel(elapsed, value) {
          $("#shadowLevel").value = value;
          $("#shadowTime").textContent = Math.min(20, Math.floor(elapsed / 1000)) + " / 20 秒";
        },
      });
      signal.throwIfAborted();
      stop = null;
      record.textContent = "本机分析中…";
      record.classList.remove("recording");
      record.disabled = true;
      meter.hidden = true;
      activity.textContent = "正在本机比对发音、词句和节奏…";
      recordingURL = URL.createObjectURL(blob);
      const samples = await decodeSpeech(blob);
      signal.throwIfAborted();
      const recording = analyzeSpeech(samples);
      if (!recording.valid) throw new Error("没听清这一句。请靠近麦克风，等录音开始后再试。");
      if (models) {
        activity.textContent = "已录好，正在准备评分。";
        setup.hidden = false;
        const ready = await models;
        signal.throwIfAborted();
        setup.hidden = true;
        if (!ready) throw new Error(setup.textContent);
        activity.textContent = "正在这台设备上比对发音、词句和节奏…";
      }
      const [analysis, reference] = await Promise.all([hear(samples, signal), referenceTask]);
      signal.throwIfAborted();
      if (!reference?.phones?.length) referenceTask = null;
      if (!analysis.text) throw new Error("没能辨认出英文，请靠近麦克风再试。");
      if (!localServer && (!reference?.transcript || !reference.phones?.length || !analysis.phones?.length)) {
        throw new Error("词句或音素识别结果不完整，本次不计分。请先听示范，再读一次。");
      }
      if (dialog.open && progress === owner)
        display(analysis.text, { ...recording, phones: analysis.phones }, reference, signal);
    } catch (err) {
      if (!signal.aborted) {
        if (!localServer) referenceTask = null;
        activity.textContent = messageFor(err);
      }
    } finally {
      if (!signal.aborted) {
        stop = null;
        buttons(false);
        meter.hidden = setup.hidden = true;
        record.disabled = false;
        record.textContent = recordingURL ? "🎙 再读一次" : "🎙 重试录音";
        record.classList.remove("recording");
      }
    }
  }

  dialog.onclose = exit;
  $("#shadowClose").onclick = finish.onclick = exit;
  $("#shadowTarget").textContent = text;
  demo.onclick = () => play(spoken, 1);
  slow.onclick = () => play(spoken, 0.8);
  mine.onclick = () => {
    const wasPlaying = playback && !playback.paused;
    stopPlayback();
    if (wasPlaying) return;
    playback = new Audio(recordingURL);
    const audio = playback;
    mine.textContent = "■ 停止回听";
    audio.onended = () => {
      if (audio === playback) stopPlayback();
    };
    audio.play().catch(() => {
      if (audio !== playback) return;
      stopPlayback();
      activity.textContent = "无法回听录音，请再试。";
    });
  };
  record.onclick = () => {
    if (stop) {
      record.disabled = true;
      stop();
    } else start();
  };
  document.addEventListener(
    "visibilitychange",
    () => {
      if (document.hidden && (stop || record.disabled)) exit();
    },
    { signal: session.signal },
  );
  window.addEventListener("pagehide", exit, { signal: session.signal });
  dialog.showModal();
  start();
}
