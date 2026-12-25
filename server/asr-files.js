import { modelLocation } from "./model-files.js";

// Xenova 的 ONNX 转换版，固定仓库快照、字节数和各文件的 SHA-256。
export const label = "Wav2Vec2 英文识别";
export const repository = "Xenova/wav2vec2-base-960h";
export const revision = "a19f851b3d42865797e410752b4c570c871e4825";
export const files = [
  ["config.json", 2094, "ceff8f92e6670ad3633779bd43b3559628c1a64b0868ef6046b23d62b85c69d5"],
  ["preprocessor_config.json", 215, "8cdfd65ff4115423185a1512bdae100e2e0cd744f5b322417429944aaafd0827"],
  ["tokenizer.json", 2187, "df57f576f5ef16a454ae2776dcc777ffef0bc824113043043b7218c829fc7405"],
  ["tokenizer_config.json", 442, "a9e4c32c514353aa37d3e52c2b284fda626409905f6590689c1f16ed45458473"],
  ["onnx/model_quantized.onnx", 95286046, "cd5040c147381580ed73258143dd8e0c28e800a09e74ee42ee2b3e8cb4d760a3"],
];

export const { modelDir, installed } = modelLocation("wav2vec2-base-960h-" + revision, files);
