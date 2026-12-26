// 题号对应原对话的一问一答。抽题会打乱顺序，情境只补充考生当场已知的信息。
const missed =
  "miss*|didnt hear|did not hear|didnt catch|did not catch|couldnt hear|could not hear|couldnt catch|could not catch|lost the|lost you|hard to hear|could barely hear|only heard|didnt get|did not get|cut out|cut off|drowned out";
const repeat =
  "repeat*|again|one more time|once more|say that over|go over|go back over|run that by me|start over|restate*";
const pause =
  "wait*|stop|stopped|stopping|pause*|hold on|hold off|hold up|hang on|stay put|stand by|stay still|not move|do nothing";
const clarify =
  "check|double check|clarify|clear that up|clear it up|confirm*|ask|find out|make sure|verify|go over|sort out";
const officer =
  "range officer*|range safety officer*|safety officer*|range master*|rangemaster*|person in charge|officer in charge|range supervisor*|rso|r s o";
const unsure =
  "cant tell|cannot tell|can not tell|couldnt tell|cant say|cannot say|cant know|cannot know|cant see|cannot see|cant confirm|cannot confirm|cant be sure|dont know|do not know|not sure|unsure|uncertain|no way to|impossible to|no proof|doesnt prove|does not prove|not enough|no idea|cant determine|cannot determine";
const child = "child|children|kid|kids|minor|youngster|little one|boy|girl";
const access = "access*|reach*|get to|get at|get hold of|get their hands on|get into|can open|could open|unlock*";

