import { parseCards } from "../../parse.js";

// 加拿大枪牌课程用语。例句用于理解课堂英语，不代替安全培训。
export default parseCards("firearms", `
PAL|枪支持有与购置许可证（加拿大枪牌）|/pæl/|Possession and Acquisition Licence|What's the difference between a PAL and a course report?|枪牌和课程成绩报告有什么区别？|pal
CFSC|加拿大枪支安全课程|/ˌsiː ɛf ɛs ˈsiː/|Canadian Firearms Safety Course|Is there a CFSC class this weekend?|这周末有加拿大枪支安全课吗？|C F S C
CRFSC|加拿大限制类枪支安全课程|/ˌsiː ɑr ɛf ɛs ˈsiː/|Canadian Restricted Firearms Safety Course|The school lists the CRFSC on a separate page.|学校把限制类枪支安全课单独列在另一页。|C R F S C
CFP|加拿大枪支计划|/ˌsiː ɛf ˈpiː/|Canadian Firearms Program|I found the CFP contact number on the website.|我在网站上找到了加拿大枪支计划的联系电话。|C F P
CFO|首席枪支官|/ˌsiː ɛf ˈoʊ/|Chief Firearms Officer|How do I contact the CFO in my province?|怎么联系我所在省的首席枪支官？|C F O
written test|笔试|/ˈrɪtən tɛst/|an exam with questions you answer in writing|How much time do we have for the written test?|笔试有多长时间？
practical test|实操考试|/ˈpræktɪkəl tɛst/|an exam in which you demonstrate skills|Can I ask the examiner to repeat a question during the practical test?|实操考试时可以请考官重复问题吗？
course report|课程成绩报告|/kɔrs rɪˈpɔrt/|a document showing the results of a course|Please check the spelling of your name on the course report.|请核对课程成绩报告上姓名的拼写。
licence renewal|执照续期|/ˈlaɪsəns rɪˈnuːəl/|the process of extending the validity of a licence|I got a reminder about my licence renewal.|我收到了执照续期提醒。
registration certificate|登记证书|/ˌrɛdʒɪˈstreɪʃən sərˈtɪfɪkət/|a document identifying a registered firearm|The instructor showed us a sample registration certificate.|老师给我们看了一份枪支登记证书样本。
firearm|枪支|/ˈfaɪərˌɑrm/|a gun, such as a rifle or a shotgun|The first chapter covers basic firearm safety.|第一章讲枪支安全基础。
non-restricted|非限制类的（枪支分类）|/ˌnɑn rɪˈstrɪktɪd/|classified as neither restricted nor prohibited|We discussed safe storage for non-restricted firearms.|我们讨论了非限制类枪支的安全存放。
restricted|限制类的（枪支分类）|/rɪˈstrɪktɪd/|subject to special legal limits as a distinct class of firearm|The instructor explained the difference between restricted and prohibited firearms.|教员讲解了限制类和禁止类枪支的区别。
prohibited|禁止类的（枪支分类）|/proʊˈhɪbɪtɪd/|in a category that the law generally forbids people to possess|The chart has a separate column for prohibited firearms.|表格里有一栏专门列出禁止类枪支。
rifle|步枪|/ˈraɪfəl/|a long gun with spiral grooves inside the barrel|Can you point to the rifle in the picture?|你能指出图中哪一支是步枪吗？
shotgun|霰弹枪|/ˈʃɑtˌɡʌn/|a long gun typically designed to fire shells containing pellets|The instructor drew a shotgun on the board.|老师在白板上画了一支霰弹枪。
handgun|手枪|/ˈhændˌɡʌn/|a firearm designed to be held and fired with one hand|The diagram shows the parts of a handgun.|这张图展示了手枪的各个部件。
muzzle|枪口|/ˈmʌzəl/|the open end of a barrel where a projectile exits|What does the instructor mean by muzzle control?|老师说的“枪口方向控制”是什么意思？
barrel|枪管|/ˈbærəl/|the tube a projectile travels through|The arrow points to the barrel.|箭头指向枪管。
chamber|弹膛|/ˈtʃeɪmbər/|the part of a firearm that holds a cartridge for firing|I mixed up the chamber and the magazine on the quiz.|小测时我把弹膛和弹匣弄混了。
action|枪机机构；枪械运作机构|/ˈækʃən/|the mechanism that handles ammunition in a firearm|The word action refers to a mechanism here.|这里的 action 指的是机械装置。
magazine|弹匣；弹仓|/ˈmæɡəˌziːn/|a device that holds and feeds cartridges|In this paragraph, magazine means a part of a firearm.|这一段里的 magazine 指枪支的一个部件。
trigger|扳机|/ˈtrɪɡər/|the part pressed to fire a gun|The trigger is labelled in red on the diagram.|图上的扳机用红色标出。
trigger guard|扳机护圈|/ˈtrɪɡər ɡɑrd/|the protective loop around the trigger|Which label points to the trigger guard?|哪个标注指向扳机护圈？
safety catch|保险装置；保险扣|/ˈseɪfti kætʃ/|a device intended to help prevent accidental firing|The instructor explained the limits of a safety catch.|教员讲解了保险装置的局限性。
stock|枪托|/stɑk/|the part of a long gun that rests against the shoulder|The stock in this photo is made of wood.|照片中这支枪的枪托是木制的。
ammunition|弹药（不可数）|/ˌæmjəˈnɪʃən/|cartridges or shells for use in firearms|We reviewed the vocabulary for ammunition storage.|我们复习了弹药存放的相关词汇。
cartridge|一发完整的枪弹|/ˈkɑrtrɪdʒ/|a single complete round of ammunition|Is a bullet the same thing as a cartridge?|弹头和一整发枪弹是同一个东西吗？
bullet|弹头|/ˈbʊlɪt/|the projectile in a rifle or pistol cartridge|The picture shows the bullet as one part of the cartridge.|图中显示弹头是整发枪弹的一部分。
calibre|口径（加拿大拼法）|/ˈkælɪbər/|a measure of the diameter of a bore or bullet|The Canadian manual spells calibre with an R before the E.|加拿大教材里 calibre 的拼法是 R 在 E 前。
unloaded|未装弹的|/ʌnˈloʊdɪd/|containing no ammunition|Never assume a firearm is unloaded.|切勿想当然地认为枪里没有弹药。
safe direction|安全方向|/seɪf dəˈrɛkʃən/|a direction in which an accidental discharge would cause no injury|The instructor asked what a safe direction meant in that setting.|教员问在那种环境下什么才算安全方向。
accidental discharge|意外击发；走火|/ˌæksəˈdɛntəl ˈdɪstʃɑrdʒ/|an unintended firing of a gun|The lesson focused on preventing an accidental discharge.|这节课重点讲怎样预防走火。
misfire|哑火；未能击发|/ˌmɪsˈfaɪər/|a failure of a cartridge to fire as expected|I asked the instructor to define a misfire.|我请教员解释什么叫哑火。
cease fire|停止射击（口令）|/siːs ˈfaɪər/|a command to stop shooting immediately|We heard the range officer call out, “Cease fire!”|我们听到靶场安全员喊：“停止射击！”
range officer|靶场安全员|/reɪndʒ ˈɔfɪsər/|the person in charge of safety on a shooting range|The range officer went over the rules with our group.|靶场安全员带我们这组过了一遍规定。
eye protection|眼部防护装备|/aɪ prəˈtɛkʃən/|equipment worn to protect the eyes|Do these glasses count as eye protection?|这副眼镜算眼部防护装备吗？
hearing protection|听力防护装备|/ˈhɪrɪŋ prəˈtɛkʃən/|earplugs or earmuffs that reduce noise exposure|The safety poster shows two types of hearing protection.|安全海报上展示了两种听力防护装备。
trigger lock|扳机锁|/ˈtrɪɡər lɑk/|a locking device designed to block access to the trigger|The photo shows a trigger lock and a carrying case.|照片里有一把扳机锁和一个携行箱。
secure storage|安全存放|/sɪˈkjʊr ˈstɔrɪdʒ/|storage designed to prevent unauthorized access|Which chapter covers secure storage and transportation?|哪一章讲安全存放和运输？
`);
