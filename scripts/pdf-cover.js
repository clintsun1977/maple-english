import fs from "node:fs";
// ---------- 书封 ----------
export function bookCover({ withOrigin, words, idioms, mode }) {
  const theme = withOrigin
    ? {
        title: "Maple English 卷二 · 俗语与来源",
        dark: "#0f2742",
        main: "#1a4f8b",
        glow: "#2f6db3",
        vol: "卷二",
        volEn: "VOLUME II",
        zh: "俗语与来源",
        en: "Idioms &amp; Their Stories",
        desc: `${idioms.length} 条地道俗语 · 每条附中文来源故事`,
        tags: "来源故事 · 英文解释 · 例句 · 中文释义",
      }
    : {
        title: "Maple English 卷一 · 词库与俗语",
        dark: "#6e0b1b",
        main: "#c8102e",
        glow: "#e0344f",
        vol: "卷一",
        volEn: "VOLUME I",
        zh: "词库与俗语",
        en: "Words &amp; Idioms",
        desc: `${words.length} 个单词 · ${idioms.length} 条俗语`,
        tags: "音标 · 英文解释 · 例句 · 中文释义",
      };
  const leafPts =
    "50,2 57,16 63,13 61,35 72,24 76,30 88,27 84,40 92,44 72,60 74,68 54,64 54,92 46,92 46,64 26,68 28,60 8,44 16,40 12,27 24,30 28,24 39,35 37,13 43,16";
  const leaf = (fill, extra = "") =>
    `<svg viewBox="0 0 100 100" ${extra}><polygon points="${leafPts}" fill="${fill}"/></svg>`;
  const catB64 = fs.readFileSync(new URL("../img/cat-cover.jpg", import.meta.url), "base64");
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

  return { theme, coverCss, coverHtml };
}
