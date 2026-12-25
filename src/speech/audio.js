// 跟读评分始终用电脑端原始 WAV。静态网页启动时才注册设备端合成器。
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
const maxBytes = 16 * 1024 * 1024;
let used = 0;

export function clearAudioCache() {
  cache.clear();
  used = 0;
}

export async function fetchAudio(text, voice, signal, prefetch = false) {
  const key = JSON.stringify([voice, text]);
  if (cache.has(key)) {
    const audio = cache.get(key);
    cache.delete(key);
    cache.set(key, audio);
    return audio;
  }
  const blob = await loadAudio(text, voice, signal, prefetch);
  signal.throwIfAborted();
  if (cache.has(key)) return cache.get(key);
  if (!blob.size) throw new Error("音频为空");
  cache.set(key, blob);
  used += blob.size;
  while (used > maxBytes) {
    const oldest = cache.keys().next().value;
    used -= cache.get(oldest).size;
    cache.delete(oldest);
  }
  return blob;
}

export async function playAudio({ text, voice, rate, signal, onReady }) {
  preparePlayback();
  const blob = await fetchAudio(text, voice, signal);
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
      audio.play().catch(reject);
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

async function desktopAudio(text, voice, signal) {
  const res = await fetch("/api/speech", {
    method: "POST",
    mode: "same-origin",
    redirect: "error",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text, voice }),
    signal,
  });
  if (!res.ok || !res.headers.get("content-type")?.startsWith("audio/")) {
    throw new Error("语音服务暂不可用");
  }
  return res.blob();
}
