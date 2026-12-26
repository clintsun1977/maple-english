import { parseScenario } from "../parse.js";

// 练习听懂考官的问法、核实信息和完整作答。情境与人物均为虚构。
export default [
  parseScenario("firearms-wording", "firearms", "枪牌 · 听出题干里的例外项", "✏️", `
T Let's try one together. Read the question above the picture of the range.|咱们一起试一道。请读一下靶场图片上方的题目。
Y All of the following are on the visitor checklist except one.|下列各项中，只有一项不在访客核对清单上。
T Which word tells you what to look for?|哪个词提示你该找什么？
Y The word except. I'm looking for the one item that's missing.|是“除了”这个词。我要找出唯一没列出来的那件物品。
T Good. What have you found on the checklist so far?|很好。到目前为止，你在清单上找到了哪些东西？
Y A visitor pass, safety glasses and earplugs. I don't see a notebook.|访客证、防护眼镜和耳塞。我没看到笔记本。
T If the wording changed to select all that apply, how would you answer?|如果改成“选出所有符合条件的选项”，你会怎么答？
Y I'd pick the three things on the list and leave the notebook out.|我会选清单上的那三件，不选笔记本。
`),
  parseScenario("firearms-notices", "firearms", "枪牌 · 读懂临时改道告示", "🪧", `
T Our class is meeting at the range on Monday. What does this posted notice say?|我们班周一在靶场集合。这张告示说了什么？
Y There's a temporary closure at the main entrance for maintenance work.|正门要检修，临时关闭。
T When does that take effect?|什么时候开始生效？
Y It says as of Monday, so that includes our class.|写的是“从周一起”，所以我们班也会受影响。
T Where's the alternate entrance on this map?|地图上的备用入口在哪里？
Y Is it the gate beside the parking lot? The arrow is a bit faded.|是停车场旁边那道门吗？箭头有点褪色了。
T Yes. What would you tell a classmate who missed the notice?|是的。没看到告示的同学来问你，你会怎么说？
Y We're meeting by the parking lot on Monday. The main entrance will be closed.|周一我们在停车场旁边集合。正门那天不开放。
`),
  parseScenario("firearms-range", "firearms", "枪牌 · 广播中断后核对人数", "📢", `
T You're in the observation area. How much of that announcement did you hear?|你在观摩区。刚才那段广播你听到了多少？
Y I heard the part about a head count, but then the loudspeaker cut out.|我听到了清点人数那一段，接着喇叭就没声了。
T The range officer asked each group to check who's still here. How many signed in?|靶场安全员请各组核对还有谁在场。你们组有几个人签到了？
Y There are eight names on the sign-in sheet, but I only count seven people here.|签到表上有八个名字，可我在这儿只数到七个人。
T Did anyone sign out early?|有人提前签退了吗？
Y Yes, one visitor left at noon. I can see her signature here.|有，一名访客中午就离开了。我在这里看到了她的签名。
T Could you relay that to the range officer on duty?|你能把这个情况转告给当班的靶场安全员吗？
Y Seven of us are here and one signed out at noon. Everyone's accounted for.|我们有七个人在场，一人中午签退。所有人的去向都确认了。
`),
  parseScenario("firearms-paperwork", "firearms", "枪牌 · 查出表格上的日期出入", "📄", `
T Here's a sample licence and a form. Can you spot a discrepancy?|这是一张许可证样本和一份表格。你能找出哪里对不上吗？
Y The dates look different. Which one do you want me to check first?|日期看上去不一样。您想让我先核对哪一个？
T Start with the date of issue. What's on the licence?|先看签发日期。许可证上写的是哪天？
Y It says May twelfth. The form says May twenty-first.|上面写的是五月十二日，表格上写的是五月二十一日。
T What do you think happened there?|你觉得这是怎么回事？
Y It looks like someone transposed two digits when they copied the date.|看起来有人抄日期时把两个数字写反了。
T What about the expiry date? Do you see the same problem there?|到期日呢？你看到同样的问题了吗？
Y No, that date matches. I'd ask the applicant to check the date of issue.|没有，到期日一致。我会请申请人核对签发日期。
`),
  parseScenario("firearms-reporting", "firearms", "枪牌 · 区分亲眼所见与转述", "🗒️", `
T Let's go over your account of the broken gate. Where were you at the time?|我们来回顾一下你讲的大门损坏事件。你当时在哪儿？
Y I was outside the range office. I heard a crash shortly before lunch.|我在靶场办公室外。午饭前不久，我听到一声巨响。
T Could you see the gate from there?|你从那里能看到大门吗？
Y No, a van blocked my line of sight. I saw the damage later.|看不到，一辆面包车挡住了我的视线。我后来才看到大门坏了。
T You mentioned a trailer. Did you actually see it hit the gate?|你提到了一辆拖车。你亲眼看到它撞上大门了吗？
Y No, I heard that secondhand from another visitor.|没有，那是我听另一名访客说的。
T What could you say for certain in a firsthand account?|如果只讲自己的亲身经历，你能确定地说出什么？
Y I heard a crash, and a few minutes later I saw the gate lying on the ground.|我听到一声巨响，几分钟后看到大门倒在地上。
`),
];
