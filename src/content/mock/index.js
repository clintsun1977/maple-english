import { SCENARIOS } from "../scenarios/index.js";
import casi from "./casi.js";
import firearms from "./firearms.js";

// 沿用课内对话的两种音色、译文和预录音频。只抽能独立作答的轮次。
const scenes = new Map(SCENARIOS.map((scene) => [scene.id, scene]));
function resolve(item) {
  const { scene, round, context, points, reject, negatives } = item;
  const i = 2 * (round - 1);
  const [question, answer] = scenes.get(scene).lines.slice(i, i + 2);
  return { id: scene + "/" + round, scene, context, points, reject, negatives, question, answer };
}
export const papers = { casi: casi.map(resolve), firearms: firearms.map(resolve) };
