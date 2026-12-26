import { questionAudio } from "./intonation.js";

// 电脑端跟读评分单独请求原始 WAV。静态网页启动时才注册设备端合成器。
let loadAudio = desktopAudio;
let player;
let unlocked = false;
// iPad 在手势回调内激活同一个播放器，后续异步合成、整段播放也复用它。
function preparePlayback() {
  if (!player || unlocked || player.src || !navigator.userActivation?.isActive) return;
  player.src =
    "data:audio/wav;base64,UklGRnQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YVAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==";
  unlocked = true;
  player.play().catch((error) => {
    if (error.name === "NotAllowedError") unlocked = false;
  });
}
export function useWebSpeech(webAudio) {
  loadAudio = webAudio;
  player = new Audio();
}

// 当前标签页保留最近的音频。相同内容变速重放不再调用模型。
const cache = new Map();
// 即使调整音高后封装为 WAV，原文件仍可能是有损的课程示范。
const compressed = new WeakSet();
const maxBytes = 16 * 1024 * 1024;
let used = 0;

export function clearAudioCache() {
  cache.clear();
  used = 0;
}

// 原文是字符串，单音节用 { syllable: IPA }。两类输入即使字面相同也不能共用音频。
export async function fetchAudio(input, voice, signal, prefetch = false) {
  const key = JSON.stringify([voice, input]);
  const usable = (blob) =>
    blob && (loadAudio !== desktopAudio || prefetch !== "reference" || !compressed.has(blob));
  const audio = cache.get(key);
  if (usable(audio)) {
    cache.delete(key);
    cache.set(key, audio);
    return audio;
  }
  const raw = await loadAudio(input, voice, signal, prefetch);
  signal.throwIfAborted();
  if (!raw && prefetch === "recorded") return;
  if (usable(cache.get(key))) return cache.get(key);
  const blob =
    typeof input === "string" && document.querySelector("#speechSource")?.value === "kokoro"
      ? await questionAudio(input, raw, signal)
      : raw;
  signal.throwIfAborted();
  if (raw.type === "audio/mp4") compressed.add(blob);
  if (usable(cache.get(key))) return cache.get(key);
  if (!blob.size) throw new Error("音频为空");
  used -= cache.get(key)?.size ?? 0;
  cache.delete(key);
  cache.set(key, blob);
  used += blob.size;
  while (used > maxBytes) {
    const oldest = cache.keys().next().value;
    used -= cache.get(oldest).size;
    cache.delete(oldest);
  }
  return blob;
}

export async function playAudio({ input, voice, rate, signal, onReady, onPlayback }) {
  preparePlayback();
  const blob = await fetchAudio(input, voice, signal);
  signal.throwIfAborted();
  onReady();
  const audio = player || new Audio();
  const url = URL.createObjectURL(blob);
  try {
    audio.src = url;
    audio.preservesPitch = true;
    audio.playbackRate = rate;
    await new Promise((resolve, reject) => {
      audio.onended = resolve;
      audio.onerror = () => reject(new Error("音频无法播放"));
      signal.addEventListener("abort", () => reject(signal.reason), { once: true });
      audio
        .play()
        .then(() => {
          if (!signal.aborted) onPlayback?.(audio);
        })
        .catch(reject);
    });
  } finally {
    audio.onended = audio.onerror = null;
    audio.pause();
    audio.removeAttribute("src");
    if (player) {
      audio.load();
      // WebKit 取消媒体读取是异步的，稍后再释放 URL。
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } else URL.revokeObjectURL(url);
  }
}

async function desktopAudio(input, voice, signal, mode) {
  const word = typeof input === "string";
  const canPlayClip = word && mode !== "reference" && new Audio().canPlayType("audio/mp4");
  const res = await fetch("/api/speech", {
    method: "POST",
    mode: "same-origin",
    redirect: "error",
    headers: {
      "Content-Type": "application/json",
      Accept: canPlayClip ? "audio/mp4, audio/wav" : "audio/wav",
    },
    body: JSON.stringify(word ? { text: input, voice } : { syllable: input.syllable, voice }),
    signal,
  });
  if (!res.ok || !res.headers.get("content-type")?.startsWith("audio/")) {
    throw new Error("语音服务暂不可用");
  }
  return res.blob();
}
