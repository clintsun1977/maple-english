import initial from "./initial.js";
import shoppingHealth from "./shopping-health.js";
import housingGovernment from "./housing-government.js";
import transportWork from "./transport-work.js";
import schoolSocial from "./school-social.js";
import helpLeisure from "./help-leisure.js";
import exams from "./exams.js";
import examsMore from "./exams-more.js";
import firearmsField from "./firearms-field.js";
import casiField from "./casi-field.js";
import { oralScenes } from "../vocabulary/topics/oral.js";

export const SCENE_CATS = [
  ["shop", "购物餐饮"], ["health", "医疗健康"], ["home", "住房生活"], ["gov", "银行与政府"],
  ["transport", "交通出行"], ["work", "工作职场"], ["school", "学校与孩子"], ["social", "社交闲聊"],
  ["help", "求助与电话"], ["leisure", "休闲活动"],
  ["firearms", "枪牌考试"], ["casi", "CASI 考核"],
];

export const SCENARIOS = [
  initial, shoppingHealth, housingGovernment, transportWork, schoolSocial, helpLeisure, exams, examsMore,
  firearmsField, casiField, oralScenes,
].flat();
