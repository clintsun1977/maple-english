// 每次只练一个听点。按短语优先级匹配，避免跨标点建议连读。
const cues = [
  [
    /\bwalk me through\b/i,
    "把 walk me through 连成一组。听清 through 的 th 气流声，再听考官要你解释哪件事。",
  ],
  [/\bshow me\b/i, "重读 show，轻读 me，把 Show me 和后面要示范的动作连起来说。"],
  [/\blink your turns\b/i, "把 link 的尾音 k 接到轻读的 your，重音落在 turns 上。"],
  [/\bcan i\b/i, "试着把 Can 末尾的 n 接到 I 的开头，先连说 Can I，再接后面的动词。"],
  [/\bdid you\b/i, "留意 did you。说得快时，d 和后面的 y 音可能合成类似 jump 开头的音。"],
  [/\bcould you\b/i, "先慢读 could you，再试着把 d 和 y 音连起来，听听是否像 jump 开头的音。"],
  [/\bwhat's the difference\b/i, "试着轻读 the，把节拍落在 difference 的第一个音节上。"],
  [/\bi'm taking\b/i, "把 I'm taking 当成一小组，轻轻带过 I'm，重读 taking 的第一个音节。"],
  [/\binto a\b/i, "把 into a 连成一小组，轻读 a，再把重音放到后面的名词上。"],
  [/\bwaved at\b/i, "跟读 waved at 时，试着把 waved 末尾的 d 接到 at 的元音上。"],
  [/\bget a\b/i, "试着把 get a 连起来说，轻读 a，听听两个词之间的停顿有多短。"],
  [/\bto the\b/i, "试着把 to the 轻快地带过，再跟着录音读出后面的重音。"],
  [/\bfor a\b/i, "把 for a 当成一小组，轻读 a，再接后面的词。"],
];

export function listeningTip(text) {
  const line = text.trim().replaceAll("’", "'");
  for (const [phrase, tip] of cues) {
    if (phrase.test(line)) return tip;
  }
  if (line.endsWith("?")) {
    return "重听问句最后两三个词，先模仿声音的升降，再跟读整句。";
  }
  return "先听一遍，找出最突出的一个词。跟读时把节拍落在这个词上。";
}
