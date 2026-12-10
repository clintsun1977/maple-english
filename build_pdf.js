// 生成词库 / 俗语的可打印 HTML，再用 Chrome 无头模式转 PDF
// 用法：node build_pdf.js sample   （5 词 + 5 俗语样本）
//       node build_pdf.js full     （全部）
//       node build_pdf.js idioms   （只含俗语，带中文来源介绍）
const fs = require("fs"), vm = require("vm"), path = require("path");
const { execFileSync } = require("child_process");
const mode = process.argv[2] || "sample";

const html = fs.readFileSync("index.html", "utf8");
const scripts = [...html.matchAll(/<script src="(data[^"?]*)/g)].map(m => m[1]);
const ctx = {}; vm.createContext(ctx);
vm.runInContext(scripts.map(f => fs.readFileSync(f, "utf8")).join("\n;\n") +
  ";this.OUT={VOCAB,IDIOMS,EXTRA,IDIOM_CATS,ORIGINS}", ctx);
const { VOCAB, IDIOMS, EXTRA, IDIOM_CATS, ORIGINS } = ctx.OUT;
const withOrigin = mode === "idioms";

const TAGS = { news: "新闻", life: "生活", phrasal: "短语/口语", core: "核心词" };
const esc = s => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;");
const uniq = (list) => { const s = new Set(); return list.filter(w => { const k = w.w.toLowerCase(); if (s.has(k)) return false; s.add(k); return true; }); };

let words = uniq(VOCAB), idioms = uniq(IDIOMS);
if (mode === "sample") {
  const rich = words.filter(w => EXTRA[w.w.toLowerCase()]);
  const nth = (tag, k) => rich.filter(w => w.tag === tag)[k];
  words = [nth("news", 0), nth("news", 5), nth("life", 0), nth("core", 3), nth("phrasal", 2)].filter(Boolean);
  idioms = ["daily", "people", "work", "food", "body"].map(c => idioms.find(w => w.tag === c));
}

function group(list, cats) {
  const g = {};
  for (const w of list) (g[w.tag] ||= []).push(w);
  return Object.keys(cats).filter(k => g[k]).map(k => [cats[k], g[k]]);
}

const wordRow = (w, i) => {
  const x = EXTRA[w.w.toLowerCase()] || {};
  return `<div class="e"><div class="h"><span class="n">${i}</span><b>${esc(w.w)}</b>${x.ipa ? `<span class="ipa">${esc(x.ipa)}</span>` : ""}<span class="zh">${esc(w.zh)}</span></div>
${x.en ? `<div class="en"><i>EN</i>${esc(x.en)}</div>` : ""}
<div class="ex">${esc(w.ex)}</div>${x.exZh ? `<div class="exzh">${esc(x.exZh)}</div>` : ""}</div>`;
};
const idiomRow = (w, i) => `<div class="e"><div class="h"><span class="n">${i}</span><b>${esc(w.w)}</b><span class="zh">${esc(w.zh)}</span></div>
<div class="en"><i>EN</i>${esc(w.en)}</div><div class="ex">${esc(w.ex)}</div><div class="exzh">${esc(w.exZh)}</div>${withOrigin && ORIGINS[w.w.toLowerCase()] ? `<div class="og"><i>来源</i>${esc(ORIGINS[w.w.toLowerCase()])}</div>` : ""}</div>`;

function section(title, groups, row) {
  let n = 0, out = `<h1>${title}</h1>`;
  for (const [cat, list] of groups) {
    out += `<h2>${esc(cat)} <small>${list.length}</small></h2><div class="cols">`;
    out += list.map(w => row(w, ++n)).join("") + `</div>`;
  }
  return out;
}

// ---------- 书封 ----------
const theme = withOrigin
  ? { title: "Maple English 卷二 · 俗语与来源", dark: "#0f2742", main: "#1a4f8b", glow: "#2f6db3", vol: "卷二", volEn: "VOLUME II",
      zh: "俗语与来源", en: "Idioms &amp; Their Stories",
      desc: `${idioms.length} 条地道俗语 · 每条附中文来源故事`, tags: "来源故事 · 英文解释 · 例句 · 中文释义" }
  : { title: "Maple English 卷一 · 词库与俗语", dark: "#6e0b1b", main: "#c8102e", glow: "#e0344f", vol: "卷一", volEn: "VOLUME I",
      zh: "词库与俗语", en: "Words &amp; Idioms",
      desc: `${words.length} 个单词 · ${idioms.length} 条俗语`, tags: "音标 · 英文解释 · 例句 · 中文释义" };
