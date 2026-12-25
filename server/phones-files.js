import { modelLocation } from "./model-files.js";

// Meta wav2vec2-lv-60-espeak-cv-ft 的 ONNX 量化版。只使用此快照的模型和配套 IPA 词表。
export const label = "IPA 音素识别";
export const repository = "KXRM/wav2vec2-lv-60-espeak-cv-ft-onnx";
export const revision = "e778443e0e8b6326c3f3971fabf9105a563b0610";
export const files = [
  ["vocab.json", 4637, "d732ab2456c0c017930001dc9af0b41b3b93d25b2eb9740bf9d925508d7d87d0"],
  ["phonemes_int8.onnx", 355394026, "c54c39b76814816fc0124b31221b2dd4e1272809f3cab332ca3ba8e58f9a3e75"],
];

export const { modelDir, installed } = modelLocation("espeak-cv-" + revision, files);
