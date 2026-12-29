import { $, toast } from "../../core/dom.js";
import { localServer } from "../../core/device.js";
import { progress, save, today } from "../../core/store.js";
import { selectedVoice, speak, stopSpeech, prefetchPractice, prefetchCard } from "../../speech/index.js";
import { capture } from "./recorder.js";
import { analyzeReference, decodeSpeech, hear } from "./audio.js";
import { analyzeSpeech } from "./prosody.js";
import { assess, updateHistory } from "./assessment.js";
import { showResult } from "./feedback.js";
import { showComparisons } from "./word-compare.js";
import { bindPitch } from "./pitch-view.js";
import { pitchPlot } from "./pitch-plot.js";
import { readingCues, renderReading } from "./reading-cues.js";
import { allowPractice, initPreparation } from "./preparation.js";
import { recordAttempt } from "../pronunciation/history.js";

export const canPractice = localServer || import.meta.env?.MODE === "pages";
let available = false;
export const recordingAvailable = () => available;

export function canRecord() {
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
    initPreparation();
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

export function messageFor(error) {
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

export function bindPractice(
  button,
  {
    key,
    text,
    who,
    pronounce = (s) => s,
    upcoming = [],
    onPass,
    lessonId,
    onClose,
    wordIpa,
    wordOnly = false,
  },
) {
  if (!available) {
    button.hidden = true;
    return;
  }
  button.hidden = false;
  const label = () => {
    button.textContent = progress.shadow[key]?.passed
      ? "✓ 已通过 · 再练"
      : wordOnly
        ? "🎙 跟读单词"
        : "🎙 录音跟读";
  };
  label();
  button.onclick = () => {
    if (!allowPractice(button)) return;
    openPractice({
      key,
      text,
      who,
      pronounce,
      wordIpa,
      wordOnly,
      upcoming,
      lessonId,
      onClose,
      onPass() {
        label();
        onPass?.();
      },
    });
  };
}

function openPractice({ key, text, who, pronounce, upcoming, onPass, lessonId, onClose, wordIpa, wordOnly }) {
  const dialog = $("#shadow");
  const target = $("#shadowTarget"),
    status = $("#shadowCompare");
  const record = $("#shadowRecord"),
    finish = $("#shadowFinish"),
    activity = $("#shadowActivity");
  const out = $("#shadowResult"),
    meter = $("#shadowMeter");
  const demo = $("#shadowDemo"),
    slow = $("#shadowSlow"),
    mine = $("#shadowMine");
  const session = new AbortController();
  const spoken = pronounce(text);
  const audioInput = wordIpa ? { wordIpa } : spoken;
  const shortUtterance = wordOnly && !/\s/.test(text.trim());
  const voice = selectedVoice(who);
  if (!voice) return toast("请先在设置中检查朗读服务，再开始跟读。");
  const owner = progress;
  let cues = readingCues(text);
  let round,
    stop,
    recordingURL,
    playback,
    comparison,
    pitch,
    referenceTask,
    counted = false;
  const buttons = (busy) => {
    demo.disabled = slow.disabled = busy;
    mine.disabled = busy || !recordingURL;
  };
  const stopPlayback = () => {
    stopSpeech();
    comparison?.stop();
    pitch?.stop();
    playback?.pause();
    playback = null;
    mine.textContent = "听我的";
  };
  const clearRecording = () => {
    stopPlayback();
    pitch = null;
    comparison = null;
    status.hidden = true;
    status.replaceChildren();
    out.replaceChildren();
    if (session.signal.aborted) target.replaceChildren();
    else renderReading(target, text, cues);
    if (recordingURL) URL.revokeObjectURL(recordingURL);
    recordingURL = undefined;
  };
  function exit() {
    if (session.signal.aborted) return;
    dialog.querySelector("#shadowLoadNotice")?.remove();
    session.abort();
    round?.abort();
    clearRecording();
    for (const b of [$("#shadowClose"), demo, slow, mine, finish, record]) b.onclick = null;
    dialog.onclose = null;
    if (dialog.open) dialog.close();
    if (!document.hidden && progress === owner) {
      if (onClose) onClose();
      else if (upcoming.length) prefetchCard(...upcoming);
    }
  }
  function play(text, rate) {
    stopPlayback();
    speak(text === spoken ? audioInput : text, {
      rate,
      who,
      onPlayback: text === spoken ? (audio) => pitch?.follow("demo", audio) : undefined,
    });
  }

  function display(heard, recording, reference, signal) {
    const result = assess({ text, spoken, heard, recording, reference, shortUtterance });
    const previous = progress.shadow[key];
    const history = updateHistory(previous, result);
    progress.shadow[key] = history;
    progress.pronunciation = recordAttempt(progress.pronunciation, result, lessonId);
    if (result.passed && !counted) {
      counted = true;
      today().speak++;
      progress.speakStats.n++;
      progress.speakStats.sum += result.score;
      onPass();
    }
    save();
    activity.textContent = "";
    const data = { text, heard, recording, reference, result, previous, history, lessonId };
    const plot = pitchPlot(data);
    data.cues = cues.map((cue, index) => {
      const item = plot?.words[index];
      return {
        stress: cue.stress || item?.stress,
        tone: item?.tone || cue.tone,
        difference: item?.difference,
      };
    });
    comparison = showComparisons(target, status, data, stopPlayback);
    const playChunk = (chunk) => play(pronounce(chunk), 0.8);
    const clips = showResult(out, data, playChunk, signal, comparison, plot);
    pitch = bindPitch(out, plot, comparison, signal, stopPlayback, playChunk);
    // 先准备本次反馈里能点读的内容，然后准备下一张卡或下一句。
    const feedback = clips.map((clip) =>
      wordIpa && clip === text ? audioInput : { en: pronounce(clip), who },
    );
    prefetchPractice([...feedback, ...upcoming], signal);
  }

  async function start() {
    round?.abort();
    round = new AbortController();
    const { signal } = round;
    clearRecording();
    out.hidden = meter.hidden = true;
    dialog.scrollTop = 0;
    buttons(true);
    record.disabled = true;
    record.textContent = "准备中…";
    record.classList.remove("recording");
    activity.textContent = "请允许使用麦克风，看到「正在录音」后开始读。";
    try {
      if (!canRecord())
        throw new Error("此页面无法打开麦克风。请在新版 Safari 或 Chrome 中通过 HTTPS 打开网页版。");
      const blob = await capture({
        signal,
        shortUtterance,
        onStart(end) {
          stop = end;
          record.textContent = "■ 我读完了";
          record.classList.add("recording");
          record.disabled = false;
          activity.textContent = "正在录音 · 读完停一下会自动结束";
          $("#shadowLevel").value = 0;
          $("#shadowTime").textContent = "0 / 20 秒";
          meter.hidden = false;
          // 本机示范也做一次转写，减少专名、缩写被识别模型听错带来的干扰。
          if (!referenceTask) {
            referenceTask = analyzeReference(
              text,
              spoken,
              voice,
              session.signal,
              audioInput,
              shortUtterance,
            ).catch(() => null);
            referenceTask.then((reference) => {
              if (!reference || session.signal.aborted) return;
              cues = readingCues(text, reference);
              renderReading(target, text, cues);
            });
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
      const recording = analyzeSpeech(samples, { shortUtterance });
      if (!recording.valid) throw new Error("没听清这一句。请靠近麦克风，等录音开始后再试。");
      // 网页两次推理共用同一个 Worker。只给逐词复核传词典，不向转写器提示答案。
      const plan = localServer ? referenceTask.then((r) => r?.plan) : (await referenceTask)?.plan;
      signal.throwIfAborted();
      const [analysis, reference] = await Promise.all([hear(samples, signal, plan), referenceTask]);
      signal.throwIfAborted();
      if (!reference?.phones?.length) referenceTask = null;
      if (!analysis.text) throw new Error("没能辨认出英文，请靠近麦克风再试。");
      if (!localServer && (!reference?.transcript || !reference.phones?.length || !analysis.phones?.length)) {
        throw new Error("词句或音素识别结果不完整，本次不计分。请先听示范，再读一次。");
      }
      if (dialog.open && progress === owner)
        display(
          analysis.text,
          { ...recording, samples, phones: analysis.phones, ratings: analysis.ratings },
          reference,
          signal,
        );
    } catch (err) {
      if (!signal.aborted) {
        if (!localServer) referenceTask = null;
        activity.textContent = messageFor(err);
      }
    } finally {
      if (!signal.aborted) {
        stop = null;
        buttons(false);
        meter.hidden = true;
        record.disabled = false;
        record.textContent = recordingURL ? "🎙 再读一次" : "🎙 重试录音";
        record.classList.remove("recording");
      }
    }
  }

  dialog.onclose = () => {
    if (!dialog.open) exit();
  };
  $("#shadowClose").onclick = finish.onclick = exit;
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
    audio
      .play()
      .then(() => {
        if (audio === playback) pitch?.follow("mine", audio);
      })
      .catch(() => {
        if (audio !== playback) return;
        stopPlayback();
        activity.textContent = "无法回听录音，请再试。";
      });
  };
  record.onclick = () => {
    if (stop) {
      record.disabled = true;
      stop();
    } else if (allowPractice(record)) start();
  };
  document.addEventListener(
    "visibilitychange",
    () => {
      if (!document.hidden) return;
      if (stop || record.disabled) exit();
      else stopPlayback();
    },
    { signal: session.signal },
  );
  window.addEventListener("pagehide", exit, { signal: session.signal });
  dialog.showModal();
  start();
}
