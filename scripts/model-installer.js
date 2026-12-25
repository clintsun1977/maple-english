import { createHash, randomUUID } from "node:crypto";
import { createReadStream } from "node:fs";
import { mkdir, open, rename, unlink } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { setTimeout as sleep } from "node:timers/promises";

class DownloadError extends Error {}

function reason(error) {
  if (error instanceof DownloadError) return error.message;
  if (error.name === "TimeoutError") return "下载超时";
  const code = error.cause?.code || error.code;
  if (code === "ENOSPC") return "磁盘空间不足";
  if (["EACCES", "EPERM", "EROFS"].includes(code)) return "没有模型目录的读写权限";
  if (["ENOTDIR", "EISDIR", "EEXIST"].includes(code)) return "模型目录与现有文件冲突";
  return "读取或下载失败" + (code ? "（" + code + "）" : "");
}

// 下载和本机复核共用同一条流式校验路径。写完当前块才读取下一块。
async function verify(stream, size, sha256, receive) {
  const digest = createHash("sha256");
  let bytes = 0;
  for await (const chunk of stream) {
    bytes += chunk.byteLength;
    if (bytes > size) return false;
    digest.update(chunk);
    if (receive) await receive(chunk, bytes);
  }
  return bytes === size && digest.digest("hex") === sha256;
}

async function download(url, target, [file, size, sha256], label) {
  const response = await fetch(url, { signal: AbortSignal.timeout(600_000) });
  if (!response.ok || !response.body) {
    await response.body?.cancel();
    throw new DownloadError("下载失败（HTTP " + response.status + "）");
  }
  const temp = target + "." + randomUUID() + ".part";
  let handle;
  try {
    handle = await open(temp, "wx", 0o600);
    let last = 0;
    let reportedAt = Date.now();
    try {
      const valid = await verify(response.body, size, sha256, async (chunk, bytes) => {
        await handle.writeFile(chunk);
        const percent = Math.floor((bytes / size) * 100);
        if (percent >= last + 10 || percent === 100 || Date.now() - reportedAt >= 3000) {
          console.log(`正在下载 ${label}模型（${percent}%） ${file}`);
          last = percent;
          reportedAt = Date.now();
        }
      });
      if (!valid) throw new DownloadError("文件大小或 SHA-256 校验未通过");
    } finally {
      await handle.close();
    }
    await rename(temp, target);
  } catch (error) {
    if (handle) await unlink(temp).catch(() => {});
    else await response.body.cancel().catch(() => {});
    throw error;
  }
}

async function installFile(model, spec, wait) {
  const [file, size, sha256] = spec;
  const target = resolve(model.modelDir, file);
  try {
    if (await verify(createReadStream(target), size, sha256)) return;
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
  await mkdir(dirname(target), { recursive: true });
  const url = `https://huggingface.co/${model.repository}/resolve/${model.revision}/${file}`;
  const total =
    size < 1024
      ? size + " B"
      : size < 1024 ** 2
        ? (size / 1024).toFixed(1) + " KiB"
        : (size / 1024 ** 2).toFixed(1) + " MiB";
  for (let attempt = 1; attempt <= 3; attempt++) {
    console.log(`下载 ${model.label}模型 ${file}（${total}，第 ${attempt}/3 次）`);
    try {
      await download(url, target, spec, model.label);
      return;
    } catch (error) {
      if (attempt === 3) throw error;
      console.log(`${reason(error)}，${attempt} 秒后重试。`);
      await wait(attempt * 1000);
    }
  }
}

export async function installModel(model, wait = sleep) {
  for (const spec of model.files) {
    try {
      await installFile(model, spec, wait);
    } catch (error) {
      throw new Error(`${model.label}安装失败。${spec[0]} ${reason(error)}。`, { cause: error });
    }
  }
  console.log(model.label + "模型校验通过。");
}

export async function setupModels(models) {
  try {
    for (const [index, model] of models.entries()) {
      console.log(`[${index + 1}/${models.length}] 正在校验 ${model.label}模型…`);
      await installModel(model);
    }
  } catch (error) {
    console.error(error.message, "请检查网络、磁盘空间和目录权限，然后重新启动安装。");
    process.exitCode = 1;
  }
}
