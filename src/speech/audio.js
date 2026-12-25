// 音频只留在当前标签页内存中。相同内容变速重放不再调用模型。
const cache = new Map();
const maxBytes = 16 * 1024 * 1024;
let used = 0;

export function clearAudioCache() {
  cache.clear();
  used = 0;
}

export async function fetchAudio(text, voice, signal) {
  const key = JSON.stringify([voice, text]);
  if (cache.has(key)) {
    const audio = cache.get(key);
    cache.delete(key);
    cache.set(key, audio);
    return audio;
  }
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
  const blob = await res.blob();
  signal.throwIfAborted();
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
  const blob = await fetchAudio(text, voice, signal);
  signal.throwIfAborted();
  onReady();
  const audio = new Audio();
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
    audio.pause();
    audio.removeAttribute("src");
    URL.revokeObjectURL(url);
  }
}
