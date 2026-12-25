import { statSync } from "node:fs";
import { resolve } from "node:path";

// 安装器启动前逐个核对 SHA-256。运行中的状态查询只核对大小，不重复读取整个模型。
export function modelLocation(folder, manifest) {
  const root = process.env.MAPLE_MODEL_DIR || resolve(import.meta.dirname, "..", ".models");
  const modelDir = resolve(root, folder);
  const installed = () =>
    manifest.every(([file, size]) => {
      const stat = statSync(resolve(modelDir, file), { throwIfNoEntry: false });
      return stat?.isFile() && stat.size === size;
    });
  return { modelDir, installed };
}

export const label = "Kokoro 本地朗读";
export const repository = "onnx-community/Kokoro-82M-v1.0-ONNX";
export const revision = "1939ad2a8e416c0acfeecc08a694d14ef25f2231";
export const files = [
  ["config.json", 44, "df34b4f930b23447cd4dc410fabfb42eb3f24e803e6c3f97d618fb359380a36f"],
  ["tokenizer.json", 3497, "77a02c8e164413299b4b4c403b14f8e0e1c1b727db4d46a09d6327b861060a34"],
  ["tokenizer_config.json", 113, "be1cb066d6ef6b074b3f15e6a6dd21ac88ff3cdaedf325f0aaed686c70f75d20"],
  ["onnx/model_quantized.onnx", 92361116, "fbae9257e1e05ffc727e951ef9b9c98418e6d79f1c9b6b13bd59f5c9028a1478"],
];
export const { modelDir, installed } = modelLocation("kokoro-" + revision, files);
