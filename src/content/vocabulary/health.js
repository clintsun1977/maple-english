import { parseWords } from "../parse.js";

// 生活：身体、健康、医疗
export default parseWords("life", `
family doctor|家庭医生|It's hard to find a family doctor in this town.
physician|医生（正式）|Talk to your physician before you start.
nurse practitioner|执业护士（可开药）|A nurse practitioner can write prescriptions.
specialist|专科医生|My doctor referred me to a specialist.
referral|转诊|You need a referral to see a specialist.
dentist|牙医|I have a dentist appointment tomorrow.
dental cleaning|洗牙|I get a dental cleaning twice a year.
cavity|蛀牙|The dentist found two cavities.
filling|补牙|I need a filling.
toothache|牙痛|I have a terrible toothache.
optometrist|验光师|The optometrist checked my eyes.
eye exam|眼科检查|Kids get free eye exams in some provinces.
glasses|眼镜|I need new glasses.
contact lenses|隐形眼镜|I wear contact lenses at work.
physiotherapy|物理治疗|Physiotherapy helped my back.
physiotherapist|物理治疗师|My physiotherapist gave me some exercises.
chiropractor|脊椎按摩师|He goes to a chiropractor for his neck.
massage therapist|按摩治疗师|Registered massage therapists are covered by some insurance plans.
counsellor|心理咨询师|Talking to a counsellor can help.
therapist|治疗师|She sees a therapist once a week.
mental health|心理健康|Mental health is just as important as physical health.
clinic|诊所|The clinic opens at eight thirty.
urgent care|紧急护理中心|Go to urgent care if it's not life-threatening.
emergency|紧急情况；急诊|Call 911 in an emergency.
ambulance|救护车|Someone called an ambulance.
paramedic|急救员|The paramedics arrived in five minutes.
hospital|医院|She was taken to the hospital.
admitted|住院|He was admitted to the hospital overnight.
discharged|出院|She was discharged this morning.
ward|病房|He's in the cardiac ward.
waiting room|候诊室|The waiting room was full.
triage|分诊|The triage nurse will see you first.
health insurance|医疗保险|Basic health insurance is provided by the province.
OHIP|安省医保|Bring your OHIP card to the appointment.
coverage|保险范围|Does my coverage include dental?
covered|保险覆盖的|Is this covered by my plan?
out of pocket|自掏腰包|We paid for it out of pocket.
benefits plan|福利计划|My work benefits plan covers glasses.
medical history|病史|Can you tell me about your medical history?
check-up|体检|It's time for your annual check-up.
physical|体检|I need a physical for my new job.
blood test|验血|The doctor ordered a blood test.
lab|化验室|Take this form to the lab.
results|结果|Your test results are normal.
X-ray|X光|You need an X-ray of your wrist.
ultrasound|超声波|The ultrasound showed nothing serious.
MRI|核磁共振|The wait for an MRI is three months.
scan|扫描检查|The doctor wants a CT scan.
diagnosis|诊断|What's the diagnosis?
diagnose|诊断|She was diagnosed with diabetes.
treatment|治疗|The treatment takes six weeks.
surgery|手术|He needs knee surgery.
operation|手术|The operation went well.
recover|康复|It will take a month to recover.
recovery|康复|Rest is important for recovery.
side effect|副作用|Drowsiness is a common side effect.
dose|剂量|Don't take more than the recommended dose.
dosage|用量|The dosage is printed on the label.
tablet|药片|Take one tablet twice a day.
pill|药丸|Swallow the pill with water.
capsule|胶囊|The capsules are easy to swallow.
over-the-counter|非处方的|You can buy it over the counter.
painkiller|止痛药|Take a painkiller if it hurts.
Tylenol|泰诺（止痛退烧药）|Take Tylenol for the fever.
ibuprofen|布洛芬|Ibuprofen helps with swelling.
antibiotic|抗生素|Antibiotics don't work for a cold.
cough syrup|止咳糖浆|This cough syrup makes me sleepy.
cold medicine|感冒药|I picked up some cold medicine.
ointment|药膏|Put this ointment on the rash.
bandage|绷带|Wrap a bandage around it.
Band-Aid|创可贴|Do you have a Band-Aid?
first aid kit|急救包|Keep a first aid kit in the car.
thermometer|体温计|Use the thermometer to check her temperature.
temperature|体温；温度|She has a high temperature.
fever|发烧|He's had a fever since last night.
cold|感冒|I caught a cold.
flu|流感|The flu is going around.
cough|咳嗽|I have a dry cough.
sore throat|喉咙痛|I have a sore throat.
runny nose|流鼻涕|My son has a runny nose.
stuffy nose|鼻塞|I have a stuffy nose.
sneeze|打喷嚏|I keep sneezing.
headache|头痛|I have a bad headache.
migraine|偏头痛|She gets migraines when she's stressed.
stomach ache|胃痛|My stomach aches after eating.
nausea|恶心|The medicine can cause nausea.
nauseous|感到恶心的|I feel nauseous.
throw up|呕吐|The baby threw up twice.
vomit|呕吐|He vomited after dinner.
diarrhea|腹泻|She has had diarrhea for two days.
constipation|便秘|Drink water to prevent constipation.
dizzy|头晕的|I feel dizzy when I stand up.
faint|晕倒；虚弱的|She fainted in the heat.
exhausted|筋疲力尽的|I'm exhausted after work.
fatigue|疲劳|Fatigue is a common symptom.
rash|皮疹|The baby has a rash on her face.
itchy|痒的|My skin is really itchy.
swollen|肿胀的|My ankle is swollen.
bruise|瘀伤|I have a big bruise on my leg.
cut|伤口；割伤|It's just a small cut.
bleeding|出血|Press here to stop the bleeding.
burn|烧伤；烫伤|I burned my hand on the stove.
sprain|扭伤|I sprained my ankle on the ice.
fracture|骨折|The X-ray shows a small fracture.
broken|断了的|I think my arm is broken.
cast|石膏|He has to wear a cast for six weeks.
crutches|拐杖|She's walking on crutches.
wheelchair|轮椅|The building is wheelchair accessible.
stitches|缝针|He needed five stitches.
infection|感染|The cut has an infection.
infected|感染的|The wound looks infected.
inflammation|炎症|The doctor said it's inflammation.
chronic|慢性的|She has chronic back pain.
acute|急性的|He has acute pain in his stomach.
pain|疼痛|On a scale of one to ten, how bad is the pain?
ache|疼痛|My whole body aches.
sharp pain|刺痛|I have a sharp pain in my side.
dull pain|隐痛|It's a dull pain that won't go away.
sore|酸痛的|My legs are sore from the gym.
stiff|僵硬的|My neck is stiff.
numb|麻木的|My fingers feel numb.
tingling|刺痛感；麻麻的|I have a tingling in my hand.
blood pressure|血压|Your blood pressure is a little high.
high blood pressure|高血压|He takes pills for high blood pressure.
cholesterol|胆固醇|Your cholesterol is too high.
diabetes|糖尿病|Diabetes runs in my family.
asthma|哮喘|My son has asthma.
inhaler|吸入器|Always carry your inhaler.
heart attack|心脏病发作|He had a heart attack last year.
stroke|中风|Know the signs of a stroke.
cancer|癌症|Early screening can find cancer sooner.
screening|筛查|Women over fifty should get breast cancer screening.
allergic reaction|过敏反应|She had an allergic reaction to the shrimp.
EpiPen|肾上腺素笔|My son carries an EpiPen.
seasonal allergies|季节性过敏|My seasonal allergies are bad in spring.
hay fever|花粉症|Hay fever makes my eyes itchy.
pregnant|怀孕的|My wife is pregnant.
pregnancy|怀孕|Congratulations on your pregnancy.
due date|预产期|Her due date is in March.
midwife|助产士|We chose a midwife for the birth.
give birth|分娩|She gave birth to a healthy boy.
newborn|新生儿|Newborns sleep a lot.
pediatrician|儿科医生|Our pediatrician is very kind.
immunization|免疫接种|Keep your child's immunization records.
shot|打针；注射|Kids need several shots before school.
booster|加强针|You can get your booster at the pharmacy.
flu shot|流感疫苗|I got my flu shot today.
checkup|体检|The baby has a checkup at six months.
weight|体重|The nurse will check your weight.
height|身高|What's your height?
healthy|健康的|Try to eat healthy food.
unhealthy|不健康的|Fast food is unhealthy.
diet|饮食；节食|You should change your diet.
nutrition|营养|Good nutrition is important for kids.
vitamin|维生素|Take vitamin D in winter.
vitamin D|维生素D|Many Canadians take vitamin D in winter.
exercise|锻炼|Try to exercise thirty minutes a day.
work out|健身|I work out three times a week.
gym|健身房|I joined a gym near my office.
stretch|伸展|Stretch before you run.
sleep|睡眠|You need more sleep.
insomnia|失眠|I've had insomnia for weeks.
stress|压力|Stress can make you sick.
stressed out|压力很大|I'm really stressed out at work.
anxiety|焦虑|Anxiety is very common.
depression|抑郁症|Depression is treatable.
burnout|倦怠|Many nurses are suffering from burnout.
lonely|孤独的|Many newcomers feel lonely at first.
homesick|想家的|I still get homesick sometimes.
crisis line|危机热线|Call the crisis line if you need to talk.
quit smoking|戒烟|My doctor told me to quit smoking.
smoke-free|禁烟的|All restaurants are smoke-free.
cannabis|大麻|Cannabis is legal in Canada.
sick note|病假条|My boss wants a sick note.
sick day|病假|I'm taking a sick day.
sick leave|病假|How many days of sick leave do we get?
contagious|传染性的|Is it contagious?
spread|传播|The virus spreads quickly.
virus|病毒|It's a virus, so antibiotics won't help.
bacteria|细菌|Wash your hands to kill bacteria.
germs|细菌；病菌|Kids bring home lots of germs from school.
hand sanitizer|洗手液（免洗）|Use hand sanitizer before eating.
mask|口罩|Some people still wear a mask on the bus.
isolate|隔离|Stay home and isolate if you're sick.
symptoms|症状|When did the symptoms start?
appointment reminder|预约提醒|You'll get an appointment reminder by text.
cancel an appointment|取消预约|I need to cancel my appointment.
reschedule|改期|Can I reschedule for next week?
no-show fee|爽约费|There's a fee if you miss your appointment.
virtual appointment|线上问诊|I had a virtual appointment with my doctor.
health line|健康热线|Call 811 to talk to a nurse.
pharmacy|药房|The pharmacy is inside the grocery store.
refill|续药|I need a refill of my blood pressure pills.
pick up a prescription|取处方药|I'll pick up the prescription after work.
generic|非品牌药的；通用的|The generic version is cheaper.
label|标签|Read the label carefully.
take with food|随餐服用|Take this medicine with food.
on an empty stomach|空腹|Don't take it on an empty stomach.
drowsy|昏昏欲睡的|This may make you drowsy.
expire|过期|This medicine expired last year.
organ donor|器官捐献者|I signed up to be an organ donor.
blood donation|献血|There's a blood donation clinic at the community centre.
wellness|健康（身心）|The company has a wellness program.
`);
