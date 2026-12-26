// 只在明确点录音后请求麦克风。关闭面板时，即使授权弹窗未结束也要释放迟到的音轨。
export async function capture({ signal, onStart, onLevel, silenceMs = 1800 }) {
  signal.throwIfAborted();
  // 在点按回调内启动音频上下文，避免 iPad 授权返回后音量检测器仍被挂起。
  const context = new AudioContext();
  context.resume().catch(() => {});
  let stream, timer, limit;
  const release = () => {
    clearInterval(timer);
    clearTimeout(limit);
    for (const track of stream?.getAudioTracks() || []) track.stop();
    if (context.state !== "closed") context.close().catch(() => {});
  };
  signal.addEventListener("abort", release, { once: true });
  try {
    stream = await navigator.mediaDevices.getUserMedia({
      video: false,
      audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true },
    });
    signal.throwIfAborted();
    const meter = context.createAnalyser();
    meter.fftSize = 2048;
    context.createMediaStreamSource(stream).connect(meter);
    if (context.state !== "running") context.resume().catch(() => {});
    const recorder = new MediaRecorder(stream);
    const chunks = [];
    return await new Promise((resolve, reject) => {
      const stop = () => {
        if (recorder.state === "recording") recorder.stop();
      };
      const cancel = () => {
        stop();
        reject(signal.reason);
      };
      signal.addEventListener("abort", cancel, { once: true });
      recorder.ondataavailable = ({ data }) => {
        if (!signal.aborted && data.size) chunks.push(data);
      };
      recorder.onerror = () => reject(new Error("录音中断，请检查麦克风后再试。"));
      recorder.onstop = () => {
        signal.removeEventListener("abort", cancel);
        if (chunks.length) resolve(new Blob(chunks, { type: recorder.mimeType || chunks[0].type }));
        else reject(new Error("没有录到声音，请再试。"));
      };
      recorder.start();
      signal.removeEventListener("abort", release);
      const frame = new Float32Array(meter.fftSize);
      const start = performance.now();
      let voiced = 0,
        lastVoice = 0;
      timer = setInterval(() => {
        meter.getFloatTimeDomainData(frame);
        let sum = 0;
        for (const x of frame) sum += x * x;
        const rms = Math.sqrt(sum / frame.length);
        const elapsed = performance.now() - start;
        onLevel(elapsed, Math.min(1, rms * 9));
        if (rms > 0.012) {
          voiced++;
          lastVoice = elapsed;
        }
        if (voiced >= 5 && elapsed - lastVoice > silenceMs) stop();
      }, 50);
      limit = setTimeout(stop, 20000);
      onStart(stop);
    });
  } finally {
    signal.removeEventListener("abort", release);
    release();
  }
}
