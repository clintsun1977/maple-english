import { parseCards } from "../../parse.js";

// 枪牌安全课考场会话练习。例句为原创模拟对话，不是官方考题或操作指引。
export default [
  parseCards("firearms", `
walk me through|给我逐步讲讲|/wɔk miː θruː/|explain something to me one step at a time|Can you walk me through your safety check?|能给我逐步讲讲你的安全检查过程吗？
point out|指出；指给我看|/pɔɪnt aʊt/|draw attention to a specific thing|Could you point out the trigger guard on this diagram?|你能在图上指出扳机护圈吗？
show me|给我看看；演示给我看|/ʃoʊ miː/|let me see something for myself|Show me which direction you consider safe in this room.|请指给我看，你认为这个房间里哪个方向安全？
out loud|出声地；说出来|/aʊt laʊd/|in a voice that others can hear|Please say what you're checking out loud so I can follow along.|请把你正在检查的内容说出来，让我能跟上。
without touching|在不触碰的情况下|/wɪˈðaʊt ˈtʌtʃɪŋ/|while keeping your hands off something|Without touching the firearm, can you tell me what type it is?|不碰这支枪，你能说出它是什么类型吗？
demonstrate|实际演示|/ˈdɛmənˌstreɪt/|show how something is done|Could you demonstrate that with the training aid?|能用教具把刚才说的演示一下吗？
identify|辨认；说出名称|/aɪˈdɛntəˌfaɪ/|recognize something and name it|Can you identify the type of action in this photo?|你能辨认出照片中是哪种枪机机构吗？
in your own words|用你自己的话|/ɪn jʊr oʊn wɝdz/|using your own way of explaining something|In your own words, what does safe handling mean?|用你自己的话说说，什么叫安全持握和操作？
take a closer look|再仔细看看|/teɪk ə ˈkloʊsər lʊk/|examine something more carefully|Take a closer look at the markings in the photo.|再仔细看看照片里的标记。
tell the difference|分辨出区别|/tɛl ðə ˈdɪfərəns/|recognize how two things differ|How can you tell the difference between these two cases?|你怎么分辨这两个枪箱？
set aside|暂时放到一边|/sɛt əˈsaɪd/|put something to one side for now|Please set aside the cards you've already matched.|请把已经配好的卡片先放到一边。
match up|配对；对应起来|/mætʃ ʌp/|put things that belong together in pairs|Can you match up these labels with the parts on the poster?|你能把这些标签和海报上的部件一一对应起来吗？
leave it as it is|保持原样；先别动|/liːv ɪt æz ɪt ɪz/|keep something in its current state|Leave it as it is for now and tell me what you notice.|先别动它，告诉我你注意到了什么。
wait for my signal|等我发出示意|/weɪt fər maɪ ˈsɪɡnəl/|do nothing until I give a sign|Wait for my signal before you start the demonstration.|等我示意后你再开始演示。
step back|往后退|/stɛp bæk/|move away by taking a step backwards|Please step back from the bench for a moment.|请暂时从操作台旁往后退一步。
hold on|等一下；先暂停|/hoʊld ɑn/|stop briefly and wait|Hold on, I haven't finished explaining the scenario.|等一下，这个情境我还没讲完。
start over|从头再来|/stɑrt ˈoʊvər/|begin again from the start|Could you start over and name each part as you go?|你能从头再来一遍，边演示边说出每个部件的名称吗？
go over|再过一遍；复述|/ɡoʊ ˈoʊvər/|review or explain something again|Let's go over your answer about ammunition storage.|我们再过一遍你刚才关于弹药存放的回答。
switch places|交换位置|/swɪtʃ ˈpleɪsɪz/|move to each other's positions|Let's switch places so you can see the whole display.|咱俩换个位置，这样你能看清整个展示区。
move on to|转到下一项|/muːv ɑn tuː/|go to the next subject or activity|Are you ready to move on to the transport scenario?|准备好进入运输情境题了吗？
`, "instructions"),

  parseCards("firearms", `
dummy round|教练弹；练习用假弹|/ˈdʌmi raʊnd/|a practice round that cannot fire|Which item on the training board is labelled as a dummy round?|教具板上哪一件标着“教练弹”？
live ammunition|实弹|/laɪv ˌæmjəˈnɪʃən/|ammunition capable of being fired|What would you do if you found live ammunition in the classroom?|如果在教室里发现实弹，你会怎么办？
markings|铭文；刻印的标记|/ˈmɑrkɪŋz/|letters, numbers or symbols on an object|What do the markings on this barrel tell you?|这根枪管上的标记说明了什么？
bolt|枪栓；枪机的闭锁部件|/boʊlt/|the part that closes the rear of the chamber on many firearms|Can you see the bolt in this picture, or is it hidden?|这张图里能看见枪栓吗，还是它被挡住了？
bore|枪膛；枪管内孔|/bɔr/|the inside of the barrel|Which diagram shows an obstruction in the bore?|哪张图显示枪管内孔有堵塞物？
receiver|机匣|/rɪˈsiːvər/|the main body that houses the action of a firearm|Is the arrow pointing to the receiver or the stock?|箭头指的是机匣还是枪托？
cylinder|左轮手枪的转轮弹巢|/ˈsɪləndər/|the rotating part of a revolver that contains the chambers|How many chambers can you see in the cylinder on this model?|这个模型的转轮弹巢上能看到几个弹膛？
slide|手枪套筒|/slaɪd/|the moving upper part of many pistols|On this drawing, which part is called the slide?|在这张图上，哪个部件叫套筒？
hinge|铰链；铰接处|/hɪndʒ/|a joint that lets two parts swing relative to each other|Can you point to the hinge on this break-action shotgun?|你能指出这支折开式霰弹枪的铰接处吗？
lever|杠杆；操作杆|/ˈlɛvər/|a bar that pivots to move a mechanism|What do you call the curved lever in this picture?|图里这根弯曲的操作杆叫什么？
pump action|泵动式枪机机构|/pʌmp ˈækʃən/|an action with a sliding fore-end|Which of these shotguns has a pump action?|这几支霰弹枪中，哪支是泵动式的？
semi-automatic|半自动的|/ˌsɛmi ˌɔtəˈmætɪk/|designed to reload automatically after firing a single shot|What does semi-automatic mean in this description?|这段描述里的“半自动”是什么意思？
detachable|可拆卸的|/dɪˈtætʃəbəl/|designed to be removed as a separate piece|Is the magazine on this model fixed or detachable?|这个型号的弹匣是固定的还是可拆卸的？
gauge|霰弹枪的口径规格|/ɡeɪdʒ/|a way of expressing the bore size of a shotgun|What gauge is shown on this box of shotgun shells?|这盒霰弹枪弹上标的口径规格是多少？
shell|霰弹枪弹|/ʃɛl/|a cartridge for a shotgun|Which label belongs to the shotgun shell?|哪个标签对应这发霰弹枪弹？
casing|弹壳|/ˈkeɪsɪŋ/|the outer container of a cartridge|Where's the casing in this drawing of a cartridge?|这张枪弹结构图里，弹壳在哪儿？
spent|已击发的；用过的|/spɛnt/|already fired or used up|What tells you this is a spent casing?|你从哪里看出这是个已经击发过的弹壳？
loaded|已装弹的|/ˈloʊdɪd/|containing ammunition|Can you tell from this photo alone whether the firearm is loaded?|光看这张照片，能确定这支枪有没有装弹吗？
partway open|部分打开的；半开的|/ˌpɑrtˈweɪ ˈoʊpən/|open only to some extent|Would you say the action is fully open or partway open?|你觉得枪机是完全打开的，还是只打开了一部分？
engaged|已接合的；处于启用状态的|/ɪnˈɡeɪdʒd/|in the position where a mechanism is in use|Does this indicator show that the safety is engaged?|这个指示标记表示保险已开启吗？
`, "identify"),

  parseCards("firearms", `
muzzle control|枪口方向控制|/ˈmʌzəl kənˈtroʊl/|keeping track of where the muzzle is pointing|What concerns you about muzzle control in this scene?|这个场景里的枪口方向控制有什么让你担心的地方？
at all times|始终；全程|/æt ɔl taɪmz/|throughout the entire activity|What should you be aware of at all times during the demonstration?|演示过程中，你应该始终留意什么？
stay clear of|避开；与……保持距离|/steɪ klɪr əv/|keep a safe distance from something|Please stay clear of the marked area until I call you over.|在我叫你过来之前，请别靠近划线区域。
assume|想当然地认为|/əˈsuːm/|accept something as true without checking|Why would it be risky to assume the case is empty?|想当然地认为箱子是空的，为什么会有风险？
verify|核实；确认|/ˈvɛrəˌfaɪ/|check that something is true|What would you want to verify before accepting that statement?|在相信那个说法之前，你想先核实什么？
finger placement|手指所放的位置|/ˈfɪŋɡər ˈpleɪsmənt/|where a person's fingers are resting|What do you notice about the person's finger placement in this photo?|照片里这个人手指放的位置有什么值得注意的地方？
obstruction|堵塞物；障碍物|/əbˈstrʌkʃən/|something blocking a passage|Why would an obstruction in the barrel concern you?|枪管里有堵塞物，为什么值得警惕？
visible|看得见的|/ˈvɪzəbəl/|able to be seen|Is the entire chamber visible from this angle?|从这个角度能看见整个弹膛吗？
overlook|忽略；漏掉|/ˌoʊvərˈlʊk/|fail to notice something|What hazard might someone overlook in the background?|背景里有什么隐患容易被忽略？
bystander|旁观者；在场的其他人|/ˈbaɪˌstændər/|someone nearby who is not taking part|How would your answer change if a bystander walked into the room?|如果有个旁观者走进房间，你的回答会怎么变？
firing line|射击线|/ˈfaɪrɪŋ laɪn/|the line that marks the shooting positions at a range|Which person in the diagram is beyond the firing line?|图上哪个人越过了射击线？
downrange|朝靶区方向；在靶区一侧|/ˌdaʊnˈreɪndʒ/|towards the targets or in the area ahead of the firing line|What would you say if you saw someone downrange?|如果你看见有人在靶区那边，你会怎么喊？
backstop|挡弹设施；挡弹土堤|/ˈbækˌstɑp/|a barrier behind a target intended to stop projectiles|What is the purpose of the backstop behind those targets?|那些靶子后面的挡弹设施有什么作用？
beyond the target|在目标后方更远处|/biˈɑnd ðə ˈtɑrɡət/|farther away than the target|What can you see beyond the target in the second picture?|在第二张图里，目标后方更远处能看到什么？
ricochet|跳弹；弹体反弹|/ˈrɪkəˌʃeɪ/|a projectile bouncing off a surface|Which surface in this scene poses a risk of a ricochet?|这个场景里，哪一处表面有造成跳弹的风险？
malfunction|故障；运作异常|/mælˈfʌŋkʃən/|a failure to work properly|Who would you alert if you suspected a malfunction?|如果怀疑发生故障，你会提醒谁？
hangfire|迟发火；延迟击发|/ˈhæŋˌfaɪər/|a delay before a cartridge fires|How does a hangfire differ from a misfire?|迟发火和哑火有什么区别？
call a halt|叫停；要求暂停|/kɔl ə hɔlt/|tell everyone to stop an activity|What would make you call a halt to this exercise?|什么情况会让你叫停这次练习？
speak up|主动出声提醒；说出来|/spiːk ʌp/|voice a concern instead of remaining silent|Would you speak up if the instructor missed a hazard?|如果教员漏看了一个隐患，你会出声提醒吗？
near miss|险些酿成事故的情况|/nɪr mɪs/|an incident that almost caused harm|How would you describe this near miss to the range officer?|你会怎么向靶场安全员描述这次险情？
`, "safety"),

  parseCards("firearms", `
unattended|无人看管的|/ˌʌnəˈtɛndɪd/|left with nobody there to watch it|Would you consider the vehicle unattended if the driver went into the store?|司机进店了，你觉得这辆车算无人看管吗？
out of sight|在看不见的地方|/aʊt əv saɪt/|where someone cannot see it|Is the case completely out of sight from the sidewalk?|从人行道上看，那个箱子是完全看不见的吗？
locked compartment|上了锁的储物格|/lɑkt kəmˈpɑrtmənt/|an enclosed storage space secured with a lock|Which part of this vehicle is the locked compartment you mentioned?|你刚才说的那个上锁的储物格在车上哪个位置？
readily accessible|很容易拿到的|/ˈrɛdəli əkˈsɛsəbəl/|easy to reach or get to|Would the ammunition be readily accessible to a child here?|弹药放在这里，孩子是不是很容易就能拿到？
what if|要是……会怎样|/wʌt ɪf/|used to introduce a different possibility|What if there's no trunk in this vehicle?|要是这辆车没有后备箱呢？
hard case|硬质携行箱|/hɑrd keɪs/|a carrying case with a rigid outer shell|What did you notice about the lock on the hard case?|你注意到那个硬质枪箱的锁有什么情况吗？
opaque|不透明的|/oʊˈpeɪk/|impossible to see through|Which of these containers is opaque?|这几个容器里，哪个是不透明的？
secure locking device|牢靠的锁定装置|/səˈkjʊr ˈlɑkɪŋ dɪˌvaɪs/|a device that firmly locks something in place|Could you give me an example of a secure locking device?|能给我举一个牢靠的锁定装置的例子吗？
padlock|挂锁|/ˈpædˌlɑk/|a removable lock with a curved metal bar|Is the padlock on the case open or closed in this picture?|图中箱子上的挂锁是开着的还是锁着的？
gun safe|枪支保险柜|/ɡʌn seɪf/|a secure cabinet designed for storing firearms|Who else has a key to the gun safe in this scenario?|在这个情境里，还有谁有枪支保险柜的钥匙？
combination|密码锁的数字组合|/ˌkɑmbəˈneɪʃən/|a sequence of numbers that opens a lock|Suppose a visitor knows the combination to the safe. What concerns you?|假设有位访客知道保险柜密码，你有什么顾虑？
unauthorized access|未经许可接触或取用|/ʌnˈɔθəˌraɪzd ˈæksɛs/|getting to something without permission|Where do you see a risk of unauthorized access in this room?|你看这个房间里，哪里有被人擅自取用的风险？
within reach|伸手就能够到|/wɪˈðɪn riːtʃ/|close enough to touch or pick up|Which items on this shelf are within reach of a small child?|架子上的哪些东西是小孩子伸手就能够到的？
separately|分开地；单独地|/ˈsɛpərətli/|apart from other things|When you say they're stored separately, which two items do you mean?|你说它们是分开存放的，具体指哪两样东西？
on display|陈列着；展示中|/ɑn dɪˈspleɪ/|placed where people can see it|Does your answer change if the rifle is on display at home?|如果这支步枪是陈列在家里的，你的回答会变吗？
in transit|在运输途中|/ɪn ˈtrænzɪt/|being moved from one place to another|In the second example, is the firearm in storage or in transit?|第二个例子里，这支枪处于存放状态还是在运输途中？
destination|目的地|/ˌdɛstəˈneɪʃən/|the place someone is travelling to|What's the driver's destination in this scenario?|这个情境里，司机要去哪儿？
authorization|许可；授权|/ˌɔθərəˈzeɪʃən/|official permission to do something|Who could you ask whether you need authorization for that trip?|你可以向谁咨询这趟行程是否需要获得许可？
signs of tampering|被人动过手脚的痕迹|/saɪnz əv ˈtæmpərɪŋ/|clues that someone has interfered with something|Do you see any signs of tampering around the lock?|你能看出锁的周围有没有被人动过手脚的痕迹吗？
report a theft|报告失窃；报案|/rɪˈpɔrt ə θɛft/|tell the authorities that something has been stolen|What details would you give the police to report a theft?|如果要向警方报失窃案，你会提供哪些细节？
`, "situations"),

  parseCards("firearms", `
could you repeat|能否请您重复……|/kʊd juː rɪˈpiːt/|a polite way to ask to hear something again|Could you repeat the part about the chamber, please?|关于弹膛的那部分，您能再说一遍吗？
do you mean|您指的是……吗|/duː juː miːn/|used to check what someone is referring to|Do you mean the rifle on the left or the one closest to me?|您指的是左边那支步枪，还是离我最近的那支？
just to confirm|我再确认一下|/dʒʌst tə kənˈfɝm/|used before checking that you understood correctly|Just to confirm, you want me to describe the problem out loud?|我再确认一下，您是要我把发现的问题说出来吗？
I didn't catch|我没听清……|/aɪ ˈdɪdənt kætʃ/|I missed part of what you said|I didn't catch what you said after the word muzzle.|您说到枪口之后的那部分我没听清。
should I|我需要……吗；我该……吗|/ʃʊd aɪ/|used to ask what someone expects you to do|Should I name the parts or explain what they do as well?|我只需要说出部件名称，还是也要解释它们的作用？
a little slower|再慢一点|/ə ˈlɪtəl ˈsloʊər/|at a slightly lower speed|Could you say those two safety commands a little slower?|那两句安全口令，您能说慢一点吗？
put that another way|换个说法|/pʊt ðæt əˈnʌðər weɪ/|express the same idea using different words|Could you put that another way? I'm not sure what you mean by action.|您能换个说法吗？我不太明白这里说的 action 是什么意思。
which one|具体是哪一个|/wɪtʃ wʌn/|used when asking someone to choose or specify an item|There are two diagrams here. Which one should I use?|这里有两张图，我应该用哪一张？
are you referring to|您说的是……吗|/ɑr juː rɪˈfɝɪŋ tuː/|used to ask exactly what someone is talking about|Are you referring to the markings on the barrel or on the box?|您说的是枪管上的标记，还是盒子上的标记？
if I understand correctly|如果我理解得对|/ɪf aɪ ˌʌndərˈstænd kəˈrɛktli/|used before restating what you think you heard|If I understand correctly, the driver has already left the vehicle.|如果我理解得对，司机已经离开车辆了。
as far as I can tell|就我目前能判断的情况看|/æz fɑr æz aɪ kæn tɛl/|based on the limited information I have|As far as I can tell, the case is closed, but I can't see the lock.|就我能判断的情况看，箱子合上了，但我看不到锁。
I can't tell|我判断不出来|/aɪ kænt tɛl/|I do not have enough information to be sure|I can't tell from this angle whether the chamber is empty.|从这个角度，我没法判断弹膛是不是空的。
I'd need to know|我还得先知道……|/aɪd niːd tə noʊ/|I would need more information before answering|I'd need to know who has access to that cabinet.|我还得先知道谁能打开那个柜子。
it depends on|这取决于……|/ɪt dɪˈpɛndz ɑn/|the answer changes according to a particular factor|It depends on where the other people are standing.|这取决于其他人站在什么位置。
my main concern|我最担心的事|/maɪ meɪn kənˈsɝn/|the issue that worries me most|My main concern is the person standing behind the target.|我最担心的是站在目标后面的那个人。
what I noticed|我注意到的情况|/wʌt aɪ ˈnoʊtɪst/|something that caught my attention|What I noticed first was the key still in the lock.|我最先注意到的是钥匙还插在锁上。
to be on the safe side|为保险起见|/tə biː ɑn ðə seɪf saɪd/|as an extra precaution|To be on the safe side, I'd ask the instructor to check that item.|为保险起见，我会请教员检查一下那件东西。
let me rephrase that|我换个说法|/lɛt miː riːˈfreɪz ðæt/|let me express my point more clearly|Let me rephrase that. I can see the magazine, but I can't see inside it.|我换个说法。我能看到弹匣，但看不到里面。
I mixed up|我把……弄混了|/aɪ mɪkst ʌp/|I confused one thing with another|I mixed up the terms for the cartridge and the bullet.|我把整发枪弹和弹头的英文说法弄混了。
did I miss anything|我有遗漏吗|/dɪd aɪ mɪs ˈɛniˌθɪŋ/|was there something I left out|Did I miss anything when I described the hazards in the photo?|我刚才描述照片里的隐患时，有没有漏掉什么？
`, "clarify"),
];
