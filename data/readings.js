// Bài đọc tự soạn. Bài ghi "Bài giả lập" dùng số liệu hư cấu, KHÔNG phải bằng chứng y khoa.
// q: [câu hỏi, 'đúng; sai; sai', giải thích] hoặc [nhận định, 'T' | 'F' | 'NG', giải thích]
export const READINGS = [
{ id: 'ward-day', lv: 1, kind: 'Y khoa', title: "A day on the children's ward", body: `Linh is a nurse. She works on a children's ward in a big hospital. Her day starts at seven. First, she reads the notes from the night nurse. Then she visits every child in her rooms.

Today there are eight children on the ward. Nam is five years old. He has a cough and a fever. Linh checks his temperature and gives him some water. His mother is worried, so Linh sits down and talks to her.

At noon, a new patient arrives. She is a little girl with a broken arm. She is crying because her arm hurts. Linh shows her a small toy bear, and the girl smiles.

Linh finishes work at four in the afternoon. She is tired, but she is happy. Nam does not have a fever now.`,
 gloss: 'ward=khoa, buồng bệnh; notes=ghi chép; temperature=nhiệt độ; worried=lo lắng; broken arm=gãy tay; arrives=đến',
 q: [['What does Linh do first?', 'She reads the notes; She visits the children; She checks Nam', 'Câu "First, she reads the notes from the night nurse."'], ['Why does Linh sit down with Nam\'s mother?', 'The mother is worried; The mother is sick; The mother has a question about food', '"His mother is worried, so Linh sits down..."'], ['The girl has a fever.', 'NG', 'Bài chỉ nói bé gãy tay và đang khóc, không nhắc tới sốt.'], ['Nam still has a fever at four o\'clock.', 'F', '"Nam does not have a fever now."']] },
{ id: 'email-schedule', lv: 1, kind: 'TOEIC', title: 'Email: a change of room', body: `To: All staff
From: Maria Santos, Office Manager
Subject: Friday meeting

Hello everyone,

Our Friday meeting is in a new room this week. Please come to Room 12 on the second floor. Room 5 is closed because workers are painting the walls.

The meeting starts at 10 a.m., not 9 a.m. It will finish before lunch. Please bring your laptop.

If you cannot come, send me an email before Thursday.

Thank you,
Maria`,
 gloss: 'staff=nhân viên; closed=đóng cửa; painting=sơn; bring=mang theo; floor=tầng',
 q: [['Why is Room 5 closed?', 'The walls are being painted; It is too small; Another group is using it', '"Room 5 is closed because workers are painting the walls."'], ['What time does the meeting start?', '10 a.m.; 9 a.m.; 12 p.m.', '"starts at 10 a.m., not 9 a.m."'], ['What should people do if they cannot come?', 'Email Maria before Thursday; Call Maria on Friday; Go to Room 5', 'Câu cuối của thư.']] },
{ id: 'hand-washing', lv: 2, kind: 'Y khoa', title: 'Clean hands save lives', body: `Clean hands are one of the simplest ways to stop infection. Germs move easily from one person to another. We touch a door, a phone or a bed, and then we touch our face. In a hospital this is a bigger problem, because many patients are already weak.

Visitors can help. Wash your hands or use alcohol gel when you enter the room and again when you leave. Use enough gel to cover both hands, and rub them together until they are dry. If your hands look dirty, use soap and water instead of gel.

You may also remind the staff. Some families feel shy about this, but it is not rude to ask, "Have you cleaned your hands?" Good doctors and nurses will thank you.

Finally, please stay at home if you have a cold. Your child will miss you, but you will protect the other children on the ward.`,
 gloss: 'germs=vi trùng; weak=yếu; visitors=người thăm bệnh; gel=dung dịch sát khuẩn; rub=chà xát; soap=xà phòng; remind=nhắc nhở; shy=ngại; rude=bất lịch sự; protect=bảo vệ',
 q: [['When should visitors clean their hands?', 'When entering and leaving the room; Only when leaving; Only after touching the patient', 'Đoạn 2: "when you enter the room and again when you leave".'], ['What should you do if your hands look dirty?', 'Use soap and water; Use more gel; Ask a nurse for gloves', '"use soap and water instead of gel"'], ['It is rude to ask staff about clean hands.', 'F', '"it is not rude to ask"'], ['Most infections in hospitals come from visitors.', 'NG', 'Bài không nêu nguồn của đa số ca nhiễm.']] },
{ id: 'conference-notice', lv: 2, kind: 'TOEIC', title: 'Notice: conference registration', body: `CHILD HEALTH CONFERENCE
Registration information

Registration for this year's conference opens on March 1. Early registration costs $80 and ends on April 15. After that date, the price is $110. Students pay $40 at any time, but they must show a student card.

The fee includes lunch on both days and entry to all talks. It does not include the workshops on Sunday morning. Each workshop costs $25, and places are limited to 20 people, so please book early.

If you need to cancel, write to us at least two weeks before the conference to receive a full refund. We cannot give refunds after that time, but you may send a colleague in your place.

The hotel next to the conference center offers a lower price to our guests. Use the word CHILD when you book.`,
 gloss: 'registration=đăng ký; fee=lệ phí; includes=bao gồm; entry=quyền vào cửa; workshops=buổi thực hành; limited=giới hạn; cancel=hủy; refund=hoàn tiền; colleague=đồng nghiệp; guests=khách',
 q: [['How much does a doctor pay on May 1?', '$110; $80; $40', 'Sau ngày 15 tháng 4, giá là $110.'], ['What is NOT included in the fee?', 'The Sunday workshops; Lunch; The talks', '"It does not include the workshops on Sunday morning."'], ['What can you do if you cancel one week before?', 'Send a colleague; Get a full refund; Get half of the money', 'Dưới hai tuần: không hoàn tiền nhưng được cử người thay.'], ['The hotel is owned by the conference organizers.', 'NG', 'Bài chỉ nói khách sạn ở cạnh và có giá ưu đãi.']] },
{ id: 'fever-leaflet', lv: 3, kind: 'Y khoa', title: 'Parent leaflet: when your child has a fever', body: `Fever is a normal response to infection. It is a sign that the body is fighting germs, and in most cases it is not dangerous in itself. How your child looks and behaves is usually more important than the number on the thermometer.

At home, offer small drinks often and dress your child in light clothing. There is no need to wake a child who is sleeping comfortably just to check the temperature. If your child is upset or in pain, you may give a fever medicine. Always follow the instructions on the label, and ask a pharmacist if you are unsure about the amount.

Some children need to be seen quickly. A baby younger than three months with a fever should be examined by a doctor without delay. You should also seek urgent care if your child is hard to wake, has trouble breathing, has a stiff neck, or has a rash that does not fade when you press a glass against it.

Trust your instincts. If you feel that something is seriously wrong, get help, even if the fever is not very high.`,
 gloss: 'response=phản ứng; in itself=bản thân nó; behaves=cư xử; thermometer=nhiệt kế; comfortably=thoải mái; upset=khó chịu, quấy; label=nhãn; pharmacist=dược sĩ; unsure=không chắc; without delay=không chậm trễ; urgent care=chăm sóc khẩn; stiff neck=cứng cổ; fade=nhạt đi; instincts=trực giác',
 q: [['According to the leaflet, what matters most?', "The child's appearance and behavior; The exact temperature; The type of thermometer", 'Đoạn 1: "How your child looks and behaves is usually more important..."'], ['Parents should wake a sleeping child to check the temperature.', 'F', '"There is no need to wake a child who is sleeping comfortably..."'], ['Which child should see a doctor without delay?', 'A two-month-old baby with a fever; A six-year-old who is thirsty; A child who sleeps well', 'Trẻ dưới ba tháng có sốt cần được khám ngay.'], ['Cold baths are a good way to reduce fever.', 'NG', 'Tờ rơi không nhắc tới tắm nước lạnh.']] },
{ id: 'city-trees', lv: 3, kind: 'IELTS', title: 'Why cities are planting trees again', body: `For much of the last century, trees were treated as decoration. When a road had to be widened, they were usually the first things to go. Today many city planners take a different view. They describe trees as a form of infrastructure, as necessary as pipes and power lines.

The main reason is heat. Concrete and asphalt absorb the sun's energy during the day and release it slowly at night, so city centers tend to be warmer than the countryside around them. Trees help in two ways: they provide shade, and they release water through their leaves, which cools the air.

There are other advantages. Tree roots take in rainwater and reduce the pressure on drains during storms. Streets with trees also encourage people to walk, which benefits local shops as well as public health.

However, planting trees is easier than keeping them alive. Young trees need regular water for several years, and many die because no money has been set aside for their care. Choosing the wrong species can also damage pavements. For this reason, some experts argue that cities should protect their old trees before they plant new ones.`,
 gloss: 'decoration=vật trang trí; widened=mở rộng; planners=nhà quy hoạch; infrastructure=hạ tầng; absorb=hấp thụ; release=giải phóng; shade=bóng mát; roots=rễ; drains=cống thoát nước; set aside=để dành; species=loài; pavements=vỉa hè; argue=lập luận',
 q: [['In the past, trees were often removed when roads were made wider.', 'T', '"they were usually the first things to go"'], ['City centers are often warmer than nearby countryside.', 'T', 'Đoạn 2.'], ['Trees reduce air pollution in all cities.', 'NG', 'Bài không bàn về ô nhiễm không khí.'], ['Why do many young trees die?', 'There is no budget to look after them; They get too much shade; People cut them down', '"no money has been set aside for their care"']] },
{ id: 'abstract-rct', lv: 4, kind: 'Y khoa', title: 'Abstract: story videos before blood tests', note: 'Bài giả lập: số liệu hư cấu', body: `Background: Blood sampling is a common source of distress in children. Whether watching a short story video reduces this distress is uncertain.

Methods: We conducted a single-center, randomized trial in children aged 4 to 10 years who required a blood test. Participants were randomly assigned in a 1:1 ratio to watch a three-minute story video or to receive usual care. The primary outcome was self-reported pain on a scale from 0 to 10, with higher scores indicating worse pain. Parents and nurses were aware of the group assignment.

Results: Of 212 children who underwent randomization, 204 were included in the primary analysis. The mean pain score was 3.1 in the video group and 4.3 in the usual-care group (mean difference, −1.2; 95% confidence interval [CI], −1.8 to −0.6). The first attempt was successful in 88% and 85% of children, respectively (risk difference, 3 percentage points; 95% CI, −6 to 12). No adverse events were reported.

Conclusions: Among children undergoing blood sampling, a short story video resulted in lower pain scores than usual care. The lack of blinding should be considered when interpreting these findings.`,
 gloss: 'distress=sự khó chịu, sợ hãi; uncertain=chưa chắc chắn; conducted=tiến hành; randomized trial=thử nghiệm ngẫu nhiên; participants=người tham gia; assigned=được phân; usual care=chăm sóc thường quy; self-reported=tự báo cáo; aware of=biết về; underwent=trải qua; mean difference=chênh lệch trung bình; attempt=lần thử; respectively=lần lượt theo thứ tự; risk difference=hiệu nguy cơ; resulted in=dẫn đến; blinding=làm mù',
 q: [['What was the primary outcome?', 'Pain reported by the child; Success of the first attempt; Number of adverse events', 'Phần Methods: "The primary outcome was self-reported pain".'], ['The video clearly improved first-attempt success.', 'F', 'Khoảng tin cậy −6 đến 12 chứa 0, nên chưa thể kết luận là có cải thiện.'], ['Why does the confidence interval −1.8 to −0.6 matter?', 'It does not include 0; It includes 1; It is below 5%', 'Với HIỆU số, mốc không khác biệt là 0. Với TỶ số (RR, OR, HR), mốc là 1.'], ['"Respectively" tells us that 88% belongs to ___.', 'the video group; the usual-care group; both groups', 'Respectively: theo đúng thứ tự đã nêu, nhóm video được nhắc trước.'], ['Which is a limitation stated by the authors?', 'Lack of blinding; Small effect on adverse events; Loss of all follow-up', 'Câu cuối phần Conclusions.']] },
{ id: 'supply-emails', lv: 4, kind: 'TOEIC', title: 'Two emails: a late shipment', body: `To: Orders Department, Medline Supplies
From: Peter Hall, Riverside Clinic
Date: June 3
Subject: Order 4471

I am writing about order 4471, which included 40 boxes of gloves and 10 digital thermometers. The shipment was due on May 30 but did not arrive until yesterday. In addition, we received only 6 thermometers, although the invoice lists 10.

Could you please send the missing items as soon as possible and issue a corrected invoice? As we have been a customer for eight years, I was disappointed that nobody informed us about the delay.

Peter Hall

---

To: Peter Hall
From: Dana Cole, Medline Supplies
Date: June 4
Subject: Re: Order 4471

Dear Mr. Hall,

Please accept our apologies. A computer fault at our warehouse affected several orders last week. The remaining thermometers were sent this morning by express delivery at no extra charge, and you should receive them tomorrow.

You do not need a new invoice, since the full order will now be complete. However, to make up for the inconvenience, we have taken 10% off your next order. The discount will be applied automatically and is valid until August 31.

Dana Cole
Customer Relations`,
 gloss: 'due=đến hạn; in addition=ngoài ra; missing=còn thiếu; issue=phát hành; corrected=đã sửa; disappointed=thất vọng; apologies=lời xin lỗi; fault=lỗi; warehouse=kho hàng; remaining=còn lại; express delivery=chuyển phát nhanh; extra charge=phụ phí; inconvenience=sự bất tiện; discount=giảm giá; valid=có hiệu lực',
 q: [['When did the first shipment arrive?', 'June 2; May 30; June 3', 'Thư viết ngày 3/6 nói hàng đến "yesterday", tức 2/6.'], ['How many thermometers were sent on June 4?', '4; 6; 10', 'Đặt 10, đã nhận 6, còn lại 4.'], ['Which request did Dana Cole NOT agree to?', 'Issuing a corrected invoice; Sending the missing items; Explaining the delay', '"You do not need a new invoice..."'], ['What must Mr. Hall do to get the discount?', 'Order before the end of August; Enter a code; Call Dana Cole', 'Giảm giá tự động, có hiệu lực đến 31/8.']] },
{ id: 'abstract-cohort', lv: 5, kind: 'Y khoa', title: 'Abstract: noise and sleep in intensive care', note: 'Bài giả lập: số liệu hư cấu', body: `Importance: Sleep disruption is frequent in critically ill children, yet the contribution of environmental noise remains poorly characterized.

Objective: To examine the association between nighttime noise exposure and delirium in children admitted to intensive care.

Design, setting, and participants: This prospective cohort study was conducted in 3 pediatric intensive care units. Consecutive patients aged 6 months to 17 years who were expected to stay longer than 48 hours were eligible. Those with preexisting severe cognitive impairment were excluded.

Exposure: Mean nighttime sound level, measured at the bedside and categorized as lower or higher according to the median value.

Results: Among 486 patients, delirium was identified in 71 of 243 (29%) with higher exposure and 49 of 243 (20%) with lower exposure. After adjustment for age, illness severity, and sedative use, higher exposure was associated with greater odds of delirium (adjusted odds ratio, 1.52; 95% CI, 1.01 to 2.29). The association was attenuated when patients receiving mechanical ventilation were excluded (adjusted odds ratio, 1.31; 95% CI, 0.78 to 2.20).

Conclusions and relevance: Higher nighttime noise was associated with delirium in this cohort. Because residual confounding cannot be ruled out, randomized studies of noise reduction are warranted before causal inferences are drawn.`,
 gloss: 'disruption=sự gián đoạn; critically ill=bệnh nặng nguy kịch; contribution=phần đóng góp; poorly characterized=chưa được mô tả rõ; exposure=phơi nhiễm; delirium=sảng; prospective=tiến cứu; consecutive=liên tiếp; preexisting=có từ trước; cognitive impairment=suy giảm nhận thức; excluded=loại trừ; median=trung vị; adjustment=hiệu chỉnh; severity=mức độ nặng; sedative=thuốc an thần; odds ratio=tỷ số chênh; attenuated=yếu đi; mechanical ventilation=thở máy; ruled out=loại trừ; warranted=cần thiết, chính đáng; inferences=suy luận',
 q: [['The study shows that noise causes delirium.', 'F', 'Nghiên cứu quan sát; tác giả viết "associated with" và nhắc nhiễu còn sót.'], ['What happened to the association when ventilated patients were excluded?', 'It became weaker and its CI included 1; It became stronger; It did not change', '"attenuated": OR 1.31, khoảng 0.78 đến 2.20 chứa 1.'], ['How were patients divided into exposure groups?', 'By the median sound level; By random allocation; By age', '"categorized... according to the median value"'], ['"Are warranted" in the last sentence means ___.', 'are justified and needed; are guaranteed; have been completed', 'Trong y văn, further studies are warranted = cần có thêm nghiên cứu.'], ['The three units had the same number of beds.', 'NG', 'Bài không cho biết số giường.']] },
{ id: 'antibiotic', lv: 5, kind: 'IELTS', title: 'The quiet cost of antibiotics', body: `When penicillin became widely available in the 1940s, infections that had once been fatal could suddenly be cured within days. Few medical advances have altered human expectations so profoundly. Yet the very success of antibiotics encouraged a careless attitude towards them, and the consequences are now difficult to ignore.

Resistance is not a fault in the drugs themselves but a predictable result of evolution. Whenever bacteria are exposed to an antibiotic, the most vulnerable die first, while any that happen to carry a protective trait survive and multiply. Each unnecessary prescription therefore offers bacteria another opportunity to adapt, without any compensating benefit to the patient.

Responsibility is often placed on doctors, but this is only part of the picture. In many countries, antibiotics can be bought without a prescription, and large quantities are used in farming. Patients may also expect a tablet for a viral illness, against which antibiotics have no effect. A doctor with five minutes per consultation may find it quicker to prescribe than to explain.

Developing new drugs is the obvious answer, but it is not an easy one. A novel antibiotic is likely to be held in reserve to preserve its effectiveness, which means that it generates little income. Several companies have consequently abandoned the field. Some governments are now experimenting with subscription models, paying a fixed annual fee for access regardless of how much of the drug is used. Whether such schemes will revive research remains to be seen, but they acknowledge an uncomfortable truth: a medicine can be of immense value to society precisely when it is rarely sold.`,
 gloss: 'fatal=gây chết người; altered=làm thay đổi; profoundly=sâu sắc; careless=bất cẩn; resistance=sự kháng thuốc; predictable=đoán trước được; vulnerable=dễ tổn thương; trait=đặc tính; multiply=nhân lên; adapt=thích nghi; compensating=bù đắp; consultation=buổi khám; novel=mới; held in reserve=giữ dự trữ; preserve=bảo toàn; generates=tạo ra; abandoned=từ bỏ; subscription=trả phí định kỳ; regardless of=bất kể; revive=làm sống lại; acknowledge=thừa nhận; immense=to lớn; precisely=chính xác, đúng ngay',
 q: [['The writer believes that resistance is caused by poor-quality drugs.', 'F', '"Resistance is not a fault in the drugs themselves".'], ["What is the writer's view of doctors' responsibility?", 'It is real, but others share it; Doctors alone are to blame; Doctors have no part in it', '"this is only part of the picture"'], ['Why have some companies stopped developing antibiotics?', 'New antibiotics earn little money; Research has become illegal; There are already enough drugs', 'Thuốc mới bị giữ dự trữ nên ít doanh thu.'], ['Subscription models have already increased the number of new antibiotics.', 'F', '"Whether such schemes will revive research remains to be seen": chưa biết.'], ['Farming uses more antibiotics than hospitals in most countries.', 'NG', 'Chỉ nói "large quantities", không so sánh.']] },
{ id: 'abstract-meta', lv: 6, kind: 'Y khoa', title: 'Abstract: a meta-analysis with mixed results', note: 'Bài giả lập: thuốc và số liệu hư cấu', body: `Background: Drug A (a fictional compound) is increasingly used as adjunctive therapy in severe pediatric pneumonia, although individual trials have yielded conflicting results.

Methods: We searched four databases from inception to January without language restrictions. Randomized trials comparing drug A with placebo or no treatment in hospitalized children were eligible. Two reviewers independently extracted data and assessed risk of bias. Estimates were pooled using a random-effects model, and certainty of evidence was rated with the GRADE approach.

Results: Eleven trials (2,340 participants) were included, of which seven were judged to be at high risk of bias. Drug A was associated with a shorter length of stay (mean difference, −0.9 days; 95% CI, −1.6 to −0.2; I² = 78%; low certainty). There was little to no difference in mortality, although the estimate was imprecise (risk ratio, 0.94; 95% CI, 0.63 to 1.40; low certainty). When the analysis was restricted to trials at low risk of bias, the reduction in length of stay was no longer apparent (mean difference, −0.2 days; 95% CI, −0.8 to 0.4). Visual inspection of the funnel plot suggested possible small-study effects.

Conclusions: Drug A may slightly reduce length of stay, but this finding is driven largely by trials with methodological shortcomings. Current evidence does not support its routine use. Adequately powered, rigorously designed trials that prioritize patient-important outcomes are needed.`,
 gloss: 'adjunctive=bổ trợ; yielded=cho ra; conflicting=trái ngược; from inception=từ khi cơ sở dữ liệu bắt đầu; extracted=trích xuất; risk of bias=nguy cơ sai lệch; pooled=gộp; random-effects model=mô hình hiệu ứng ngẫu nhiên; certainty of evidence=độ chắc chắn của bằng chứng; imprecise=thiếu chính xác; restricted to=giới hạn ở; apparent=rõ thấy; funnel plot=biểu đồ phễu; small-study effects=hiệu ứng nghiên cứu nhỏ; driven=bị chi phối; shortcomings=thiếu sót; routine use=dùng thường quy; adequately powered=đủ lực mẫu; rigorously=chặt chẽ; prioritize=ưu tiên',
 q: [['What does I² = 78% suggest?', 'Substantial inconsistency between trials; 78% of children recovered; A 78% chance the result is true', 'I² mô tả phần biến thiên do không đồng nhất, không phải do ngẫu nhiên.'], ['What happened in the analysis of trials at low risk of bias?', 'The benefit on length of stay disappeared; The benefit became larger; Mortality increased', '"no longer apparent"; khoảng −0.8 đến 0.4 chứa 0.'], ['The review proves that drug A has no effect on mortality.', 'F', 'Ước lượng thiếu chính xác: 0.63 đến 1.40 còn phù hợp cả lợi lẫn hại.'], ['A suspicious funnel plot raises concern about ___.', 'small-study effects such as publication bias; blinding of patients; drug dosage', '"possible small-study effects"; thiên lệch công bố là một nguyên nhân.'], ['The finding is "driven largely by" weak trials. This means the finding ___.', 'depends mainly on them; was proved by them; ignores them', 'Be driven by = bị chi phối bởi.']] },
{ id: 'ai-medicine', lv: 6, kind: 'IELTS', title: 'Should we trust a machine we cannot question?', body: `Few developments in medicine have attracted as much enthusiasm, or as much unease, as the arrival of artificial intelligence at the bedside. Its advocates point to systems that detect disease in medical images with impressive accuracy. Its critics reply that accuracy, measured under tidy experimental conditions, tells us little about how a tool will perform on a crowded ward at three in the morning.

Both sides have a point, but the debate is frequently framed in unhelpful terms. To ask whether machines are better than doctors is to assume that the two are competing for the same task. In practice, a diagnosis is rarely a single act of recognition. It is a negotiation between incomplete evidence, the patient's own account, and a judgment about which error would be harder to live with. An algorithm may contribute to that process without being capable of owning it.

A subtler danger lies in deference. Studies of aviation and other fields have shown that people tend to relax their vigilance when an automated system appears reliable. A clinician who disagrees with a colleague will ask for reasons; one who disagrees with a screen may simply assume that the screen knows more. The risk, then, is not that machines will replace human judgment, but that human judgment will quietly withdraw.

None of this is an argument for rejecting the technology. Refusing a tool that could prevent harm is itself a choice with victims, albeit less visible ones. It is, rather, an argument for insisting on certain conditions: that systems be tested where they will actually be used, that their failures be reported as openly as their triumphs, and that someone with a name and a face remain answerable for the outcome.`,
 gloss: 'enthusiasm=sự hào hứng; unease=sự bất an; advocates=người ủng hộ; critics=người chỉ trích; tidy=gọn gàng, lý tưởng; framed=được đặt vấn đề; negotiation=sự dung hòa, thương lượng; account=lời kể; owning=chịu trách nhiệm về; subtler=tinh vi hơn; deference=sự thuận theo; vigilance=sự cảnh giác; reliable=đáng tin; withdraw=rút lui; victims=nạn nhân; albeit=mặc dù; insisting=kiên quyết đòi; triumphs=thắng lợi; answerable=chịu trách nhiệm',
 q: [['The writer thinks the question "Are machines better than doctors?" is ___.', 'badly framed; the most important question; already answered', '"the debate is frequently framed in unhelpful terms"'], ['What is the "subtler danger"?', 'Clinicians may stop questioning the system; Machines may be too expensive; Patients may refuse the technology', 'Đoạn 3: deference, "human judgment will quietly withdraw".'], ['The writer would prefer hospitals to reject artificial intelligence.', 'F', '"None of this is an argument for rejecting the technology."'], ['"Albeit less visible ones" implies that harm from refusing a tool is ___.', 'real but easy to overlook; imaginary; worse than any other harm', 'Albeit = mặc dù: có nạn nhân, dù khó thấy hơn.'], ['Doctors work faster when they use artificial intelligence.', 'NG', 'Bài không bàn về tốc độ làm việc.']] },
{ id: 'neighbour-soup', lv: 1, kind: 'Hằng ngày', title: 'Soup from next door', body: `My new neighbour is called Ba Lan. She is seventy and lives alone. Last week I had a bad cold and stayed at home. In the evening, someone knocked on my door.

It was Ba Lan with a pot of hot soup. "You look terrible," she said. "Eat this and go to bed." I was surprised, because we had only said hello once or twice.

Now I am better. On Sunday I am going to take some fruit to her flat. Maybe we will have tea together.`,
 gloss: 'neighbour=hàng xóm; alone=một mình; cold=cảm lạnh; knocked=gõ cửa; pot=nồi; terrible=tệ, trông mệt; surprised=ngạc nhiên; once or twice=một hai lần; flat=căn hộ; together=cùng nhau',
 q: [['Why did Ba Lan bring soup?', 'The writer was ill; It was a holiday; The writer asked for it', 'Người viết bị cảm và ở nhà.'], ['The two neighbours were old friends.', 'F', 'Họ mới chỉ chào nhau một hai lần.'], ['Ba Lan is a good cook.', 'NG', 'Bài không nói tới tài nấu ăn.']] },
{ id: 'pharmacy-visit', lv: 2, kind: 'Hằng ngày', title: 'At the pharmacy', body: `Minh woke up with a sore throat, so he stopped at a pharmacy on the way to work. The pharmacist asked him a few questions before she suggested anything. How long had it hurt? Did he have a fever? Was he taking any other medicine?

Minh said it had started the night before and he did not feel hot. She gave him some lozenges and told him to drink plenty of water. "If it gets worse, or if it lasts more than a few days, see a doctor," she said.

Minh thanked her and hurried to catch his bus.`,
 gloss: 'pharmacy=hiệu thuốc; sore throat=đau họng; on the way to=trên đường đến; pharmacist=dược sĩ; suggested=gợi ý; lozenges=viên ngậm; plenty of=nhiều; gets worse=nặng hơn; lasts=kéo dài; hurried=vội',
 q: [['What did the pharmacist do first?', 'She asked questions; She sold him lozenges; She called a doctor', '"asked him a few questions before she suggested anything".'], ['Minh had a high fever.', 'F', 'Anh ấy không thấy nóng người.'], ['The bus was late.', 'NG', 'Bài không nói xe trễ.']] },
{ id: 'breaking-news-gently', lv: 3, kind: 'Y khoa', title: 'Explaining a delay to a worried family', body: `Mrs Hoa had been waiting outside the treatment room for almost an hour. When the doctor came out, he did not start with medical words. He sat down beside her and asked what she had been told so far.

"Your son is stable for now," he said. "His breathing was harder than we expected, so we are giving him extra oxygen. We want to watch him closely tonight."

Mrs Hoa asked whether he was going to be all right. The doctor did not make a promise he could not keep. He explained what the team was watching for, and when he would come back with an update. Before leaving, he asked her to repeat the plan in her own words.`,
 gloss: 'treatment room=phòng thủ thuật; beside=bên cạnh; so far=đến giờ; stable=ổn định; for now=hiện tại; extra=thêm; closely=sát sao; promise=lời hứa; keep=giữ; watching for=theo dõi để phát hiện; update=thông tin mới; in her own words=bằng lời của chị ấy',
 q: [['What did the doctor do before explaining?', 'He asked what she already knew; He showed her the test results; He asked her to sign a form', '"asked what she had been told so far".'], ['Why did the doctor not say the boy would certainly be fine?', 'He could not guarantee it; He did not know her; He was in a hurry', 'Không hứa điều không chắc giữ được.'], ['The boy will go home tonight.', 'F', 'Đội ngũ muốn theo dõi sát đêm nay.']] },
{ id: 'sleep-and-memory', lv: 3, kind: 'IELTS', title: 'Why sleep helps us remember', body: `Many students stay up late before an exam, hoping that extra hours of study will help. Research on memory suggests that this is often a poor trade. During sleep, the brain appears to strengthen some of what was learned during the day.

This does not mean that sleep can replace study. A person cannot remember a word they have never met. However, short study sessions spread over several days, each followed by a normal night's rest, tend to work better than one long night of effort.

The practical lesson is modest but useful: plan early, review often, and go to bed.`,
 gloss: 'stay up=thức khuya; trade=sự đánh đổi; appears to=dường như; strengthen=củng cố; replace=thay thế; spread over=rải ra trong; followed by=theo sau là; tend to=có xu hướng; effort=sự cố gắng; modest=khiêm tốn; review=ôn lại',
 q: [['According to the text, studying all night is often ___.', 'a poor trade; the best method; harmless', '"this is often a poor trade".'], ['Sleep can replace study.', 'F', '"This does not mean that sleep can replace study."'], ['Children need more sleep than adults.', 'NG', 'Bài không so sánh trẻ em và người lớn.']] },
{ id: 'remote-team', lv: 4, kind: 'TOEIC', title: 'Memo: new rules for remote meetings', body: `To: Project teams
From: Operations

Several staff have pointed out that our online meetings often run over time and end without a clear decision. Starting next month, we will trial three changes.

First, every invitation must include an agenda and state what needs to be decided. Meetings without an agenda may be declined. Second, meetings will be limited to thirty minutes unless a manager approves a longer slot. Third, one person will send a short summary within a day, listing who is responsible for each task and by when.

We will review the trial after eight weeks. Please send feedback to your team lead rather than replying to everyone.`,
 gloss: 'pointed out=chỉ ra; run over=quá giờ; trial=thử nghiệm; invitation=lời mời; agenda=chương trình họp; state=nêu rõ; declined=bị từ chối; slot=khung giờ; approves=chấp thuận; summary=bản tóm tắt; responsible for=chịu trách nhiệm; feedback=góp ý; rather than=thay vì',
 q: [['What problem led to the changes?', 'Meetings are long and end without decisions; Staff arrive late; The software is slow', 'Đoạn đầu.'], ['A meeting with no agenda ___.', 'may be refused; is cancelled automatically; needs two managers', '"may be declined".'], ['The changes are permanent from next month.', 'F', 'Đây là thử nghiệm, xem lại sau tám tuần.']] },
{ id: 'screening-tradeoff', lv: 5, kind: 'Y khoa', title: 'Why more testing is not always better', body: `It seems intuitive that looking for disease earlier must help. Yet a screening programme is only worthwhile if acting on an early result changes what eventually happens to the patient.

Every test produces some false positives. When a condition is rare, even an accurate test can flag many healthy people for each true case. Those people may then face anxiety, further procedures and, occasionally, harm from treatment they never needed.

There is also a subtler trap. If disease is detected sooner, patients will appear to survive longer after diagnosis even when the date of death is unchanged. This is known as lead-time bias. For that reason, a fair evaluation compares death rates across whole populations rather than survival after diagnosis alone.`,
 gloss: 'intuitive=thuận theo trực giác; yet=thế nhưng; screening=sàng lọc; worthwhile=đáng làm; eventually=rốt cuộc; false positives=dương tính giả; rare=hiếm; flag=đánh dấu nghi ngờ; anxiety=lo âu; further=thêm nữa; occasionally=đôi khi; subtler=tinh vi hơn; trap=bẫy; detected=phát hiện; unchanged=không đổi; lead-time bias=sai lệch do thời gian phát hiện sớm; death rates=tỷ lệ tử vong; alone=riêng lẻ',
 q: [['A screening programme is worthwhile only if ___.', 'early action changes the outcome; the test is cheap; everyone takes part', 'Đoạn đầu.'], ['With a rare condition, an accurate test may still ___.', 'give many false alarms; miss every case; be impossible to use', 'Đoạn 2.'], ['Longer survival after diagnosis proves that screening saves lives.', 'F', 'Đó có thể là lead-time bias.'], ['Screening is expensive for hospitals.', 'NG', 'Bài không nói về chi phí.']] },
{ id: 'open-science', lv: 6, kind: 'IELTS', title: 'When results refuse to repeat', body: `A finding that cannot be reproduced is not necessarily fraudulent. Small samples, flexible analyses and a preference among journals for striking results can together yield claims that are far more fragile than they look.

Consider a researcher who measures a dozen outcomes and reports only the one that reaches statistical significance. No single step need be dishonest, yet the published record is systematically skewed. Readers, unaware of the discarded comparisons, have no means of discounting the result accordingly.

Preregistration, which requires investigators to declare their hypotheses and analyses in advance, narrows this room for manoeuvre. It is no panacea: a poorly designed study remains poor however faithfully its plan is followed. What it offers is transparency, allowing others to distinguish what was predicted from what was merely noticed.`,
 gloss: 'reproduced=lặp lại được; fraudulent=gian lận; samples=mẫu; striking=gây chú ý; yield=sinh ra; claims=tuyên bố; fragile=mong manh; a dozen=khoảng một tá; dishonest=không trung thực; skewed=bị lệch; discarded=bị bỏ đi; discounting=trừ hao độ tin; accordingly=tương ứng; preregistration=đăng ký trước; declare=công bố; in advance=trước; narrows=thu hẹp; room for manoeuvre=khoảng xoay xở; panacea=thuốc chữa bách bệnh; faithfully=trung thành, đúng; distinguish=phân biệt; merely=chỉ là',
 q: [['The writer says a result that fails to repeat is ___.', 'not always the product of fraud; always dishonest; usually due to bad equipment', '"not necessarily fraudulent".'], ['Why is selective reporting a problem?', 'Readers cannot allow for the hidden comparisons; It makes papers too long; It increases sample size', 'Đoạn 2.'], ['Preregistration guarantees a well-designed study.', 'F', '"It is no panacea".'], ['Most journals now require preregistration.', 'NG', 'Bài không nêu yêu cầu của tạp chí.']] },
];