export default [
  // 先听清考官的要求，再用自己的话确认。
  {
    scene: "firearms-instructions", round: 1,
    context: "刚到考位，你想先问清考官希望你用哪种方式作答。",
    points: [
      ["询问是否口述", "talk*|explain*|describ*|verbally|verbal*|orally|out loud|say it|in words|tell you|walk you through"],
      ["确认是否需要演示", "demonstrat*|show you|show how|act it out|do it|do them|physically|perform*|in person"],
    ],
    examples: ["Should I explain the steps or show you how I'd do them?"],
    wrong: ["I'll explain the steps."],
  },
  {
    scene: "firearms-clarify", round: 1,
    context: "考场里有杂音，你只听清了这句话的前半段。",
    points: [
      ["说明刚才没听清", missed + "|first part only|only got the first|not clear|too fast|too noisy"],
      ["请考官再说一遍", repeat + "|slow down|more slowly|slower|what was the last part"],
    ],
    reject: "no need to repeat|dont repeat|do not repeat|dont say it again|heard every word",
    examples: ["I couldn't catch the last bit. Would you mind repeating it?"],
    wrong: ["I heard every word. No need to repeat it."],
  },
  {
    scene: "firearms-briefing", round: 3,
    context: "你和其他考生一起候考，还不清楚下一场的入场安排。",
    points: [
      ["问能否一起入场", "together|as a group|as a class|at once|in groups|all go in|all enter"],
      ["问是否逐个入场", "one at a time|one by one|one after another|individually|separately|in turn*|on our own|by ourselves|alone|each of us"],
    ],
    examples: ["Do we enter as a group or individually?"],
    wrong: ["I'll go in by myself."],
  },
  {
    scene: "firearms-briefing", round: 4,
    context: "你在考室外的走廊，向考官复述你接下来会怎么做。",
    points: [
      ["在外面等候", "wait*|stay*|remain*|sit tight|stand by|wont go in|will not go in"],
      ["等到考官通知再进场", "call*|my name|hear my name|you tell me|let me know|you say|invite*|signal*|my turn|youre ready|you are ready|come get me|come for me"],
    ],
    reject: "without waiting|go in now|enter now|wont wait|will not wait|not waiting",
    examples: ["I'll stay outside until you signal me."],
    wrong: ["I'll wait for the bus."],
  },
  {
    scene: "firearms-wording", round: 2,
    context: "题干写着 “All of the following are on the visitor checklist except one.” 说说你怎样审题。",
    points: [
      ["找出关键词 except", "except|exception"],
      ["解释要找哪一项", "miss*|not on|isnt on|doesnt appear|does not appear|left out|not listed|isnt listed|excluded|not included|isnt included|doesnt belong|does not belong|absent|not there|not part|not in|isnt in|odd one out"],
    ],
    examples: ["Except means I should choose the item that isn't on the list."],
    wrong: ["Except means I should select everything on the list."],
  },
  {
    scene: "firearms-paperwork", round: 3,
    context: "证件上的签发日期是 5 月 12 日，抄到表格上变成了 5 月 21 日。",
    points: [
      ["指出数字或日期", "digit*|number*|date*|one and two|two and one|twelve|twelfth|12|21"],
      ["说明顺序可能颠倒了", "transpos*|revers*|swapp*|swap|switch*|flip*|mix* up|got mixed up|backwards|backward|wrong order|other way around|other way round|wrong way round"],
    ],
    reject: "no mistake|same date|dates match|nothing wrong",
    examples: ["Maybe they wrote the numbers in reverse order."],
    wrong: ["It must be a different month."],
  },
  {
    scene: "firearms-reporting", round: 3,
    context: "靶场大门受损。你刚才提到的拖车是另一名访客描述的，当时有车挡着你的视线。",
    points: [
      ["说明自己没有目击", "no|nope|didnt see|did not see|couldnt see|could not see|didnt witness|did not witness|not firsthand|not first hand|wasnt there|never saw|was not there|didnt actually see"],
      ["交代消息来源", "secondhand|second hand|visitor*|witness*|someone else|somebody else|told me|was told|heard about|heard it from|heard that from|another person|hearsay"],
    ],
    reject: "i saw it|i saw the trailer|i saw it myself|i witnessed|i did see|i did witness|with my own eyes|yes i did",
    examples: ["No, another visitor told me what happened."],
    wrong: ["I saw the trailer hit the gate with my own eyes."],
  },

  // 广播、提醒和转述。
  {
    scene: "firearms-safety", round: 2,
    context: "模拟靶场中，你突然看到有人走到了靶子旁边。",
    points: [
      ["清楚喊出停止射击", "cease fire|ceasefire|stop firing|stop shooting|hold your fire|hold fire"],
      ["说明有人在前方", "downrange|down range|in front|near the target*|by the target*|at the target*|beside the target*|on the range|past the line|beyond the line|in the way|on the field|in the line of fire|ahead of us"],
    ],
    reject: "keep shooting|keep firing|start shooting|start firing|open fire|go ahead|continue shooting|continue firing|all clear|no one|nobody|dont stop|do not stop|dont cease|do not cease|dont hold your fire",
    examples: ["Cease fire! There's a person by the targets!"],
    wrong: ["Keep shooting. Someone is downrange.", "Don't stop shooting. There's a person downrange."],
  },
  {
    scene: "firearms-safety", round: 3,
    context: "你在模拟靶场发现前方有人，已大声提醒身边的人。",
    points: [["说出负责靶场安全的人员", officer + "|range staff|supervisor on duty|officer on duty"]],
    reject: "dont tell|do not tell|wouldnt tell|would not tell|dont alert|do not alert|not alert|wouldnt alert|not the range|not the safety|no one|nobody|no need|ignore*",
    examples: ["I'd notify the range safety officer immediately."],
    wrong: ["I wouldn't alert the range officer."],
  },
  {
    scene: "firearms-hazards", round: 1,
    context: "你站在靶场一端，广播刚开始时声音还很清楚。",
    points: [
      ["说明听清了开头", "first|beginning|start|opening|first part|few words|initial*"],
      ["说明后面的内容没听全", missed + "|rest was|then it stopped|broke up|went silent|nothing after|not the rest|only the|nothing else|thats all"],
    ],
    reject: "heard everything|heard it all|heard every word|heard the whole|didnt miss anything|did not miss anything",
    examples: ["I caught the beginning, but the rest was hard to hear."],
    wrong: ["I heard everything from the beginning."],
  },
  {
    scene: "firearms-hazards", round: 2,
    context: "广播断断续续，你没听清刚才的口令。同伴正准备行动。",
    points: [
      ["请同伴先等一等", pause + "|not yet|dont move|do not move|before we go|before we start|before we do|before doing|lets not|dont go|do not go|slow down"],
      ["提出需要再次确认口令", clarify + "|repeat*|say it again|listen again|get confirmation|speak to|talk to"],
    ],
    reject: "go ahead now|lets go ahead|keep going|dont wait|do not wait|no need to|dont check|do not check|wont check|lets just go|lets proceed",
    examples: ["Hold on. Let's confirm that with the range officer first."],
    wrong: ["Don't wait. There's no need to check with the officer."],
  },
  {
    scene: "firearms-hazards", round: 3,
    context: "你在最后一张操作台附近，头顶的扬声器时响时停，刚才的通知没听全。",
    points: [
      ["说明广播听不清或有故障", missed + "|cutting out|cuts out|fading|breaking up|broke down|broken|malfunction*|not working|doesnt work|not clear|static|too quiet|too low|lost the sound"],
      ["请求重播或重述", repeat + "|replay*|play it back|what did you say|what was the announcement"],
    ],
    examples: ["Your speaker keeps cutting out. Can you say that again?"],
    wrong: ["Can you turn the volume down?"],
  },
  {
    scene: "firearms-range", round: 2,
    context: "签到表上有八个名字。你刚清点了两排座位，第一排四人，第二排三人。请汇报两组数据。",
    points: [
      ["报出签到人数", "eight|8"],
      ["补充现场人数", "seven|7|one missing|one short|one less|one fewer|one is missing|missing one"],
    ],
    reject: "seven signed in|7 signed in|seven names|7 names|all eight are here|all 8 are here|eight people here|8 people here|eight are here|8 are here|eight present",
    examples: ["Eight people signed in, but only seven are here now."],
    wrong: ["Seven signed in and eight are here."],
  },
  {
    scene: "firearms-range", round: 4,
    context: "你负责的小组签到八人，其中一位访客中午已经签退，其他人都还在场。",
    points: [
      ["报出仍在现场的人数", "seven|7|other seven|rest are here|everyone else is here"],
      ["说明另一人的去向", "signed out|checked out|left|went home|departed|gone home|headed home"],
      ["交代离场时间", "noon|midday|lunch*|twelve|12"],
    ],
    reject: "no one left|nobody left|all eight are here|seven left|seven signed out|seven checked out",
    examples: ["Seven are still here. One visitor left at lunchtime."],
    wrong: ["All eight are here. Nobody left at noon."],
  },

  // 区分已知信息、推测和仍须确认的内容。
  {
    scene: "firearms-reasoning", round: 3,
    context: "朋友认为枪盒里那支枪未装弹。你手里只有一张枪盒外观的照片。",
    points: [
      ["说明灰尘不足以作为判断依据", "no|nope|nothing|doesnt tell|does not tell|doesnt mean|does not mean|proves nothing|doesnt change|does not change|" + unsure],
      ["说清无法从外表推断什么", "inside|contents|in the case|in the box|loaded|unloaded|condition|status|state of|whats in|what is in"],
    ],
    reject: "must be unloaded|proves its unloaded|proves it is unloaded|definitely unloaded|proves its loaded|must be loaded|yes it does",
    examples: ["No, the dust doesn't tell me anything about the contents."],
    wrong: ["Yes, it proves it's unloaded."],
  },
  {
    scene: "firearms-reasoning", round: 4,
    context: "朋友给你看了一张有灰尘的枪盒照片，还说这支枪已经很多年没人用过。",
    points: [
      ["说明仅凭这些信息不能确定", unsure + "|no conclusion|cant conclude|cannot conclude|cant verify|cannot verify|cant be certain|not possible|not clear|unclear"],
      ["说清讨论的是装弹状态", "loaded|unloaded|ammunition|rounds inside|rounds in|load status"],
    ],
    reject: "definitely loaded|definitely unloaded|must be loaded|must be unloaded|certainly unloaded|certainly loaded|i can tell|i know its|i know it is",
    examples: ["I can't determine whether it's loaded from a picture."],
    wrong: ["I can tell it's definitely unloaded."],
  },
  {
    scene: "firearms-station", round: 1,
    context: "你第一次来到这个考位。考官还没解释场地的方向标记，先问清楚。",
    points: [
      ["询问方向或所指区域", "direction*|way|where|which side|which area|which arrow|which marker|which zone|which wall"],
      ["说明想确认的是安全方向", "safe|safest|safety|designated safe"],
    ],
    examples: ["Could you show me which way is safe here?"],
    wrong: ["When do we start?"],
  },
  {
    scene: "firearms-station", round: 4,
    context: "题卡要求你口头描述一张图片。桌上另有训练道具。",
    points: [
      ["否认需要接触道具或限定任务范围", "no|nope|only|just|solely|stick to|doesnt|does not|not supposed|not asked|wont|will not|dont|do not|nothing to handle"],
      ["说明本题针对图片", "picture*|photo*|image*|diagram*|illustration*|drawing*"],
    ],
    reject: "yes|ill handle|i will handle|ill pick|i will pick|ill touch|i will touch|need to handle it too|also handle|handle it first|have to handle it",
    examples: ["No, I'm only supposed to describe the photo."],
    wrong: ["Yes, I'll handle it first and then describe the picture."],
  },
  {
    scene: "firearms-station", round: 6,
    context: "有人指着一张标注为 unloaded 的标签向你保证情况属实。",
    points: [
      ["说明不能只信口头保证", "no|nope|never|wouldnt|would not|dont trust|do not trust|cant rely|cannot rely|wont rely|not enough|regardless|always|still|even if|even with"],
      ["说明仍会按装弹状态看待", "as loaded|as if loaded|as if its loaded|as if it is loaded|as if it were loaded|as if it was loaded|like its loaded|like it is loaded|like it was loaded|like a loaded|assume its loaded|assume it is loaded|assume the firearm is loaded|assume every firearm is loaded|assume it could be loaded|assume its always loaded|could be loaded|may be loaded|might be loaded|as a loaded|as though it is loaded|as though its loaded|as though it were loaded"],
    ],
    reject: "yes|as unloaded|assume its unloaded|assume it is unloaded|i trust|id trust|i would trust|treat it as empty|not treat it as loaded|wouldnt treat it as loaded|wont treat it as loaded|never treat it as loaded|dont assume its loaded|wouldnt assume its loaded|not assume its loaded|wouldnt assume it is loaded|not assume it is loaded|never assume it is loaded|never assume its loaded",
    examples: ["No, I'd still treat it as if it were loaded.", "I wouldn't trust them. I'd assume it's loaded."],
    wrong: ["Yes, I would trust them.", "No, I would not treat it as loaded."],
  },
  {
    scene: "firearms-station", round: 7,
    context: "你拿到的复印件最后一行只印出了半截。",
    points: [
      ["说明题目残缺或无法读全", "cut off|cut short|missing|incomplete|half|cropped|partly|not all|not quite|cant read|cannot read|hard to read|isnt clear|cant see|cannot see|illegible|not legible|not visible|cant make out"],
      ["礼貌索要清晰完整的版本", "complete|full|another copy|new copy|fresh copy|different copy|better copy|clearer|another one|rest of|whole page|whole thing|entire page|reprint|read it to me|read that to me"],
    ],
    examples: ["Part of the line is missing. Could I have another copy?"],
    wrong: ["It's easy to read."],
  },
  {
    scene: "firearms-station", round: 9,
    context: "标签写着 unloaded，你不知道这张标签是什么时候贴上去的。",
    points: [
      ["说明信息可能过时或情况有变化", "out of date|outdated|no longer|not current|not up to date|isnt current|old|stale|inaccurate|be wrong|its wrong|is wrong|incorrect|has changed|have changed|things changed|may change|might change|not accurate|not reliable|unreliable|when it was|how long ago|may not reflect|might not reflect"],
    ],
    reject: "always current|always accurate|always reliable|cant be wrong|cannot be wrong|never wrong|cannot change|cant change|not outdated|not out of date",
    examples: ["Things might have changed since someone put the tag on."],
    wrong: ["The tag is always current."],
  },
  {
    scene: "firearms-station", round: 10,
    negatives: "cant go by|cannot go by|wouldnt trust|would not trust|dont trust|do not trust|cant rely|cannot rely|isnt enough|not sufficient",
    context: "一张标着 unloaded 的标签是你看到的唯一信息。",
    points: [
      ["明确表示无法确定", unsure + "|couldnt say|wouldnt know|not certain|no way of knowing"],
      ["点出信息只来自标签", "tag*|label*|sticker*|what it says|writing on it|note|sign"],
    ],
    reject: "i trust the tag|i trust the label|you can trust|id trust|i would trust|definitely loaded|definitely unloaded|must be loaded|must be unloaded|i know its unloaded|i know its loaded",
    examples: ["I'm not sure. That label alone isn't enough.", "I don't know. I wouldn't trust the tag alone."],
    wrong: ["You can trust the tag. It must be unloaded."],
  },

  // 保管情境下的追问。
  {
    scene: "firearms-situations", round: 1,
    context: "你正在和考官讨论主人家中来客的情境。",
    points: [
      ["说明可能有人打开柜子或接触里面的物品", access + "|open the cabinet|open the gun cabinet|get in|into the cabinet|into the safe|take the gun*|take the firearm*"],
      ["指出对方可能未经许可", "without permission|without consent|without approval|without asking|without authori*|unauthori*|not authori*|not allowed|shouldnt|should not|wrong person|wrong hands|anyone|anybody|without the owner*"],
    ],
    reject: "no concern|nothing wrong|no risk|no problem|no danger|safe for anyone|perfectly safe|everyone has permission",
    examples: ["An unauthorized person might open the cabinet."],
    wrong: ["There is no risk if anyone can open the cabinet."],
  },
  {
    scene: "firearms-situations", round: 2,
    context: "一名访客能拿到枪柜的钥匙。考官请你考虑访客身份对这个问题的影响。",
    points: [
      ["说明亲属身份不消除顾虑", "still|same|regardless|even if|even a relative|whether|no difference|doesnt matter|does not matter|wouldnt change|would not change|no|not really"],
      ["提到钥匙由谁拿得到", access + "|key*|who has|who can|who could|who gets|open the cabinet"],
    ],
    reject: "relatives are fine|no concern|doesnt matter who has|does not matter who has|no problem|anyone can have the keys|family can have the keys",
    examples: ["Even if it's family, I'd still ask who can get to those keys."],
    wrong: ["Anyone can have the keys, especially relatives."],
  },
  {
    scene: "firearms-situations", round: 3,
    context: "上一题讨论的是家里上锁的枪柜。请比较两题的主题。",
    points: [
      ["说明之前讨论在家保管", "stor*|at home|in the house|keeping it|keeping a firearm|keeping the firearm|keeping the gun|cabinet"],
      ["说出现在转到运输话题", "transport*|travell*|traveling|taking it|taking the firearm|taking a firearm|moving it|moving a firearm|moving the firearm|on the road|in a vehicle|in the car|in transit|on the way"],
    ],
    reject: "nothing changed|nothing has changed|no change|still only|same situation",
    examples: ["It's about moving a firearm now, instead of keeping it at home."],
    wrong: ["It's still only about storage at home."],
  },
  {
    scene: "firearms-situations", round: 4,
    context: "你要查阅某件枪械的运输要求。题目只告诉你物主准备去靶场。",
    points: [
      ["先确认枪械属于哪一类", "class of|classifica*|category|type of|kind of|what class|which class|what type|which type|what kind|which kind|how its classified|how it is classified|restricted|nonrestricted"],
    ],
    reject: "any class will do|class doesnt matter|type doesnt matter|doesnt matter what|does not matter what|all the same",
    examples: ["What kind of firearm is it?"],
    wrong: ["It doesn't matter what type it is."],
  },
  {
    scene: "firearms-responsibility", round: 1,
    context: "亲戚将来访。主人只说一家人都会来，没说每个人的年龄。",
    points: [
      ["问清来访者中是否有孩子", "any child*|any kid*|any minor*|any teen*|have child*|have kid*|there be child*|there be kid*|there child*|there kid*|there minor*|will child*|will kid*|will minor*|the child* be|the kid* be|bring* child*|bring* kid*|their kids|their children|anyone under|anybody under|under eighteen|under 18|young people|how old|what age*|ages of"],
    ],
    reject: "age doesnt matter|ages dont matter|no need to ask|doesnt matter how old",
    examples: ["Will any kids be staying with you?"],
    wrong: ["How many cars do they have?"],
  },
  {
    scene: "firearms-responsibility", round: 2,
    negatives: "not recognize|not realise|not realize|not understand|not know|dont know|dont understand|dont realize|dont recognise|dont recognize|cant recognize|cant understand",
    context: "你和主人正在讨论亲戚来访时的顾虑。",
    points: [
      ["提到孩子的好奇心或探索行为", "curio*|inquisitive|explor*|play*|touch*|look around|look for|find*|get into|investigate*|pick it up|pick one up|try to open|go looking"],
      ["解释孩子可能不了解危险", "danger*|risk*|hazard*|unsafe|get hurt|hurt themselves|accident*|without knowing|too young to understand|dont know any better|injur*"],
    ],
    reject: "no danger|no risk|no problem|perfectly safe|never curious|always understand",
    examples: ["They might explore the house without realizing the risk."],
    wrong: ["There's no danger because the kids are curious."],
  },
  {
    scene: "firearms-responsibility", round: 3,
    context: "有小孩将在主人家留宿。你想进一步了解主人说的“收好了”。",
    points: [
      ["问清哪些人可能接触到", "who|anyone|anybody|somebody else|someone else|can the kids|could the kids|can the children|could the children|can they|could they|can someone|other people"],
      ["把问题落到枪械或钥匙能否拿到", access + "|key*|get them|find them|open it|open the|open that|reach them|take them"],
    ],
    reject: "doesnt matter who|does not matter who|no need to ask|anyone is fine",
    examples: ["Could the children get hold of the key?"],
    wrong: ["It doesn't matter who has the keys."],
  },
  {
    scene: "firearms-responsibility", round: 4,
    context: "孩子们即将来访，主人正在和你讨论保管方面的顾虑。",
    points: [
      ["指出钥匙可能被其他人拿到", "wrong hands|wrong person|unauthori*|someone else|somebody else|anyone|another person|others could|a visitor|who has|who might have|who could have|who found|kids might|children might|child could|kid could|children could|kids could|someone could|somebody could"],
      ["表达担忧或可能造成的风险", "serious*|worr*|concern*|risk*|danger*|problem|trouble|unsafe|matter*|open the|unlock*|access*|get into|get to|find the gun*|find the firearm*"],
    ],
    reject: "no risk|no problem|not serious|not a concern|no concern|no danger|doesnt matter|nothing to worry",
    examples: ["I'm worried someone else could open the cabinet."],
    wrong: ["It's not a concern if someone else has the key."],
  },
  {
    scene: "firearms-responsibility", round: 5,
    context: "来访的孩子由父母陪同。主人认为这样就解决了保管方面的顾虑。",
    points: [
      ["说明仅靠父母看护还不够", "no|not enough|isnt enough|is not enough|still|cant just|cannot just|not alone|not on its own|even if|not by itself|regardless"],
      ["指出物主对安全保管仍有责任", "responsib*|duty|up to the owner|owner must|owner has to|owner needs to|owners job|owners role|store safely|safe storage|store them safely|store it safely|keep them secure|keep it secure|secure storage"],
    ],
    reject: "yes|not responsible|no responsibility|not the owners|parents responsibility|parents job|only the parents|parents are enough|thats enough|that is enough",
    examples: ["No, safe storage is still the owner's responsibility."],
    wrong: ["No, it's only the parents' responsibility."],
  },
  {
    scene: "firearms-responsibility", round: 6,
    context: "你带着孩子在亲戚家做客，想找个合适的机会和主人单独谈谈。",
    points: [
      ["礼貌地约主人谈一谈", "talk*|speak*|chat*|have a word|in private|privately|a moment|a minute|aside|between us|one on one|could we|can we|may i"],
      ["指出孩子可能碰到枪械的顾虑", "kids might|kids could|kids can|kids getting|children might|children could|children can|children getting|child might|child could|child can|child getting|their reach|within reach|out of reach|access to|reach the gun*|reach the firearm*|get to the gun*|get to the firearm*|kids safety|childrens safety"],
    ],
    reject: "no concern|not worried|nothing to worry|dont care|no problem",
    examples: ["Can we chat? I'm afraid the children could reach the cabinet."],
    wrong: ["Can we talk about your vacation?"],
  },
  {
    scene: "firearms-responsibility", round: 7,
    context: "你在和来做客的小朋友说话。用他们能听懂的短句回答。",
    points: [
      ["提醒孩子不要碰", "dont touch|do not touch|never touch|dont pick|do not pick|never pick|dont handle|do not handle|hands off|leave it alone|leave the gun alone|leave the firearm alone|no touching|keep your hands off"],
      ["告诉孩子离开那里", "leave the area|leave that area|leave the room|leave this room|leave right away|leave immediately|walk away|move away|get away|go away|back away|stay away|step away|step back|walk out|get out|go outside|run away|leave and|leave then|leave there"],
      ["请孩子马上找大人报告", "tell an adult|tell a trusted adult|tell a grown*|tell your parent*|tell your mom|tell your mum|tell your dad|find an adult|find a grown*|get an adult|get a grown*|let an adult know|notify an adult|alert an adult|call an adult|ask an adult|go to an adult|report it to an adult|tell someone you trust"],
    ],
    reject: "dont leave|do not leave|never leave|dont tell|do not tell|never tell|dont move away|do not move away|dont walk away|do not walk away|dont get an adult|dont find an adult|dont go away|dont step back|keep it secret|hide it|take it with you|play with it first|touch it first|then touch|then pick|and pick it up|try it first|move it first|bring it to",
    examples: ["Never touch it. Walk away and tell a grown-up."],
    wrong: ["Don't touch it. Leave the area but don't tell an adult.", "Pick it up and tell an adult."],
  },
  {
    scene: "firearms-responsibility", round: 8,
    context: "你刚向孩子们解释了遇到枪械时的注意事项。你想知道他们实际听懂了多少。",
    points: [
      ["让孩子自己复述", "tell me|repeat*|explain*|describe*|say it back|say what|walk me through|talk me through|ask them what|ask what|ask each|have them say|own words|ask how|retell*"],
      ["让他们说出会怎么做", "what theyd do|what they would do|what they should do|what to do|what would you do|what theyll do|what they will do|how theyd react|how they would react|how theyd respond|how they would respond|their own words|steps|without help|without hints|without prompting|on their own|the rules|instructions|what i said"],
    ],
    reject: "just say yes|no need to ask|wouldnt ask|would not ask",
    examples: ["I'd have them explain the steps in their own words."],
    wrong: ["I'd tell them the rules once more."],
  },

  // 借用护具与现场沟通。
  {
    scene: "firearms-protection", round: 3,
    context: "你平常戴近视眼镜，正在借用场地提供的护具。",
    points: [
      ["询问护目镜或眼部防护", "safety glasses|protective glasses|goggles|eye protection|protective eyewear|safety eyewear|safety goggles|a pair|any glasses"],
      ["说明需要和自己的眼镜一起戴", "fit over|go over|wear over|worn over|over my|over these|over them|with my|with glasses|prescription|regular glasses|fit on top|on top of"],
    ],
    examples: ["Do you have goggles I can wear over my glasses?"],
    wrong: ["I left my prescription at home."],
  },
  {
    scene: "firearms-protection", round: 5,
    context: "借来的护目镜上有明显划痕。你回到器材柜台。",
    points: [
      ["提出更换请求", "swap*|replac*|exchang*|trade|change*|switch*|get another|have another|borrow another|another pair|different pair|new pair|another set|different set"],
      ["说明需要镜片清晰、完好的护目镜", "clear*|clean|scratch*|undamaged|better condition|good condition|better shape|better lenses|see through|see properly|hard to see|without damage|intact"],
    ],
    examples: ["Could I get another pair? These lenses are scratched."],
    wrong: ["I'll keep this scratched pair."],
  },
  {
    scene: "firearms-protection", round: 8,
    negatives: "wouldnt want|dont want|would not want|do not want|doesnt get|doesnt use|wont use|wont get",
    context: "公用耳罩的软垫裂开了，其他学员还会来柜台借用。",
    points: [
      ["考虑下一位使用者", "next person|next user|another person|another student|someone else|somebody else|others|anyone else|anybody else|next student|next borrower|other users|other people"],
      ["说明误用损坏护具的风险", "pick*|use|uses|using|used|wear*|borrow*|take*|grab*|put them on|put it on|get hurt|unprotect*|hearing damage|hurt their|injur*|without knowing|by mistake"],
    ],
    reject: "no risk|no problem|perfectly safe|no need to report",
    examples: ["Someone else could wear them without knowing they're damaged."],
    wrong: ["There's no risk to the next user."],
  },
  {
    scene: "firearms-protection", round: 9,
    context: "耳罩戴上后左右两边感觉不一样。你正在和教员说话。",
    points: [
      ["请对方帮忙检查或调整", "check*|adjust*|help*|could you look|can you look|take a look|inspect*|fix*|make sure|try another|different pair|another pair"],
      ["描述贴合问题", "loose*|uneven*|tighter|too tight|one side|this side|left side|right side|gap|seal|slip*|crooked|doesnt fit|dont fit|not snug|not sitting|uncomfortable|off balance|feels off"],
    ],
    examples: ["One side feels tighter. Can you help me adjust these?"],
    wrong: ["Can I buy some new glasses?"],
  },
  {
    scene: "firearms-protection", round: 10,
    context: "你的耳罩戴起来一边松一边紧，教员还没过来。",
    points: [
      ["告诉同伴自己先留在原地", pause + "|stay here|stay outside|stay behind|remain here|join you later|catch up|go on without me|wont go in|will not go in"],
      ["说明还要确认护具是否合适", "check*|adjust*|inspect*|fit*|fix*|sort out|get help|help me|replace*|another pair|get these right"],
    ],
    reject: "go in now|go in first|ill go in anyway|dont wait for the|not wait for|wont wait|no need to check",
    examples: ["I'll stay here until someone helps me adjust my earmuffs."],
    wrong: ["I'll go in now and get the fit checked later."],
  },
  {
    scene: "firearms-illustration", round: 3,
    context: "展桌上的长盒比桌面宽，右端下方没有支撑。",
    points: [
      ["说明盒子突出桌沿或摆放不稳", "edge|hang* over|overhang*|stick* out|stick* over|partly off|half off|unsupported|no support|unstable|unbalanced|too close|too far out|extends past|extends beyond"],
      ["说明可能掉落", "fall*|fell|drop*|tip|tip over|topple*|slide* off|slip* off|knock* off|come down|hit the floor"],
    ],
    reject: "cannot fall|cant fall|wont fall|no risk|perfectly safe|no chance|not going to fall",
    examples: ["It's right on the edge and might slip off."],
    wrong: ["It's near the edge, but it can't fall."],
  },
  {
    scene: "firearms-illustration", round: 4,
    negatives: "not its contents|not the contents|not inside|not whats inside|not whats in|not what is inside",
    context: "你站在展台前，桌上有一个不透明的封闭长盒。",
    points: [
      ["说明不能确定", "no|nope|not really|hard to tell|not possible|" + unsure],
      ["解释视线受限或内容不可见", "case|outside|exterior|inside|contents|closed|lid|box|sealed|opaque|whats in|what is in|see through"],
    ],
    reject: "yes|i can tell|definitely inside|must be inside|i can see inside|i can see a rifle",
    examples: ["No, the case is closed."],
    wrong: ["Yes, I can see inside the case."],
  },
  {
    scene: "firearms-illustration", round: 7,
    context: "展览现场，一个孩子正探身越过护栏，手伸向桌边的盒子。",
    points: [
      ["请孩子退后", "move away|back away|step back|move back|step away|stand back|back up|stay back|keep back|stay away|get back|come back|behind the barrier|behind the fence|keep away|back behind"],
      ["提醒孩子不要碰盒子", "dont touch|do not touch|never touch|dont grab|do not grab|hands off|dont pull|do not pull|leave the case|leave the box|leave it alone|leave that alone|keep your hands|no touching|dont reach|do not reach"],
    ],
    reject: "dont step back|do not step back|dont move away|do not move away|dont leave the case|then touch|and grab|pick it up|come closer|go ahead and",
    examples: ["Step back, please. Don't touch that case."],
    wrong: ["Step back and then touch the case."],
  },
  {
    scene: "firearms-illustration", round: 8,
    context: "展台边的孩子正伸手去够盒子的背带。值班志愿者背对着孩子。",
    points: [
      ["指出孩子的举动", child],
      ["说明孩子伸手、拉扯或靠得太近", "reach*|grab*|pull*|touch*|lean*|too close|after the strap|tug*|get hold of|about to take|hang* on"],
      ["提醒盒子有掉落风险", "fall*|drop*|tip over|knock*|pull it down|pull the case down|pull it off|come down|slide off|slip off|topple*|hit the floor"],
    ],
    reject: "no risk|no danger|cant fall|cannot fall|wont fall|not going to fall",
    examples: ["A kid is pulling on the strap. The case might drop!"],
    wrong: ["The case can't fall even if the kid pulls the strap."],
  },

  // 临时打断与听漏后的澄清。
  {
    scene: "firearms-interruption", round: 1,
    context: "你正在参加一场模拟口试。",
    points: [
      ["先暂停，避免贸然行动", pause + "|before i do|before doing|before moving|before acting|before proceeding|before i continue|before continuing|wont proceed|wouldnt proceed"],
      ["请考官再讲一遍或澄清", repeat + "|clarify|clarification|say the whole|ask what|confirm the|check with"],
    ],
    reject: "dont wait|do not wait|dont stop|do not stop|wouldnt stop|wouldnt pause|not stop|not pause|no need to|keep going|carry on anyway|go ahead anyway|just guess|dont ask|wouldnt ask|not ask",
    examples: ["I'd stop and ask for clarification.", "Can you go over that again before I continue?"],
    wrong: ["I'd keep going and ask you to repeat it later.", "I wouldn't stop and ask for clarification."],
  },
  {
    scene: "firearms-interruption", round: 2,
    context: "门突然关上。你最后听清的一个词是 firearm。",
    points: [
      ["指出末尾没听清或在哪里中断", missed + "|after firearm|after you said|last part|last word*|last bit|the end|yes it did"],
      ["请考官再问一遍", repeat + "|what came after|what did you say|what was that|what was the last"],
    ],
    reject: "heard every word|no need to repeat|dont repeat|do not repeat",
    examples: ["I lost you at the end. Could you repeat the question?"],
    wrong: ["I heard every word, no need to repeat it."],
  },
  {
    scene: "firearms-interruption", round: 5,
    context: "题目只提到司机离开了车，去加油站柜台付钱。",
    points: [
      ["说明车里未必没人", "no|not necessarily|not always|not sure|maybe|possibly|could still|could be|could have been|might still|might be|might have been|may still|may be|may have been|depends|dont know|cant assume|cannot assume"],
      ["询问是否还有乘客", "passenger*|someone else|somebody else|anyone else|anybody else|who else|anyone in|anybody in|anyone still|someone still|someone inside|someone in|another person|by himself|by herself|was the driver alone|riding alone|travelling alone|traveling alone"],
    ],
    reject: "yes it does|definitely empty|must be empty|must have been empty|certainly empty|no passengers were there|no one was there",
    examples: ["Not necessarily. Was anybody else in the car?"],
    wrong: ["Yes, it must have been empty."],
  },
  {
    scene: "firearms-interruption", round: 6,
    context: "你正在回答考官的问题，周围还有其他考生。",
    points: [
      ["当即停下", "stop|stopped|pause|halt|freeze|stay still|stay put|stand still|remain still|hold still|stop talking|fall silent|go quiet|be quiet"],
      ["等候进一步指示", "wait*|until|further instruction*|next instruction*|new instruction*|next command|further direction*|next direction*|told to|permission|all clear|stand by"],
    ],
    reject: "keep talking|keep going|continue anyway|finish first|finish my answer|dont stop|do not stop|dont wait|do not wait|wouldnt stop|wouldnt wait|not stop|not wait|without waiting|ignore*",
    examples: ["I'd freeze and wait for the instructor to tell me what to do."],
    wrong: ["I would not stop or wait for further instructions."],
  },
  {
    scene: "firearms-interruption", round: 7,
    context: "两位教员同时讲话，你没听明白接下来以哪一条指示为准。",
    points: [
      ["指出听到了不同的指令", "different|conflict*|contradict*|mixed|confus*|two instruction*|two command*|two direction*|two things|both of you|at once|same time|dont match|dont agree|not sure|unclear|which one|which instruction|which direction|which command"],
      ["请教员澄清", clarify + "|" + repeat + "|which should|which do|which one do|which one should|which one am|which instruction should|what should|what do you want|what am i supposed|who should|one at a time|say that separately"],
    ],
    reject: "just guess|pick one at random|ignore both|no need to|wont ask|wouldnt ask|dont clarify",
    examples: ["I'm confused by the two directions. Could you clarify?"],
    wrong: ["I heard two different instructions, but I'll just guess."],
  },
  {
    scene: "firearms-interruption", round: 9,
    context: "司机把车停在加油站，随后走进店里付款。刚才你还不知道车里有没有其他人。",
    points: [
      ["说明车内没有人留守", "unattended|unoccupied|nobody in|no one in|nobody left|no one left|nobody stayed|no one stayed|empty|left alone|without anyone|left by itself|no one was|nobody was|nobody watching|no one watching|no one remained|nobody remained"],
    ],
    reject: "not unattended|wasnt unattended|not empty|wasnt empty|someone stayed|someone is still|someone was still|someone else is|passenger stayed|still occupied|still attended",
    examples: ["That means nobody was left in the car."],
    wrong: ["The vehicle wasn't unattended."],
  },
  {
    scene: "firearms-interruption", round: 10,
    negatives: "didnt want|did not want|dont want|do not want|wouldnt want|would not want|didnt know|didnt assume|wouldnt assume|not assume|not guess",
    context: "司机离开了车。你刚刚追问了当时车里是否还有人，考官想知道你这样问的原因。",
    points: [
      ["解释追问能避免猜测或弄清事实", "fill in the blanks|guess*|assum*|presum*|make sure|confirm*|clarify|check*|find out|know if|know whether|tell whether|establish|avoid*|wrong conclusion|misunderstand*"],
      ["联系题意、答案或车里是否有人", "question*|answer*|situation*|scenario*|fact*|detail*|passenger*|attended|unattended|empty|car|vehicle|inside|anyone stayed|someone stayed|anyone was left|anybody was left"],
    ],
    reject: "doesnt matter|does not matter|no reason|no point|not important|just guess the answer",
    examples: ["I wanted to check whether the vehicle was actually empty."],
    wrong: ["There was no reason to ask about the passenger."],
  },
];
