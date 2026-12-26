import initial from "./initial.js";
import definitions from "./definitions/index.js";
import housing from "./housing.js";
import shopping from "./shopping.js";
import health from "./health.js";
import services from "./services.js";
import leisure from "./leisure.js";
import politics from "./politics.js";
import economy from "./economy.js";
import phrasalVerbs from "./phrasal-verbs.js";
import expressions from "./expressions.js";
import coreAb from "./core-ab.js";
import coreC from "./core-c.js";
import coreDe from "./core-de.js";
import coreFh from "./core-fh.js";
import coreIl from "./core-il.js";
import coreMo from "./core-mo.js";
import corePq from "./core-pq.js";
import coreRs from "./core-rs.js";
import coreTz from "./core-tz.js";
import people from "./people.js";
import nature from "./nature.js";
import academic from "./academic.js";
import culture from "./culture.js";
import commonVerbs from "./common-verbs.js";
import objects from "./objects.js";
import law from "./law.js";
import currentAffairs from "./current-affairs.js";
import dailyLife from "./daily-life.js";
import outdoors from "./outdoors.js";
import advanced from "./advanced.js";
import spoken from "./spoken.js";
import firearms from "./topics/firearms.js";
import casi from "./topics/casi.js";
import slang from "./topics/slang.js";
import chat from "./topics/chat.js";
import firearmsExam from "./topics/firearms-exam.js";
import casiExam from "./topics/casi-exam.js";
import firearmsMore from "./topics/firearms-more.js";
import casiMore from "./topics/casi-more.js";
import firearmsField from "./topics/firearms-field.js";
import casiField from "./topics/casi-field.js";
import { oralCards } from "./topics/oral.js";
import chatExtra from "./topics/chat-extra.js";
import slangExtra from "./topics/slang-extra.js";
import chatMore from "./topics/chat-more.js";
import slangMore from "./topics/slang-more.js";

// 顺序会影响新词的学习顺序和同名词的释义，新增内容追加到对应列表末尾。
const wordLists = [
  housing, shopping, health, services, leisure, politics, economy, phrasalVerbs,
  expressions, coreAb, coreC, coreDe, coreFh, coreIl, coreMo, corePq, coreRs, coreTz,
  people, nature, academic, culture, commonVerbs, objects,
];
const cardSets = [
  law, currentAffairs, dailyLife, outdoors, advanced, spoken, firearms, casi, slang,
  chat, ...firearmsExam, ...casiExam, ...firearmsMore, ...casiMore,
  ...firearmsField, ...casiField, ...chatMore, ...slangMore,
  ...oralCards, ...chatExtra, ...slangExtra,
];

export const VOCAB_INITIAL = initial.length;
export const VOCAB = [...initial, ...wordLists.flat(), ...cardSets.flatMap(set => set.words)];
export const EXTRA = Object.assign({}, definitions, ...cardSets.map(set => set.definitions));