const leafPts = "50,2 57,16 63,13 61,35 72,24 76,30 88,27 84,40 92,44 72,60 74,68 54,64 54,92 46,92 46,64 26,68 28,60 8,44 16,40 12,27 24,30 28,24 39,35 37,13 43,16";
const leaf = (fill, extra = "") => `<svg viewBox="0 0 100 100" ${extra}><polygon points="${leafPts}" fill="${fill}"/></svg>`;
const catB64 = fs.readFileSync("img/cat-cover.jpg").toString("base64");
const coverCss = `
.cover { page: cover; width: 210mm; height: 297mm; position: relative; overflow: hidden; break-after: page; color: #f4ead8;
  background: radial-gradient(ellipse at 50% 32%, ${theme.glow} 0%, ${theme.main} 38%, ${theme.dark} 100%); font-family: "Microsoft YaHei", sans-serif; }
.cover .bgleaf { position: absolute; opacity: .07; }
.cover .bg1 { width: 230mm; right: -95mm; top: -40mm; transform: rotate(18deg); }
.cover .bg2 { width: 120mm; left: -45mm; bottom: 30mm; transform: rotate(-22deg); }
.cover .frame { position: absolute; inset: 9mm 9mm 46mm 9mm; border: .5mm solid rgba(244,234,216,.45); }
.cover .frame2 { position: absolute; inset: 11mm 11mm 48mm 11mm; border: .2mm solid rgba(244,234,216,.3); }
.cover .series { position: absolute; top: 20mm; width: 100%; text-align: center; font: 600 10pt Georgia, serif; letter-spacing: 5px; }
.cover .series span { opacity: .85; }
.cover .vol { position: absolute; top: 31mm; width: 100%; text-align: center; font-size: 11pt; letter-spacing: 6px; opacity: .9; }
.cover .cat { position: absolute; top: 50mm; left: 50%; width: 84mm; height: 84mm; margin-left: -42mm; border-radius: 50%; overflow: hidden;
  border: 2.6mm solid #f4ead8; box-shadow: 0 0 0 1.4mm rgba(244,234,216,.35), 0 6mm 14mm rgba(0,0,0,.35); }
.cover .cat img { width: 100%; height: 100%; object-fit: cover; display: block; }
.cover .badge { position: absolute; top: 116mm; left: 50%; margin-left: 22mm; width: 22mm; height: 22mm; border-radius: 50%; background: #f4ead8;
  box-shadow: 0 2mm 5mm rgba(0,0,0,.3); display: flex; align-items: center; justify-content: center; }
.cover .badge svg { width: 15mm; height: 15mm; }
.cover .t1 { position: absolute; top: 146mm; width: 100%; text-align: center; font: italic 700 40pt Georgia, "Times New Roman", serif; color: #fff;
  letter-spacing: 1px; text-shadow: 0 1mm 3mm rgba(0,0,0,.25); }
.cover .t2 { position: absolute; top: 172mm; width: 100%; text-align: center; font-size: 30pt; font-weight: 700; letter-spacing: 10px; text-indent: 10px; }
.cover .t3 { position: absolute; top: 190mm; width: 100%; text-align: center; font: italic 14pt Georgia, serif; opacity: .9; letter-spacing: 1px; }
.cover .orn { position: absolute; top: 203mm; left: 50%; width: 90mm; margin-left: -45mm; display: flex; align-items: center; gap: 4mm; }
.cover .orn i { flex: 1; height: .3mm; background: rgba(244,234,216,.6); }
.cover .orn svg { width: 7mm; height: 7mm; }
.cover .desc { position: absolute; top: 214mm; width: 100%; text-align: center; font-size: 13pt; letter-spacing: 2px; }
.cover .tags { position: absolute; top: 224mm; width: 100%; text-align: center; font-size: 10pt; letter-spacing: 2px; opacity: .8; }
.cover .foot { position: absolute; left: 0; right: 0; bottom: 0; height: 40mm; background: #f4ead8; color: ${theme.dark};
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2mm; }
.cover .foot::before { content: ""; position: absolute; top: 0; left: 0; right: 0; height: 1.2mm; background: ${theme.dark}; opacity: .25; }
.cover .foot b { font-size: 14pt; letter-spacing: 4px; }
.cover .foot small { font: 9.5pt Georgia, serif; letter-spacing: 3px; opacity: .75; }`;
const coverHtml = `<div class="cover">
  ${leaf("#f4ead8", 'class="bgleaf bg1"')}${leaf("#f4ead8", 'class="bgleaf bg2"')}
  <div class="frame"></div><div class="frame2"></div>
  <div class="series"><span>MAPLE ENGLISH · 英语学习书系</span></div>
  <div class="vol">${theme.vol} · ${theme.volEn}</div>
  <div class="cat"><img src="data:image/jpeg;base64,${catB64}" alt=""></div>
  <div class="badge">${leaf(theme.main)}</div>
  <div class="t1">Maple English</div>
  <div class="t2">${theme.zh}${mode === "sample" ? "（样本）" : ""}</div>
  <div class="t3">${theme.en}</div>
  <div class="orn"><i></i>${leaf("#f4ead8")}<i></i></div>
  <div class="desc">${theme.desc}</div>
  <div class="tags">${theme.tags}</div>
  <div class="foot"><b>在加拿大，每天练 30 分钟</b><small>MAPLE ENGLISH · ${new Date().getFullYear()}</small></div>
</div>`;

