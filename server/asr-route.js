import { installed } from "./asr-files.js";
import { transcribe } from "./asr.js";
import { installed as phonesInstalled } from "./phones-files.js";
import { recognizePhones } from "./phones.js";
import { pcmRoute } from "./pcm-route.js";

export function asrRoute({
  available = installed,
  decode = transcribe,
  phonesAvailable = phonesInstalled,
  decodePhones = recognizePhones,
  warm,
} = {}) {
  return pcmRoute({
    path: "/api/listen",
    available,
    status(enabled) {
      const phonemes = enabled && phonesAvailable();
      if (phonemes) warm?.();
      return { enabled, phonemes };
    },
    async run(samples, signal, stopped) {
      const text = await Promise.race([decode(samples, signal), stopped]);
      // 两种模型顺序处理同一段 PCM。音素模型未安装、不可用或超时，仍保留已完成的文字结果。
      let phones = null;
      if (!signal.aborted && phonesAvailable()) {
        try {
          phones = await Promise.race([decodePhones(samples, signal), stopped]);
        } catch {
          phones = null;
        }
      }
      return { text, phones };
    },
  });
}
