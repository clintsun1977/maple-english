import { parseOral } from "../../parse.js";

// 原创模拟考核。每两张卡片构成一轮问答，先听考官提问，再练习回答。
export default [
  parseOral("casi", `
find out|了解清楚|/faɪnd aʊt/|learn something by asking or checking|What would you find out before planning my first run of the day?|在安排我今天第一趟滑行之前，你会先了解什么？
last time out|上一次出来滑雪时|/læst taɪm aʊt/|on the previous trip to the hill|I'd ask what you tried last time out and how it felt.|我会问你上次滑雪试了哪些动作，感觉怎么样。
get back on a board|重新开始滑单板|/ɡɛt bæk ɑn ə bɔrd/|start snowboarding again after a break|What if I'm about to get back on a board after three years away?|假如我已经三年没滑单板了，现在准备重新开始呢？
get a feel for|找找……的感觉|/ɡɛt ə fil fɔr/|become familiar with how something feels|Let's start on flat ground so you can get a feel for the board again.|我们先在平地上找找板感。
follow-up question|追问|/ˈfɑloʊ ʌp ˈkwɛstʃən/|a question that asks for more detail about an answer|I remember doing a few turns. What's your follow-up question?|我记得以前转过几个弯。接下来你会追问什么？
string together|把几个动作连起来|/strɪŋ təˈɡɛðər/|do several movements in a row|Could you string together a few turns, or did you stop after each one?|你当时能连续转几个弯，还是每转一个弯就得停下来？
take my word for it|直接相信我的说法|/teɪk maɪ wɝd fər ɪt/|accept what I say without checking|If I say I can stop on either edge, would you take my word for it?|如果我说两条刃都能刹停，你会听我这么说就相信吗？
see for myself|亲自看看|/si fər maɪˈsɛlf/|check something through direct observation|I'd like to see for myself how you stop on each edge in the beginner area.|我想先在初学区看看你怎么分别用两条刃停下来。
put me at ease|让我放松下来|/pʊt mi ət iz/|help me feel less nervous|I get nervous when people watch me ride. How would you put me at ease?|有人看着我滑，我就紧张。你会怎么让我放松下来？
take your time|慢慢来|/teɪk jər taɪm/|go at a pace that feels comfortable|Take your time. We're just figuring out where to start today.|慢慢来。我们只是想看看今天从哪儿开始练合适。
get out of|从……中收获|/ɡɛt aʊt əv/|gain something from an experience|How would you ask what I want to get out of this lesson?|你会怎么问我想从这堂课里收获什么？
by the end of|到……结束时|/baɪ ði ɛnd əv/|no later than the time something finishes|What would you love to be able to do by the end of our lesson?|到这堂课结束时，你最想学会什么？
keep up with|跟上……的速度|/kip ʌp wɪð/|move at the same pace as someone else|I'd like to keep up with my friends. How would you narrow that down?|我想跟上朋友们。你会怎么把这个目标问得更具体些？
fall behind|落在后面|/fɔl bɪˈhaɪnd/|start to lag behind other riders|Where do you tend to fall behind, on the flats or in the turns?|你一般在哪儿容易掉队，平地上还是转弯时？
lose my nerve|突然没了胆量|/luz maɪ nɝv/|suddenly feel too afraid to continue|I lose my nerve on toe turns. How would you explore that?|我一转脚尖弯就发怵。你会怎么进一步了解？
right before|就在……之前|/raɪt bɪˈfɔr/|immediately before something happens|What goes through your mind right before you move onto your toe edge?|就在你要换到脚尖刃之前，脑子里在想什么？
out of control|失去控制|/aʊt əv kənˈtroʊl/|unable to manage speed or direction|I'm afraid I'll get out of control. What could we aim for today?|我担心自己会失控。今天我们可以定个什么目标？
at your own pace|按照自己的节奏|/ət jər oʊn peɪs/|at a speed that you choose for yourself|Let's aim for a smooth stop on your toe edge at your own pace.|我们就按你的节奏，先争取用脚尖刃平稳停住。
on the same page|对计划的理解一致|/ɑn ðə seɪm peɪdʒ/|in agreement about what to do|How would you check that we're on the same page before we start?|开始前，你会怎么确认我们对计划的理解一致？
sound good to you|你觉得这样行吗|/saʊnd ɡʊd tə ju/|ask whether someone is happy with a plan|We'll revisit stopping first and see how you feel. Does that sound good to you?|咱们先复习刹停，看看你的感觉。你觉得这样行吗？
`, "intake"),
  parseOral("casi", `
heelside sideslip|脚跟刃横滑降|/ˈhilsaɪd ˈsaɪdslɪp/|sliding downhill on the heel edge with the board across the hill|How would you describe a heelside sideslip to a first-time rider?|你会怎么向第一次滑单板的学员解释脚跟刃横滑降？
across the hill|横在坡面上|/əˈkrɔs ðə hɪl/|from one side of the slope toward the other|You slide down on your heel edge with the board across the hill.|你用脚跟刃往下滑，板子一直横在坡面上。
point of the exercise|练习的目的|/pɔɪnt əv ði ˈɛksərsaɪz/|the reason for doing a particular activity|What's the point of the exercise if I can already glide straight?|我已经能直滑了，为什么还要练这个？
slow down|减速|/sloʊ daʊn/|reduce your speed|You'll learn to slow down and stop with both feet strapped in.|你会学会在双脚都固定的情况下减速和停住。
pick a spot|选一块地方|/pɪk ə spɑt/|choose a place for an activity|If you could pick a spot for this exercise, where would you take me?|如果让你选地方练这个动作，你会带我去哪儿？
open stretch|一段开阔地带|/ˈoʊpən strɛtʃ/|a clear area with room to move|I'd choose a quiet, open stretch of beginner slope with room to stop.|我会选一段人少、开阔而且有足够空间停下来的初学坡。
facing downhill|面朝坡下|/ˈfeɪsɪŋ ˌdaʊnˈhɪl/|looking toward the bottom of the slope|I'm facing downhill on my heel edge. How should my feet feel?|现在我用脚跟刃面朝坡下站好了。双脚应该是什么感觉？
equally|均匀地|/ˈikwəli/|in the same amount on each side|You should feel your weight resting equally on both heels.|你应该感觉到两边脚跟承受的重量一样。
get moving|开始滑动|/ɡɛt ˈmuvɪŋ/|begin to move from a stop|What small movement helps me get moving on my heel edge?|做哪个小动作能让我用脚跟刃开始滑起来？
relax your ankles|放松脚踝|/rɪˈlæks jər ˈæŋkəlz/|release some tension around the ankles|Relax your ankles just enough to let the board start to slide.|稍微放松脚踝，让板子刚好能开始往下滑。
bring the board to a stop|把雪板停住|/brɪŋ ðə bɔrd tə ə stɑp/|make the board stop moving|How would you bring the board to a stop on your heel edge?|你会怎么用脚跟刃把板子停下来？
lift your toes|抬起脚尖|/lɪft jər toʊz/|draw the front of your feet upward|Bend your knees a little and gently lift your toes inside your boots.|膝盖稍微弯一点，在雪鞋里轻轻抬起脚尖。
draw my eye to|引导我注意看|/drɔ maɪ aɪ tə/|direct my attention to a visible detail|What would you draw my eye to during your demonstration?|你做示范时，会让我特别注意看哪里？
watch how little|注意看……的幅度有多小|/wɑtʃ haʊ ˈlɪtəl/|notice the small amount of movement involved|Watch how little my toe edge rises as I slow down.|看看我减速时，脚尖刃其实只抬起来一点点。
drift to the left|往左偏|/drɪft tə ðə lɛft/|gradually slide toward the left without meaning to|I keep starting to drift to the left. What would you check first?|我每次滑着滑着就往左偏。你会先看什么？
heavier|受力更大的|/ˈhɛviər/|bearing more of the rider's weight|I'd check your stance and ask if your left heel feels heavier than your right.|我会看你的站姿，问你左脚跟是不是比右脚跟受力更大。
jerky|一顿一顿的|/ˈdʒɝki/|moving in sudden, uneven bursts|My stops feel jerky. Could you give me a smoother way to stop?|我每次刹停都一顿一顿的。能教我怎么停得顺一点吗？
little by little|一点一点地|/ˈlɪtəl baɪ ˈlɪtəl/|in small, gradual changes|Try lifting your toes little by little as you slow down.|减速时试着一点一点地抬起脚尖。
under control|在掌控中|/ˈʌndər kənˈtroʊl/|moving at a speed and in a direction you can manage|What would tell you I've got my sideslip under control?|看到什么表现，你会觉得我已经能控制横滑降了？
on purpose|有意识地；有意地|/ɑn ˈpɝpəs/|by choice, rather than by chance|You can start and stop on purpose several times without drifting to either side.|你能连续几次自主起滑和停住，板子也不往两边偏。
`, "sideslip"),
  parseOral("casi", `
move on to|接着练……|/muv ɑn tu/|begin working on the next skill|Your students can sideslip and stop. What would you move on to next?|学员已经会横滑降和刹停了。你接下来会教什么？
from side to side|从一侧滑向另一侧|/frəm saɪd tə saɪd/|alternately toward the left and the right|I'd introduce the pendulum so they can move from side to side on one edge.|我会教落叶飘，让他们用同一条刃左右移动。
in plain English|用大白话|/ɪn pleɪn ˈɪŋɡlɪʃ/|using simple words without technical terms|How would you describe the path of a pendulum in plain English?|你会怎么用大白话描述落叶飘的滑行路线？
diagonally|斜着；沿斜线|/daɪˈæɡənəli/|at an angle across and down the slope|We'll slide diagonally to the left, then come back the other way.|我们先斜着往左下方滑，再往另一边滑回来。
map it out|画出路线|/mæp ɪt aʊt/|show a plan or route in a drawing|Could you map it out for someone who's never seen a pendulum?|要是有人从没见过落叶飘，你能给他画出路线吗？
zigzag|之字形路线|/ˈzɪɡzæɡ/|a line that changes direction from side to side|Sure. I'd draw a zigzag in the snow and mark where we change direction.|可以。我会在雪地上画一条之字线，标出换方向的位置。
boundary|范围边界|/ˈbaʊndəri/|a limit that defines the practice area|What boundary would you give the group for this drill?|练这个动作时，你会给大家划定什么范围？
between the markers|在标志物之间|/bɪˈtwin ðə ˈmɑrkərz/|inside the space marked out on the snow|Stay between the markers and stop well before you reach either side.|在两侧标志物之间练，离两边都还远的时候就要停住。
set off|出发；起滑|/sɛt ɔf/|begin moving after waiting|I'm the next rider. What should I check before I set off?|轮到我滑了。起滑前我应该先看什么？
clear path|没有障碍的路线|/klɪr pæθ/|a route free of people and obstacles|Check uphill and make sure you have a clear path across the practice area.|看看坡上来人没有，确认练习区里横移的路线畅通。
head left|往左滑|/hɛd lɛft/|begin travelling toward the left|I'm on my heel edge. What do I do with my feet to head left?|现在我用的是脚跟刃。想往左滑，双脚应该怎么做？
a little more weight|稍微多一点的重量|/ə ˈlɪtəl mɔr weɪt/|a small increase in pressure on one foot|Put a little more weight on your left foot and gently lower your left toes.|左脚稍微多压一点，再轻轻把左脚脚尖放低一点。
come back to the middle|回到居中位置|/kʌm bæk tə ðə ˈmɪdəl/|return to a balanced position between the feet|What happens when I come back to the middle on my heel edge?|我在脚跟刃上把重心移回中间时，会发生什么？
even out|使均衡|/ˈivən aʊt/|make the pressure on both feet equal again|As you even out the pressure, the board should go back to a straight sideslip.|等两脚受力一样了，板子应该就会恢复直线横滑降。
switch directions|改变滑行方向|/swɪtʃ dəˈrɛkʃənz/|start moving the other way|Do I need to change edges to switch directions in a pendulum?|做落叶飘时，往另一边滑需要换刃吗？
stay on the same edge|保持用同一条刃|/steɪ ɑn ðə seɪm ɛdʒ/|keep using one edge throughout the movement|No, stay on the same edge. This time let your right foot lead.|不用，继续用同一条刃。这次让右脚带着走。
favour one side|偏爱往某一侧滑|/ˈfeɪvər wʌn saɪd/|rely more on one direction than the other|What would you do if I seemed to favour one side?|如果你发现我明显更爱往一边滑，你会怎么做？
less familiar|不太熟悉的|/lɛs fəˈmɪljər/|something you have had less practice with|I'd let you practise a few short slides in the less familiar direction.|我会让你朝不太熟悉的方向多练几次短距离滑行。
link them up|把它们连起来|/lɪŋk ðɛm ʌp/|join separate movements into a sequence|I can slide each way now. How would you ask me to link them up?|左右两边我都能滑了。你会怎么让我把动作连起来？
back and forth|来回地|/bæk ən fɔrθ/|repeatedly in one direction and then the other|Try sliding back and forth twice, then finish with a gentle stop.|试着左右来回滑两次，最后平稳停住。
`, "pendulum"),
  parseOral("casi", `
focus on|把注意力放在……上|/ˈfoʊkəs ɑn/|give one detail most of your attention|Watch this rider link six turns. What will you focus on first?|看这名学员连转六个弯。你会先关注什么？
big picture|整体表现|/bɪɡ ˈpɪktʃər/|the general pattern before looking at details|I'd start with the big picture and see how their speed changes down the run.|我会先看整体表现，观察这名学员一路滑下来速度有什么变化。
halfway down|滑到半坡时|/ˌhæfˈweɪ daʊn/|at the middle of the way down a slope|How does the rider's speed halfway down compare with the start?|这名学员滑到半坡时的速度跟刚开始相比怎么样？
gain speed|速度加快|/ɡeɪn spid/|begin to move faster|They start to gain speed after the second toe turn.|从第二个脚尖弯结束后，学员开始加速了。
pattern|反复出现的规律|/ˈpætərn/|something that happens in a similar way several times|Is there a pattern to the way the rider finishes each turn?|学员每个弯的收弯方式有什么规律吗？
cut short|提前结束|/kʌt ʃɔrt/|end something before it is complete|The heel turns look round, but the toe turns get cut short.|脚跟弯很圆，脚尖弯却总是没转完就结束了。
evidence|观察依据|/ˈɛvədəns/|something you see or hear that supports a conclusion|What evidence do you have that the toe turns are shorter?|你根据什么判断脚尖弯要短一些？
still pointing|仍然朝向|/stɪl ˈpɔɪntɪŋ/|continuing to face a particular direction|The nose is still pointing well downhill when the rider leaves the toe edge.|学员离开脚尖刃时，板头还明显朝着坡下。
rule out|排除可能的因素|/rul aʊt/|check that something is not the cause|How would you rule out the terrain as a factor?|你会怎么排除地形造成的影响？
uniform slope|坡度均匀的坡面|/ˈjunəˌfɔrm sloʊp/|a slope with a similar pitch throughout|I'd watch another set of turns on a more uniform slope.|我会换一块坡度更均匀的地方，再看学员滑一组弯。
in a hurry|急着做某事|/ɪn ə ˈhɝi/|trying to do something very quickly|The rider looks in a hurry to change edges. What would you ask them?|学员看起来急着换刃。你会问学员什么？
what do you feel|你能感觉到什么|/wʌt də ju fil/|ask someone to describe a physical sensation|What do you feel under your feet just before you finish a toe turn?|快要完成脚尖弯时，你脚底有什么感觉？
slipping away|正在滑脱；快要抓不住了|/ˈslɪpɪŋ əˈweɪ/|sliding away as contact or grip decreases|The rider says the edge feels like it's slipping away. What would you watch next?|学员说感觉板刃快抓不住雪了。你接下来会观察什么？
straighten up|直起身体|/ˈstreɪtən ʌp/|rise from a bent position|I'd watch their knees to see when they start to straighten up.|我会观察学员的膝盖，看学员什么时候开始站直。
jump to conclusions|过早下结论|/dʒʌmp tə kənˈkluʒənz/|decide something before you have enough evidence|If we don't want to jump to conclusions, how would you describe that last turn?|你会怎么描述刚才那个弯，同时避免过早下结论？
just as|正当……的时候|/dʒʌst æz/|at the very moment that something happens|I saw your legs straighten just as the board started to slide sideways.|我看到板子刚开始侧滑时，你的双腿就伸直了。
one adjustment|一项调整|/wʌn əˈdʒʌstmənt/|a single change to try|What's one adjustment you'd ask the rider to try on the next run?|下一趟，你会让学员试着做哪一项调整？
a little longer|再多保持一会儿|/ə ˈlɪtəl ˈlɔŋɡər/|for a short extra amount of time|Try keeping your knees bent a little longer as you finish the toe turn.|脚尖弯收弯时，试着让膝盖再多弯一会儿。
make a difference|起作用；带来变化|/meɪk ə ˈdɪfərəns/|have a noticeable effect on the result|How will you know if that change can make a difference?|你怎么判断这项调整能不能起作用？
match up|相互吻合|/mætʃ ʌp/|be similar in size, shape or timing|I'll see if the turn shapes match up and the speed stays steady.|我会看两侧弯形是否更接近，速度能不能保持稳定。
`, "linked"),
  parseOral("casi", `
didn't quite get it|没太听懂；没太明白|/ˈdɪdənt kwaɪt ɡɛt ɪt/|did not fully understand an explanation|Your student says they didn't quite get it. What's your first question?|学员说刚才没太听懂。你会先问什么？
which part|哪一部分|/wɪtʃ pɑrt/|ask someone to identify a specific step|Which part felt confusing, starting the turn or finishing it?|你觉得哪一部分不太明白，是入弯还是收弯？
rephrase|换个说法|/riˈfreɪz/|express the same idea in different words|I don't understand what you mean by finishing a turn. Could you rephrase that?|我听不懂你说的收弯是什么意思。能换个说法吗？
come all the way around|把弯转完整|/kʌm ɔl ðə weɪ əˈraʊnd/|complete the curved path of a turn|Let the board come all the way around until it's pointing across the hill.|让板子继续转，直到板头横过来，朝向雪道一侧。
picture it|在脑海里想象出来|/ˈpɪktʃər ɪt/|form an image of the movement in your mind|I still can't picture it. Could you show me another way?|我还是想象不出来。能换种方式给我看看吗？
trace a line|描出一条线|/treɪs ə laɪn/|draw a path with your finger or another object|Sure. Let me trace a line in the snow with my glove.|当然。我用手套在雪上给你画条线。
aim for|朝……瞄准；以……为目标|/eɪm fɔr/|choose something as a target|What shape should I aim for when I draw my turn?|如果让我把这个弯画出来，我应该画成什么形状？
half circle|半圆|/hæf ˈsɝkəl/|one half of a round shape|Try drawing a half circle with a nice round bottom.|试着画个半圆，把下面这段弧线画得圆润些。
put that into words|把它说清楚|/pʊt ðæt ˈɪntu wɝdz/|explain an idea aloud|How would you help me put that into words before I ride?|在我开滑前，你会怎么引导我把刚才画的意思说出来？
walk me through|一步一步讲给我听|/wɔk mi θru/|explain a sequence one step at a time|Could you walk me through your drawing and tell me where the turn ends?|你能顺着图给我讲一遍，告诉我这个弯在哪里结束吗？
on paper|在纸面上；理论上|/ɑn ˈpeɪpər/|in theory before trying something in practice|I get it on paper, but I still rush. How would you change the task?|道理我懂了，可滑起来还是着急。你会怎么调整练习？
single turn|单个转弯|/ˈsɪŋɡəl tɝn/|one turn practised separately|Let's try a single turn with a stop at the end.|我们先只转一个弯，转完就停住。
not quite there yet|还差一点|/nɑt kwaɪt ðɛr jɛt/|close to the goal but still needing some practice|My turn is rounder but not quite there yet. What would you say to me?|我这个弯圆了一些，但还差一点。你会怎么跟我说？
notice the difference|察觉到变化|/ˈnoʊtɪs ðə ˈdɪfərəns/|recognize what has changed|That was your roundest turn so far. Did you notice the difference in speed?|这是你到目前为止转得最圆的一个弯。你感觉到速度的变化了吗？
get discouraged|感到灰心|/ɡɛt dɪsˈkɝɪdʒd/|lose confidence after struggling with a task|What if I get discouraged after the next few tries?|要是接下来几次都没滑好，我开始灰心了呢？
take a breather|短暂休息一下|/teɪk ə ˈbriðər/|pause briefly to rest and reset|Let's take a breather. Which turn felt the easiest to you?|咱们先歇一会儿。刚才哪个弯你觉得最轻松？
go back to|回头再练|/ɡoʊ bæk tu/|return to an earlier activity|How would you decide whether to go back to an easier exercise?|你会怎么决定要不要回头再练个简单点的动作？
give you a choice|给你选择的机会|/ɡɪv ju ə tʃɔɪs/|let you decide between different options|If stopping still feels hard, we'd step back. Otherwise, I'd give you a choice of two drills.|如果停下来还觉得吃力，就退回去练简单的。否则，我会让你从两个练习里选一个。
options|可选方案|/ˈɑpʃənz/|different things a person can choose to do|What are my options if I'm ready to try again?|如果我准备好再试一次了，有哪些练习可以选？
put two turns together|把两个弯连起来|/pʊt tu tɝnz təˈɡɛðər/|link one turn directly into another|We could repeat that single turn or put two turns together. Which sounds better?|我们可以再练一次单个弯，也可以把两个弯连起来。你更想试哪个？
`, "reteach"),
];
