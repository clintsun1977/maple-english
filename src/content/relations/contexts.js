// 按词卡例句选义。每行是词卡标识、近义词或等义表达、反义词。
// 不自动反向添加，例如 provincial 在本课指省级，不是 federal 的严格反义词。
export default `
federal|national 国家级的（指政府层级）;federally administered 联邦管辖的|non-federal 非联邦的
provincial|province-level 省级的;of a province 一个省的
premier|provincial leader 省政府领导人;head of the provincial government 省政府首脑
minister|cabinet minister 内阁部长;department head 部门负责人
opposition|opposition parties 在野各党;parties out of power 非执政党
legislation|laws 法律法规;lawmaking 立法
election|vote 投票选举;ballot 投票表决
riding|electoral district 选区;constituency 选区
candidate|contender 竞选者;nominee 被提名人
poll|opinion survey 民意调查;opinion poll 民调
announce|declare 宣布;make public 公布|keep secret 保密
spokesperson|representative 代表;spokeswoman 女发言人;spokesman 男发言人
statement|declaration 声明;announcement 公告
according to|as reported by 据……报道;as stated by 据……所说
allegation|accusation 指控;unproven claim 未证实的说法
investigate|look into 调查;examine 仔细调查
charged with|accused of 被控告……;formally accused of 被正式指控……
ruling|judgement 判决;court decision 法院裁决
indigenous|native 原住民的;aboriginal 原住民的（旧称）|non-Indigenous 非原住民的
reconciliation|restoration of relations 关系修复;rapprochement 关系改善|estrangement 疏远
economy|economic system 经济体系
inflation|rising prices 物价上涨;price inflation 物价膨胀|deflation 通货紧缩
interest rate|rate of interest 利率
mortgage|home loan 住房贷款;housing loan 购房贷款
affordability|financial accessibility 经济上可负担的程度|unaffordability 难以负担
cost of living|living costs 生活开支;living expenses 生活费用
budget|spending plan 开支计划;financial plan 财务计划
deficit|shortfall 缺口;budget gap 预算缺口|surplus 盈余
tariff|customs duty 关税;import tax 进口税
trade|commerce 商业贸易;exchange of goods 商品交换
recession|economic downturn 经济下滑;slump 经济低迷|economic boom 经济繁荣
unemployment rate|jobless rate 失业率
layoff|job cut 裁员;staff reduction 人员缩减
minimum wage|wage floor 工资下限;minimum pay 最低报酬|wage ceiling 工资上限
strike|walkout 罢工;work stoppage 停工
union|labour union 工会;trade union 行业工会
negotiation|talks 谈判;bargaining 协商议价
surge|sharp rise 大幅上升;spike 猛增|plunge 暴跌;sharp drop 骤降
decline|decrease 减少;drop 下降|increase 增长;rise 上升
record high|all-time high 历史最高点|record low 历史新低
funding|financing 资金支持;financial support 财政支持
invest|put money into 投资于;finance 资助|divest 撤资
shortage|lack 缺乏;scarcity 稀缺|surplus 过剩;abundance 充足
immigration|migration into a country 迁入一个国家|emigration 移居国外
permanent resident|permanent residency holder 永久居留权持有人|temporary resident 临时居民
citizenship|citizen status 公民身份
health care|medical care 医疗服务;health services 卫生服务
emergency room|emergency department 急诊科
wait time|waiting time 等候时间
outbreak|flare-up 突然暴发;disease outbreak 疫情暴发
vaccine|immunizing agent 免疫制剂
recall|product recall 产品召回;withdrawal from sale 下架撤回
infrastructure|basic facilities 基础设施;essential systems 基本设施与系统
transit|public transportation 公共交通;public transport 公共运输
wildfire|wildland fire 野外大火;forest fire 森林大火
evacuation order|order to evacuate 疏散命令
forecast|prediction 预测;outlook 前景预报
warning|alert 警报;caution 警告
power outage|blackout 停电;power failure 电力中断|power restoration 恢复供电
flooding|inundation 水淹;overflow 漫溢
emissions|discharges 排放物;released gases 排放的气体
crash|collision 碰撞;traffic accident 交通事故
suspect|suspected offender 涉嫌违法的人
survey|questionnaire 问卷;poll 民调
community|local population 当地居民;neighbourhood 街区
appointment|scheduled visit 预约就诊;booking 预约
walk-in clinic|no-appointment clinic 无需预约的诊所
prescription|doctor's order 医生开的医嘱;medication order 用药医嘱
pharmacist|chemist 药剂师（英式）;druggist 药剂师（旧称）
health card|health insurance card 医疗保险卡
symptom|sign of illness 疾病征兆;manifestation 症状表现
landlord|lessor 出租人;property owner 业主
tenant|renter 租户;lessee 承租人
lease|rental agreement 租赁协议;tenancy agreement 租房合同
utilities|utility bills 水电等公共服务账单
hydro|electricity 电力;electric bill 电费账单
deposit|security deposit 押金;down payment 首付款|withdrawal 取款（对应存款）
chequing account|checking account 活期账户（美式）;current account 活期账户（英式）
e-transfer|electronic transfer 电子转账
receipt|proof of purchase 购买凭证;sales slip 购物小票
refund|reimbursement 退还费用;money back 退款
exchange|swap 交换;replacement 换货
tip|gratuity 小费
the bill|the check 餐厅账单（美式）
take-out|takeaway 外带餐食;food to go 打包带走的食物|dine-in 堂食
double-double|coffee with two creams and two sugars 双奶双糖咖啡
loonie / toonie|one-dollar coin 一元硬币;two-dollar coin 两元硬币
toque|knit cap 针织帽;beanie 贴头毛线帽
washroom|restroom 洗手间;bathroom 卫生间
line-up|queue 队伍;line 排队的队伍
rush hour|peak hours 高峰时段|off-peak hours 非高峰时段
detour|alternate route 替代路线;diversion 绕行路线
slippery|slick 滑的;slippery underfoot 脚下打滑的|non-slip 防滑的
garbage day|trash collection day 收垃圾的日子
postal code|postcode 邮政编码
tax return|tax filing 纳税申报
benefit|allowance 津贴;financial assistance 经济补助
eligible|qualified 有资格的;entitled 有权获得的|ineligible 不符合资格的
apply for|request 正式申请;submit an application for 提交……的申请
fill out|complete 填好;fill in 填写
available|free 有空的;accessible 可获得的|unavailable 没空的；无法获得的
neighbourhood|local area 附近地区;district 街区
snowstorm|snow squall 短时强降雪;blizzard 暴风雪
windchill|wind chill factor 风寒指数
figure out|work out 想明白;understand 理解
run out of|use up 用完;exhaust 耗尽
pick up|collect 接取;come and get 来接|drop off 送到
drop off|deliver 送到;let out 让某人下车|pick up 接走；取走
look into|investigate 调查;examine 查看
sign up|register 注册;enrol 报名|withdraw 退出
show up|turn up 出现;arrive 到场|stay away 不出席
deal with|handle 处理;cope with 应付|ignore 不理会
end up|wind up 最终落得;eventually become 最后变成
check out|take a look at 看一看;examine 仔细看看
set up|establish 建立;arrange 安排|dismantle 拆除
get by|manage 设法应付;make ends meet 维持生计
hang on|wait 等一下;hold on 稍等
sort out|resolve 解决;organize 整理
catch up|get up to date 了解近况;get back in touch 恢复联系
put off|postpone 推迟;delay 延迟|move up 提前
come up with|think of 想到;devise 构思出
turn down|reject 拒绝;refuse 回绝|accept 接受
go over|review 复习;check 仔细检查
fill in|stand in for 替班;brief 给某人介绍情况
short|brief 短暂的;of small stature 个子矮的|long 长的;tall 高个子的
light|lightweight 轻的;bright 明亮的|heavy 重的;dark 黑暗的
soft|pliable 柔软的;gentle 柔和的|hard 硬的;firm 坚实的
close|near 靠近的;intimate 亲密的|distant 疏远的;far 遥远的
open|accessible 可进入的;uncover 打开盖子|closed 关闭的;shut 关上
right|correct 正确的;entitlement 权利|wrong 错误的（对应正确）
hard|difficult 困难的;challenging 有挑战的;diligently 努力地|easy 容易的
notice|spot 注意到;notification 通知;announcement 公告|overlook 忽视
produce|make 生产;fruit and vegetables 水果蔬菜
raise|increase 提高;bring up 抚养|lower 降低
rise|increase 增加;go up 上升|fall 下降;drop 下跌
drop|fall 下降;decrease 减少|rise 上升;increase 增加
book|reserve 预订;volume 书册
government|administration 政府;governing body 管理机构
present|gift 礼物;current 当前的;show 展示
plant|factory 工厂;living vegetation 植被
lead|guide 引领;cause 导致
case|situation 情况;lawsuit 诉讼案件
issue|problem 问题;publish 发行
control|manage 管理;regulate 调控
current|present 目前的;existing 现行的|former 以前的
firearms:pal|Possession and Acquisition Licence 枪支持有与购置许可证
firearms:cfsc|Canadian Firearms Safety Course 加拿大枪械安全课程
firearms:crfsc|Canadian Restricted Firearms Safety Course 加拿大限制类枪械安全课程
firearms:cfp|Canadian Firearms Program 加拿大枪械计划
firearms:cfo|Chief Firearms Officer 首席枪械官
firearms:written test|written exam 笔试;written examination 书面考试
firearms:practical test|practical exam 实操考试;hands-on assessment 实操评估
firearms:licence renewal|renewing a licence 续办许可证
firearms:registration certificate|proof of registration 登记证明
firearms:firearm|gun 枪械
firearms:restricted|subject to restrictions 受限制的
firearms:prohibited|banned 被禁的;forbidden 不允许的|permitted 获准的
firearms:ammunition|ammo 弹药（口语）
firearms:unloaded|not loaded 未装弹的|loaded 已装弹的
firearms:accidental discharge|unintentional discharge 意外击发
firearms:cease fire|stop firing 停止射击
casi:casi|Canadian Association of Snowboard Instructors 加拿大单板滑雪教练协会
casi:level 1 instructor|first-level instructor 一级教练
casi:evaluator|assessor 考评员;examiner 考官
casi:teaching evaluation|teaching assessment 教学评估
casi:riding evaluation|riding assessment 滑行评估
casi:basics|fundamentals 基础知识;essentials 基本要领
casi:sliding|gliding 滑行
casi:control|maintaining control 保持控制
casi:turning|changing direction 改变方向
casi:flow|smooth movement 流畅的动作
casi:lesson plan|lesson outline 教学大纲;teaching plan 教学计划
casi:progression|step-by-step sequence 循序渐进的步骤
casi:demonstration|demo 示范（口语）;example 示范动作
casi:teaching cue|instructional prompt 教学提示
casi:positive feedback|encouraging comments 鼓励性的点评;praise 表扬
casi:class management|group management 学员管理
casi:terrain selection|choice of terrain 地形选择
casi:core competencies|key skills 核心技能
casi:regular stance|left foot forward 左脚在前
casi:goofy stance|right foot forward 右脚在前
casi:ride switch|ride with the other foot forward 换非惯用脚在前滑行
casi:strap in|fasten the straps 扣紧绑带|unstrap 解开绑带
casi:nose|front of the board 板头
casi:tail|back of the board 板尾
slang:meme|internet joke 网络梗;viral image 疯传的梗图
slang:go viral|spread rapidly 迅速传播;blow up 突然爆火
slang:low-key|kind of 有点;secretly 暗暗地|high-key 毫不掩饰地
slang:high-key|very 非常;openly 毫不掩饰地|low-key 暗暗地
slang:no cap|for real 真的;no lie 不骗你
slang:sus|suspicious 可疑的;sketchy 不太靠谱的
slang:cringe|embarrassing 让人尴尬的;awkward 尴尬的
slang:slay|nail it 干得漂亮;do an amazing job 表现出色
slang:rizz|charm 魅力;charisma 个人魅力
slang:hits different|feels different 感受很不一样
slang:let him cook|give him a chance 让他发挥一下
slang:i'm cooked|I'm done for 我完了
slang:mid|mediocre 平庸的;so-so 一般般|outstanding 出色的
slang:salty|bitter 愤愤不平的;annoyed 恼火的
slang:flex|show off 炫耀;brag 吹嘘
slang:humblebrag|disguised boast 变相炫耀
slang:delulu|delusional 不切实际的
slang:plot twist|unexpected turn 意外转折
slang:hot take|controversial opinion 有争议的观点
slang:spill the tea|share the gossip 分享八卦
slang:throw shade|make a subtle dig 暗讽
slang:clap back|hit back 回击;retort 反驳
slang:ghost|cut off contact suddenly 突然断联
slang:red flag|warning sign 警示信号|green flag 积极信号
slang:green flag|good sign 好迹象|red flag 危险信号
chat:lol|laughing out loud 哈哈大笑;that's hilarious 太好笑了
chat:lmao|laughing my ass off 笑死了（粗俗）;cracking up 笑翻了
chat:omg|oh my gosh 我的天;oh my God 我的天
chat:btw|by the way 顺便说一句
chat:tbh|to be honest 说实话;honestly 坦白地说
chat:ngl|not gonna lie 说真的;honestly 老实说
chat:idk|I don't know 我不知道;I'm not sure 我不确定
chat:ikr|I know, right? 就是啊，对吧
chat:imo|in my opinion 我认为;in my view 依我看
chat:imho|in my humble opinion 依我拙见
chat:brb|be right back 马上回来;back in a minute 一会儿就回来
chat:afk|away from keyboard 暂时离开电脑
chat:ttyl|talk to you later 回头聊;catch you later 待会儿聊
chat:gtg|got to go 得走了;I have to go 我得走了
chat:omw|on my way 在路上
chat:lmk|let me know 告诉我
chat:hmu|hit me up 联系我;get in touch 和我联系
chat:nvm|never mind 算了;forget it 别在意
chat:np|no problem 没问题;no worries 不用担心
chat:ty|thank you 谢谢;thanks 多谢
chat:rn|right now 就现在;at the moment 此刻
chat:fr|for real 真的;seriously 说真的
chat:smh|shaking my head 摇头表示无语
chat:iykyk|if you know, you know 懂的都懂
chat:irl|in real life 在现实生活中
chat:dm|direct message 私信;private message 私人消息
chat:op|original poster 原帖作者
chat:pov|point of view 视角;perspective 视角
chat:fyp|for you page 个性化推荐页
chat:tl;dr|too long, didn't read 太长没读;in short 简而言之
chat:afaik|as far as I know 据我所知
chat:iirc|if I recall correctly 如果我没记错
chat:til|today I learned 今天才知道
chat:ama|ask me anything 有问必答
chat:eli5|explain like I'm five 请用简单易懂的话解释
casi:quickride|CASI's beginner teaching system 加拿大单板初学者教学体系
casi:s.a.f.e.|static, active, free, experimentation 静态、动态、自由练习、尝试变化
casi:centred and mobile position|a balanced, flexible stance 居中灵活的站姿
casi:turning with the lower body|steering with the legs 用腿带动转向
casi:balance along the working edge|balance on the engaged edge 在受力刃上保持平衡
casi:bindings|snowboard bindings 单板固定器
casi:heel edge|heelside edge 脚跟侧板刃
casi:toe edge|toeside edge 脚尖侧板刃
casi:skating|pushing with one foot 单脚蹬滑
casi:straight running|gliding straight 直线滑行
casi:j-turn|a J-shaped turn 形似字母J的转弯
casi:sideslipping|sliding sideways 横向侧滑
casi:pendulum|falling leaf 落叶飘
casi:traverse|ride across the slope 横穿雪坡
casi:garland|a series of partial turns on one edge 同刃连续半弯
casi:fall line|the steepest line down the slope 坡面最陡的下滑方向
casi:edge change|switching edges 换刃
casi:beginner turns|basic turns 基础转弯
casi:linked turns|connected turns 连续转弯
casi:intermediate sliding turns|intermediate skidded turns 中级搓雪弯
casi:open carved turns|open carving turns 开放式刻滑弯
casi:turn shape|the shape of the arc 滑行弧线的形状
casi:speed control|managing your speed 控制滑行速度
casi:pivot|board rotation 板身转向
casi:edging|tilting the board onto its edge 立刃
casi:pressure control|managing pressure on the board 控制施加到雪板上的压力
casi:timing and coordination|when and how movements work together 动作的时机与配合
casi:flexion|bending the joints 屈关节|extension 伸展
casi:extension|straightening the joints 伸关节|flexion 屈曲
casi:inclination|leaning into the turn 向弯内倾斜
casi:angulation|creating angles at the joints 通过关节弯曲使身体成角
casi:edge grip|edge hold 板刃抓雪力
casi:groomed run|groomed trail 压过雪的雪道
casi:gentle slope|mild incline 缓坡|steep slope 陡坡
casi:check uphill|look up the slope 朝坡上方看
casi:one at a time|one by one 逐个进行|all at once 同时进行
firearms:course report|course results document 课程成绩单
firearms:non-restricted|in the non-restricted category 属于非限制类别
firearms:rifle|a long gun with a rifled barrel 带膛线的长枪
firearms:shotgun|a long gun designed for shot shells 霰弹枪的描述性说法
firearms:handgun|a gun designed for one hand 手枪的描述性说法
firearms:muzzle|the open end of the barrel 枪管前端开口
firearms:barrel|gun barrel 枪管
firearms:chamber|cartridge chamber 弹膛
firearms:action|operating mechanism 枪械运作机构
firearms:magazine|ammunition magazine 弹匣
firearms:trigger|gun trigger 枪械扳机
firearms:trigger guard|protective loop around the trigger 扳机外的护圈
firearms:safety catch|safety mechanism 保险装置
firearms:stock|gunstock 枪托
firearms:cartridge|round of ammunition 一发完整的枪弹
firearms:bullet|projectile 弹头（泛指发射物）
firearms:calibre|caliber 口径（美式拼法）
firearms:safe direction|a direction away from danger 远离危险的方向（释义）
firearms:misfire|failure to fire 未能击发
firearms:range officer|range safety officer 靶场安全员
firearms:eye protection|protective eyewear 防护眼具
firearms:hearing protection|ear protection 听力防护
firearms:trigger lock|trigger locking device 扳机锁
firearms:secure storage|safe storage 安全存放
`;
