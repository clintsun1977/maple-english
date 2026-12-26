import { voices } from "../src/speech/voices.js";
import { installed, modelDir } from "./model-files.js";
import { forKokoro } from "./pronunciation.js";
import { generateSyllable } from "./syllable.js";
import { trimSilence } from "../src/speech/trim.js";

async function loadModel() {
  const { KokoroTTS } = await import("kokoro-js");
  const { StyleTextToSpeech2Model, AutoTokenizer } = await import("@huggingface/transformers");
  // 从已校验的本地目录加载，运行时无需向模型仓库请求文件。
  const [model, tokenizer] = await Promise.all([
    StyleTextToSpeech2Model.from_pretrained(modelDir, {
      dtype: "q8",
      device: "cpu",
      local_files_only: true,
      session_options: { intraOpNumThreads: 4, interOpNumThreads: 1 },
    }),
    AutoTokenizer.from_pretrained(modelDir, { local_files_only: true }),
  ]);
  return new KokoroTTS(model, tokenizer);
}

export function localVoice() {
  if (!installed()) throw new Error("本地朗读模型不完整，请关闭启动窗口后重新双击启动，自动检查并补齐。");
  let model;
  let pending = Promise.resolve();
  return {
    id: "kokoro",
    label: "Kokoro · 本地神经语音",
    voices,
    request({ text, syllable, voice, signal }) {
      // 单模型串行推理，快速翻卡时跳过已取消的任务。
      const job = pending.then(async () => {
        signal.throwIfAborted();
        model ??= await loadModel();
        signal.throwIfAborted();
        const audio = syllable
          ? await generateSyllable(model, syllable, voice)
          : await model.generate(forKokoro(text), { voice });
        signal.throwIfAborted();
        if (syllable) audio.audio = trimSilence(audio.audio, audio.sampling_rate);
        return new Response(audio.toBlob());
      });
      pending = job.catch(() => {});
      return job;
    },
  };
}
