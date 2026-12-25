import { parseWords } from "../parse.js";

// 生活：工作求职、学校孩子、运动休闲
export default parseWords("life", `
job|工作|I'm looking for a job.
job posting|招聘启事|I saw the job posting on Indeed.
job fair|招聘会|There's a job fair at the convention centre.
resume|简历|Can you look at my resume?
cover letter|求职信|Always send a cover letter with your resume.
reference|推荐人|Can you give me two references?
recruiter|招聘人员|A recruiter called me about a position.
headhunter|猎头|A headhunter contacted me on LinkedIn.
networking|人脉拓展|Networking is the best way to find a job here.
Canadian experience|加拿大工作经验|Many employers ask for Canadian experience.
credential|资历证书|My credentials from China weren't recognized.
credential assessment|学历评估|I sent my degree for a credential assessment.
qualification|资格|What qualifications do you have?
skills|技能|What skills can you bring to the team?
interview|面试|I have a job interview on Monday.
phone screen|电话初筛|The first step is a short phone screen.
hire|雇用|They hired me after two interviews.
job offer|工作邀约|I got a job offer today.
salary|薪水|What is the salary for this position?
hourly wage|时薪|The hourly wage is twenty dollars.
paycheque|工资支票；工资|I get my paycheque every two weeks.
pay stub|工资单|Check your pay stub for deductions.
deductions|扣款|There are many deductions from my pay.
raise|加薪|I asked my boss for a raise.
bonus|奖金|We got a bonus at the end of the year.
overtime|加班|I worked ten hours of overtime this week.
full-time|全职|I'm looking for a full-time job.
part-time|兼职|She works part-time at a store.
contract position|合同岗位|It's a six-month contract position.
permanent|长期的；永久的|Is this a permanent position?
temporary|临时的|It's a temporary job for the summer.
probation period|试用期|There's a three-month probation period.
shift|班次|I work the night shift.
schedule|排班表|The new schedule is posted.
day off|休息日|Tomorrow is my day off.
vacation|假期|I have two weeks of vacation.
time off|休假|I need some time off next month.
boss|老板|My boss is very understanding.
manager|经理|I'll ask my manager.
supervisor|主管|Talk to your supervisor about it.
coworker|同事|My coworkers are friendly.
colleague|同事|She's a colleague from my old job.
team|团队|Our team has ten people.
team lead|组长|The team lead assigns the tasks.
employee|员工|The company has five hundred employees.
employer|雇主|My employer pays for training.
staff|员工|The staff are very helpful.
customer|顾客|The customer is always right.
client|客户|I'm meeting a client this afternoon.
meeting|会议|We have a meeting at ten.
agenda|议程|Please send the agenda before the meeting.
deadline|截止日期|The deadline is Friday.
project|项目|I'm working on a new project.
task|任务|I have too many tasks today.
report|报告|I need to finish this report.
presentation|演示；汇报|I'm giving a presentation tomorrow.
email|邮件|I'll send you an email.
reply|回复|Please reply by Friday.
call in sick|打电话请病假|I had to call in sick today.
quit|辞职|He quit his job last month.
resign|辞职|She resigned to start her own business.
two weeks' notice|提前两周辞职通知|I gave my two weeks' notice.
fired|被解雇|He got fired for being late.
laid off|被裁员|She was laid off last year.
severance|遣散费|They offered me eight weeks of severance.
record of employment|离职记录（ROE）|You need your record of employment to apply for EI.
workplace|工作场所|We need a safe workplace.
health and safety|健康与安全|Health and safety training is mandatory.
training|培训|New staff get two days of training.
orientation|入职培训|The orientation starts at nine.
promotion|晋升|She got a promotion last month.
performance review|绩效评估|My performance review is next week.
feedback|反馈|Thanks for the feedback.
work from home|在家办公|I work from home on Fridays.
remote work|远程工作|Remote work is popular now.
hybrid|混合办公的|My job is hybrid, three days in the office.
office|办公室|The office is on the fifth floor.
cubicle|隔间|My cubicle is near the window.
break room|休息室|There's free coffee in the break room.
lunch break|午休|I have a thirty-minute lunch break.
self-employed|自雇的|He's self-employed.
small business|小企业|She runs a small business.
side hustle|副业|Many people have a side hustle.
volunteer|志愿者；做志愿者|Volunteering is a good way to get experience.
union dues|工会会费|Union dues come off my paycheque.
benefits|福利|The job comes with good benefits.
school|学校|The school is a ten-minute walk.
daycare|日托|Daycare is very expensive.
child care|托儿服务|We are on a wait list for child care.
preschool|学前班|Our daughter goes to preschool.
kindergarten|幼儿园|He starts kindergarten in September.
elementary school|小学|Our son is in elementary school.
middle school|初中|Middle school starts in grade six or seven.
high school|高中|She graduated from high school last year.
grade|年级；分数|My daughter is in grade five.
report card|成绩单|Report cards come out in February.
parent-teacher interview|家长会|We have a parent-teacher interview on Thursday.
teacher|老师|Her teacher is very patient.
principal|校长|The principal called me.
classroom|教室|The classroom is on the second floor.
homework|家庭作业|Did you finish your homework?
assignment|作业；任务|The assignment is due on Monday.
test|测验|He has a math test tomorrow.
exam|考试|Final exams are in June.
field trip|实地考察；郊游|The class is going on a field trip to the museum.
permission form|家长同意书|Sign the permission form for the field trip.
school bus|校车|The school bus comes at eight.
lunch program|午餐计划|The school has a lunch program.
recess|课间休息|The kids play outside at recess.
snow day|下雪停课日|Tomorrow might be a snow day.
PA day|教师培训日（学生放假）|There's no school on PA days.
French immersion|法语沉浸课程|Our son is in French immersion.
ESL|英语作为第二语言课程|My daughter takes ESL classes.
tutor|家教|We hired a tutor for math.
after-school program|课后托管|The after-school program ends at six.
summer camp|夏令营|The kids go to summer camp in July.
bully|欺负；恶霸|My son is being bullied at school.
college|学院（加拿大多指专科）|He's studying at a community college.
university|大学|She's going to university in the fall.
tuition|学费|Tuition goes up every year.
student loan|学生贷款|I'm still paying off my student loan.
scholarship|奖学金|She got a scholarship.
degree|学位|I have a degree in engineering.
diploma|文凭|He has a college diploma.
certificate|证书|I got a certificate in accounting.
major|专业|What was your major?
course|课程|I'm taking an evening course.
semester|学期|The fall semester starts in September.
enroll|注册入学|I enrolled in an English course.
register|注册|Register online before August.
graduate|毕业；毕业生|She graduated last spring.
graduation|毕业典礼|The graduation ceremony is in June.
adult education|成人教育|Adult education classes are free.
LINC|新移民免费英语课|I'm taking LINC classes three days a week.
hockey|冰球|Hockey is Canada's favourite sport.
skate|滑冰；冰鞋|The kids learned to skate this winter.
skating rink|溜冰场|There's an outdoor skating rink in the park.
arena|体育馆（冰场）|The hockey game is at the local arena.
ski|滑雪|We go skiing in Whistler.
snowboard|单板滑雪|My son prefers snowboarding.
tobogganing|坐雪橇|Tobogganing is fun for the whole family.
hiking|徒步|We go hiking every weekend.
trail|小径|This trail goes around the lake.
camping|露营|Camping is popular in summer.
campsite|露营地|Book your campsite early.
national park|国家公园|Banff is a famous national park.
provincial park|省立公园|We stayed at a provincial park.
canoe|独木舟|We rented a canoe on the lake.
kayak|皮划艇|Kayaking is great exercise.
cottage|乡间小屋|We're going to the cottage this weekend.
cabin|小木屋|They rented a cabin in the woods.
lake|湖|Canada has millions of lakes.
beach|海滩|The beach is busy on weekends.
picnic|野餐|Let's have a picnic in the park.
bike|自行车|I ride my bike to work in summer.
bike lane|自行车道|The city added new bike lanes.
helmet|头盔|Always wear a helmet.
swim|游泳|The kids take swimming lessons.
swimming pool|游泳池|The community centre has a swimming pool.
lifeguard|救生员|The lifeguard is watching the kids.
soccer|足球|My daughter plays soccer.
basketball|篮球|The Raptors are Toronto's basketball team.
baseball|棒球|We went to a Blue Jays baseball game.
curling|冰壶|Curling is popular in small towns.
lacrosse|长曲棍球|Lacrosse is Canada's national summer sport.
game|比赛|Did you watch the game last night?
playoffs|季后赛|The Oilers made the playoffs.
Stanley Cup|斯坦利杯|Every hockey fan dreams of the Stanley Cup.
fan|粉丝；球迷|He's a big Canucks fan.
score|比分；得分|What's the score?
win|赢|We won the game.
lose|输|They lost three to two.
tie|平局|The game ended in a tie.
team jersey|球衣|He wears his team jersey every game day.
tickets|票|Tickets are sold out.
concert|音乐会|We went to a concert last night.
movie theatre|电影院|Let's go to the movie theatre.
museum|博物馆|The museum is free on Wednesday nights.
art gallery|美术馆|The art gallery has a new exhibit.
festival|节日；音乐节|The city has a jazz festival every summer.
fireworks|烟花|We watched the fireworks on Canada Day.
parade|游行|The Santa Claus parade is in November.
hobby|爱好|What are your hobbies?
gardening|园艺|My wife loves gardening.
fishing|钓鱼|We go fishing at the lake.
fishing licence|钓鱼许可证|You need a fishing licence.
board game|桌游|We play board games on Friday nights.
book club|读书会|I joined a book club at the library.
road trip|自驾游|We took a road trip to the Rockies.
travel|旅行|We love to travel.
trip|旅程|How was your trip?
flight|航班|My flight was delayed.
airport|机场|I'll pick you up at the airport.
boarding pass|登机牌|Have your boarding pass ready.
carry-on|随身行李|I only have a carry-on.
checked bag|托运行李|There's a fee for checked bags.
customs|海关|We went through customs quickly.
border|边境|The border wait was two hours.
hotel|酒店|We booked a hotel near the airport.
check in|办理入住|Check-in is at three p.m.
check out|退房|We have to check out by eleven.
sightseeing|观光|We went sightseeing in Quebec City.
tourist|游客|The city is full of tourists in summer.
souvenir|纪念品|I bought some maple candy as a souvenir.
`);
