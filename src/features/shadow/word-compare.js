import { wordSpans } from "./phone-units.js";
import { wordClips } from "./word-clips.js";
import { comparisonAudio } from "./compare-audio.js";
import { renderReading } from "./reading-cues.js";

// 只标记关键音差异和逐词模型复核过的明显问题。转写、语速或重音提醒本身不能判错。
function alignedWords({ text, result, recording, reference }) {
  const { sounds } = result;
  if (!sounds || sounds.score < 50 || result.review || !reference?.plan?.length) return [];
  const flagged = new Set(sounds.problemIndices);
  for (const item of sounds.review?.focus || []) if (item.clear) flagged.add(item.index);
  const spans = wordSpans(text);
  const plan = reference.plan;
  if (spans.length !== plan.length || spans.some(([word], i) => word !== plan[i].word)) return [];
  const pairs = wordClips(reference, recording, sounds);
  return spans.map(([word], i) => ({
    index: i,
    word,
    from: spans[i].index,
    pair: pairs[i],
    flagged: flagged.has(i),
  }));
}

export function comparisonWords(data) {
  return alignedWords(data)
    .filter(({ flagged }) => flagged)
    .map(({ index, word, from, pair }) => ({ index, word, from, pair }));
}

export function showComparisons(target, status, data, stopPlayback) {
  const words = alignedWords(data);
  const marked = words.filter((item) => item.flagged && item.pair);
  const concerns = words.some((item) => item.flagged);
  const buttons = [];
  const hint = marked.length ? "点红词对比发音" : "单词定位不准，请点「听我的」回听整句。";
  status.hidden = !concerns;
  const caption = document.createElement("span");
  caption.textContent = hint;
  status.replaceChildren(caption);
  if (!words.some((item) => item.pair)) return;
  const mine = document.createElement("b");
  const demo = document.createElement("b");
  mine.textContent = "我的录音";
  demo.textContent = "标准示范";
  status.append(mine, " → ", demo);
  let active;
  function stop() {
    if (!active) return;
    const { audio, url } = active;
    active = null;
    audio.onended = audio.onerror = audio.ontimeupdate = null;
    audio.pause();
    URL.revokeObjectURL(url);
    caption.textContent = hint;
    status.hidden = !concerns;
    mine.classList.remove("playing");
    demo.classList.remove("playing");
    for (const button of buttons) button.setAttribute("aria-pressed", "false");
  }
  function play(item) {
    const repeated = active?.item === item;
    stopPlayback();
    if (repeated) return;
    status.hidden = false;
    const source = comparisonAudio(data.recording.samples, data.reference.samples, item.pair);
    if (!source) {
      caption.textContent = "片段不清晰，请回听整句";
      return;
    }
    const url = URL.createObjectURL(source.blob);
    const audio = new Audio(url);
    active = { audio, url, item };
    caption.textContent = item.word + " · 再点停止";
    for (const button of buttons)
      button.setAttribute("aria-pressed", String(Number(button.dataset.clipIndex) === item.index));
    const failed = () => {
      if (active?.audio !== audio) return;
      stop();
      caption.textContent = "播放失败，请再点一次";
    };
    mine.classList.add("playing");
    audio.ontimeupdate = () => {
      if (audio.currentTime < source.demoStart - 0.1) return;
      mine.classList.remove("playing");
      demo.classList.add("playing");
    };
    audio.onended = stop;
    audio.onerror = failed;
    audio.play().catch(failed);
  }
  function bind(button, index, anyWord = false) {
    const item = words[index];
    if (!item?.pair || (!anyWord && !item.flagged)) return false;
    buttons.push(button);
    button.dataset.clipIndex = String(index);
    if (item.flagged) button.dataset.compareWord = String(index);
    button.setAttribute("aria-label", "对比 " + item.word + "，先听我的录音，再听标准示范");
    button.setAttribute("aria-pressed", "false");
    button.onclick = () => play(item);
    return true;
  }

  // 保留教材原句中的大小写、标点和空格。重复出现的词各自绑定到录音中的那一次。
  const markedButtons = new Map();
  for (const { index } of marked) {
    const button = document.createElement("button");
    button.type = "button";
    bind(button, index);
    markedButtons.set(index, button);
  }
  renderReading(target, data.text, data.cues, markedButtons);
  return { stop, bind, marked: marked.length, pair: (index) => words[index]?.pair };
}
