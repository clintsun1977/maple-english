import { parseScenario } from "../parse.js";

// 考官与考生的原创情境练习，具体考场安排以现场说明为准。
export default [
  parseScenario("firearms-briefing", "firearms", "枪牌 · 听清换站和候考安排", "📝", `
T We'll start with the written portion. Please leave your booklet face down.|先考笔试。请把题册正面朝下放好。
Y Should I fill out the answer sheet while we wait?|等候的时候，我可以先填答题卡吗？
T Just put your name at the top for now. Can you see the space for it?|现在先在上方写个名字。你看到姓名栏了吗？
Y Yes, right above the first row of circles.|看到了，就在第一排填涂圈的上面。
T When you're done, hand in both sheets and wait outside the practical test room.|做完后两张纸都交上来，然后在实操考场外等候。
Y Do we go in together or one at a time?|我们一起进去，还是一个一个进去？
T One at a time. I'll call you in when the next station is free.|一个一个进。下一个考位空出来时，我会叫你进来。
Y Got it. I'll wait in the hallway until you call my name.|明白了。我在走廊等您叫我的名字。
`),
  parseScenario("firearms-comparison", "firearms", "枪牌 · 比较两张靶场照片", "🖼️", `
T Here are two photos of the same range. What's different about the entrance?|这两张照片拍的是同一个靶场。入口有什么不一样？
Y In the first one, I can see a warning sign beside the gate.|第一张里，大门旁边有一块警示牌。
T Are you saying the sign is missing in the second photo?|你是说第二张照片里那块牌子不见了吗？
Y It's still there, but a parked van is blocking the view.|牌子还在，只是停着的一辆面包车挡住了视线。
T From whose point of view?|从谁的角度看会被挡住？
Y From the perspective of someone coming up the driveway.|从沿车道往入口走的人的角度看。
T How would you describe that difference in a few words?|你会用哪几个词来概括这个区别？
Y The sign is harder to spot on the way in.|进来的时候更难注意到那块牌子。
`),
  parseScenario("firearms-hazards", "firearms", "枪牌 · 提醒同伴听漏了口令", "🔔", `
T Imagine the speaker at your end of the range keeps cutting out. What did you hear?|假设你这头的靶场喇叭一直断断续续的。你听到了什么？
Y I heard the first few words, but I missed the rest of the announcement.|我听见了开头几个词，后面广播说什么就没听清了。
T Your partner thinks the range officer gave the go-ahead. What would you say?|同伴觉得靶场安全员已经说可以开始了。你会怎么说？
Y Hang on. I missed part of that call. Let's check with the range officer.|先等等。刚才的口令我没听全。咱们找安全员确认一下。
T Now tell me about the problem as if I were the range officer.|现在把我当成靶场安全员，跟我说说出了什么问题。
Y The speaker above the last bench keeps cutting out. Could you repeat that announcement?|最后一张操作台上方的喇叭时响时停。能请您重复一下刚才的广播吗？
T Did anyone else have trouble hearing it?|还有别人听不清吗？
Y Yes, the two people next to me missed it too.|有，我旁边的两个人也没听清。
`),
  parseScenario("firearms-reasoning", "firearms", "枪牌 · 区分事实和推测", "💡", `
T A friend says the firearm in this photo is unloaded. What is he basing that on?|朋友说照片里的枪没装弹。他的判断依据是什么？
Y He says it's been in the family for years and nobody uses it.|他说这支枪在他们家放了很多年，一直没人用。
T Which part of that statement can you verify from the photo?|光凭这张照片，你能证实他话里的哪一部分？
Y I can't tell how long they've had it or who used it last.|我看不出他们有这支枪多久了，也不知道上次是谁用过。
T Suppose he adds that the case was covered in dust. Does that change your answer?|假设他又说枪盒上积满了灰。你会改变答案吗？
Y No. The dust tells me something about the case, but nothing about what's inside.|不会。灰尘能说明枪盒的情况，却说明不了里面的东西是什么状态。
T So what conclusion can you draw about the firearm itself?|那你对枪支本身能下什么结论？
Y There's no way to tell from this photo whether it's loaded.|单凭这张照片，无法判断它是否装了弹。
`),
  parseScenario("casi-equipment", "casi", "单板 · 试讲时处理雪靴不适", "🥾", `
T Let's say I'm your student. My toes go numb as soon as I strap in.|假设我是你的学员。我一扣上固定器，脚趾就发麻。
Y Let's take a break. Is it happening in both feet or just one?|咱们先停下来。两只脚都这样，还是只有一只？
T Just my front foot. I can feel something pressing down on it.|只有前脚。我能感觉到有东西压着脚面。
Y Can you point to where you feel the pressure through the boot?|你能隔着雪靴指一下受压的位置吗？
T Right here, under the ankle strap. What would you check first?|就在这儿，脚踝绑带下面。你会先检查什么？
Y I'd check where the strap sits across the boot and how tight it is.|我会看看绑带压在雪靴的什么位置，扣得有多紧。
T What if the boot still feels uncomfortable with the binding undone?|如果松开固定器后，雪靴穿着还是不舒服呢？
Y Let's head back to the rental shop and have them check the fit.|咱们回租赁店，请工作人员看看这双雪靴是否合脚。
`),
  parseScenario("casi-lift", "casi", "单板 · 下缆车后怎么会合", "🚡", `
T Your class will be split between two chairs. What will you tell everyone before you line up?|你的学员要分坐两张吊椅。排队前你会跟大家说什么？
Y I'll show them where to meet at the top before we get in line.|排队前，我会先指给大家看上站的集合位置。
T Use the trail map and show me exactly where you mean.|用这张雪道图给我指出具体位置。
Y See this wide area past the unloading ramp? We'll meet by the big map board there.|看到下缆车的斜坡过去那片开阔地了吗？我们在那儿的大地图牌旁集合。
T A student asks if they can wait at the bottom of the ramp. How would you respond?|有学员问能不能在下缆车斜坡的坡脚等。你怎么回答？
Y Keep going until you're clear of the ramp so the next group has room to get off.|继续往前，离开下缆车的斜坡，给下一组人留出下车的空间。
T Check that everyone knows which way to go.|确认一下大家都知道该往哪边走。
Y Can someone trace our route from the chair to the meeting spot on this map?|谁能在图上划一下从吊椅下车处到集合点的路线？
`),
  parseScenario("casi-balance", "casi", "单板 · 在平地示范重心变化", "⚖️", `
T On this flat patch, show me how you'd help a beginner find the centre of the board.|在这块平地上，给我示范一下你会怎么帮初学者找到雪板的中心位置。
Y Watch my hips as I shift my weight from one foot to the other.|看着我的髋部，我会把重心从一只脚移到另一只脚。
T Slow that down for me. Where do you want the student to pause?|给我慢一点示范。你想让学员在哪儿停一下？
Y Right here, where I can feel about the same amount of pressure under each foot.|就在这儿，两只脚底感觉到的压力差不多一样的时候。
T How could you get them to feel that without looking down?|怎样让学员不用低头看也能感觉到这一点？
Y I'd ask them to look at me and tell me which foot feels heavier.|我会让他们看着我，说说哪只脚感觉更重。
T Now give me a quick cue I can remember when we start moving.|现在给我一句简短的提示，让我滑起来时也能记得住。
Y Keep your hips between your feet and your knees soft.|髋部保持在两脚之间，膝盖放松。
`),
  parseScenario("casi-adaptation", "casi", "单板 · 同一组学员进度不同", "👥", `
T One student is ready to link turns. The other still stops after each one. How would you adjust the lesson?|一名学员已经可以连续转弯，另一名每转完一个弯还要停下来。你会怎么调整课程？
Y I'd keep them on the same short slope and give each of them a different goal.|我会让他们留在同一段短坡上，分别给他们定一个目标。
T What would you ask the more confident rider to do?|你会让更有信心的那名学员做什么？
Y Try linking two turns and finish beside the yellow cone.|试着把两个弯连起来，滑到黄色标志筒旁边停下。
T Now I'm the other student. I'm worried I'll speed up if I keep going.|现在我是另一名学员。我担心继续滑下去会越来越快。
Y Let's stick with one turn for now. Show me where you'd like to stop.|咱们先练一个弯。指给我看你想停在哪儿。
T I'd like to stop by that line. Can I try the same turn again?|我想停在那条线旁边。能再练一次同样的弯吗？
Y Of course. This time, tell me when you feel the board start to slow down.|当然可以。这次你感觉到雪板开始减速时，就告诉我。
`),
];
