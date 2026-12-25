import { parseCards } from "../../parse.js";

// 课堂与考场听力练习，按考前说明、看图追问、风险沟通和情境分析分组。
export default [
  parseCards("firearms", `
safety briefing|安全事项说明|/ˈseɪfti ˈbriːfɪŋ/|a short talk about risks and precautions|Before we begin the practical test, let's have a quick safety briefing.|实操考试开始前，咱们先简单讲一下安全事项。
training aid|教学用具；教具|/ˈtreɪnɪŋ eɪd/|an object used to help teach a skill or concept|Which training aid would you use to explain the parts of a cartridge?|要介绍一发枪弹的各个部分，你会选哪件教具？
assessment station|考核点；考位|/əˈsɛsmənt ˈsteɪʃən/|a place set up for one part of a practical test|At the next assessment station, I'll show you a storage scenario.|到下一个考位时，我会给你看一道关于存放的情境题。
designated area|指定区域|/ˈdɛzɪɡˌneɪtɪd ˈɛriə/|a space set aside for a particular purpose|Please leave your belongings in the designated area by the door.|请把随身物品放在门边的指定区域。
behind the line|在标线后面|/bɪˈhaɪnd ðə laɪn/|on the waiting side of a marked boundary|Could everyone waiting for a turn stay behind the line on the floor?|请等候的各位站在地面标线后面，好吗？
until further notice|在另行通知之前|/ənˈtɪl ˈfɜrðər ˈnoʊtɪs/|until someone gives new instructions|The far end of the classroom is off limits until further notice.|在另行通知之前，不要进入教室尽头的区域。
hands off|请勿触碰；把手拿开|/hændz ɔf/|a reminder to avoid touching something|Hands off the equipment for now. We're just looking at the chart.|先别碰器材。我们现在只看这张图表。
take turns|轮流|/teɪk tɜrnz/|do something one person at a time|We'll take turns describing the hazards in this range photo.|我们轮流说说这张靶场照片中有哪些安全隐患。
when I call your name|等我叫到你的名字时|/wɛn aɪ kɔl jʊr neɪm/|once you hear me say your name|Come over to the display table when I call your name.|等我叫到你的名字时，请到展示桌这边来。
scenario card|情境题卡|/səˈnɛrioʊ kɑrd/|a card describing a situation to think through|Read the scenario card and tell me where the owner is going.|读一下情境题卡，告诉我持有人准备去哪儿。
refer to|查阅；参照|/rɪˈfɜr tuː/|look at something for information|May I refer to the diagram while I explain my answer?|解释答案的时候，我可以对照示意图吗？
word for word|逐字地；一字不差地|/wɜrd fər wɜrd/|using exactly the same words|Do you want me to repeat the safety rule word for word?|您希望我一字不差地复述这条安全规则吗？
multiple choice|选择题形式|/ˌmʌltəpəl ˈtʃɔɪs/|a question format with several possible answers to choose from|Is the section on safe storage multiple choice?|安全存放那部分是选择题吗？
answer sheet|答题纸|/ˈænsər ʃiːt/|a separate page where you record your answers|Check that the question number matches the number on your answer sheet.|请核对题号和答题纸上的编号是否一致。
circle the best answer|圈出最佳答案|/ˈsɜrkəl ðə bɛst ˈænsər/|draw a circle around the most suitable choice|For each picture, circle the best answer from the choices below it.|每张图下面都有几个选项，请圈出最佳答案。
leave it blank|这题先空着|/liːv ɪt blæŋk/|put no answer in that space|If I'm unsure about the ammunition question, can I leave it blank for now?|弹药那道题我没把握，可以先空着吗？
time remaining|剩余时间|/taɪm rɪˈmeɪnɪŋ/|the amount of time left before the test ends|Use the time remaining to check your answers on the last page.|请用剩下的时间检查最后一页的答案。
hand in|上交|/hænd ɪn/|give completed work to the person in charge|Do we hand in the question booklet along with the answer sheet?|我们交答题纸的时候也要交试题册吗？
wait outside|在外面等候|/weɪt ˌaʊtˈsaɪd/|stay outside a room until you are called|Please wait outside while I finish the practical test with the other candidate.|另一位考生还在进行实操考试，请先在外面等候。
one on one|一对一地；单独地|/ˌwʌn ɑn ˈwʌn/|with just two people speaking privately|Can we discuss my practical test results one on one?|我们能单独聊聊我的实操考试成绩吗？
`, "briefing"),

  parseCards("firearms", `
compare|比较；对照|/kəmˈpɛr/|look at two things to see how they differ or resemble each other|Compare these two storage cabinets. What catches your eye first?|比较一下这两个存放柜。你最先注意到了什么？
side by side|并排；放在一起对照|/saɪd baɪ saɪd/|next to each other|Now that the pictures are side by side, which case looks damaged?|现在两张图片并排放着，哪个枪盒看起来有破损？
in the foreground|在画面近处；在前景中|/ɪn ðə ˈfɔrˌɡraʊnd/|in the part of a picture closest to the viewer|What's the person in the foreground doing with the case?|画面近处那个人正在对枪盒做什么？
in the background|在画面远处；在背景中|/ɪn ðə ˈbækˌɡraʊnd/|in the part of a picture behind the main subject|Can you spot anyone in the background near the range entrance?|你能看出画面远处的靶场入口附近有没有人吗？
upper left corner|左上角|/ˈʌpər lɛft ˈkɔrnər/|the area at the top left of an image|What's written on the label in the upper left corner?|左上角的标签上写了什么？
close-up|特写；近照|/ˈkloʊsˌʌp/|a picture taken from very close to its subject|Here's a close-up of the lock. Does that change your answer?|这是锁的特写照片。看完后你会改变答案吗？
cutaway view|剖视图|/ˈkʌtəˌweɪ vjuː/|a drawing that reveals the inside of an object by omitting part of its outer surface|Which parts of the firearm can you name in this cutaway view?|在这张枪支剖视图上，你能说出哪些部件的名称？
cross-section|横截面；剖面图|/ˈkrɔsˌsɛkʃən/|a view of what an object looks like if cut across|What does this cross-section show about the inside of the cartridge?|从这张剖面图能看出这发枪弹内部的什么情况？
magnified|放大显示的|/ˈmæɡnəˌfaɪd/|shown at a larger size so details are easier to see|Can you read the stamp in the magnified image?|你能看清放大图里的压印标记吗？
partially obscured|部分被遮挡的|/ˈpɑrʃəli əbˈskjʊrd/|partly hidden from view|Which marking is partially obscured by the glare?|哪处标记被反光遮住了一部分？
latch|搭扣；锁扣|/lætʃ/|a device that holds a lid or door shut|How does the latch on the left compare with the one on the right?|左边的搭扣和右边的相比有什么不同？
gap|缝隙；间隙|/ɡæp/|an open space between two surfaces|Do you see a gap between the lid and the rim of the case?|你看到盒盖和盒沿之间有缝隙吗？
worn|磨损的|/wɔrn/|damaged gradually through use|Which part of the carrying strap looks worn to you?|你觉得背带的哪个部位看起来有磨损？
bent|弯曲变形的|/bɛnt/|no longer straight or in its original shape|Is that hinge bent, or is it just the camera angle?|是那个铰链弯了，还是拍摄角度造成的错觉？
hairline crack|细微裂纹|/ˈhɛrˌlaɪn kræk/|a very narrow split in a surface|Can you see the hairline crack in the stock in both photos?|两张照片里都能看到枪托上的那道细微裂纹吗？
loose|松动的；未固定牢的|/luːs/|not firmly attached or held in place|What makes you think the handle on the case is loose?|是什么让你觉得枪盒的提手松了？
intact|完好无损的|/ɪnˈtækt/|whole and undamaged|Does the seal on the ammunition box look intact?|弹药盒上的封条看起来完好吗？
missing|缺失的；不见了的|/ˈmɪsɪŋ/|absent from the place where something is expected|What's missing from the second picture of the display cabinet?|第二张展示柜的照片里少了什么？
tell them apart|把它们区分开|/tɛl ðəm əˈpɑrt/|recognize which one is which|These two cases look alike. How can you tell them apart?|这两个枪盒长得很像。你怎么把它们区分开？
what else stands out|还有什么特别显眼|/wʌt ɛls stændz aʊt/|what other detail attracts your attention|You've mentioned the broken lock. What else stands out in this picture?|你提到了那把坏掉的锁。图里还有什么值得注意的地方？
`, "comparison"),

  parseCards("firearms", `
hazard|安全隐患；危险源|/ˈhæzərd/|something that could cause harm|Which hazard in this photo would you draw to the instructor's attention first?|照片里的哪处隐患是你最想先提醒教员注意的？
blind corner|视线受阻的拐角|/blaɪnd ˈkɔrnər/|a corner that blocks your view of what is around it|Who might come around that blind corner near the range gate?|靶场大门附近那个看不见另一侧的拐角，可能会有什么人走出来？
poor visibility|能见度低；视野不清|/pʊr ˌvɪzəˈbɪləti/|conditions that make it hard to see clearly|How would poor visibility affect your assessment of this outdoor range?|能见度低会怎样影响你对这处室外靶场的判断？
footpath|步行小径|/ˈfʊtˌpæθ/|a narrow route used by people on foot|Where does the public footpath run in relation to the range boundary?|这条公共步道和靶场边界的相对位置是怎样的？
warning sign|警示牌|/ˈwɔrnɪŋ saɪn/|a notice that alerts people to possible danger|Could someone coming from the parking lot see that warning sign?|从停车场过来的人能看到那块警示牌吗？
restricted area|限制进入的区域|/rɪˈstrɪktɪd ˈɛriə/|a place that only certain people may enter|What tells visitors they're about to enter a restricted area?|访客怎么知道自己快进入限制区域了？
trip hazard|可能绊倒人的障碍物|/trɪp ˈhæzərd/|something that could make a person stumble|Why might that strap across the aisle be a trip hazard?|横在通道上的那条背带为什么可能把人绊倒？
cluttered|杂乱拥挤的|/ˈklʌtərd/|covered with too many things in a disorganized way|What could go unnoticed on a cluttered workbench like this one?|像这样杂乱的工作台上，有什么东西可能会被忽略？
blocked exit|被堵住的出口|/blɑkt ˈɛɡzɪt/|a way out that people cannot use freely|Who would you tell about the blocked exit at the back of the classroom?|教室后面的出口被堵住了，你会通知谁？
ventilation|通风；换气|/ˌvɛntəˈleɪʃən/|the movement of fresh air through an enclosed space|What would you ask the staff about ventilation at this indoor range?|关于这座室内靶场的通风情况，你会问工作人员什么？
hearing loss|听力损失|/ˈhɪrɪŋ lɔs/|a reduced ability to hear sounds|Which section of the range safety poster covers hearing loss?|靶场安全海报的哪一部分讲了听力损失的问题？
earmuffs|防噪耳罩|/ˈɪrˌmʌfs/|protective cups worn over the ears to reduce noise|What do you notice about the fit of this person's earmuffs?|你注意到这个人的防噪耳罩戴得怎么样？
audible|能听得见的|/ˈɔdəbəl/|loud or clear enough to be heard|Was the last safety announcement audible at the back of the room?|坐在后排能听清刚才那段安全广播吗？
distracted|分心的；走神的|/dɪˈstræktɪd/|not giving full attention to what is happening|What might a distracted student miss during a range briefing?|靶场安全说明时，走神的学员可能漏听什么？
unsupervised|无人看管的；无人监督的|/ˌʌnˈsuːpərˌvaɪzd/|without someone responsible watching over the situation|Would your answer change if the children were unsupervised?|如果孩子们身边没有大人看管，你的答案会变吗？
raise a concern|提出担忧；反映问题|/reɪz ə kənˈsɜrn/|tell someone about a possible problem|How would you raise a concern about the damaged equipment with your instructor?|你会怎么向教员反映器材破损的问题？
get someone's attention|引起某人的注意|/ɡɛt ˈsʌmwʌnz əˈtɛnʃən/|make someone notice you or listen to you|How would you get someone's attention in a noisy part of the range?|在靶场比较吵的地方，你会怎样引起别人的注意？
acknowledge|确认已收到；回应|/əkˈnɑlɪdʒ/|show that you have heard and understood a message|How did the person at the far end acknowledge the warning?|另一头那个人是怎么回应警示、表示已经听到的？
incident report|事件报告；情况记录|/ˈɪnsɪdənt rɪˈpɔrt/|a written account of an unusual or unsafe event|Which details about the damaged case belong in the incident report?|关于枪盒破损这件事，哪些细节应该写进事件报告？
eyewitness|目击者|/ˈaɪˌwɪtnəs/|someone who personally saw an event happen|Were you an eyewitness, or did another student tell you about it?|你是亲眼看见的，还是听另一位学员说的？
`, "hazards"),

  parseCards("firearms", `
based on|根据；依据|/beɪst ɑn/|using something as the reason for a judgement|Based on the photo alone, what can you say about access to the cabinet?|单看这张照片，关于谁能接触到这个柜子，你能得出什么判断？
back that up|为刚才的说法提供依据|/bæk ðæt ʌp/|give evidence to support what you just said|You said the case was damaged. Can you back that up with a detail from the photo?|你说枪盒破损了。能指出照片里的一个细节来支持你的说法吗？
rule out|排除某种可能|/ruːl aʊt/|decide that a possibility can be excluded|Can you rule out the possibility that someone else has a spare key?|你能排除还有别人持有备用钥匙的可能吗？
take into account|把……考虑在内|/teɪk ˌɪntu əˈkaʊnt/|consider a factor before making a decision|What else would you take into account if the owner shared the house?|如果持有人和别人合住，你还会考虑什么？
relevant|与判断有关的；切题的|/ˈrɛləvənt/|directly connected to the question at hand|Which detail about the vehicle is relevant to your answer?|这辆车的哪个细节和你的答案有关？
missing information|尚缺的信息|/ˈmɪsɪŋ ˌɪnfərˈmeɪʃən/|facts you still need to reach a conclusion|What missing information would help you assess the storage arrangement?|要判断这种存放方式，还需要补充什么信息？
establish|查明；确定|/ɪˈstæblɪʃ/|find out a fact with enough certainty|I'd first want to establish who had access to the room that day.|我想先弄清楚那天有哪些人能进入这个房间。
consistent with|与……相符|/kənˈsɪstənt wɪð/|in agreement with the facts or description given|Is the condition of the lock consistent with the owner's account?|这把锁的状况和持有人的说法相符吗？
alternative explanation|另一种可能的解释|/ɔlˈtɜrnətɪv ˌɛkspləˈneɪʃən/|a different way to explain the same observation|Can you think of an alternative explanation for the marks on the door?|对于门上的痕迹，你能想到另一种解释吗？
more likely|更有可能的|/mɔr ˈlaɪkli/|having a greater chance of happening or being true|Which explanation seems more likely now that you've seen the second photo?|看过第二张照片以后，你觉得哪种解释更有可能？
under what circumstances|在什么情况下|/ˈʌndər wʌt ˈsɜrkəmˌstænsɪz/|in what particular situation or conditions|Under what circumstances would you ask the range officer for clarification?|什么情况下你会请靶场安全员进一步说明？
suppose|假设；设想|/səˈpoʊz/|imagine that something is true for the sake of discussion|Suppose the owner stops overnight on the way home. What questions come to mind?|假设持有人在回家途中停留过夜，你会想到哪些问题？
given that|考虑到；既然|/ˈɡɪvən ðæt/|taking a known fact as your starting point|Given that the gate is open, what would you want to check about public access?|考虑到大门开着，关于公众能否进入，你想确认什么？
make a difference|对判断有影响|/meɪk ə ˈdɪfərəns/|change the outcome or affect a decision|Would the length of the stop make a difference to your assessment?|停车时间的长短会影响你的判断吗？
immediate priority|眼下最需要处理的事|/ɪˈmiːdiət praɪˈɔrəti/|the issue that needs attention before the others|You've identified three hazards. Which one is your immediate priority?|你指出了三处隐患。眼下你会优先处理哪一处？
potential consequence|可能造成的后果|/pəˈtɛnʃəl ˈkɑnsəˌkwɛns/|something that could happen as a result of an action or event|Name one potential consequence of missing a safety command.|说说漏听一条安全口令可能造成的一种后果。
precaution|预防措施|/prɪˈkɔʃən/|a measure taken in advance to reduce a risk|Which precaution in this picture is meant to keep visitors away from the work area?|图中哪项预防措施是为了让访客远离工作区？
responsible for|负责……；对……负有责任|/rɪˈspɑnsəbəl fɔr/|having a duty to look after something or take care of a task|Who is responsible for the keys in the situation I just described?|在我刚才描述的情境里，谁负责保管钥匙？
in that case|如果是那样的话|/ɪn ðæt keɪs/|if the situation is as you just described|In that case, I'd want to see the other side of the cabinet before deciding.|如果是那样的话，我想先看看柜子另一侧再下判断。
draw a conclusion|得出结论|/drɔ ə kənˈkluːʒən/|reach a judgement after considering the available facts|Do we have enough evidence to draw a conclusion about how the case was damaged?|我们有足够的证据判断枪盒是怎么损坏的吗？
`, "reasoning"),
];
