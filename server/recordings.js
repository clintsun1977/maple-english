import { readFile, realpath } from "node:fs/promises";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { clipKey } from "../src/speech/voices.js";

const root = fileURLToPath(new URL(".", import.meta.url));
let manifest, base;

// 旧版安装目录可能没有随应用分发的示范，此时仍可正常使用本机模型。
export async function recording(text, voice) {
  manifest ??= readFile(new URL("./recordings.json", import.meta.url), "utf8")
    .then(JSON.parse)
    .catch(() => null);
  const file = (await manifest)?.[clipKey(voice, text)];
  if (typeof file !== "string" || !/^[a-f0-9]{16}\.m4a$/.test(file)) return;
  base ??= realpath(root);
  const expected = join(await base, "recordings", file);
  const path = await realpath(expected);
  if (relative(expected, path)) return;
  const data = await readFile(path);
  if (data.toString("ascii", 4, 8) === "ftyp") return data;
}
