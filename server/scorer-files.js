import { modelLocation } from "./model-files.js";

// 仅在 build:pages 时取用。与 pronunciada@1.6.0 的英语数据包配套。
export const label = "Pronunciada 英语发音与重音";
export const repository = "spaces/kimitonatsu/pronunciada";
export const revision = "ad934921a1501018cf9e34406d37b2f6dbe58b2c";
export const files = [
  ["models/model.onnx", 52258339, "11f0aec6411346c00a358b630fcedd60f7f90f72909f2634a4f3ea0f63e4bdd0"],
  ["models/pronunciada-en.bin", 13569576, "83c9b6886faa9a25348d77509b36f11afba7bc916edf2f4864095502096be979"],
];
export const { modelDir } = modelLocation("pronunciada-" + revision, files);
