import { $, toast } from "../core/dom.js";
import { localServer, lsGet, lsSet } from "../core/device.js";
import { progress } from "../core/store.js";
import { fetchAudio, playAudio, useWebSpeech } from "./audio.js";
import { sample, voices, partnerVoice } from "./voices.js";
import { SCENARIOS } from "../content/scenarios/index.js";
import { voiceSetupMB } from "./recordings.js";
import { webAudio, webProgress, prepareWebVoice } from "./web-voice.js";
import { pauseForLearner, playSyllables } from "./sequence.js";

const unavailable = "本机朗读服务未就绪。请重新启动 Maple English 完整版后刷新重试。";
let current,
  prediction,
  availableVoices = [];

function nextPrediction() {
  prediction?.abort();
  prediction = new AbortController();
  return prediction.signal;
}

function audioSource(line) {
  if (line?.wordIpa) return { text: line, voice: selectedVoice() };
  return typeof line === "string"
    ? { text: line.trim(), voice: selectedVoice() }
    : { text: line?.en?.trim(), voice: selectedVoice(line?.who) };
}

export function prefetchSpeech(first, ...upcoming) {
  if (localServer || !selectedVoice()) return;
  const signal = nextPrediction();
  const { text, voice } = audioSource(first);
  if (text) fetchAudio(text, voice, signal, true).catch(() => {});
  // 仅对下一句做推理。更远的内容只取现成音频，不让点播排在推理队列后。
  for (const line of upcoming.filter(Boolean)) {
    const next = audioSource(line);
    if (next.text) fetchAudio(next.text, next.voice, signal, "recorded").catch(() => {});
  }
}

// 练习面板控制自己的预热，不影响正在播放的语音。一次只排一个词或短句。
export async function prefetchPractice(lines, signal) {
  if (localServer || signal.aborted || $("#speechSource").value !== "kokoro") return;
  const seen = new Set();
  for (const line of lines) {
    const { text, voice } = audioSource(line);
    if (signal.aborted || !voice) return;
    const key = JSON.stringify([voice, text]);
    if (!text || seen.has(key)) continue;
    seen.add(key);
    await fetchAudio(text, voice, signal, true).catch(() => {});
  }
}

export function prefetchCard(...lines) {
  if (localServer || !selectedVoice()) return;
  const signal = nextPrediction();
  if (!lines[0]?.defer) return prefetchPractice(lines, signal);
  // 用户快速翻卡或切换音色时，别让尚未点过的补充例句占用合成器。
  const tab = document.body.dataset.tab;
  const timer = setTimeout(() => {
    if (tab === document.body.dataset.tab) prefetchPractice(lines, signal);
  }, 800);
  signal.addEventListener("abort", () => clearTimeout(timer), { once: true });
}

export function stopSpeech() {
  prediction?.abort();
  current?.abort();
  current = undefined;
  $("#speechBusy").hidden = true;
  $("#speechResult").textContent = "";
  const lookup = $("#lookupAudio");
  if (lookup) lookup.textContent = "";
}

export function selectedVoice(who) {
  const primary = $("#speechSource").value && $("#modelVoice").value;
  if (!primary || who !== "them") return primary;
  return partnerVoice(primary, $("#partnerVoice").value, availableVoices);
}

