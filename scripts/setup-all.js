import * as voice from "../server/model-files.js";
import * as asr from "../server/asr-files.js";
import * as phones from "../server/phones-files.js";
import * as scorer from "../server/scorer-files.js";
import { installModel, setupModels } from "./model-installer.js";

await setupModels([voice, asr, phones]);
// 增强模型下载失败时保留已安装的基础跟读功能，重新启动会自动复核并重试。
if (!process.exitCode) {
  console.log("正在校验逐词发音与重音模型…");
  try {
    await installModel(scorer);
  } catch (error) {
    console.warn(error.message, "将使用基础音素和节奏分析，下次启动时重试。");
  }
}
