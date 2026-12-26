import { parseScenario } from "../parse.js";

// 考官提问、角色扮演与试讲复盘。每组附一段原创模拟对话。
export default [
  parseScenario("casi-onefoot", "casi", "单板 · 从单脚蹬滑到惯性滑行", "👣", `
T We're on the flat. How would you introduce a one-footed glide?|现在我们在平地上。你会怎样引入单脚固定滑行练习？
Y I'd start with a couple of short pushes and show the group how far I can coast.|我会先小步蹬两下，让大家看看靠惯性能滑多远。
T I'll be your student. I keep missing the stomp pad when I put my foot down.|我来扮演学员。我一落脚就老是踩不到防滑垫。
Y Let's try it standing still first. Can you point to the rear binding?|咱们先站在原地试试。你能指一下后脚固定器吗？
T This one? I can find it if I look down.|是这个吗？低头看就能找到。
Y That's it. Rest your boot on the pad just in front of it. What can you feel?|对。把雪鞋轻放在它前面的防滑垫上。你能感觉到什么？
T I can feel the bumps under my boot. Should I try moving now?|我能感觉到鞋底下有小凸点。现在可以试着滑了吗？
Y Let's see if you can find those bumps again with your eyes up before we move.|先抬眼看着前面，试试能不能再找到那些小凸点，然后咱们再开始滑。
`),
  parseScenario("casi-transition", "casi", "单板 · 找到两弯之间的停顿", "↔️", `
T How did the transition feel on those last two turns?|最后那两个弯衔接起来感觉怎么样？
Y I felt a dead spot as I came off my heel edge.|我感觉从脚跟刃换出来的时候，动作顿了一下。
T Was that before or after the board started to point downhill?|那是在板头开始朝向坡下之前还是之后？
Y Just before. I was still holding on to the old edge.|就在那之前。当时我还一直保持着上一条刃。
T With the board off, show me the change you'd like to make.|脱下雪板，示范一下你想怎样调整。
Y Watch my ankles. I'd like to ease off the pressure a fraction earlier, right here.|看我的脚踝。我想稍微早一点减小压力，就在这个位置。
T How could you tell if that helped on the next run?|下一趟你怎么判断这样调整有没有帮助？
Y I'd listen to my count and see if there's still an extra beat between turns.|我会听自己数的拍子，看看两个弯之间是不是还多出了一拍。
`),
  parseScenario("casi-analysis", "casi", "单板 · 对照两张照片解释雪痕", "🔎", `
T Look at these photos side by side. What stands out about the tracks?|把这两张照片放在一起看。雪痕有什么特别显眼的地方？
Y The track width changes quite a bit in the second photo.|第二张照片里的雪痕宽度变化挺大。
T Where exactly? Use the red flag as a reference point.|具体在哪儿？用红旗作参照点说说看。
Y Just past the flag, that narrow groove turns into a wide smear.|刚过红旗，那道窄槽就变成了一片宽宽的侧滑痕迹。
T What do you think the board was doing there?|你觉得当时雪板在做什么动作？
Y The tail may have swung out. I'd want to see the rider make another turn.|可能是板尾往外摆了。我想再看这位滑手转一次弯。
T What would you watch to check that idea?|你会观察什么来验证这个想法？
Y I'd watch the tail as the rider passes the flag and compare its path with the nose.|滑手经过红旗时，我会盯着板尾，比较一下板尾和板头走的路线。
`),
  parseScenario("casi-delivery", "casi", "单板 · 接手上一位教练的试讲", "🎙️", `
T Take over from here. We've just finished skating. Set the scene for us.|从这里开始由你接手。刚才我们练完了单脚蹬滑。先交代一下情境。
Y You're a group of four beginners. We're going to try gliding after the last push.|你们是四位初学者。咱们准备试一下最后蹬一步后靠惯性滑行。
T I'm at the back of the group. I can't see your feet from here.|我站在队伍后面。从这儿看不见你的脚。
Y Let's make a semicircle. Can everyone see both my boots now?|咱们站成半圆。现在大家都能看见我的两只雪鞋吗？
T Yes. What should I watch when you show us?|能。你做示范时，我应该看什么？
Y Watch where my loose foot lands. I'll show you in slow motion first.|看我没固定的那只脚落在哪儿。我先用慢动作示范。
T How will you check what we saw before we try it ourselves?|让我们自己试之前，你怎么确认我们刚才看清了什么？
Y Who can point to the spot on this board where my boot landed?|谁能在这块板上指一下刚才雪鞋的落脚点？
`),
  parseScenario("casi-debrief", "casi", "单板 · 复盘学员能否独立完成", "📝", `
T Let's hear your self-assessment. Did the group meet the goal you set?|说说你的自评。大家达到你定的目标了吗？
Y Three students linked two turns on their own. One still needed my timing cue.|三名学员能自己把两个弯连起来了。还有一名需要我给换刃时机的口令。
T What seemed to click for the other three?|另外三名学员好像一下子明白了什么？
Y They found a rhythm once we started counting the turns out loud.|咱们开始大声数着拍子转弯后，他们找到了节奏。
T What would you do differently if you had another ten minutes?|如果再给你十分钟，你会换什么做法？
Y I'd let the fourth student do the counting and see if she can keep the rhythm herself.|我会让第四名学员自己数拍子，看看她能不能独立保持节奏。
T What's one thing you'd change in your own teaching next time?|下次上课，你自己会在哪一点上作出调整？
Y I'd spend less time on the explanation and give everyone another practice run.|我会少花点时间讲解，让大家多滑一趟练习。
`),
];