// 所有朗读共用一个通道，跟读的留白和重播也由同一个任务取消。
export async function speak(text, { rate: override, onPhase, who, onPlayback, reading, onCancel } = {}) {
  stopSpeech();
  const voice = selectedVoice(who);
  const lookup = $("#dictionary")?.open ? $("#lookupAudio") : null;
  const preview = !lookup && document.body.dataset.tab === "settings";
  const report = (msg) => {
    if ($("#shadow").open) $("#shadowActivity").textContent = msg;
    else if (lookup) lookup.textContent = msg;
    else if (preview) $("#speechResult").textContent = msg;
    else toast(msg);
  };
  if (!voice) {
    report($("#speechSource").disabled ? unavailable : "请先在设置中选择已配置的朗读服务。");
    return false;
  }
  const job = new AbortController();
  current = job;
  const { signal } = job;
  if (onCancel) signal.addEventListener("abort", onCancel, { once: true });
  // 各处统一使用绝对倍速。慢听和原速按钮按标注播放，不再乘以用户设置。
  const rate = Math.max(0.4, Math.min(2, override ?? progress.settings.rate));
  async function playOnce(input = text, speed = rate, onStart) {
    let started;
    const busy = setTimeout(() => {
      if (signal.aborted) return;
      if (!localServer) $("#speechBusy").textContent = webProgress();
      $("#speechBusy").hidden = false;
      if (lookup) lookup.textContent = $("#speechBusy").textContent;
    }, 350);
    const ready = () => {
      clearTimeout(busy);
      if (!signal.aborted) $("#speechBusy").hidden = true;
      if (!signal.aborted && lookup) lookup.textContent = "";
    };
    try {
      await playAudio({
        input,
        voice,
        rate: speed,
        signal,
        onPlayback,
        onReady() {
          started = performance.now();
          ready();
          onStart?.();
        },
      });
      return performance.now() - started;
    } finally {
      ready();
    }
  }
  try {
    if (reading) {
      await playSyllables(text, reading, {
        signal,
        play: playOnce,
        preload: (input) => fetchAudio(input, voice, signal, true),
      });
      return !signal.aborted;
    }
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

  availableVoices = service.voices;
  const local = service.id === "kokoro";
  source.replaceChildren(new Option(service.label, service.id));
  source.disabled = local;
  if (!local) {
    // 每次打开都需要明确选用外部服务，避免自动朗读发送生词。
    source.prepend(new Option("选择后启用外部朗读", ""));
    source.value = "";
  }
  note.textContent = !localServer
    ? `首次自动下载约 ${voiceSetupMB} MB 的语音模型和课程示范，建议连接 Wi-Fi。可先听双人考场示范。`
    : local
      ? "默认 Michael 读考官和对方，Bella 读你的回答。也可以为两位说话人分别选择音色。"
      : "启用后，所配置的外部服务会收到全部朗读文本，包括自动朗读的例句和自定义生词，可能产生费用。";
  const voiceKey = "maple-en-speech-voice:" + service.id;
  for (const { id, label } of service.voices) modelVoice.add(new Option(label, id));
  const saved = lsGet(voiceKey);
  if (service.voices.some((v) => v.id === saved)) modelVoice.value = saved;
  const partner = $("#partnerVoice");
  const partnerKey = "maple-en-partner-voice:" + service.id;
  function updatePair() {
    const primary = modelVoice.value;
    const others = availableVoices.filter((v) => v.id !== primary);
    const auto = partnerVoice(primary, "", availableVoices);
    const label = others.find((v) => v.id === auto)?.label;
    partner.replaceChildren(new Option("自动搭配 · " + (label || "默认"), ""));
    for (const v of others) partner.add(new Option(v.label, v.id));
    const savedPartner = lsGet(partnerKey);
    if (others.some((v) => v.id === savedPartner)) partner.value = savedPartner;
    $("#modelVoiceRow").hidden = !source.value;
    $("#partnerVoiceRow").hidden = $("#btnTestPair").hidden = !source.value || !others.length;
  }
  updatePair();
  modelVoice.onchange = () => {
    stopSpeech();
    lsSet(voiceKey, modelVoice.value);
    updatePair();
    prefetchSpeech(null, sample);
  };
  partner.onchange = () => {
    stopSpeech();
    lsSet(partnerKey, partner.value);
  };
  $("#btnTestPair").onclick = async () => {
    for (const { en, who } of SCENARIOS[0].lines.slice(0, 2)) {
      if (!(await speak(en, { who }))) break;
    }
  };
  source.onchange = () => {
    stopSpeech();
    updatePair();
  };
}
