// 生成词库 / 俗语的可打印 HTML，再用 Chrome 无头模式转 PDF
// 用法：node build_pdf.js sample   （5 词 + 5 俗语样本）
//       node build_pdf.js full     （全部）
//       node build_pdf.js idioms   （只含俗语，带中文来源介绍）
import { bookCover } from "./scripts/pdf-cover.js";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { VOCAB, VOCAB_TOPICS, vocabKey, IDIOMS, EXTRA, IDIOM_CATS, ORIGINS } from "./src/content/index.js";

const mode = process.argv[2] || "sample";
const withOrigin = mode === "idioms";

const TAGS = { news: "新闻", life: "生活", phrasal: "短语/口语", core: "核心词", ...VOCAB_TOPICS };
const esc = (s) =>
  String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;");
const uniq = (list, key = (w) => w.w.toLowerCase()) => {
  const s = new Set();
  return list.filter((w) => {
    const k = key(w);
    if (s.has(k)) return false;
    s.add(k);
    return true;
  });
};

let words = uniq(VOCAB, vocabKey),
  idioms = uniq(IDIOMS);
if (mode === "sample") {
  const rich = words.filter((w) => EXTRA[vocabKey(w)]);
  const nth = (tag, k) => rich.filter((w) => w.tag === tag)[k];
  words = [nth("news", 0), nth("news", 5), nth("life", 0), nth("core", 3), nth("phrasal", 2)].filter(Boolean);
  idioms = ["daily", "people", "work", "food", "body"].map((c) => idioms.find((w) => w.tag === c));
}

function group(list, cats) {
  const g = {};
  for (const w of list) (g[w.tag] ||= []).push(w);
  return Object.keys(cats)
    .filter((k) => g[k])
    .map((k) => [cats[k], g[k]]);
}

const wordRow = (w, i) => {
  const x = EXTRA[vocabKey(w)] || {};
  return `<div class="e"><div class="h"><span class="n">${i}</span><b>${esc(w.w)}</b>${x.ipa ? `<span class="ipa">${esc(x.ipa)}</span>` : ""}<span class="zh">${esc(w.zh)}</span></div>
${x.en ? `<div class="en"><i>EN</i>${esc(x.en)}</div>` : ""}
<div class="ex">${esc(w.ex)}</div>${x.exZh ? `<div class="exzh">${esc(x.exZh)}</div>` : ""}</div>`;
};
const idiomRow = (
  w,
  i,
) => `<div class="e"><div class="h"><span class="n">${i}</span><b>${esc(w.w)}</b><span class="zh">${esc(w.zh)}</span></div>
<div class="en"><i>EN</i>${esc(w.en)}</div><div class="ex">${esc(w.ex)}</div><div class="exzh">${esc(w.exZh)}</div>${withOrigin && ORIGINS[w.w.toLowerCase()] ? `<div class="og"><i>来源</i>${esc(ORIGINS[w.w.toLowerCase()])}</div>` : ""}</div>`;

function section(title, groups, row) {
  let n = 0,
    out = `<h1>${title}</h1>`;
  for (const [cat, list] of groups) {
    out += `<h2>${esc(cat)} <small>${list.length}</small></h2><div class="cols">`;
    out += list.map((w) => row(w, ++n)).join("") + `</div>`;
  }
  return out;
}

const { theme, coverCss, coverHtml } = bookCover({ withOrigin, words, idioms, mode });
const page = `<!doctype html><html lang="zh"><head><meta charset="utf-8"><title>${theme.title}</title><style>
${coverCss}
${fs.readFileSync(new URL("./scripts/pdf.css", import.meta.url), "utf8")}
</style></head><body>
${coverHtml}
${process.env.COVER_ONLY ? "" : (withOrigin ? "" : section("📖 单词", group(words, TAGS), wordRow)) + section("💬 俗语", group(idioms, IDIOM_CATS), idiomRow)}
</body></html>`;

const name =
  mode === "sample"
    ? "MapleEnglish-样本-横屏"
    : withOrigin
      ? "MapleEnglish-俗语与来源-横屏"
      : "MapleEnglish-词库与俗语-横屏";
const htmlPath = path.resolve(`${name}.html`),
  pdfPath = path.resolve(`${name}.pdf`);
fs.writeFileSync(htmlPath, page);
const chrome = [
  process.env.CHROME_PATH,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
].find((file) => file && fs.existsSync(file));
if (!chrome) throw new Error(`未找到 Chrome 或 Edge，请设置 CHROME_PATH。可先打开 ${htmlPath} 手动打印。`);

const profile = fs.mkdtempSync(path.join(os.tmpdir(), "maple-english-pdf-"));
try {
  execFileSync(
    chrome,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-pdf-header-footer",
      `--user-data-dir=${profile}`,
      `--print-to-pdf=${pdfPath}`,
      pathToFileURL(htmlPath).href,
    ],
    { stdio: "ignore", timeout: 300000 },
  );
} finally {
  fs.rmSync(profile, { recursive: true, force: true, maxRetries: 3 });
}
if (!process.env.KEEP_HTML) fs.unlinkSync(htmlPath);
console.log(pdfPath, words.length, idioms.length, fs.statSync(pdfPath).size);
