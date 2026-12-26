import casi from "./casi-oral.js";
import firearms from "./firearms-oral.js";

export const oralCards = [...casi, ...firearms];
export const oralScenes = oralCards.map(group => group.scene);
