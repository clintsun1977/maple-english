import { parseCards } from "../../parse.js";

// 原创课堂听说练习。题目、告示和表格都是模拟材料。
export default [
  parseCards("firearms", `
which of the following|下列哪一项|/wɪtʃ əv ðə ˈfɑloʊɪŋ/|a way to ask someone to choose from a list|Which of the following would you report to the range officer?|下列哪种情况你会向靶场安全员报告？
statement|陈述；说法|/ˈsteɪtmənt/|a sentence that says something is the case|Which statement agrees with the storage diagram?|哪种说法与存放示意图相符？
true or false|判断正误|/truː ɔr fɔls/|a choice between saying a statement is correct or incorrect|Do I write true or false beside each statement about the range map?|关于靶场地图的每条说法旁边，我都要写上对或错吗？
except|除了……之外|/ɪkˈsɛpt/|leaving out one person or thing|All the items are on the checklist except one. Which one is it?|这些物品只有一件不在核对清单上，是哪一件？
least likely|最不可能的|/liːst ˈlaɪkli/|having the smallest chance of happening|Which visitor is least likely to hear the announcement?|哪位访客最不可能听到广播？
best describes|最准确地描述|/bɛst dɪˈskraɪbz/|gives the most accurate account of something|Which option best describes the condition of the case?|哪个选项最准确地描述了这个枪盒的状况？
select all that apply|选出所有符合条件的选项|/səˈlɛkt ɔl ðət əˈplaɪ/|choose every option that fits the question|For the question on protective gear, select all that apply.|防护用品这题，请选出所有符合条件的选项。
none of the above|以上皆非|/nʌn əv ði əˈbʌv/|an answer meaning that no earlier choice is correct|Why did you choose none of the above for the last picture?|最后一张图片那道题，你为什么选了以上皆非？
according to|根据；按照|/əˈkɔrdɪŋ tuː/|as stated or shown by a particular source|According to the chart, which group goes to the classroom first?|根据这张表，哪一组先去教室？
underlined|画了下划线的|/ˈʌndərˌlaɪnd/|marked with a line beneath the text|What does the underlined word tell you about the owner?|从画了下划线的词里，你能看出持有人的什么情况？
wording|措辞；题目用语|/ˈwɜrdɪŋ/|the particular words used to say something|The wording is a bit tricky. Is this asking about storage or transport?|这题措辞有点绕。它问的是存放还是运输？
applies to|适用于；针对|/əˈplaɪz tuː/|is meant for a particular person or situation|How do you know this paragraph applies to visitors as well as members?|你怎么看出这段话对访客和会员都适用？
required|必须的；有明确要求的|/rɪˈkwaɪərd/|necessary under the stated rules|Which items are marked as required on the range poster?|靶场海报上哪些物品标明了必须配备？
recommended|建议的；推荐的|/ˌrɛkəˈmɛndɪd/|suggested as a good choice|The handout lists a recommended course. Does everyone have to take it?|讲义里列了一门推荐课程。每个人都得上吗？
permitted|获准的；允许的|/pərˈmɪtɪd/|allowed under the conditions given|Where are spectators permitted to stand in this example?|在这个例子里，旁观者可以站在哪里？
unless|除非；如果不|/ənˈlɛs/|except if a particular condition is met|How would you explain the part that starts with the word unless?|从“除非”这个词开始的那一段，你会怎么解释？
only if|只有在……情况下才|/ˈoʊnli ɪf/|on the condition that something is true|The notice says guests may enter only if a staff member is present. Who has to be there?|告示说只有工作人员在场，访客才能进入。那谁必须在场？
in the order shown|按图示顺序|/ɪn ði ˈɔrdər ʃoʊn/|following the sequence in a picture or list|Can you name the parts in the order shown on the diagram?|你能按图示顺序说出这些部件的名称吗？
narrow it down|缩小选择范围|/ˈnæroʊ ɪt daʊn/|reduce the number of possible answers|Which detail about the vehicle helped you narrow it down to two choices?|车辆的哪个细节帮你把选项缩小到了两个？
change your answer|修改答案；改变判断|/tʃeɪndʒ jʊr ˈænsər/|give a different response after reconsidering|Would you change your answer if there were children in the house?|如果屋里有孩子，你会改变答案吗？
`, "wording"),

  parseCards("firearms", `
posted notice|张贴的告示|/ˈpoʊstɪd ˈnoʊtɪs/|a written message put up for people to see|What does the posted notice at the range entrance say about visitors?|靶场入口张贴的告示对访客怎么说？
authorized personnel only|仅限获准人员进入|/ˈɔθəˌraɪzd ˌpɜrsəˈnɛl ˈoʊnli/|a sign limiting entry to people with permission|Which door has the sign that says authorized personnel only?|哪扇门上写着“仅限获准人员进入”？
off limits|禁止进入的|/ɔf ˈlɪməts/|closed to a person or group|What part of the range is off limits to the class today?|今天靶场的哪个区域不对班里的学员开放？
temporary closure|临时关闭|/ˈtɛmpəˌrɛri ˈkloʊʒər/|a period when a place is shut for a limited time|Does the temporary closure affect the whole range or just the parking lot?|临时关闭的是整个靶场，还是只有停车场？
in effect|在生效中；正在执行|/ɪn ɪˈfɛkt/|currently in force|Is the visitor restriction still in effect this afternoon?|今天下午访客限制还有效吗？
as of|从……起|/æz əv/|starting at a stated time or date|As of Monday, the class will meet at the side entrance. When does that change start?|从周一起，全班改在侧门集合。这个变动什么时候开始？
subject to change|可能会有变动|/ˈsʌbdʒɪkt tə tʃeɪndʒ/|not fixed and possibly different later|The range hours are subject to change. Where would you check for updates?|靶场开放时间可能变动。你会去哪儿查最新安排？
maintenance work|维护作业；检修|/ˈmeɪntənəns wɜrk/|work done to keep a place or equipment in good condition|Which bay is closed for maintenance work on this schedule?|按这张时间表，哪个靶位区因检修而关闭？
alternate entrance|备用入口|/ˈɔltərnət ˈɛntrəns/|a different way into a place|Can you find the alternate entrance on the site map?|你能在场地平面图上找到备用入口吗？
detour|绕行路线|/ˈdiːtʊr/|a route that goes around a closed or blocked area|Where does the detour around the fenced area begin?|绕开围栏区域的路线是从哪里开始的？
pedestrian access|行人通道；步行出入|/pəˈdɛstriən ˈæksɛs/|a way for people to enter or leave on foot|Which gate is marked for pedestrian access on this map?|这张地图上，哪道门标明是给行人出入的？
boundary marker|边界标志|/ˈbaʊndəri ˈmɑrkər/|an object that shows where an area ends|What does the red boundary marker separate on this plan?|平面图上的红色边界标志隔开了哪两块区域？
pointing towards|指向；朝向|/ˈpɔɪntɪŋ təˈwɔrdz/|showing the direction of something|Is the arrow pointing towards the office or away from it?|箭头是指向办公室，还是指向相反的方向？
crossed out|用线划掉的|/krɔst aʊt/|marked with a line through it to show it no longer applies|Which meeting place has been crossed out on the notice?|告示上哪个集合地点被划掉了？
faded|褪色的|/ˈfeɪdɪd/|having lost some of its original colour|What can you still make out on that faded sign by the trail?|步道旁那块褪色的牌子上，你还能辨认出什么？
legible|字迹清楚可辨的|/ˈlɛdʒəbəl/|clear enough to read|Is the phone number legible from where you're standing?|从你站的位置，能看清电话号码吗？
fine print|小字说明|/faɪn prɪnt/|details printed in small letters|What exception is mentioned in the fine print below the visitor rules?|访客须知下面的小字说明提到了什么例外情况？
emergency exit|紧急出口|/ɪˈmɜrdʒənsi ˈɛɡzɪt/|a way out of a building in an emergency|Which symbol on the floor plan stands for an emergency exit?|平面图上哪个符号代表紧急出口？
assembly point|集合点|/əˈsɛmbli pɔɪnt/|the place where a group is meant to gather|Where is the assembly point marked on the evacuation map?|疏散图上标出的集合点在哪里？
contact number|联系电话|/ˈkɑntækt ˈnʌmbər/|a phone number for reaching a person or office|Whose contact number is listed at the bottom of the range notice?|靶场告示最下方留的是谁的联系电话？
`, "notices"),

  parseCards("firearms", `
check in with|向……报到|/tʃɛk ɪn wɪð/|let a particular person know you have arrived|Who would you check in with on your first visit to this range?|第一次来这个靶场，你会向谁报到？
sign-in sheet|签到表|/ˈsaɪn ɪn ʃiːt/|a list people add their names to when they arrive|How many visitors are on the sign-in sheet for this morning?|今天上午的签到表上有几名访客？
visitor pass|访客证|/ˈvɪzɪtər pæs/|a card or badge issued to a guest|Where did the staff member ask you to return your visitor pass?|工作人员让你把访客证交回到哪里？
on duty|当班的；值班的|/ɑn ˈduːti/|working during a particular shift|How can you tell which range officer is on duty?|你怎么看出哪位靶场安全员在当班？
observation area|观摩区|/ˌɑbzərˈveɪʃən ˈɛriə/|a place set aside for people watching an activity|Could you direct these visitors to the observation area?|你能给这几位访客指一下去观摩区的路吗？
earplugs|耳塞|/ˈɪrˌplʌɡz/|small pieces worn in the ears to reduce noise|How would you ask the attendant for a spare pair of earplugs?|想找工作人员要一副备用耳塞，用英语怎么说？
safety glasses|防护眼镜|/ˈseɪfti ˈɡlæsɪz/|glasses designed to protect the eyes|What problem did the visitor mention about the borrowed safety glasses?|访客说借来的防护眼镜有什么问题？
fog up|起雾；蒙上水汽|/fɑɡ ʌp/|become hard to see through because of moisture|What would you say to the instructor if your glasses started to fog up?|如果眼镜开始起雾，你会怎么跟教员说？
out of earshot|远到听不见的地方|/aʊt əv ˈɪrˌʃɑt/|too far away to hear someone speaking|Who might be out of earshot of the instructor in this picture?|图中谁可能离教员太远，听不到他讲话？
loudspeaker|扩音喇叭|/ˈlaʊdˌspiːkər/|a device that makes speech loud enough for a group to hear|Did the message come over the loudspeaker or from someone beside you?|这条通知是从喇叭里传来的，还是旁边的人告诉你的？
cut out|声音突然中断|/kʌt aʊt/|stop working or producing sound suddenly|The microphone cut out halfway through the announcement. What did you hear?|广播说到一半，麦克风就没声了。你听到了哪些内容？
over the noise|在嘈杂声中；盖过噪声|/ˈoʊvər ðə nɔɪz/|loudly enough to be heard despite other sounds|Could you hear the instructor over the noise from the next room?|隔壁那么吵，你听得清教员的话吗？
stand by|稍候，等通知|/stænd baɪ/|wait and be ready for another message|When I said stand by, what did you expect to hear next?|我说“稍候”时，你觉得接下来会听到什么？
all clear|解除警报的通知|/ɔl klɪr/|a signal that a reported danger has passed|Who gave the all clear after the drill in this scenario?|在这个情境中，演习后是谁发出解除警报的通知？
relay a message|转达消息|/rɪˈleɪ ə ˈmɛsɪdʒ/|pass information from one person to another|Could you relay a message to the group waiting in the lobby?|你能给在大厅等候的那组人捎个口信吗？
read it back|把记录的内容念回来核对|/riːd ɪt bæk/|repeat a written message so the speaker can check it|I've written down the new meeting time. Shall I read it back to you?|新的集合时间我记下了。要我念给您核对一下吗？
head count|人数清点|/hɛd kaʊnt/|a check of how many people are present|What number did you get when you did a head count in the lobby?|你在大厅清点人数时数到了多少人？
accounted for|已确认到场或已知去向的|/əˈkaʊntɪd fɔr/|known to be present or in a particular place|Is everyone from the afternoon class accounted for?|下午班所有人的去向都确认了吗？
fall behind|落在队伍后面|/fɔl bɪˈhaɪnd/|move more slowly than the rest of a group|Did anyone fall behind on the walk back from the range office?|从靶场办公室走回来时，有人掉队吗？
sign out|签退；登记离场|/saɪn aʊt/|record that you are leaving a place|Did the two visitors sign out before the afternoon briefing?|那两名访客在下午的说明会之前签退了吗？
`, "range"),

  parseCards("firearms", `
licence holder|持证人|/ˈlaɪsəns ˈhoʊldər/|the person named on a licence|Who is the licence holder in this example, the parent or the adult child?|在这个例子里，持证人是家长还是已经成年的子女？
applicant|申请人|/ˈæplɪkənt/|a person asking formally for something|Which part of this sample form is for the applicant to complete?|这份样表的哪一部分是申请人填写的？
photo identification|带照片的身份证件|/ˈfoʊtoʊ aɪˌdɛntəfəˈkeɪʃən/|a document with a photograph that shows who someone is|Which of these sample documents counts as photo identification?|这些证件样本中，哪种属于带照片的身份证件？
legal name|法定姓名|/ˈliːɡəl neɪm/|a person's name on official records|Does this form ask for a nickname or a legal name?|这张表要求填昵称还是法定姓名？
middle initial|中间名首字母|/ˈmɪdəl ɪˈnɪʃəl/|the first letter of a person's middle name|Is the middle initial the same on both copies of the course report?|两份课程报告上的中间名首字母相同吗？
date of birth|出生日期|/deɪt əv bɜrθ/|the day, month and year someone was born|What format does the sample use for the date of birth?|样表里的出生日期是按什么格式写的？
mailing address|收信地址；邮寄地址|/ˈmeɪlɪŋ əˈdrɛs/|the address where someone receives mail|Which town is in the mailing address on the application?|申请表的邮寄地址里写的是哪个镇？
place of residence|居住地|/pleɪs əv ˈrɛzɪdəns/|the place where someone lives|Is the applicant's place of residence the same as the address for mail?|申请人的居住地和收信地址是同一个地方吗？
date of issue|签发日期|/deɪt əv ˈɪʃuː/|the date a document was officially given out|Can you locate the date of issue on this sample licence?|你能在这张许可证样本上找到签发日期吗？
expiry date|到期日|/ɪkˈspaɪəri deɪt/|the date when a document's stated period of validity ends|Which of these two dates is the expiry date?|这两个日期中哪个是到期日？
valid|有效的；在有效期内的|/ˈvælɪd/|accepted as current for a particular purpose|On the day described in the question, was the visitor pass still valid?|在题目描述的那一天，访客证还有效吗？
discrepancy|不一致之处；出入|/dɪˈskrɛpənsi/|a difference between details that should match|There's a discrepancy between the two dates. What would you ask the instructor?|这两个日期有出入。你会怎么问教员？
transposed|位置被颠倒的|/trænˈspoʊzd/|written or entered in the opposite order|Which two digits were transposed when the licence number was copied?|抄写许可证号码时，哪两个数字的位置写反了？
reference number|查询编号；受理编号|/ˈrɛfərəns ˈnʌmbər/|a code used to find a particular record|Where would you look for the reference number on this confirmation letter?|你会在这封确认信的什么地方找查询编号？
supporting document|证明材料；佐证文件|/səˈpɔrtɪŋ ˈdɑkjəmənt/|a record supplied to back up information on a form|Which supporting document does the letter ask the applicant to send?|信里让申请人寄送哪份证明材料？
proof of completion|结课证明|/pruːf əv kəmˈpliːʃən/|a record showing someone has finished a course|Is this a receipt for the course fee or proof of completion?|这是课程缴费收据，还是结课证明？
signature line|签名栏|/ˈsɪɡnətʃər laɪn/|the space on a document where a person signs|Whose name is printed below the signature line on this report?|这份报告的签名栏下方印着谁的名字？
for office use only|仅供工作人员填写|/fər ˈɔfɪs juːs ˈoʊnli/|a label for a section reserved for staff|Can you point to the box marked for office use only?|请指一下标着“仅供工作人员填写”的那一栏，好吗？
consent|同意；许可|/kənˈsɛnt/|permission for a specific action|What is the applicant being asked to give consent to in this paragraph?|这一段是请申请人同意什么事？
personal information|个人信息|/ˈpɜrsənəl ˌɪnfərˈmeɪʃən/|details about an identifiable person|What personal information would you cover before showing this report to the class?|把这份报告展示给全班之前，你会遮住哪些个人信息？
`, "paperwork"),

  parseCards("firearms", `
firsthand account|亲历者的叙述|/ˈfɜrstˌhænd əˈkaʊnt/|a description by someone who saw or experienced an event|Can you give me a firsthand account of what happened at the range gate?|你能讲讲你在靶场大门口亲眼看到的事情吗？
at the time|事情发生时；当时|/æt ðə taɪm/|when the event happened|You said you heard a crash. Where were you at the time?|你说听到一声巨响。当时你在哪里？
line of sight|视线；能直接看到的范围|/laɪn əv saɪt/|a direct view from one position to another|Did the parked van block your line of sight to the entrance?|停在那里的面包车挡住了你看向入口的视线吗？
shortly before|在……前不久|/ˈʃɔrtli bɪˈfɔr/|a short time earlier than an event|Who came into the classroom shortly before the alarm went off?|警报响起前不久，谁走进了教室？
sequence of events|事情发生的先后顺序|/ˈsiːkwəns əv ɪˈvɛnts/|the order in which things happened|Could you describe the sequence of events starting with the power outage?|你能从停电开始，按先后顺序讲讲发生的事吗？
approximate time|大致时间|/əˈprɑksəmət taɪm/|a time close to the actual time of an event|An approximate time is fine. Was it before or after lunch?|大概时间就行。当时是午饭前还是午饭后？
time stamp|时间戳；记录上的时间标记|/taɪm stæmp/|a mark showing when something was recorded|Does the time stamp on the photo agree with your notes?|照片上的时间戳和你的笔记对得上吗？
meanwhile|与此同时|/ˈmiːnˌwaɪl/|during the same period of time|One instructor was talking to the visitor. Meanwhile, what was the rest of the class doing?|一名教员正在和访客说话。与此同时，其他学员在做什么？
on the scene|在事发现场；到达现场|/ɑn ðə siːn/|present at the place where an incident happened|Who was the first staff member on the scene?|第一位到达现场的工作人员是谁？
directly involved|直接涉及的；直接参与的|/dəˈrɛktli ɪnˈvɑlvd/|taking part in an event rather than just watching it|Which of the three visitors was directly involved in the incident?|三名访客中，哪一位是这次事件的直接当事人？
notify|告知；通知|/ˈnoʊtəˌfaɪ/|tell someone about an event or problem|Who did you notify when you noticed the broken gate?|发现大门坏了时，你通知了谁？
injury|受伤；伤情|/ˈɪndʒəri/|physical harm to a person|Did anyone report an injury after the fall?|有人摔倒后，有没有人报告说自己受伤了？
property damage|财物损坏|/ˈprɑpərti ˈdæmɪdʒ/|harm done to buildings, equipment or other belongings|What property damage can you see in the photo of the range office?|从靶场办公室的照片里，你能看到哪些财物受损了？
distinctive feature|显著特征；辨识特征|/dɪˈstɪŋktɪv ˈfiːtʃər/|a detail that makes someone or something easy to recognize|Can you name one distinctive feature of the missing case?|你能说出那个丢失的枪盒有什么明显特征吗？
to the best of my recollection|就我记得的情况来说|/tə ðə bɛst əv maɪ ˌrɛkəˈlɛkʃən/|as accurately as I can remember|To the best of my recollection, the gate was already open when we arrived.|我记得我们到的时候，大门已经开着了。
secondhand|从别人那里听来的；间接得知的|/ˈsɛkəndˌhænd/|learned from another person rather than experienced directly|Which details about the incident did you hear secondhand?|关于这起事件，哪些细节是你听别人说的？
I can't say for sure|我不敢肯定|/aɪ kænt seɪ fər ʃʊr/|I am not certain enough to give a definite answer|I can't say for sure who moved the sign. I only saw it on the ground.|我不敢肯定是谁挪了牌子。我只看到它在地上。
correct the record|更正之前的说法或记录|/kəˈrɛkt ðə ˈrɛkərd/|put right a detail that was reported incorrectly|I'd like to correct the record. We were at the east gate, not the west gate.|我想更正一下。我们当时在东门，不在西门。
incident log|事件登记簿|/ˈɪnsədənt lɑɡ/|a running record of events reported at a site|What time did the staff member enter in the incident log?|工作人员在事件登记簿上填的是几点？
follow-up question|追问；补充问题|/ˈfɑloʊ ˌʌp ˈkwɛstʃən/|a further question prompted by an earlier answer|I have a follow-up question. Could you see both doors from your seat?|我想再追问一句。从你的座位能看到两扇门吗？
`, "reporting"),
];
