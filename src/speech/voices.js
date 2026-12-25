export const voices = [
  { id: "af_bella", label: "Bella · 美式女声 · 日常对话" },
  { id: "am_fenrir", label: "Fenrir · 美式男声 · 日常对话" },
  { id: "af_heart", label: "Heart · 美式英语（女声）" },
  { id: "am_michael", label: "Michael · 美式英语（男声）" },
  { id: "bf_emma", label: "Emma · 英式英语（女声）" },
  { id: "bm_george", label: "George · 英式英语（男声）" },
];

export const sample = "Can I get a refund if I keep the receipt?";
export const clipKey = (voice, text) => (voice === "af_bella" ? text : voice + "\0" + text);
