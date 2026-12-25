import { parseScenario } from "../parse.js";

// 原创模拟对话。T 是考官或扮演学员的考评员，Y 是参加考核的你。
export default [
  parseScenario("firearms-instructions", "firearms", "枪牌 · 先口述还是先演示", "📋", `
T Before we start, could you walk me through the safety checks?|开始前，能先给我讲一遍有哪些安全检查吗？
Y Would you like me to talk you through them or demonstrate them?|您希望我口头讲解，还是实际演示？
T Just talk me through them for now. Leave everything on the table.|现在先口述就好。桌上的东西都别动。
Y Should I refer to the diagram as I go?|讲的时候可以对照这张图吗？
T Yes. Start by pointing out the safe direction on the diagram.|可以。先在图上指出哪个方向是安全的。
Y Do you mean the area marked with the green arrow?|您指的是绿色箭头标出的那片区域吗？
T That's right. What would you want to know about that area?|对。关于那片区域，你还想了解什么？
Y I'd want to know what's on the other side of that wall.|我想知道那堵墙的另一边是什么。
`),
  parseScenario("firearms-identify", "firearms", "枪牌 · 看图辨认部件", "🔎", `
T Take a look at this diagram. Which part is the arrow pointing to?|看一下这张图。箭头指的是哪个部件？
Y The curved piece around the trigger? That's the trigger guard.|扳机外面那个弯曲的部件吗？那是扳机护圈。
T That's right. Now point out the barrel for me.|没错。现在请指出枪管。
Y It's the long tube along the top of the rifle.|是步枪上方那根长管。
T And what do we call the opening at the very end of it?|那它最前端的开口叫什么？
Y That's the muzzle.|那是枪口。
T Which label would you put on the part that rests against your shoulder?|抵在肩膀上的部位，你会贴上哪个标签？
Y I'd use the one that says buttstock.|我会贴写着“枪托”的那个。
`),
  parseScenario("firearms-safety", "firearms", "枪牌 · 发现异常时发出提醒", "⚠️", `
T Look at this picture of a range. What concerns you?|看看这张靶场照片。你觉得哪里有问题？
Y There's someone downrange, just to the left of the targets.|靶场前方有人，就在靶子的左边。
T What would you call out so everyone could hear you?|你会大声喊什么，让所有人都能听见？
Y Cease fire! There's someone downrange!|停止射击！前方有人！
T Who else would you alert?|你还会提醒谁？
Y I'd let the range officer know right away.|我会马上通知靶场安全员。
T Tell me exactly where you spotted the person.|具体说说，你是在哪儿看到那个人的？
Y Just past the red flag, next to the fence.|就在红旗过去一点，靠近围栏的地方。
`),
  parseScenario("firearms-situations", "firearms", "枪牌 · 保管与运输情境追问", "🔐", `
T In this scenario, a visitor can reach the keys to the gun cabinet. What's the concern?|设想一下，来访的人能拿到枪柜钥匙。这样有什么隐患？
Y Someone could get into the cabinet without permission.|有人可能会未经许可打开枪柜。
T Would it make a difference if the visitor were a relative?|如果来访的是亲戚，情况就不同了吗？
Y I'd still want to know who has access to the keys.|我还是会关心哪些人能拿到钥匙。
T Now imagine the owner is taking the firearm to a range. What's changed?|现在假设主人要带枪去靶场。情境有什么变化？
Y We've moved on from storage at home to transportation.|话题从在家保管转到了运输。
T What else would you need to know before you looked up the rules?|查相关规定前，你还需要了解什么？
Y I'd need to know which class of firearm we're talking about.|我得先知道说的是哪一类枪支。
`),
  parseScenario("firearms-clarify", "firearms", "枪牌 · 听清题意再作答", "👂", `
T Compare the two cases and point out the issue with the latch on the second one.|对比这两个枪盒，指出第二个盒子的锁扣有什么问题。
Y Sorry, I missed the last part. Could you say it again a bit more slowly?|抱歉，后半句我没听清。能说慢一点再讲一遍吗？
T Sure. Look at the latch on the second case. What do you notice?|当然。看看第二个枪盒的锁扣。你发现了什么？
Y Just to make sure I've got this right, do you mean the case on my left?|我想确认一下，您说的是我左边的盒子吗？
T Yes, the grey one. Take a closer look at the corner.|对，灰色那个。仔细看看边角。
Y It looks like the latch is cracked.|锁扣好像裂了。
T What makes you say that?|你是怎么看出来的？
Y I can see a thin line running across the plastic.|我能看到塑料上有一道细细的裂纹。
`),
  parseScenario("casi-demo", "casi", "单板 · 听清示范要求和集合点", "🏂", `
T Can you show me a few medium-sized sliding turns on this run?|能在这条雪道上给我示范几个中等弯幅的搓雪转弯吗？
Y Sure. Where would you like me to start?|好的。您想让我从哪儿开始？
T Start by the blue sign and link your turns all the way down to me.|从蓝色标志牌旁边开始，一路连续转弯滑到我这儿。
Y Should I ride past you or stop beside you?|我要从您身边滑过去，还是停在您旁边？
T Ride past me and pull over by the orange marker. Can you see it?|滑过我身边，再到橙色标记旁靠边停下。看得到吗？
Y Yes, it's on the right as I look downhill.|看得到，面朝坡下时在我的右边。
T Great. Wait for my signal before you set off.|很好。等我给信号再出发。
Y Got it. I'll wait for you to wave me down.|明白，我等您招手示意我滑下来。
`),
  parseScenario("casi-riding", "casi", "单板 · 比较前后刃的弯形", "〰️", `
T How did those turns feel on your heel edge compared with your toe edge?|刚才那几个弯，后刃和前刃上的感觉有什么不同？
Y My heel-side turns felt rushed, especially at the finish.|我的后刃弯有点赶，尤其在收弯的时候。
T Where did you start to pick up speed?|你从哪儿开始加速的？
Y Right after the board pointed down the fall line.|就在板头指向滚落线之后。
T What would you change on the next run?|下一趟你会做什么调整？
Y I'd round out my heel-side turns a little more.|我会把后刃弯滑得再圆一些。
T How will you know if that worked?|你怎么判断调整有没有效果？
Y I'll see if I can keep a steady rhythm on both edges.|我会看看自己用前后刃时能不能都保持稳定的节奏。
`),
  parseScenario("casi-teaching", "casi", "单板 · 给初学者讲解横滑降", "🗣️", `
T Let's say I'm a beginner. How would you introduce a heel-side sideslip?|假设我是初学者。你会怎样介绍后刃横滑降？
Y We're going to slide straight down with the board across the hill.|我们要让雪板横在坡面上，直着往坡下滑。
T What should I watch for when you show me?|你示范的时候，我应该看什么？
Y Watch how much I lift my toes when I want to slow down.|看我想减速时，会把脚尖抬起多少。
T I'm nervous about going too far. Can we keep it short?|我怕自己滑太远。能先滑一小段吗？
Y Absolutely. Let's aim for that line in the snow just below us.|当然可以。咱们先试着滑到下方不远处雪地里画的那条线。
T What should I focus on for my first try?|第一次试的时候，我要把注意力放在哪儿？
Y See if you can slow down gently as you approach the line.|快到那条线时，试试看能不能平稳地慢下来。
`),
  parseScenario("casi-group", "casi", "单板 · 选练习坡和安排队伍", "🚩", `
T Where would you set up this exercise for a group of first-time riders?|如果带的是第一次滑单板的学员，你会在哪儿安排这项练习？
Y I'd use the gentle slope with the flat runout on our left.|我会选左边那段缓坡，坡底有平坦的缓冲区。
T Why did you rule out the slope by the lift?|为什么没选缆车旁边那段坡？
Y There's a lot of traffic coming off the lift and crossing that slope.|从缆车下来横穿那段坡的人很多。
T How would you keep the group together while they take turns practising?|大家轮流练习时，你会怎么安排队伍，避免走散？
Y I'd point out a meeting spot where everyone could see me.|我会指明一个集合点，保证每个人都能看到我。
T Give the group your instructions in one sentence.|用一句话把要求告诉大家。
Y Take turns coming down and meet me by the green flag on the side.|大家轮流滑下来，在雪道边的绿旗旁跟我集合。
`),
  parseScenario("casi-feedback", "casi", "单板 · 观察动作并给出反馈", "💬", `
T What did you notice about that rider's upper body?|你注意到那位学员的上身有什么动作？
Y She swung her shoulders around at the start of every turn.|她每次入弯都会猛甩肩膀。
T What happened to the tail of the board when she did that?|她这么做的时候，板尾有什么变化？
Y It slid out to the side, especially on her heel-side turns.|板尾向侧面甩了出去，后刃弯时尤其明显。
T Give her one specific cue to try on the next run.|给她一个明确的动作提示，让她下一趟试试。
Y Try steering with your knees and keeping your shoulders quiet.|试试用膝盖引导转向，让肩膀保持稳定。
T What would you look for on her next attempt?|她下次尝试时，你会观察什么？
Y I'd watch for a smoother start to the turn with less upper body rotation.|我会看她入弯是不是更流畅，上身转动是不是少了些。
`),
];
