import { $, toast } from "../core/dom.js";
import { localServer, lsGet, lsSet } from "../core/device.js";
import { progress } from "../core/store.js";
import { fetchAudio, playAudio, useWebSpeech } from "./audio.js";
import { sample, voices } from "./voices.js";
import { voiceSetupMB } from "./recordings.js";
import { webAudio, webProgress, prepareWebVoice } from "./web-voice.js";

const unavailable = "本机朗读服务未就绪。请重新启动 Maple English 完整版后刷新重试。";
let current, prediction;

function nextPrediction() {
  prediction?.abort();
  prediction = new AbortController();
  return prediction.signal;
}

export function prefetchSpeech(text, ...upcoming) {
  if (localServer || !selectedVoice()) return;
  const signal = nextPrediction();
  const voice = selectedVoice();
  if (text) fetchAudio(text, voice, signal, true).catch(() => {});
  // 仅对下一句做推理。更远的内容只取现成音频，不让点播排在推理队列后。
  for (const line of upcoming.filter(Boolean)) {
    fetchAudio(line, voice, signal, "recorded").catch(() => {});
  }
}

// 练习面板控制自己的预热，不影响正在播放的语音。一次只排一个词或短句。
export async function prefetchPractice(lines, signal) {
  if (localServer || signal.aborted || $("#speechSource").value !== "kokoro") return;
  const voice = selectedVoice();
  const unique = new Set(lines.map((line) => (typeof line === "string" ? line.trim() : "")));
  for (const text of unique) {
    if (signal.aborted || !voice || selectedVoice() !== voice) return;
    if (text) await fetchAudio(text, voice, signal, true).catch(() => {});
  }
}

export function prefetchCard(first, second) {
  if (localServer || !selectedVoice()) return;
  return prefetchPractice([first, second], nextPrediction());
}

export function stopSpeech() {
  prediction?.abort();
  current?.abort();
  current = undefined;
  $("#speechBusy").hidden = true;
  $("#speechResult").textContent = "";
}

function pauseForLearner(ms, signal) {
  return new Promise((resolve) => {
    const timer = setTimeout(resolve, ms);
    signal.addEventListener(
      "abort",
      () => {
        clearTimeout(timer);
        resolve();
      },
      { once: true },
    );
  });
}

export function selectedVoice() {
  return $("#speechSource").value && $("#modelVoice").value;
}

// 所有朗读共用一个通道，跟读的留白和重播也由同一个任务取消。
export async function speak(text, rateMul = 1, { rate: override, onPhase } = {}) {
  stopSpeech();
  const voice = selectedVoice();
  const preview = document.body.dataset.tab === "settings";
  const report = (msg) => {
    if (preview) $("#speechResult").textContent = msg;
    else if ($("#shadow").open) $("#shadowActivity").textContent = msg;
    else toast(msg);
  };
  if (!voice) {
    report($("#speechSource").disabled ? unavailable : "请先在设置中选择已配置的朗读服务。");
    return false;
  }
  const job = new AbortController();
  current = job;
  const { signal } = job;
  const rate = Math.max(0.4, Math.min(2, override ?? progress.settings.rate * rateMul));
  async function playOnce() {
    let started;
    const busy = setTimeout(() => {
      if (signal.aborted) return;
      if (!localServer) $("#speechBusy").textContent = webProgress();
      $("#speechBusy").hidden = false;
    }, 350);
    const ready = () => {
      clearTimeout(busy);
      if (!signal.aborted) $("#speechBusy").hidden = true;
    };
    try {
      await playAudio({
        text,
        voice,
        rate,
        signal,
        onReady() {
          started = performance.now();
          ready();
        },
      });
      return performance.now() - started;
    } finally {
      ready();
    }
  }
  try {
    onPhase?.("listen");
    const duration = await playOnce();
    if (onPhase && !signal.aborted) {
      onPhase("repeat");
      await pauseForLearner(Math.max(2500, duration * 1.2 + 700), signal);
      if (signal.aborted) return false;
      onPhase("again");
      await playOnce();
    }
    if (preview && !signal.aborted) report("试听完成");
    return !signal.aborted;
  } catch (error) {
    if (!signal.aborted)
      report(
        error.name === "NotAllowedError"
          ? "请点击发音按钮开始播放"
          : localServer
            ? "朗读失败，请检查本机服务后重试。"
            : "朗读失败，请检查网络并使用新版浏览器重试。",
      );
    return false;
  } finally {
    if (current === job) current = undefined;
  }
}

async function discoverService() {
  if (!localServer) {
    prepareWebVoice();
    useWebSpeech(webAudio);
    return { id: "kokoro", label: "Kokoro · 网页版神经语音", voices };
  }
  const res = await fetch("/api/speech", {
    mode: "same-origin",
    redirect: "error",
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok || !res.headers.get("content-type")?.includes("application/json")) return null;
  return res.json();
}

export async function initSpeech() {
  const source = $("#speechSource");
  const modelVoice = $("#modelVoice");
  const note = $("#speechNote");
  try {
    // 清理旧选择，保留每个合成模型单独记住的音色。
    for (const key of ["maple-en-speech-source", "maple-en-voice", "maple-en-gender"])
      localStorage.removeItem(key);
  } catch {
    // 禁用存储时仍能使用本机模型。
  }
  $("#btnTestVoice").onclick = () => speak(sample);
  $("#btnStopVoice").onclick = stopSpeech;
  const service = await discoverService().catch(() => null);
  if (!["kokoro", "azure", "elevenlabs", "compatible"].includes(service?.id) || !service.voices?.length) {
    source.replaceChildren(new Option("朗读服务未就绪", ""));
    note.textContent = unavailable;
    return unavailable;
  }

  const local = service.id === "kokoro";
  source.replaceChildren(new Option(service.label, service.id));
  source.disabled = local;
  if (!local) {
    // 每次打开都需要明确选用外部服务，避免自动朗读发送生词。
    source.prepend(new Option("选择后启用外部朗读", ""));
    source.value = "";
  }
  note.textContent = !localServer
    ? `首次自动下载约 ${voiceSetupMB} MB 的语音模型和课程示范，建议连接 Wi-Fi。现在就能试听六种声音、听 Bella 的课程示范。`
    : local
      ? "默认 Bella 可直接播放考场词句、网络流行语和缩写。其他内容由本机 Kokoro 模型合成。"
      : "启用后，所配置的外部服务会收到全部朗读文本，包括自动朗读的例句和自定义生词，可能产生费用。";
  const voiceKey = "maple-en-speech-voice:" + service.id;
  for (const { id, label } of service.voices) modelVoice.add(new Option(label, id));
  const saved = lsGet(voiceKey);
  if (service.voices.some((v) => v.id === saved)) modelVoice.value = saved;
  modelVoice.onchange = () => {
    stopSpeech();
    lsSet(voiceKey, modelVoice.value);
    prefetchSpeech(null, sample);
  };
  $("#modelVoiceRow").hidden = !source.value;
  source.onchange = () => {
    stopSpeech();
    $("#modelVoiceRow").hidden = !source.value;
  };
}
