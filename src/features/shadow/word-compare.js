import { wordSpans } from "./phone-units.js";
import { wordClips } from "./word-clips.js";
import { comparisonAudio } from "./compare-audio.js";

// 只标记关键音差异和逐词模型复核过的明显问题。转写、语速或重音提醒本身不能判错。
export function comparisonWords({ text, result, recording, reference }) {
  const { sounds } = result;
  if (!sounds || result.review || !reference?.plan?.length) return [];
  const flagged = new Set(sounds.problemIndices);
  for (const item of sounds.review?.focus || []) if (item.clear) flagged.add(item.index);
  if (!flagged.size) return [];
  const spans = wordSpans(text);
  const plan = reference.plan;
  if (spans.length !== plan.length || spans.some(([word], i) => word !== plan[i].word)) return [];
  const pairs = wordClips(reference, recording, sounds);
  return spans.flatMap(([word], i) =>
    flagged.has(i) ? [{ index: i, word, from: spans[i].index, pair: pairs[i] }] : [],
  );
}

export function showComparisons(target, status, data, stopPlayback) {
  const words = comparisonWords(data);
  if (!words.length) return;
  const available = new Map(words.filter((item) => item.pair).map((item) => [item.index, item]));
  const buttons = [];
  const hint = available.size ? "点红词对比发音" : "单词定位不准，请点「听我的」回听整句。";
  status.hidden = false;
  const caption = document.createElement("span");
  caption.textContent = hint;
  status.replaceChildren(caption);
  if (!available.size) return;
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
    mine.classList.remove("playing");
    demo.classList.remove("playing");
    for (const button of buttons) button.setAttribute("aria-pressed", "false");
  }
  function play(item) {
    const repeated = active?.item === item;
    stopPlayback();
    if (repeated) return;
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
      button.setAttribute("aria-pressed", String(Number(button.dataset.compareWord) === item.index));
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
  function bind(button, index) {
    const item = available.get(index);
    if (!item) return false;
    buttons.push(button);
    button.dataset.compareWord = String(index);
    button.setAttribute("aria-label", "对比 " + item.word + "，先听我的录音，再听标准示范");
    button.setAttribute("aria-pressed", "false");
    button.onclick = () => play(item);
    return true;
  }

  // 保留教材原句中的大小写、标点和空格。重复出现的词各自绑定到录音中的那一次。
  let offset = 0;
  target.replaceChildren();
  for (const { index, word, from } of available.values()) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = word;
    bind(button, index);
    target.append(data.text.slice(offset, from), button);
    offset = from + word.length;
  }
  target.append(data.text.slice(offset));
  return { stop, bind };
}
