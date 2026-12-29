export const voices = [
  { id: "af_bella", label: "Bella · 美式女声 · 日常对话" },
  { id: "am_fenrir", label: "Fenrir · 美式男声 · 日常对话" },
  { id: "af_heart", label: "Heart · 美式英语（女声）" },
  { id: "am_michael", label: "Michael · 美式英语（男声）" },
  { id: "bf_emma", label: "Emma · 英式英语（女声）" },
  { id: "bm_george", label: "George · 英式英语（男声）" },
];

export const sample = "Can I get a refund if I keep the receipt?";
export function clipKey(voice, input) {
  const key = typeof input === "string" ? input : "\0ipa:" + input.wordIpa;
  return voice === "af_bella" ? key : voice + "\0" + key;
}

// 按同口音、不同声线配对。手选对话音色时可以混用美式和英式。
const pairs = [
  ["af_bella", "am_michael"],
  ["af_heart", "am_fenrir"],
  ["bf_emma", "bm_george"],
];
export function partnerVoice(primary, preferred, available = voices) {
  const other = (id) => id !== primary && available.some((v) => v.id === id);
  if (preferred && other(preferred)) return preferred;
  const pair = pairs.find((p) => p.includes(primary));
  return pair?.find(other) || available.find((v) => other(v.id))?.id || primary;
}
