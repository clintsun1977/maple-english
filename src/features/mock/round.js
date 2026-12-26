import { $, toast } from "../../core/dom.js";
import { speak, stopSpeech, prefetchSpeech } from "../../speech/index.js";
import { canRecord, messageFor, recordingAvailable } from "../shadow/practice.js";
import { allowPractice } from "../shadow/preparation.js";
import { capture } from "../shadow/recorder.js";
import { decodeSpeech, hear } from "../shadow/audio.js";
import { analyzeSpeech } from "../shadow/prosody.js";
import { reviewReply } from "./review.js";

// 录音、反馈和音频只活到切题或重答。中断后迟到的麦克风授权和模型结果都归原题处理。
export function askQuestion({ item, upcoming, signal, advance }) {
  const work = $("#mockWork");
  const play = $("#mockPlay");
  const slow = $("#mockSlow");
  let attempt, mine, recording;
  function stop() {
    stopSpeech();
    if (!mine) return;
    const { audio, url, button, label } = mine;
    mine = null;
    button.textContent = label;
    audio.onended = audio.onerror = null;
    audio.pause();
    URL.revokeObjectURL(url);
  }
  function listen(line, rate = 1) {
    stop();
    const task = speak(line.en, 1, { who: line.who, rate });
    if (line === item.question) prefetchSpeech(item.answer, upcoming?.question);
    else if (upcoming) prefetchSpeech(upcoming.question);
    return task;
  }
  function replay(blob, button, after) {
    const pressed = mine?.button === button;
    stop();
    if (pressed) return;
    const url = URL.createObjectURL(blob);
    const audio = new Audio(url);
    mine = { audio, url, button, label: button.textContent };
    button.textContent = "■ 停止回听";
    const failed = () => {
      if (mine?.audio !== audio) return;
      stop();
      toast("无法回听，请重试。");
    };
    audio.onerror = failed;
    audio.onended = () => {
      if (mine?.audio !== audio) return;
      stop();
      after?.();
    };
    audio.play().catch(failed);
  }
  play.onclick = () => listen(item.question);
  slow.onclick = () => listen(item.question, 0.8);
  signal.addEventListener("abort", () => {
    attempt?.abort();
    stop();
  });
  function interrupt() {
    stop();
    if (recording) reset("已中断录音，请重新作答。");
  }
  document.addEventListener(
    "visibilitychange",
    () => {
      if (document.hidden) interrupt();
    },
    { signal },
  );
  window.addEventListener("pagehide", interrupt, { signal });

  function reset(message = "") {
    stop();
    attempt?.abort();
    recording = false;
    play.disabled = slow.disabled = false;
    work.innerHTML = `<div class="mock-response">
      <h3>轮到你了</h3>
      <p id="mockStatus" role="status"></p>
      <div class="row" id="mockMeter" hidden>
        <meter min="0" max="1" value="0" aria-label="麦克风音量"></meter>
        <span>0 / 20 秒</span>
      </div>
      <div class="row">
        <button id="mockRecord" class="primary">🎙 开始回答</button>
        <button id="mockSkip">跳过此题</button>
      </div>
    </div>`;
    const status = $("#mockStatus");
    status.textContent = message || "用自己的话回答，最长 20 秒。提交后听示范，录音只在本机分析。";
    const button = $("#mockRecord");
    const skip = $("#mockSkip");
    const meter = $("#mockMeter");
    const level = $("meter", meter);
    const clock = $("span", meter);
    skip.onclick = () => advance({ status: "skipped" });

    button.onclick = async () => {
      if (!canRecord()) {
        status.textContent = "无法打开麦克风，请用新版 Safari 或 Chrome 访问网页版或本机地址。";
        return;
      }
      if (!recordingAvailable()) {
        status.textContent = $("#shadowStatus").textContent;
        return;
      }
      if (!allowPractice(button)) return;
      stop();
      attempt = new AbortController();
      const task = attempt.signal;
      recording = true;
      button.disabled = play.disabled = slow.disabled = true;
      button.textContent = "准备录音…";
      status.textContent = "请允许使用麦克风，看到「正在录音」后开始回答。";
      skip.textContent = "取消";
      skip.onclick = () => reset();
      try {
        const blob = await capture({
          signal: task,
          // 自由回答中途可能停顿思考。手动提交，仍保留原有的 20 秒上限。
          silenceMs: Infinity,
          onStart(finish) {
            status.textContent = "正在录音 · 说完可提前提交，20 秒时自动结束";
            button.disabled = meter.hidden = false;
            button.textContent = "■ 我答完了";
            button.classList.add("recording");
            button.onclick = () => {
              button.disabled = true;
              finish();
            };
          },
          onLevel(ms, value) {
            level.value = value;
            clock.textContent = Math.floor(ms / 1000) + " / 20 秒";
          },
        });
        task.throwIfAborted();
        recording = false;
        meter.hidden = button.disabled = true;
        button.classList.remove("recording");
        button.textContent = "正在分析…";
        status.textContent = "正在本机识别你的英文回答…";
        const samples = await decodeSpeech(blob);
        task.throwIfAborted();
        if (!analyzeSpeech(samples).valid) throw new Error("没听清声音，请靠近麦克风再试一次。");
        // 不给识别器任何参考台词。只用自由转写确定实际说了哪些词。
        const analysis = await hear(samples, task);
        task.throwIfAborted();
        if (!/[a-z]{2}/i.test(analysis.text || "")) throw new Error("没听清英文回答，请重新录音。");
        status.textContent = "正在核对答题要点、单词发音和重音…";
        await reviewReply({
          last: !upcoming,
          item,
          signal: task,
          samples,
          analysis,
          blob,
          work,
          advance,
          listen,
          replay,
          stop,
          retry: () => {
            reset();
            window.scrollTo(0, 0);
            listen(item.question);
          },
        });
        if (!task.aborted) play.disabled = slow.disabled = false;
      } catch (error) {
        if (!task.aborted) reset(messageFor(error));
      }
    };
  }
  reset();
  listen(item.question);
}
