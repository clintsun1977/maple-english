import { parseWords } from "../parse.js";

// 新闻：政治、政府、选举、法律、犯罪、司法
export default parseWords("news", `
prime minister|总理|The prime minister will visit Washington next week.
Parliament|议会|Parliament returns in September.
Parliament Hill|国会山|Protesters gathered on Parliament Hill.
House of Commons|下议院|The bill passed in the House of Commons.
Senate|参议院|The Senate will vote on the bill next week.
senator|参议员|The senator was appointed in 2016.
MP|国会议员|Our local MP held a town hall meeting.
member of Parliament|国会议员|She is the member of Parliament for this riding.
MPP|省议员（安省）|The MPP opened a new office.
MLA|省议员|The MLA spoke about health care.
cabinet|内阁|The prime minister shuffled his cabinet.
cabinet shuffle|内阁改组|There may be a cabinet shuffle this summer.
caucus|党团|The Liberal caucus met behind closed doors.
party|政党|Which party do you support?
party leader|党领袖|The party leader resigned after the loss.
leadership race|党魁竞选|The leadership race begins in the spring.
Liberal|自由党的|The Liberals formed a minority government.
Conservative|保守党的|The Conservatives promised to cut taxes.
NDP|新民主党|The NDP wants to expand pharmacare.
Bloc Québécois|魁人政团|The Bloc Québécois only runs candidates in Quebec.
Green Party|绿党|The Green Party won two seats.
majority government|多数派政府|They won a majority government.
minority government|少数派政府|A minority government needs support from other parties.
coalition|联合政府；联盟|The parties formed a coalition.
confidence vote|信任投票|The government survived a confidence vote.
seat|议席|The party gained ten seats.
incumbent|现任者|The incumbent won re-election.
re-election|连任|The mayor is running for re-election.
campaign|竞选活动|The campaign officially starts today.
campaign promise|竞选承诺|He broke his campaign promise.
platform|竞选纲领|The party released its platform.
debate|辩论|The leaders' debate is on Thursday night.
vote|投票|Make sure you vote on election day.
voter|选民|Voters are worried about the economy.
voter turnout|投票率|Voter turnout was low this year.
ballot|选票|Mark your ballot with an X.
advance poll|提前投票|Advance polls open on Friday.
polling station|投票站|Find your polling station online.
Elections Canada|加拿大选举局|Elections Canada says turnout was high.
by-election|补选|A by-election will be held in the riding.
snap election|提前选举|The premier called a snap election.
landslide|压倒性胜利|She won in a landslide.
concede|认输|The candidate conceded defeat last night.
victory speech|胜选演讲|He thanked his family in his victory speech.
policy|政策|The new policy affects all newcomers.
bill|议案|The bill would ban handguns.
pass|通过（法案）|The bill passed with support from the NDP.
law|法律|The new law takes effect next month.
regulation|规章；监管|The government introduced new regulations.
amendment|修正案|The opposition proposed an amendment.
take effect|生效|The changes take effect on July first.
repeal|废除|The province will repeal the tax.
ban|禁止；禁令|The city banned plastic bags.
mandate|授权；强制令|Voters gave the government a strong mandate.
jurisdiction|管辖权|Health care is a provincial jurisdiction.
federal government|联邦政府|The federal government will cover half the cost.
provincial government|省政府|The provincial government cut funding.
municipal|市政的|Municipal elections are held in October.
mayor|市长|The mayor promised to fix the potholes.
city council|市议会|City council approved the budget.
councillor|市议员|Call your local councillor.
lieutenant governor|省督|The lieutenant governor read the throne speech.
Governor General|总督|The Governor General is the King's representative.
throne speech|施政报告（王座演讲）|The throne speech outlined the government's plans.
question period|质询时间|The debate in question period got heated.
committee|委员会|A committee will study the issue.
hearing|听证会|The committee held a public hearing.
testify|作证|The CEO will testify before the committee.
inquiry|调查（公开）|The government launched a public inquiry.
commission|委员会；佣金|A commission will look into foreign interference.
watchdog|监督机构|The ethics watchdog found he broke the rules.
ethics commissioner|道德专员|The ethics commissioner opened an investigation.
conflict of interest|利益冲突|The minister was accused of a conflict of interest.
scandal|丑闻|The scandal hurt the party in the polls.
controversy|争议|The decision caused controversy.
criticism|批评|The plan faced heavy criticism.
critic|批评者；（反对党）评论员|The opposition health critic slammed the plan.
slam|猛烈抨击|Critics slammed the decision.
backlash|强烈反对|The government faced a backlash over the tax.
pressure|压力|The minister is under pressure to resign.
resign|辞职|The minister resigned on Friday.
resignation|辞职|He announced his resignation.
step down|辞职；下台|The CEO will step down next month.
appoint|任命|She was appointed as the new ambassador.
appointment|任命|The appointment was announced today.
spokesperson|发言人|A spokesperson for the minister declined to comment.
press conference|新闻发布会|The premier held a press conference.
news release|新闻稿|The city issued a news release.
decline to comment|拒绝评论|The company declined to comment.
confirm|证实|Police confirmed the death.
deny|否认|The minister denied the allegations.
claim|声称；说法|He claims he did nothing wrong.
allege|指控；声称|Police allege the man stole the car.
alleged|被指控的；涉嫌的|The alleged attacker was arrested.
accuse|指责；控告|She accused the government of lying.
call for|呼吁|Advocates are calling for more funding.
urge|敦促|Officials urge people to stay home.
pledge|承诺|The government pledged ten billion dollars.
vow|发誓；誓言|The premier vowed to fight the decision.
unveil|公布|The minister unveiled the new plan.
launch|启动|The city launched a new program.
roll out|推出|The vaccine will roll out next month.
crack down|严厉打击|Police are cracking down on speeding.
crackdown|打击行动|The crackdown on car theft is working.
backtrack|改变立场；收回|The government backtracked on the plan.
U-turn|政策急转弯|The government made a U-turn on the tax.
reverse|撤销；推翻|The court reversed the decision.
announce|宣布|Ottawa announced new rules for students.
announcement|声明；公告|The announcement surprised everyone.
Ottawa|渥太华（常指联邦政府）|Ottawa and the provinces reached a deal.
Queen's Park|安省议会（代指安省政府）|Queen's Park passed the bill.
first ministers|首脑会议（总理与省长）|The first ministers will meet in December.
federal-provincial|联邦与省之间的|The federal-provincial agreement covers health care.
transfer payments|转移支付|The provinces want bigger transfer payments.
equalization|均衡支付|Quebec receives equalization payments.
sovereignty|主权|Canada defended its Arctic sovereignty.
separatist|分离主义者|The separatist party is gaining support.
referendum|全民公投|Quebec held a referendum in 1995.
First Nations|第一民族（原住民）|First Nations leaders met with the minister.
Métis|梅蒂人|The Métis Nation signed a new agreement.
Inuit|因纽特人|Inuit communities face high food prices.
treaty|条约|The treaty was signed in 1876.
land claim|土地主张|The land claim has been in court for years.
residential schools|寄宿学校（原住民）|Survivors of residential schools shared their stories.
truth and reconciliation|真相与和解|Today is the National Day for Truth and Reconciliation.
apology|道歉|The government issued a formal apology.
compensation|赔偿|The families will receive compensation.
settlement|和解；赔偿协议|The class action ended in a settlement.
class action|集体诉讼|Customers launched a class action lawsuit.
lawsuit|诉讼|The family filed a lawsuit against the city.
sue|起诉|They are suing the company.
court|法院|The case is going to court.
judge|法官|The judge rejected the request.
jury|陪审团|The jury found him guilty.
trial|审判|The trial begins in March.
verdict|裁决|The jury reached a verdict.
guilty|有罪的|He pleaded guilty to fraud.
not guilty|无罪|She was found not guilty.
plead|认罪；抗辩|He pleaded not guilty.
sentence|判决；判刑|He was sentenced to five years in prison.
prison|监狱|He spent ten years in prison.
jail|拘留所；监狱|She spent the night in jail.
bail|保释|He was released on bail.
parole|假释|He is eligible for parole next year.
appeal|上诉|The family plans to appeal the decision.
Supreme Court|最高法院|The Supreme Court will hear the case.
Crown|公诉方（皇室）|The Crown is asking for a longer sentence.
prosecutor|检察官|The prosecutor called three witnesses.
defence lawyer|辩护律师|His defence lawyer says he's innocent.
witness|证人；目击者|Police are looking for witnesses.
evidence|证据|There was not enough evidence.
testimony|证词|Her testimony lasted two days.
charge|指控|Police laid charges against two men.
lay charges|提出指控|No charges have been laid.
charged|被起诉的|A man has been charged with murder.
arrest|逮捕|Police arrested three people.
custody|拘押；监护权|The suspect is in police custody.
detain|拘留|Two people were detained for questioning.
release|释放；发布|He was released without charges.
police|警察|Police are asking for the public's help.
RCMP|加拿大皇家骑警|The RCMP is investigating.
officer|警官|An officer was injured.
constable|警员|Constable Smith spoke to reporters.
investigation|调查|The investigation is ongoing.
investigator|调查员|Investigators are at the scene.
scene|现场|Police remain at the scene.
crime|犯罪|Crime rates fell last year.
criminal|罪犯；刑事的|He has a criminal record.
criminal record|犯罪记录|You can't get the job with a criminal record.
victim|受害者|The victim was taken to hospital.
suspect|嫌疑人|The suspect fled on foot.
murder|谋杀|The murder shocked the community.
homicide|凶杀|It's the city's tenth homicide this year.
manslaughter|过失杀人|He was convicted of manslaughter.
assault|袭击；殴打|He was charged with assault.
robbery|抢劫|There was a robbery at the bank.
theft|盗窃|Car thefts are rising in Ontario.
break-in|入室盗窃|There was a break-in on our street.
burglary|入室盗窃|Police are investigating a burglary.
shoplifting|商店盗窃|Shoplifting has increased in grocery stores.
fraud|诈骗|Seniors are often targets of fraud.
scam|骗局|Don't fall for this phone scam.
scammer|诈骗者|The scammer pretended to be from the CRA.
identity theft|身份盗用|Protect yourself from identity theft.
shooting|枪击|One person was injured in the shooting.
stabbing|持刀伤人|Police responded to a stabbing downtown.
gun violence|枪支暴力|The city wants to reduce gun violence.
firearm|枪支|Police seized several firearms.
drug|毒品；药物|Police found drugs in the car.
overdose|吸毒过量|Overdose deaths are rising.
opioid crisis|阿片类药物危机|The opioid crisis has killed thousands.
fentanyl|芬太尼|Fentanyl is responsible for most overdose deaths.
impaired driving|酒驾或药驾|He was charged with impaired driving.
drunk driving|酒驾|Drunk driving kills hundreds every year.
hit and run|肇事逃逸|Police are searching for the driver in a hit and run.
missing person|失踪人员|Police have issued a missing person alert.
Amber Alert|安珀警报（儿童失踪）|An Amber Alert was issued overnight.
search|搜寻|The search continues today.
rescue|救援|Rescue crews pulled two people from the water.
body|尸体|A body was found in the river.
coroner|验尸官|The coroner is investigating the death.
autopsy|尸检|An autopsy will be done this week.
hate crime|仇恨犯罪|Police are treating it as a hate crime.
terrorism|恐怖主义|He faces terrorism charges.
security|安全|Security has been increased at the airport.
national security|国家安全|The case raises national security concerns.
CSIS|加拿大安全情报局|CSIS warned about foreign interference.
foreign interference|外国干预|The inquiry looked at foreign interference in elections.
espionage|间谍活动|He was charged with espionage.
cyberattack|网络攻击|The hospital was hit by a cyberattack.
data breach|数据泄露|The company reported a data breach.
privacy|隐私|Privacy experts are worried.
human rights|人权|The group works to protect human rights.
discrimination|歧视|She filed a discrimination complaint.
racism|种族主义|The report found systemic racism.
protest|抗议|Hundreds joined the protest.
protester|抗议者|Protesters blocked the road.
demonstration|示威|The demonstration was peaceful.
rally|集会|Thousands attended the rally.
blockade|封锁|The blockade lasted three weeks.
convoy|车队|The trucker convoy arrived in Ottawa.
emergency powers|紧急权力|The government used emergency powers.
state of emergency|紧急状态|The city declared a state of emergency.
`);
