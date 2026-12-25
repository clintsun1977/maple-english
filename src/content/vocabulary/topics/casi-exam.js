import { parseCards } from "../../parse.js";

// 按一级教练课程的滑行和教学场景编写的模拟对话用语。
export default [
  parseCards("casi", `
show me|做给我看，示范一下|/ʃoʊ mi/|let me see how you do a movement|Show me a few beginner turns at walking speed.|用走路的速度给我示范几个初级弯。
link your turns|把几个弯连起来滑|/lɪŋk jʊr tɜrnz/|finish one turn and move straight into the next|Can you link your turns without stopping in between?|你能把几个弯连起来滑，中间不停吗？
across the slope|横穿坡面，沿横坡方向|/əˈkrɔs ðə sloʊp/|from one side of the slope towards the other|Finish each turn a little farther across the slope.|每个弯结束时，再多往横坡方向滑一点。
come to a stop|完全停下来|/kʌm tə ə stɑp/|slow down until you are no longer moving|Come to a stop beside me, just below the orange cone.|在我旁边停稳，就在橙色标志筒下方。
on my signal|等我发出信号再行动|/ɑn maɪ ˈsɪɡnəl/|when I give you an agreed sign|Start on my signal and stop by the blue marker.|听我信号出发，到蓝色标记旁停下。
follow my tracks|沿着我的板痕滑|/ˈfɑloʊ maɪ træks/|ride along the marks my board left in the snow|Follow my tracks and see how wide the turns are.|沿着我的板痕滑，感受一下这些弯有多宽。
take the lead|领滑，带头滑|/teɪk ðə liːd/|ride in front and set the route for others|Would you take the lead for this next section?|下一段你来领滑好吗？
set the pace|控制带队的速度|/sɛt ðə peɪs/|choose how fast the group moves|How would you set the pace for a nervous beginner?|带一个紧张的初学者时，你会怎么掌握领滑速度？
hold your line|保持选定的滑行路线|/hoʊld jʊr laɪn/|stay on your chosen path|Can you hold your line all the way to that marker?|你能保持这条路线，一直滑到那个标记吗？
in both directions|正脚和反脚都做一遍|/ɪn boʊθ dəˈrɛkʃənz/|with either foot leading in turn|I'd like to see those turns in both directions, forward and switch.|我想看你正脚和反脚各滑一遍这种弯。
lead with|让……在前，带头做动作|/liːd wɪð/|put one part of the body ahead of the other|Which foot do you usually lead with when you ride?|你平时滑单板时哪只脚在前？
at a crawl|以非常慢的速度|/æt ə krɔl/|at a very low speed|Can you do that same turn at a crawl for your students?|你能把同一个弯滑得非常慢，给学员看吗？
stay within|保持在指定范围内|/steɪ wɪˈðɪn/|keep inside a given area|Stay within the corridor between the two rows of cones.|在两排标志筒之间的区域内滑行。
round out|把弯滑得更圆更完整|/raʊnd aʊt/|make the end of a turn more curved|Try to round out your heel-side turns a little more.|试着把后刃弯再滑圆一点。
on every turn|每个弯都要做|/ɑn ˈɛvri tɜrn/|each time you change direction|I'd like to see a small hop on every turn.|我想看到你每个弯都做一次小跳。
land softly|轻柔落地|/lænd ˈsɔftli/|touch down gently after a hop|Can you land softly and keep the board moving?|你能轻轻落地，同时让雪板继续滑行吗？
exaggerate|刻意放大动作|/ɪɡˈzædʒəˌreɪt/|make a movement bigger so others can see it|Exaggerate the ankle movement so the back row can see it.|把脚踝动作做大一点，让后排的人也能看清。
from the side|从侧面看|/frəm ðə saɪd/|from a position beside the rider|Do that again so I can watch your knees from the side.|再做一遍，我想从侧面看看你的膝盖。
on the next lap|下一趟滑行时|/ɑn ðə nɛkst læp/|the next time you ride down the run|On the next lap, let's see the same turns on a gentler pitch.|下一趟，我们换个缓一点的坡，再看看你滑同样的弯。
talk me through|边讲解边带我过一遍|/tɔk mi θruː/|explain each part of an action in order|Talk me through what your feet are doing as you change edges.|给我讲讲换刃时，你的双脚依次在做什么。
`, "demo"),
  parseCards("casi", `
turn radius|转弯半径，弯的大小|/tɜrn ˈreɪdiəs/|a measure of how tightly the board turns|Can you shorten the turn radius without picking up speed?|你能缩小转弯半径，同时不加速吗？
corridor width|连续转弯占用的横向宽度|/ˈkɔrɪdɔr wɪdθ/|the space from the leftmost turn to the rightmost turn|Let's keep the same corridor width on the next run.|下一趟我们保持同样的滑行通道宽度。
steady rhythm|稳定的转弯节奏|/ˈstɛdi ˈrɪðəm/|a regular beat from one turn to the next|Can you keep a steady rhythm through those carved turns?|你能在这几个刻滑弯中保持稳定的节奏吗？
symmetry|左右弯的对称性|/ˈsɪmətri/|a close match between the shapes of left and right turns|Look back at your tracks. What do they tell you about symmetry?|回头看看板痕，你觉得左右弯滑得对称吗？
initiate|发起，带动入弯|/ɪˈnɪʃiˌeɪt/|start a movement or a change in direction|Which joints do you use to initiate the turn?|你用哪些关节来带动入弯？
last third|最后三分之一段，弯尾阶段|/læst θɜrd/|the final part of a turn divided into three equal parts|Can you add a hop in the last third of each turn?|你能在每个弯的最后三分之一段加一个小跳吗？
working edge|当前受力的板刃|/ˈwɜrkɪŋ ɛdʒ/|the edge supporting the rider against the snow|Where do you feel the pressure along the working edge?|沿着当前受力的板刃，你感觉压力集中在哪里？
release the edge|松刃，减小板刃对雪面的咬合|/rɪˈliːs ði ɛdʒ/|let the gripping edge disengage from the snow|Show me when you release the edge to start the next turn.|让我看看你在什么时候松刃进入下一个弯。
edge angle|立刃角度|/ɛdʒ ˈæŋɡəl/|the angle between the base of the board and the snow|What happens to your edge angle as you flex your ankles?|脚踝弯曲时，你的立刃角度有什么变化？
sidecut|雪板侧切，板边内凹的弧线|/ˈsaɪdˌkʌt/|the inward curve along each side of a snowboard|How does the sidecut help the board turn on edge?|雪板立刃后，侧切是怎样帮助它转弯的？
skidding|横向打滑，搓雪|/ˈskɪdɪŋ/|the board sliding sideways as it moves forward|Where can you see signs of skidding in that track?|从那道板痕的哪一段能看出雪板有横向打滑？
pencil-thin track|像铅笔线一样细的板痕|/ˈpɛnsəl θɪn træk/|a very narrow line left by the edge in the snow|Try to leave a pencil-thin track through the whole carve.|试着在整个刻滑弯里都留下一道细如铅笔线的板痕。
build up|逐渐增加，累积|/bɪld ʌp/|increase gradually over time|When do you feel pressure build up under your feet?|你在什么时候感觉脚下的压力开始逐渐增大？
weight distribution|双脚之间的重心分配|/weɪt ˌdɪstrəˈbjuːʃən/|how much of your weight each foot carries|How even was your weight distribution when you landed?|你落地时，双脚承重均匀吗？
rotational alignment|身体各部位朝向协调一致|/roʊˈteɪʃənəl əˈlaɪnmənt/|how the shoulders and hips line up with the board|Watch my shoulders and hips as I demonstrate rotational alignment.|我示范身体朝向协调时，请看我的肩和髋。
counter-rotation|上下身反向扭转|/ˌkaʊntər roʊˈteɪʃən/|the upper and lower body turning in opposite directions|Did you notice any counter-rotation as I finished that turn?|刚才我出弯时，你看到上下身有反向扭转吗？
lower joints|下肢关节，指髋、膝、踝|/ˈloʊər dʒɔɪnts/|the hips, knees and ankles working together|How could you use your lower joints to soften the landing?|你可以怎样利用下肢关节来缓冲落地的冲击？
mobility|活动能力，灵活调整姿势的能力|/moʊˈbɪləti/|the ability to move freely and adjust your position|How much mobility do you have with your knees locked?|如果把膝盖绷直，你的身体还能有多灵活？
hopping through turns|在连续转弯中做小跳|/ˈhɑpɪŋ θruː tɜrnz/|making small jumps while linking turns|What are you working on when you're hopping through turns?|你在连续转弯中做小跳时，主要在练什么？
centre of mass|身体重心，质心|/ˈsɛntər əv mæs/|the point where your body weight can be thought of as concentrated|Where is your centre of mass in relation to the board right now?|此刻你的身体重心在雪板的什么位置？
`, "riding"),
  parseCards("casi", `
first-timer|第一次接触单板的学员|/ˌfɜrst ˈtaɪmər/|someone trying snowboarding for the first time|Imagine I'm a first-timer. How would you introduce the board to me?|假设我是第一次滑单板，你会怎么向我介绍雪板？
prior experience|以往的相关经验|/ˈpraɪər ɪkˈspɪriəns/|something a student has already tried or learned|Do you have any prior experience with skateboarding or surfing?|你以前玩过滑板或冲浪吗？
lesson objective|这节课要达到的具体目标|/ˈlɛsən əbˈdʒɛktɪv/|what students should be able to do by the end of a lesson|What's your lesson objective for this group of beginners?|你给这组初学者定的教学目标是什么？
neutral position|中立站姿，便于向各方向移动的姿势|/ˈnuːtrəl pəˈzɪʃən/|a balanced stance from which you can move easily|Show me your neutral position before we start sliding.|开始滑行前，先给我看看你的中立站姿。
front foot|前脚，滑行时在前面的脚|/frʌnt fʊt/|the foot closer to the leading end of the board|How would you help a student decide which foot to use as the front foot?|你会怎么帮学员判断该用哪只脚做前脚？
free foot|没扣在固定器上的脚|/friː fʊt/|the foot that is not strapped to the board|Where would you put your free foot when you glide?|单脚蹬滑后滑行时，你会把没固定的那只脚放在哪里？
ankle strap|固定器上的脚踝绑带|/ˈæŋkəl stræp/|the strap that holds the boot around the ankle|Can you point to the ankle strap on your front binding?|你能指一下前脚固定器上的脚踝绑带吗？
highback|固定器背板|/ˈhaɪˌbæk/|the upright support behind the lower leg on a binding|Can you feel the highback against the back of your boot?|你能感觉到固定器背板贴着雪靴后侧吗？
ratchet|固定器上的棘轮扣|/ˈrætʃət/|a buckle that tightens a strap one click at a time|Show your partner how to release the ratchet on this binding.|给你的搭档示范一下怎么松开这个固定器的棘轮扣。
push off|蹬地起步|/pʊʃ ɔf/|use a foot against the snow to start moving|Watch how I push off with my back foot on the flat.|看我在平地上怎么用后脚蹬地起步。
glide|借惯性滑行|/ɡlaɪd/|move smoothly without pushing again|Give the snow two little pushes, then glide towards me.|在雪地上轻轻蹬两下，然后顺势朝我滑过来。
heel drag|单脚滑行时用脚跟拖雪|/hiːl dræɡ/|using the heel of the free foot to slow a glide|Could you demonstrate a heel drag on this short, flat stretch?|你能在这小段平地上示范一下用脚跟拖雪减速吗？
with the board off|脱下雪板的状态下|/wɪð ðə bɔrd ɔf/|without either foot attached to the snowboard|Let's practise that turning movement with the board off first.|我们先脱下雪板练习这个转身动作。
stationary drill|原地练习|/ˈsteɪʃəˌnɛri drɪl/|an exercise done without travelling over the snow|What stationary drill would help a student feel the board tilt?|你会用什么原地练习让学员感受雪板的倾斜？
break it down|把动作拆开来教|/breɪk ɪt daʊn/|divide a skill into smaller, simpler steps|That turn looks complicated. Could you break it down for me?|这个弯看起来挺复杂的，你能拆开讲给我听吗？
one thing at a time|每次只讲或练一个要点|/wʌn θɪŋ æt ə taɪm/|one skill or idea before moving to another|Let's focus on one thing at a time, starting with your ankles.|我们一次只练一个要点，先从脚踝开始。
guided practice|由教练引导的练习|/ˈɡaɪdɪd ˈpræktɪs/|practice with help and direction from the instructor|What would you have the class do during guided practice?|在引导练习环节，你会让学员做什么？
mileage|反复滑行积累的练习量|/ˈmaɪlɪdʒ/|time spent repeating a skill on the snow|Would you give them more mileage on this slope before moving on?|进入下一阶段之前，你会让他们在这个坡上多滑几趟吗？
in your own words|用你自己的话|/ɪn jʊr oʊn wɜrdz/|using language you choose yourself|Can you tell me in your own words how you slowed down?|你能用自己的话说说刚才是怎么减速的吗？
build on|在已掌握的动作基础上继续教|/bɪld ɑn/|use an existing skill as the starting point for a new one|How would you build on sideslipping to introduce the pendulum?|你会怎样从推坡过渡到落叶飘的教学？
`, "teaching"),
  parseCards("casi", `
runout|坡底的缓冲滑行区|/ˈrʌnˌaʊt/|a flatter area at the end of a slope where riders can slow down|Is there enough room in the runout for a beginner to slow down?|坡底的缓冲区够初学者减速吗？
pitch|坡度，坡面的陡缓程度|/pɪtʃ/|how steep a section of a slope is|Why did you choose this pitch for their first turns?|为什么选这个坡度让他们第一次练转弯？
flat spot|雪道上的平坦地段|/flæt spɑt/|a level section of a run|Can you find a flat spot where everyone can practise skating?|你能找一块让大家练习单脚蹬滑的平地吗？
cat track|连接雪道的狭长便道|/kæt træk/|a narrow trail often used to get from one run to another|How would you keep the group together on that narrow cat track?|在那条狭窄的连接道上，你会怎么避免队伍走散？
rollover|坡面突然变陡的凸起处|/ˈroʊlˌoʊvər/|a rounded change in slope that can hide the terrain below|Can riders above the rollover see your group from there?|在那个凸坡上方滑下来的人能看见你带的队伍吗？
blind spot|视线盲区|/blaɪnd spɑt/|an area someone cannot see from a particular position|Where's your blind spot when you're on your toe edge?|你用前刃滑行时，视线盲区在哪里？
icy patch|局部结冰的雪面|/ˈaɪsi pætʃ/|a small area of hard, slippery ice|How would that icy patch affect your choice of terrain?|那块结冰的地方会怎样影响你选择教学场地？
traffic|雪道上来往的滑雪者|/ˈtræfɪk/|other people moving along or across the run|How much traffic is coming down the left side of the run?|雪道左侧滑下来的人多吗？
intersection|雪道交汇处|/ˌɪntərˈsɛkʃən/|a place where two or more trails meet|What hazards can you see near that intersection?|你能看出那个雪道交汇处附近有哪些危险吗？
uphill side|靠山上方的一侧|/ˌʌpˈhɪl saɪd/|the side nearest the top of the slope|Would the group see your feet better from the uphill side?|如果学员站在靠山上方那一侧，会不会更容易看到你的脚？
pull over|滑到边上停下|/pʊl ˈoʊvər/|move to the side of a run and stop|Let's pull over where we're visible from above.|我们找个从上方能看见的位置靠边停下。
give each other space|彼此留出滑行空间|/ɡɪv iːtʃ ˈʌðər speɪs/|leave room between riders so everyone can move freely|Give each other space to finish those wide turns.|彼此留出空间，让每个人都能把大弯滑完。
stagger the starts|让学员错开时间出发|/ˈstæɡər ðə stɑrts/|send riders off at different times|How would you stagger the starts so nobody feels rushed?|你会怎样安排大家错开出发，让人不觉得被催着走？
wait until it's clear|等前方或周围没有人再行动|/weɪt ənˈtɪl ɪts klɪr/|pause until there is no traffic in the way|Let's wait until it's clear before we cross that trail.|我们等没人经过时再横穿那条雪道。
regroup|滑完一段后重新集合|/riːˈɡruːp/|come back together as a group|Where would you like everyone to regroup after this section?|滑完这一段，你打算让大家在哪儿集合？
meeting spot|约定的集合地点|/ˈmiːtɪŋ spɑt/|a place everyone agrees to meet|Can everyone point to our meeting spot from here?|大家能从这里指出我们的集合地点吗？
head count|清点人数|/hɛd kaʊnt/|a check of how many people are present|I'll do a head count before we head over to the lift.|去坐缆车前，我会先清点一下人数。
in sight|在视线范围内|/ɪn saɪt/|close enough to be seen|Can you keep the whole class in sight from that position?|站在那个位置，你能一直看到全班学员吗？
ski patrol|雪场巡逻救援队|/skiː pəˈtroʊl/|the resort team that responds to accidents on the mountain|How would you describe our location to ski patrol?|你会怎样向雪场巡逻救援队描述我们现在的位置？
duty of care|对学员负有的照护责任|/ˈduːti əv kɛr/|the responsibility to take reasonable care of your students|What does your duty of care look like when you're teaching children?|教小朋友时，你会怎样履行对他们的照护责任？
`, "group"),
  parseCards("casi", `
what did you notice|你观察到了什么|/wʌt dɪd ju ˈnoʊtɪs/|a question asking what stood out to you|What did you notice about my back foot on that last turn?|刚才最后一个弯，你观察到我的后脚有什么动作？
at what point|在具体哪个时刻或阶段|/æt wʌt pɔɪnt/|a way to ask exactly when something happened|At what point in the turn did she start to lose her balance?|她是在弯的哪个阶段开始失去平衡的？
catch an edge|卡刃，板刃意外咬住雪面|/kætʃ ən ɛdʒ/|have an edge dig into the snow unexpectedly|What might cause a beginner to catch an edge here?|在这里，什么情况可能会导致初学者卡刃？
wash out|板刃失去抓地力而侧滑|/wɑʃ aʊt/|lose grip and slide sideways unexpectedly|Did you feel the tail wash out at the end of the turn?|你感觉到出弯时板尾向外打滑了吗？
back foot|后脚，滑行时在后面的脚|/bæk fʊt/|the foot closer to the trailing end of the board|I noticed more weight on his back foot as he picked up speed.|我注意到他加速时，更多重量落在了后脚上。
lean back|身体向板尾方向后仰|/liːn bæk/|move the upper body towards the tail of the board|Why might a nervous rider lean back when the slope gets steeper?|坡变陡时，紧张的滑手为什么可能会往板尾方向后仰？
upper body|上半身|/ˈʌpər ˈbɑdi/|the part of the body above the waist|How much is her upper body moving compared with her legs?|和双腿相比，她的上半身动作有多大？
drop your shoulder|把一侧肩膀压低|/drɑp jʊr ˈʃoʊldər/|let one shoulder move lower than the other|Do you feel yourself drop your shoulder as you turn onto your toes?|转到前刃时，你感觉到自己有一侧肩膀往下沉吗？
rush the turn|转弯太仓促，急着把弯转完|/rʌʃ ðə tɜrn/|try to finish a turn too quickly|What happens to the shape of your track when you rush the turn?|急着把弯转完时，你的板痕形状会有什么变化？
unfinished turn|没完成的弯，过早结束的弯|/ʌnˈfɪnɪʃt tɜrn/|a turn that ends before the rider reaches the intended direction|How might an unfinished turn affect the speed of the next one?|上一个弯没滑完，会怎样影响下一个弯的速度？
consistent|稳定的，前后保持一致的|/kənˈsɪstənt/|staying much the same from one attempt to the next|Your speed was consistent, even on the steeper section. How did you do that?|到了比较陡的那一段，你的速度也很稳定。你是怎么做到的？
primary cause|主要原因，首要问题|/ˈpraɪˌmɛri kɔz/|the main reason a problem occurs|What do you think is the primary cause of that skid?|你觉得刚才那次打滑的主要原因是什么？
work on|着重练习，针对性改进|/wɜrk ɑn/|practise something in order to improve it|If you had one more run with her, what would you work on first?|如果还能带她滑一趟，你会先让她练什么？
be more specific|说得再具体一点|/bi mɔr spəˈsɪfɪk/|give a more precise description or instruction|Can you be more specific about what you want his knees to do?|你能再具体说说，你想让他的膝盖做什么动作吗？
corrective feedback|帮助学员调整动作的反馈|/kəˈrɛktɪv ˈfiːdˌbæk/|advice that helps someone change a movement for the better|How would you give corrective feedback without overwhelming a beginner?|你会怎样给初学者纠正动作，又不让对方一下子接收太多信息？
simplify|降低难度，简化|/ˈsɪmpləˌfaɪ/|make a task easier to understand or do|How could you simplify that exercise for someone who keeps falling?|如果学员总是摔倒，你会怎样降低这个练习的难度？
adapt|根据情况调整|/əˈdæpt/|change something to suit a different situation|How would you adapt the lesson if half the group could already link turns?|如果一半学员已经会连弯，你会怎么调整课程？
look for|留意，重点观察|/lʊk fɔr/|watch for a particular sign or movement|What would you look for to see if that drill helped?|你会重点观察什么，来判断这个练习有没有效果？
how can you tell|你是怎么看出来的|/haʊ kən ju tɛl/|a question asking what evidence supports an observation|How can you tell that she's steering with her legs now?|你是怎么看出她现在用双腿带动转向的？
ready to move on|准备好进入下一阶段|/ˈrɛdi tə muːv ɑn/|prepared to try the next step in a lesson|What tells you this group is ready to move on to linked turns?|你根据什么判断这组学员已经可以开始练连弯了？
`, "feedback"),
];
