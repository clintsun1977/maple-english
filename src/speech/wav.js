// 单声道，小端有符号 16 位 PCM。
export function encodePCM(samples) {
  const pcm = new DataView(new ArrayBuffer(samples.length * 2));
  samples.forEach((sample, i) => {
    const x = Math.max(-1, Math.min(1, sample));
    pcm.setInt16(i * 2, Math.round(x < 0 ? x * 32768 : x * 32767), true);
  });
  return pcm.buffer;
}

function wavHeader(bytes, rate) {
  const view = new DataView(new ArrayBuffer(44));
  const label = (offset, text) => {
    for (let i = 0; i < text.length; i++) view.setUint8(offset + i, text.charCodeAt(i));
  };
  label(0, "RIFF");
  view.setUint32(4, 36 + bytes, true);
  label(8, "WAVEfmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, rate, true);
  view.setUint32(28, rate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  label(36, "data");
  view.setUint32(40, bytes, true);
  return view;
}

export function wavBlob(samples, rate) {
  const pcm = encodePCM(samples);
  return new Blob([wavHeader(pcm.byteLength, rate), pcm], { type: "audio/wav" });
}
