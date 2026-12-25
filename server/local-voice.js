import { installed, modelDir } from "./model-files.js";
import { forKokoro } from "./pronunciation.js";

const voices = [
  { id: "af_bella", label: "Bella · 美式女声 · 日常对话" },
  { id: "am_fenrir", label: "Fenrir · 美式男声 · 日常对话" },
  { id: "af_heart", label: "Heart · 美式英语（女声）" },
  { id: "am_michael", label: "Michael · 美式英语（男声）" },
  { id: "bf_emma", label: "Emma · 英式英语（女声）" },
  { id: "bm_george", label: "George · 英式英语（男声）" },
];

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
    request({ text, voice, signal }) {
      // 单模型串行推理，快速翻卡时跳过已取消的任务。
      const job = pending.then(async () => {
        signal.throwIfAborted();
        model ??= await loadModel();
        signal.throwIfAborted();
        const audio = await model.generate(forKokoro(text), { voice });
        signal.throwIfAborted();
        return new Response(audio.toBlob());
      });
      pending = job.catch(() => {});
      return job;
    },
  };
}
