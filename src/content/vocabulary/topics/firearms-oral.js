import { parseOral } from "../../parse.js";

// 原创模拟口试。每相邻两张卡是一轮考官提问和考生示范回答。
export default [
  parseOral("firearms", `
before we begin|开始之前|/bɪˈfɔr wi bɪˈɡɪn/|before we start the task|Before we begin, is there anything you'd like to ask about this station?|开始之前，关于这个考位你有什么想问的吗？
designated|指定的|/ˈdɛzɪɡˌneɪtɪd/|officially chosen for a particular purpose|Which direction have you designated as safe for this exercise?|这项练习中，您指定的安全方向是哪边？
point to|指给……看|/pɔɪnt tuː/|indicate something with a finger or gesture|The blue arrow marks the safe direction. Can you point to it for me?|蓝色箭头标出了安全方向。你能指给我看吗？
on my left|在我左边|/ɑn maɪ lɛft/|on the speaker's left side|It's the arrow on my left, just above the bench.|是我左边那个箭头，就在操作台上方。
first task|第一项任务|/fɜrst tæsk/|the first thing someone is asked to do|What does the card say your first task is?|卡片上写的第一项任务是什么？
talk you through|把……讲给您听|/tɔk ju θruː/|explain something to you step by step|It asks me to talk you through the picture of the firearm on the bench.|要求我给您讲解图中操作台上的那支枪。
handle|拿起或接触|/ˈhændəl/|touch or hold an object with your hands|Does the card ask you to handle the training firearm in front of you?|卡片有要求你拿起面前这支教学用枪吗？
stick to|只围绕；限于|/stɪk tuː/|limit yourself to a particular subject or task|No, I'll stick to the picture for this part.|没有，这一部分我只讲图片。
at first glance|乍一看|/æt fɜrst ɡlæns/|when you first look at something|At first glance, what do you notice about the firearm in the picture?|乍一看，图里这支枪有什么地方引起了你的注意？
tag|标签；吊牌|/tæɡ/|a small label attached to an object|There's a green tag on it that says it's unloaded.|上面挂着一张绿标签，写着枪里没有装弹。
take someone's word for it|仅凭别人的话就相信|/teɪk ˈsʌmwʌnz wɜrd fər ɪt/|believe a claim without checking it yourself|Would you take someone's word for it if they told you it was unloaded?|要是有人告诉你枪里没装弹，你会仅凭他的话就相信吗？
treat it as loaded|把它当作已装弹的枪对待|/triːt ɪt æz ˈloʊdɪd/|act on the assumption that a firearm contains ammunition|No. Even with that tag, I'd treat it as loaded.|不会。即使有那张标签，我也会把它当作已装弹的枪对待。
make out|看清；辨认出|/meɪk aʊt/|see or recognize something with difficulty|Can you make out the writing below the picture?|图片下面的字你看得清吗？
cut off|被截掉的|/kʌt ɔf/|missing because part of a page or image is not shown|The last line is cut off. Could I see a complete copy?|最后一行被截掉了。我能看一份完整的吗？
caption|图片说明|/ˈkæpʃən/|the short text accompanying a picture|Here's the full page. What does the caption ask you to explain?|这是完整的一页。图注让你解释什么？
reasoning behind|……背后的理由|/ˈriːzənɪŋ bɪˈhaɪnd/|the thinking that leads to a decision|It asks for the reasoning behind my answer about the tag.|它让我解释刚才关于标签那个回答的理由。
in one sentence|用一句话|/ɪn wʌn ˈsɛntəns/|using a single sentence|Can you explain the problem with relying on the tag in one sentence?|你能用一句话解释为什么不能只靠那张标签判断吗？
out of date|过时的；已不反映现状的|/aʊt əv deɪt/|no longer current or accurate|The information on the tag could be out of date.|标签上的信息可能已经不符合现在的情况了。
wrap up|结束；收尾|/ræp ʌp/|bring an activity to an end|Before we wrap up, what would you say if the next candidate asked whether that firearm was loaded?|结束之前，假如下一个考生问那支枪里有没有装弹，你会怎么说？
go by|凭……来判断|/ɡoʊ baɪ/|use something as the basis for a judgement|I don't know. You can't go by the tag alone.|我不知道。不能光凭标签判断。
`, "station"),

  parseOral("firearms", `
protective gear|防护装备|/prəˈtɛktɪv ɡɪr/|equipment worn to reduce the risk of injury|What protective gear does this range require in the viewing area?|这家靶场要求观摩区里的人佩戴哪些防护装备？
posted rules|张贴出来的规定|/ˈpoʊstɪd ruːlz/|instructions displayed for people to read|The posted rules say I need both eye and hearing protection.|贴出来的规定说，护眼和护耳装备都要戴。
spectator|旁观者；观众|/ˈspɛkˌteɪtər/|someone who watches an activity without taking part|How would you explain that rule to a spectator who's only staying for a minute?|有位观众只打算待一分钟，你会怎么向他解释这条规定？
even for|哪怕只是……|/ˈiːvən fɔr/|including a situation that might seem like an exception|Everyone in this area needs both, even for a quick look.|在这个区域里，哪怕只是进来看一眼，两样也都要戴。
prescription glasses|有度数的眼镜|/prɪˈskrɪpʃən ˈɡlæsɪz/|glasses made to correct someone's vision|What would you ask if you wore prescription glasses to the range?|如果你戴着有度数的眼镜来靶场，会怎么问？
fit over|能套在……外面|/fɪt ˈoʊvər/|be large enough to be worn over something else|Do you have safety glasses that fit over my regular glasses?|你们有没有能套在我平常戴的眼镜外面的护目镜？
loaner|借来临时使用的物品|/ˈloʊnər/|something provided for temporary use|Here's a loaner pair. What do you notice about the lenses?|这副护目镜可以借给你。你看镜片有什么问题？
scratched|有划痕的|/skrætʃt/|marked with thin lines from rubbing against something|The right lens is badly scratched, right in the middle.|右边的镜片划得很厉害，正好就在中间。
request|请求；提出要求|/rɪˈkwɛst/|ask for something politely|How would you request another pair at the equipment counter?|你在装备柜台会怎么开口要求换一副？
swap these for|把这副换成……|/swɑp ðiːz fɔr/|exchange the items you have for different ones|Could I swap these for a pair with clear lenses, please?|能麻烦您给我换一副镜片清晰的吗？
snug|贴合的；松紧合适的|/snʌɡ/|fitting closely and comfortably|How do the replacement glasses feel? Are they snug enough?|换来的护目镜戴着怎么样？够贴合吗？
slip down|往下滑|/slɪp daʊn/|move down from the intended position|Yes, they stay in place. They don't slip down when I look down.|挺合适，戴得很稳。我低头的时候也不会往下滑。
cushion|耳罩的软垫|/ˈkʊʃən/|a soft pad around the edge of an ear cup|Now look at these earmuffs. What's wrong with the cushion on the left side?|现在看看这副耳罩。左边的软垫有什么问题？
split|裂开了的|/splɪt/|torn open along a line|It's split along the seam. I can see the foam inside.|它沿着接缝裂开了。我能看到里面的泡棉。
flag|特别指出；提醒注意|/flæɡ/|draw attention to a problem|Why would you flag the damage to the instructor right away?|你为什么要马上提醒教员注意这处破损？
by mistake|不小心；误拿误用|/baɪ mɪˈsteɪk/|accidentally rather than intentionally|I wouldn't want the next person to pick up the damaged pair by mistake.|我不希望下一个人误拿了这副有破损的耳罩。
replacement|替换品|/rɪˈpleɪsmənt/|an item supplied in place of another|What would you say if the replacement felt uneven over your glasses?|如果换来的耳罩压在眼镜上，两边感觉不一样，你会怎么说？
check the fit|检查佩戴是否合适|/tʃɛk ðə fɪt/|see whether something sits correctly when worn|Could you check the fit for me? This side feels loose.|能帮我看看戴得合不合适吗？这一边感觉有点松。
ready to go in|准备好进去了|/ˈrɛdi tə ɡoʊ ɪn/|prepared to enter a place|The rest of the group is ready to go in. What would you tell them?|其他组员都准备好进去了。你会怎么跟他们说？
wait here|留在这里等|/weɪt hɪr/|stay in this spot until something happens|I'll wait here until the instructor checks my earmuffs.|我先在这儿等，等教员帮我检查一下耳罩。
`, "protection"),

  parseOral("firearms", `
draws your attention|引起你的注意|/drɔz jʊr əˈtɛnʃən/|makes you notice something|What draws your attention first in this picture of a firearm safety exhibit?|在这幅枪支安全展的图片里，什么最先引起了你的注意？
leaning over|探身越过；俯身靠向|/ˈliːnɪŋ ˈoʊvər/|bending forward over something|There's a child leaning over the barrier by the display table.|展示桌旁有个孩子正探身越过护栏。
reaching for|正伸手去够|/ˈriːtʃɪŋ fɔr/|stretching out a hand to take or touch something|What does the child seem to be reaching for?|这孩子看上去在伸手够什么？
carrying strap|背带；提带|/ˈkæriɪŋ stræp/|a band used to carry a bag or case|It looks like the carrying strap on that rifle case.|看起来是那个步枪盒上的背带。
position|摆放位置|/pəˈzɪʃən/|the place or way in which an object is set|What concerns you about the position of the case?|这个枪盒的摆放位置哪里让你担心？
over the edge|伸出边缘；悬在边沿外|/ˈoʊvər ði ɛdʒ/|past the outer limit of a surface|One end is hanging over the edge of the table. It could fall.|有一头悬在桌沿外，有可能掉下来。
from this angle|从这个角度|/frəm ðɪs ˈæŋɡəl/|from this particular viewing position|From this angle, can you tell whether there's a rifle inside?|从这个角度，你能看出盒里有没有步枪吗？
contents|里面装的东西|/ˈkɑntɛnts/|the things inside a container|No, I can see the case but not its contents.|不能，我看得到枪盒，看不到里面装了什么。
supervising|正在照看；正在监管|/ˈsuːpərˌvaɪzɪŋ/|watching over an activity or place|Who appears to be supervising the exhibit?|看起来是谁在照看这个展台？
in charge|负责；主管|/ɪn tʃɑrdʒ/|having responsibility for a place or activity|The volunteer in the red vest seems to be in charge.|看起来是那位穿红马甲的志愿者在负责。
facing|面朝；朝向|/ˈfeɪsɪŋ/|looking or turned in a particular direction|Which way is the volunteer facing?|志愿者面朝哪个方向？
with her back to|背对着|/wɪð hər bæk tuː/|turned so that someone or something is behind her|She's talking to a visitor with her back to the child.|她正背对着孩子和一位参观者说话。
on the other side|在另一边|/ɑn ði ˈʌðər saɪd/|across a dividing line or object|What would you say to the child on the other side of the barrier?|你会对护栏另一边的孩子说什么？
move away from|离开；退到离……远一点的地方|/muːv əˈweɪ frəm/|put more distance between yourself and something|Please move away from the table and leave the case alone.|请离桌子远一点，别碰那个盒子。
alert|提醒；向……示警|/əˈlɜrt/|tell someone about a possible danger|How would you alert the volunteer to the risk?|你会怎样提醒志愿者注意这处风险？
about to|正要；眼看就要|/əˈbaʊt tuː/|very close to doing something|Excuse me, a child is about to grab that strap. The case could fall.|打扰一下，有个孩子快要抓住那条背带了。盒子可能会掉下来。
for certain|确切地；肯定地|/fər ˈsɜrtən/|with no doubt|Can you say for certain that the child touched the strap?|你能肯定孩子碰到了背带吗？
just short of|还差一点才碰到|/dʒʌst ʃɔrt əv/|very close to something without quite reaching it|No. In the picture, the child's hand is just short of the strap.|不能。图里孩子的手离背带还差一点。
sum up|概括；总结|/sʌm ʌp/|give the main point briefly|How would you sum up the risk in this picture without guessing what's inside the case?|不猜盒子里装了什么，你会怎么概括图中的风险？
pull it down|把它拽下来|/pʊl ɪt daʊn/|cause something to fall by tugging on it|The case is close enough for the child to pull it down by the strap.|枪盒离孩子很近，孩子有可能拉着背带把它拽下来。
`, "illustration"),

  parseOral("firearms", `
staying over|留宿；在别人家过夜|/ˈsteɪɪŋ ˈoʊvər/|spending the night at someone else's home|A licence holder has relatives staying over. What would you ask about the household?|一位持证人的亲戚要来家里过夜。关于家里的人，你想了解什么？
minors|未成年人|/ˈmaɪnərz/|people below the legal age of adulthood|Will there be any minors in the house during the visit?|亲戚来住的时候，家里会有未成年人吗？
why does that matter|为什么这一点很重要|/waɪ dəz ðæt ˈmætər/|a question asking how a detail affects a situation|Two young nephews are coming. Why does that matter when we talk about firearm storage?|有两个年幼的侄子要来。谈到枪支保管时，这一点为什么重要？
curious|好奇的|/ˈkjʊriəs/|wanting to explore or find out about things|Children can be curious, and they may not recognize the danger.|孩子可能出于好奇去探看，又未必意识得到危险。
put away|收起来；放回原处|/pʊt əˈweɪ/|placed in a spot for storage|The owner says the firearms are put away. What would you ask next?|持有人说枪都收起来了。你接下来会问什么？
have access to|能够接触到；有权使用|/hæv ˈæksɛs tuː/|be able or allowed to reach or use something|Who else might have access to the firearms or the keys?|还有谁可能接触到枪支或钥匙？
spare key|备用钥匙|/spɛr kiː/|an extra key kept in reserve|The owner can't account for a spare key. How does that affect your answer?|持有人说不清一把备用钥匙的去向。这会怎样影响你的判断？
in the wrong hands|落入不该持有的人手里|/ɪn ðə rɔŋ hændz/|held by someone who should not have it|The key could be in the wrong hands. I'd take that seriously.|钥匙可能落到了不该拿到它的人手里。我会认真对待这件事。
count on|指望；依靠|/kaʊnt ɑn/|expect someone or something to keep a situation under control|Could the owner just count on the parents to watch the children?|持有人可以光指望家长看好孩子吗？
take responsibility for|承担……的责任|/teɪk rɪˌspɑnsəˈbɪləti fɔr/|accept the duty of looking after something|No. The owner still needs to take responsibility for safe storage.|不行。持有人仍得对枪支的安全保管负责。
bring it up|主动提起这件事|/brɪŋ ɪt ʌp/|start a conversation about a subject|If you were a guest and noticed a storage concern, how would you bring it up?|假如你是客人，注意到保管方面有隐患，你会怎么开口？
in private|私下里；单独地|/ɪn ˈpraɪvət/|without other people listening|Could we talk in private? I'm worried the kids might get to the firearms.|我们能单独聊一下吗？我担心孩子们可能接触到枪。
come across|偶然发现；遇到|/kʌm əˈkrɔs/|find something unexpectedly|What would you tell the children to do if they come across a firearm?|你会告诉孩子们，万一无意中看到枪，应该怎么做？
trusted adult|可信赖的大人|/ˈtrʌstɪd əˈdʌlt/|a grown-up a child can safely ask for help|Don't touch it. Leave the area and tell a trusted adult right away.|不要碰，离开那里，马上告诉一个你信得过的大人。
find out|查明；弄清|/faɪnd aʊt/|learn something by asking or checking|How would you find out whether the children understood you?|你怎么弄清孩子们有没有听懂？
without any hints|在没有任何提示的情况下|/wɪˈðaʊt ˈɛni hɪnts/|with no clues from another person|I'd ask them to tell me what they'd do, without any hints from me.|我会请他们说说自己会怎么做，我不作任何提示。
unsure about|对……拿不准|/ʌnˈʃʊr əˈbaʊt/|not certain about something|Where would you look if you were unsure about the storage requirements for a particular firearm?|如果拿不准某类枪支的保管要求，你会去哪儿查？
current guidance|现行指引；最新指导说明|/ˈkɜrənt ˈɡaɪdəns/|official advice that is up to date|I'd check the current guidance from the Canadian Firearms Program.|我会查阅加拿大枪支计划发布的现行指引。
take away from|从……中领会到|/teɪk əˈweɪ frəm/|learn or remember from an experience|What's the main point you'd take away from this family visit scenario?|从这道亲戚来访的情境题中，你觉得最需要记住什么？
plan ahead|事先做好安排|/plæn əˈhɛd/|make arrangements before a situation arises|I'd plan ahead and address any storage concerns before the guests arrive.|我会事先做好安排，在客人到来前解决保管方面的隐患。
`, "responsibility"),

  parseOral("firearms", `
missed part of|漏听了……的一部分|/mɪst pɑrt əv/|failed to hear a portion of something|If you missed part of an instruction during the practical test, what would you do?|如果实操考试时漏听了一部分指令，你会怎么做？
pause|暂停；停一下|/pɔz/|stop briefly before continuing|I'd pause and ask you to repeat the whole instruction before I do anything else.|我会先停下来，请您把整条指令再说一遍，然后再做下一步。
drown out|盖过……的声音|/draʊn aʊt/|make a sound impossible to hear by being louder|Did that slamming door drown out the end of my question?|刚才那声关门响是不是盖过了我问的最后几个字？
right after|紧接在……之后|/raɪt ˈæftər/|immediately following something|I missed the words right after you said “firearm.” Could you say the question again?|您说完“枪支”之后那几个词我没听到。能再问一遍吗？
distinguish between|区分；辨别|/dɪˈstɪŋɡwɪʃ bɪˈtwiːn/|recognize the difference between two things|I asked about a firearm in a vehicle. Which two situations do you need to distinguish between here?|我问的是车里的枪支。这道题里你需要区分哪两种情况？
left unattended|无人看管的|/lɛft ˌʌnəˈtɛndɪd/|left with nobody present to watch over it|Are we comparing a vehicle with someone in it and one that's been left unattended?|我们是在比较车里有人和车子无人看管这两种情况吗？
key detail|关键细节|/kiː ˈdiːteɪl/|a fact that matters to the answer|That's right. What key detail did you hear about the driver?|对。关于驾驶员，你听到了什么关键细节？
stepped away|暂时走开了|/stɛpt əˈweɪ/|moved away from a place for a short time|I heard that the driver stepped away from the vehicle to pay for gas.|我听到驾驶员离开了车，去付油钱了。
necessarily|一定；必然|/ˌnɛsəˈsɛrəli/|in a way that must be true|Does that necessarily mean the vehicle was empty?|这就一定说明车里没人了吗？
passenger|乘客|/ˈpæsəndʒər/|a person travelling in a vehicle who is not the driver|No. Was there still a passenger in the vehicle?|不一定。当时车里还有乘客吗？
halfway through|进行到一半时|/ˌhæfˈweɪ θruː/|in the middle of an activity|Halfway through your answer, you hear someone call for a stop. How would you respond?|你回答到一半，听到有人喊停。你会怎么回应？
stay put|留在原地别动|/steɪ pʊt/|remain where you are|I'd stop immediately and stay put until I get further instructions.|我会立即停下，留在原地等下一步指示。
talking at once|同时说话|/ˈtɔkɪŋ ət wʌns/|speaking at the same time|Two instructors are talking at once. What could you say if their instructions seem to conflict?|两位教员同时说话，指令听起来有冲突。你可以怎么说？
clear that up|把这件事说清楚|/klɪr ðæt ʌp/|resolve a misunderstanding or confusion|I heard two different instructions. Could you clear that up for me?|我听到了两条不同的指令。能帮我说清楚吗？
resume|恢复；继续进行|/rɪˈzuːm/|continue an activity after a break|I've confirmed we can resume the oral part. Where were we?|我确认过了，现在可以继续口头问答。刚才讲到哪儿了？
whether or not|是否；究竟有没有|/ˈwɛðər ɔr nɑt/|used when considering two opposite possibilities|We were discussing whether or not anyone stayed in the vehicle.|我们在讨论当时到底有没有人留在车里。
as it turns out|原来；结果发现|/æz ɪt tɜrnz aʊt/|used to introduce a fact that has just become clear|As it turns out, the driver was travelling alone. How does that change your assessment?|原来驾驶员是独自出行的。这对你的判断有什么影响？
now that I know|既然我现在知道了|/naʊ ðət aɪ noʊ/|given a fact I have just learned|Now that I know the driver was alone, I'd describe the vehicle as unattended.|既然知道驾驶员是独自出行的，我就会说当时这辆车无人看管。
looking back|回头想想；回顾刚才|/ˈlʊkɪŋ bæk/|thinking about an earlier event|Looking back, why was it worth asking about a passenger?|回头想想，为什么刚才有必要追问车里有没有乘客？
fill in the blanks|自行补全没听到的信息；脑补|/fɪl ɪn ðə blæŋks/|supply missing details from your own assumptions|I didn't want to fill in the blanks and answer a different question.|我不想自行脑补漏听的内容，结果答非所问。
`, "interruption"),
];