const page = `<!doctype html><html lang="zh"><head><meta charset="utf-8"><title>${theme.title}</title><style>
@page { size: A4 landscape; margin: 12mm 14mm 14mm;
  @bottom-center { content: counter(page) " / " counter(pages); font: 9px sans-serif; color: #888; } }
body { font-family: "Segoe UI", "Microsoft YaHei", sans-serif; color: #222; font-size: 12px; line-height: 1.45; margin: 0; }
* { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
/* 封面：竖版 A4、无边距，像一本书的封面（Apple 图书用第一页做书封） */
@page cover { size: 210mm 297mm; margin: 0; @bottom-center { content: none; } }
${coverCss}
h1 { font-size: 20px; color: #c8102e; border-bottom: 2px solid #c8102e; padding-bottom: 4px; margin: 0 0 8px; break-before: page; }
h2 { font-size: 13px; background: #f6e9eb; color: #8a0f22; padding: 3px 8px; border-radius: 4px; margin: 10px 0 6px; break-after: avoid; }
h2 small { color: #a77; font-weight: normal; }
.cols { column-count: 3; column-gap: 7mm; column-rule: 1px solid #eee; }
.e { break-inside: avoid; padding: 4px 0 5px; border-bottom: 1px dotted #ccc; }
.h { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0 6px; }
.n { color: #aaa; font-size: 8.5px; min-width: 18px; }
.h b { font-size: 14px; color: #111; }
.ipa { color: #777; font-family: "Segoe UI", "Lucida Sans Unicode", sans-serif; }
.zh { color: #c8102e; font-weight: 600; }
.en, .ex, .exzh { padding-left: 24px; }
.en { color: #444; } .en i { font-style: normal; font-size: 8px; background: #eee; border-radius: 3px; padding: 0 3px; margin-right: 4px; color: #777; }
.ex { color: #1a4f8b; font-style: italic; }
.exzh { color: #777; }
.og { margin: 3px 0 0 24px; padding: 3px 6px; background: #fbf3e6; border-left: 3px solid #c8102e; color: #5a4632; font-size: 11px; line-height: 1.5; }
.og i { font-style: normal; font-weight: 700; color: #c8102e; margin-right: 4px; }
</style></head><body>
${coverHtml}
${process.env.COVER_ONLY ? "" : (withOrigin ? "" : section("📖 单词", group(words, TAGS), wordRow)) + section("💬 俗语", group(idioms, IDIOM_CATS), idiomRow)}
</body></html>`;

const name = mode === "sample" ? "MapleEnglish-样本-横屏" : withOrigin ? "MapleEnglish-俗语与来源-横屏" : "MapleEnglish-词库与俗语-横屏";
const htmlPath = path.resolve(`${name}.html`), pdfPath = path.resolve(`${name}.pdf`);
fs.writeFileSync(htmlPath, page);
const chrome = ["C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"].find(p => fs.existsSync(p));
execFileSync(chrome, ["--headless=new", "--disable-gpu", "--no-pdf-header-footer",
  `--print-to-pdf=${pdfPath}`, "file:///" + htmlPath.replace(/\\/g, "/")], { stdio: "ignore", timeout: 300000 });
if (!process.env.KEEP_HTML) fs.unlinkSync(htmlPath);
console.log(pdfPath, words.length, idioms.length, fs.statSync(pdfPath).size);
