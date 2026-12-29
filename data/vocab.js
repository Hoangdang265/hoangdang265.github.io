// Mỗi dòng: bậc | từ | loại | nghĩa | ví dụ (*từ* được đánh dấu) | dịch ví dụ | ghi chú
// Ghi chú: bộ y khoa = cách nói dễ hiểu hoặc cụm hay đi kèm; bộ chung = cụm hay đi kèm.
export const DECKS = {
  symptom: { name: 'Triệu chứng', desc: 'Hỏi bệnh và lời dễ hiểu cho gia đình', group: 'med' },
  picu: { name: 'Hồi sức & thủ thuật', desc: 'PICU, cấp cứu, chống độc', group: 'med' },
  paper: { name: 'Đọc y văn', desc: 'Thiết kế nghiên cứu, thống kê, độ chắc chắn', group: 'med' },
  daily: { name: 'Hằng ngày', desc: 'Sinh hoạt, đi lại, trò chuyện', group: 'gen' },
  toeic: { name: 'TOEIC', desc: 'Công việc, thư từ, họp hành', group: 'gen' },
  ielts: { name: 'IELTS', desc: 'Từ học thuật cho đọc và viết', group: 'gen' },
};

const RAW = {
symptom: `
1|fever|n|sốt|She has had a *fever* since last night.|Bé sốt từ tối qua.|run a fever = bị sốt
1|cough|n, v|ho|Does he *cough* more at night?|Bé có ho nhiều hơn về đêm không?|dry cough, wet cough
1|rash|n|phát ban|When did the *rash* first appear?|Ban xuất hiện lần đầu khi nào?|break out in a rash
1|vomit|v|nôn|How many times did she *vomit* today?|Hôm nay bé nôn mấy lần?|lời thường: throw up
1|sore throat|n|đau họng|He has a *sore throat* and cannot eat well.|Bé đau họng, ăn uống kém.|have a sore throat
1|runny nose|n|chảy nước mũi|It started with a *runny nose*.|Ban đầu là chảy nước mũi.|have a runny nose
2|swelling|n|sưng, phù|I can see some *swelling* around her eyes.|Tôi thấy quanh mắt bé hơi sưng.|reduce the swelling
2|dizzy|adj|chóng mặt|Do you feel *dizzy* when you stand up?|Khi đứng dậy bạn có thấy chóng mặt không?|feel dizzy
2|diarrhea|n|tiêu chảy|He has had *diarrhea* for two days.|Bé tiêu chảy hai ngày nay.|lời thường: loose or watery stools
2|appetite|n|sự thèm ăn|Has her *appetite* changed recently?|Gần đây bé ăn uống có thay đổi không?|loss of appetite = chán ăn
2|itchy|adj|ngứa|Is the skin *itchy* or painful?|Da ngứa hay đau?|itchy skin
2|bruise|n|vết bầm|I noticed a *bruise* on his arm.|Tôi thấy một vết bầm trên tay bé.|bruise easily = dễ bầm
3|shortness of breath|n|khó thở, hụt hơi|She came in with *shortness of breath*.|Bé vào viện vì khó thở.|lời thường: trouble breathing
3|wheeze|v, n|khò khè|Does he *wheeze* when he runs?|Bé có khò khè khi chạy không?|lời thường: a whistling sound when breathing
3|seizure|n|cơn co giật|The *seizure* lasted about two minutes.|Cơn co giật kéo dài khoảng hai phút.|lời thường: a fit; have a seizure
3|dehydrated|adj|mất nước|A child with diarrhea can quickly become *dehydrated*.|Trẻ tiêu chảy có thể mất nước rất nhanh.|lời thường: not enough water in the body
3|drowsy|adj|lơ mơ, buồn ngủ|He is more *drowsy* than usual.|Bé li bì hơn bình thường.|lời thường: very sleepy
3|chills|n|ớn lạnh, rét run|Did she have *chills* with the fever?|Khi sốt bé có rét run không?|fever and chills
4|jaundice|n|vàng da|The baby developed *jaundice* on day three.|Bé vàng da từ ngày thứ ba.|lời thường: yellow skin and eyes
4|lethargic|adj|li bì, lừ đừ|The infant was *lethargic* and fed poorly.|Trẻ li bì và bú kém.|lời thường: very tired and hard to wake
4|onset|n|lúc khởi phát|The *onset* of symptoms was sudden.|Triệu chứng khởi phát đột ngột.|sudden onset, gradual onset
4|tenderness|n|ấn đau|There is *tenderness* in the right lower abdomen.|Ấn đau vùng bụng dưới bên phải.|lời thường: it hurts when I press here
4|nosebleed|n|chảy máu mũi|He had a *nosebleed* that would not stop.|Bé chảy máu mũi không cầm.|thuật ngữ: epistaxis
4|faint|v|ngất|Did she *faint* or just feel weak?|Bé ngất hay chỉ thấy yếu?|lời thường: pass out; thuật ngữ: syncope
5|cyanosis|n|tím tái|Central *cyanosis* was noted on arrival.|Ghi nhận tím trung ương lúc nhập viện.|lời thường: blue lips or skin
5|petechiae|n|chấm xuất huyết|Scattered *petechiae* were seen on both legs.|Có chấm xuất huyết rải rác hai chân.|lời thường: tiny red or purple spots
5|irritable|adj|quấy khóc, kích thích|The baby has been *irritable* since this morning.|Bé quấy khóc từ sáng nay.|lời thường: very fussy
5|stridor|n|thở rít|The nurse heard *stridor* at rest.|Điều dưỡng nghe tiếng thở rít khi nghỉ.|lời thường: a harsh noise when breathing in
5|oliguria|n|thiểu niệu|*Oliguria* persisted despite fluids.|Thiểu niệu kéo dài dù đã truyền dịch.|lời thường: passing very little urine
5|malaise|n|mệt mỏi, khó chịu toàn thân|She reported *malaise* and poor sleep.|Bệnh nhân thấy khó chịu toàn thân, ngủ kém.|lời thường: feeling generally unwell
6|altered mental status|n|rối loạn tri giác|He was admitted with *altered mental status*.|Bệnh nhân nhập viện vì rối loạn tri giác.|lời thường: confused or not acting like himself
6|insidious|adj|âm thầm, từ từ|The disease had an *insidious* course.|Bệnh diễn tiến âm thầm.|insidious onset
6|exacerbation|n|đợt cấp, đợt nặng lên|This is her third asthma *exacerbation* this year.|Đây là cơn hen cấp thứ ba của bé trong năm.|lời thường: a flare-up
6|intermittent|adj|từng cơn, ngắt quãng|The pain is *intermittent*, not constant.|Cơn đau từng lúc, không liên tục.|lời thường: it comes and goes
6|sequelae|n|di chứng|Most children recover without *sequelae*.|Đa số trẻ hồi phục không di chứng.|lời thường: lasting problems
6|prodrome|n|tiền triệu|A viral *prodrome* preceded the illness.|Có tiền triệu nhiễm virus trước đó.|lời thường: early warning symptoms`,
picu: `
1|oxygen|n|ô-xy|We are giving him *oxygen* through a small tube.|Chúng tôi đang cho bé thở ô-xy qua ống nhỏ.|oxygen mask, oxygen level
1|blood test|n|xét nghiệm máu|She needs a *blood test* this morning.|Sáng nay bé cần xét nghiệm máu.|do / run a blood test
1|heart rate|n|nhịp tim|His *heart rate* is getting better.|Nhịp tim của bé đang tốt lên.|a fast heart rate
1|bed rest|n|nghỉ tại giường|The doctor advised *bed rest*.|Bác sĩ khuyên nghỉ tại giường.|be on bed rest
1|medicine|n|thuốc|Give this *medicine* after meals.|Cho bé uống thuốc này sau ăn.|take medicine (không nói drink medicine)
1|injection|n|mũi tiêm|The *injection* may hurt a little.|Mũi tiêm có thể hơi đau.|lời thường: a shot
2|drip|n|dịch truyền|The *drip* gives her fluids through a vein.|Dịch truyền đưa nước vào tĩnh mạch của bé.|thuật ngữ: IV infusion
2|monitor|v, n|theo dõi; máy theo dõi|We will *monitor* him closely tonight.|Đêm nay chúng tôi sẽ theo dõi bé sát.|monitor closely
2|blood pressure|n|huyết áp|Her *blood pressure* dropped quickly.|Huyết áp của bé tụt nhanh.|high / low blood pressure
2|infection|n|nhiễm trùng|The tests show a lung *infection*.|Xét nghiệm cho thấy nhiễm trùng phổi.|fight an infection
2|swallow|v|nuốt|Did he *swallow* any tablets?|Bé có nuốt viên thuốc nào không?|swallow a pill
2|admit|v|cho nhập viện|We need to *admit* your daughter today.|Hôm nay chúng tôi cần cho con gái chị nhập viện.|be admitted to the hospital
3|ventilator|n|máy thở|The *ventilator* helps her lungs rest.|Máy thở giúp phổi của bé được nghỉ.|lời thường: breathing machine
3|poisoning|n|ngộ độc|Accidental *poisoning* is common in toddlers.|Ngộ độc do tai nạn hay gặp ở trẻ nhỏ.|food / drug poisoning
3|sedation|n|an thần|He is under *sedation* so he stays calm.|Bé đang được an thần để nằm yên.|lời thường: medicine to keep him sleepy
3|lumbar puncture|n|chọc dò tủy sống|A *lumbar puncture* checks for infection around the brain.|Chọc dò tủy sống để tìm nhiễm trùng quanh não.|lời thường: spinal tap
3|side effect|n|tác dụng phụ|Sleepiness is a common *side effect*.|Buồn ngủ là tác dụng phụ thường gặp.|cause side effects
3|intensive care unit|n|khoa hồi sức tích cực|She was moved to the *intensive care unit*.|Bé được chuyển vào khoa hồi sức.|viết tắt: ICU, PICU
4|intubate|v|đặt nội khí quản|The team decided to *intubate* the patient.|Ê-kíp quyết định đặt nội khí quản.|lời thường: place a breathing tube
4|antidote|n|thuốc giải độc|There is no specific *antidote* for this drug.|Thuốc này không có chất giải độc đặc hiệu.|give an antidote
4|overdose|n|quá liều|He was treated for an *overdose*.|Bệnh nhân được điều trị quá liều.|accidental / intentional overdose
4|deteriorate|v|xấu đi|Her condition may *deteriorate* quickly.|Tình trạng của bé có thể xấu đi nhanh.|lời thường: get worse
4|central line|n|đường truyền tĩnh mạch trung tâm|A *central line* was placed in the neck.|Đường truyền trung tâm được đặt ở cổ.|lời thường: a longer tube in a large vein
4|handover|n|bàn giao|Key risks were missed during *handover*.|Nguy cơ chính bị bỏ sót khi bàn giao.|Anh-Mỹ thường nói: handoff
5|vasopressor|n|thuốc vận mạch|A *vasopressor* was started for persistent shock.|Bắt đầu vận mạch vì sốc kéo dài.|lời thường: medicine to raise blood pressure
5|wean|v|cai, giảm dần hỗ trợ|We plan to *wean* him off the ventilator.|Chúng tôi dự định cai máy thở cho bé.|wean off = cai khỏi
5|refractory|adj|kháng trị|The seizures were *refractory* to first-line drugs.|Cơn giật kháng với thuốc hàng đầu.|refractory shock, refractory seizures
5|titrate|v|chỉnh liều theo đáp ứng|Nurses *titrate* the infusion to the target pressure.|Điều dưỡng chỉnh tốc độ truyền theo huyết áp đích.|titrate to effect
5|renal replacement therapy|n|điều trị thay thế thận|He needed *renal replacement therapy* for five days.|Bé cần thay thế thận trong năm ngày.|lời thường: a machine that does the work of the kidneys
5|resuscitation|n|hồi sức|Fluid *resuscitation* was started at once.|Bù dịch hồi sức được bắt đầu ngay.|cardiopulmonary resuscitation (CPR)
6|multiorgan failure|n|suy đa cơ quan|The patient progressed to *multiorgan failure*.|Bệnh nhân tiến triển đến suy đa cơ quan.|lời thường: several organs have stopped working well
6|extubation|n|rút nội khí quản|*Extubation* was delayed because of airway swelling.|Rút ống bị hoãn do phù nề đường thở.|extubation failure
6|coagulopathy|n|rối loạn đông máu|Severe *coagulopathy* complicated the procedure.|Rối loạn đông máu nặng làm thủ thuật khó khăn.|lời thường: the blood does not clot normally
6|toxidrome|n|hội chứng ngộ độc|The findings fit an anticholinergic *toxidrome*.|Dấu hiệu phù hợp hội chứng kháng cholinergic.|recognize a toxidrome
6|goals of care|n|mục tiêu chăm sóc|We met the family to discuss *goals of care*.|Chúng tôi gặp gia đình bàn về mục tiêu chăm sóc.|lời thường: what matters most for your child
6|palliative|adj|giảm nhẹ|The *palliative* care team joined the meeting.|Nhóm chăm sóc giảm nhẹ cùng tham gia họp.|lời thường: care focused on comfort`,
paper: `
1|study|n, v|nghiên cứu|This *study* included 100 children.|Nghiên cứu này gồm 100 trẻ.|conduct a study
1|result|n|kết quả|The main *result* is shown in Table 2.|Kết quả chính ở Bảng 2.|show results
1|compare|v|so sánh|We *compare* two treatments in this paper.|Bài này so sánh hai cách điều trị.|compare A with B
1|increase|v, n|tăng|Cases *increase* during the rainy season.|Số ca tăng vào mùa mưa.|increase by 10% = tăng thêm 10%
1|average|adj, n|trung bình|The *average* age was six years.|Tuổi trung bình là sáu.|on average
1|group|n|nhóm|Each *group* had fifty patients.|Mỗi nhóm có năm mươi bệnh nhân.|control group = nhóm chứng
2|aim|n, v|mục tiêu|The *aim* of this study was to measure sleep.|Mục tiêu nghiên cứu là đo giấc ngủ.|aim to do something
2|sample size|n|cỡ mẫu|A small *sample size* limits this study.|Cỡ mẫu nhỏ là hạn chế của nghiên cứu.|calculate the sample size
2|outcome|n|kết cục|The primary *outcome* was length of stay.|Kết cục chính là thời gian nằm viện.|primary / secondary outcome
2|risk factor|n|yếu tố nguy cơ|Obesity is a known *risk factor*.|Béo phì là yếu tố nguy cơ đã biết.|risk factor for a disease
2|evidence|n|bằng chứng|There is little *evidence* for this practice.|Có ít bằng chứng cho thực hành này.|không đếm được: không viết evidences
2|random|adj|ngẫu nhiên|Patients were chosen in *random* order.|Bệnh nhân được chọn theo thứ tự ngẫu nhiên.|at random
3|associated with|phr|có liên quan với|Smoking was *associated with* longer hospital stays.|Hút thuốc liên quan với nằm viện lâu hơn.|liên quan, KHÔNG có nghĩa là gây ra
3|cohort|n|đoàn hệ|The *cohort* was followed for five years.|Đoàn hệ được theo dõi năm năm.|prospective / retrospective cohort
3|placebo|n|giả dược|Half of the patients received a *placebo*.|Một nửa bệnh nhân dùng giả dược.|placebo-controlled trial
3|incidence|n|tỷ suất mới mắc|The *incidence* of dengue rose last year.|Số mới mắc sốt xuất huyết tăng năm ngoái.|ca MỚI; prevalence = tổng ca hiện có
3|prevalence|n|tỷ lệ hiện mắc|The *prevalence* of asthma was 8%.|Tỷ lệ hiện mắc hen là 8%.|khác incidence (ca mới)
3|baseline|n|ban đầu, lúc bắt đầu|Both groups were similar at *baseline*.|Hai nhóm tương tự nhau lúc bắt đầu.|baseline characteristics
4|confidence interval|n|khoảng tin cậy|The 95% *confidence interval* was 0.61 to 1.10.|Khoảng tin cậy 95% là 0,61 đến 1,10.|tỷ số có khoảng chứa 1: không có ý nghĩa ở mức 5%
4|confounding|n|nhiễu|Residual *confounding* cannot be excluded.|Không thể loại trừ nhiễu còn sót.|adjust for confounding
4|eligible|adj|đủ tiêu chuẩn|All *eligible* children were invited to join.|Mọi trẻ đủ tiêu chuẩn được mời tham gia.|eligible for something
4|adverse event|n|biến cố bất lợi|One serious *adverse event* was reported.|Có một biến cố bất lợi nghiêm trọng.|report adverse events
4|blinded|adj|được làm mù|Outcome assessors were *blinded* to treatment.|Người đánh giá kết cục không biết nhóm điều trị.|double-blinded trial
4|likelihood|n|khả năng xảy ra|Early feeding reduced the *likelihood* of infection.|Nuôi ăn sớm giảm khả năng nhiễm trùng.|increase the likelihood of
5|noninferiority|n|không thua kém|The trial used a *noninferiority* design.|Thử nghiệm dùng thiết kế không thua kém.|noninferiority margin = biên
5|hazard ratio|n|tỷ số nguy cơ tức thời|The *hazard ratio* for death was 0.80.|Tỷ số nguy cơ tử vong tức thời là 0,80.|viết tắt HR; dùng cho dữ liệu thời gian đến biến cố
5|attrition|n|mất mẫu theo dõi|High *attrition* may bias the findings.|Mất mẫu nhiều có thể gây sai lệch.|attrition bias
5|intention-to-treat|adj|theo phân nhóm ban đầu|An *intention-to-treat* analysis was performed.|Phân tích theo phân nhóm ban đầu.|phân tích theo nhóm đã được phân, không theo thực nhận
5|generalizability|n|khả năng khái quát|The single-center design limits *generalizability*.|Thiết kế một trung tâm hạn chế tính khái quát.|còn gọi: external validity
5|surrogate|adj, n|(kết cục) thay thế|Lactate was used as a *surrogate* endpoint.|Lactate được dùng làm kết cục thay thế.|surrogate endpoint / marker
6|heterogeneity|n|tính không đồng nhất|There was substantial *heterogeneity* across trials.|Có tính không đồng nhất đáng kể giữa các thử nghiệm.|low / substantial heterogeneity
6|post hoc|adj|hậu định, phân tích thêm sau|This *post hoc* analysis should be interpreted cautiously.|Phân tích hậu định này cần được diễn giải thận trọng.|trái nghĩa: prespecified
6|equipoise|n|cân bằng lâm sàng|Clinical *equipoise* justified the trial.|Sự cân bằng lâm sàng là lý do hợp lẽ của thử nghiệm.|chưa rõ bên nào tốt hơn
6|imprecision|n|sự thiếu chính xác|Certainty was downgraded for *imprecision*.|Độ chắc chắn bị hạ do thiếu chính xác.|từ dùng trong GRADE
6|collinearity|n|đa cộng tuyến|*Collinearity* between variables was assessed.|Đánh giá cộng tuyến giữa các biến.|test for collinearity
6|underpowered|adj|thiếu lực mẫu|The trial was *underpowered* for mortality.|Thử nghiệm thiếu lực mẫu để đánh giá tử vong.|không khác biệt chưa chắc là tương đương`,
daily: `
1|borrow|v|mượn|Can I *borrow* your pen?|Tôi mượn bút của bạn được không?|borrow FROM; lend TO = cho mượn
1|early|adv, adj|sớm|I usually wake up *early*.|Tôi thường dậy sớm.|early in the morning
1|weekend|n|cuối tuần|What did you do last *weekend*?|Cuối tuần trước bạn làm gì?|on / at the weekend
1|tired|adj|mệt|I was *tired* after the night shift.|Tôi mệt sau ca đêm.|tired of = chán ngán
1|cheap|adj|rẻ|This café is *cheap* and quiet.|Quán này rẻ và yên tĩnh.|trái nghĩa: expensive
2|crowded|adj|đông đúc|The bus was too *crowded* this morning.|Sáng nay xe buýt quá đông.|crowded with people
2|recommend|v|giới thiệu, gợi ý|Can you *recommend* a good restaurant?|Bạn gợi ý một quán ngon được không?|recommend doing something
2|appointment|n|cuộc hẹn|I have a dentist *appointment* at four.|Tôi có hẹn nha sĩ lúc bốn giờ.|make an appointment
2|luggage|n|hành lý|Where can I leave my *luggage*?|Tôi có thể gửi hành lý ở đâu?|không đếm được: a piece of luggage
2|traffic jam|n|kẹt xe|I am late because of a *traffic jam*.|Tôi trễ vì kẹt xe.|be stuck in a traffic jam
3|look forward to|phr|mong chờ|I *look forward to* seeing you.|Tôi mong được gặp bạn.|look forward to + V-ing
3|convenient|adj|tiện lợi|Is Friday *convenient* for you?|Thứ Sáu có tiện cho bạn không?|convenient for someone
3|run out of|phr|hết, cạn|We often *run out of* coffee at work.|Chỗ làm chúng tôi hay hết cà phê.|run out of time
3|get along with|phr|hòa hợp với|I *get along with* my colleagues.|Tôi hòa hợp với đồng nghiệp.|get along well with
3|used to|phr|đã từng, trước đây hay|I *used to* play football every week.|Trước đây tuần nào tôi cũng đá bóng.|khác be used to + V-ing = quen với
4|catch up|phr|trò chuyện lại; bắt kịp|Let's *catch up* over lunch.|Trưa nay ăn cùng rồi chuyện trò nhé.|catch up with / on
4|make up for|phr|bù lại|I slept all day to *make up for* the night shift.|Tôi ngủ cả ngày bù ca đêm.|make up for lost time
4|on purpose|phr|cố ý|He did not do it *on purpose*.|Cậu ấy không cố ý.|trái nghĩa: by accident
4|hectic|adj|bận rộn, dồn dập|It has been a *hectic* week.|Một tuần quay cuồng.|a hectic schedule
4|put off|phr|trì hoãn|Do not *put off* your check-up.|Đừng trì hoãn khám sức khỏe.|put off doing something
5|down-to-earth|adj|gần gũi, thực tế|Our new chief is very *down-to-earth*.|Trưởng khoa mới rất gần gũi.|a down-to-earth person
5|burn out|phr|kiệt sức|Doctors can *burn out* without support.|Bác sĩ có thể kiệt sức nếu thiếu hỗ trợ.|danh từ: burnout
5|play it by ear|phr|tùy cơ ứng biến|Let's not book yet; we can *play it by ear*.|Khoan đặt chỗ; cứ tùy tình hình.|thân mật, dùng khi nói
5|weigh up|phr|cân nhắc|We need to *weigh up* the costs.|Cần cân nhắc chi phí.|weigh up the pros and cons
5|reluctant|adj|miễn cưỡng, ngần ngại|He was *reluctant* to ask for help.|Anh ấy ngại nhờ giúp.|reluctant to do something
6|with a grain of salt|phr|không tin hoàn toàn, dè dặt|Take that story *with a grain of salt*.|Chuyện đó đừng tin hết.|take something with a grain of salt
6|think on your feet|phr|nghĩ và xử lý nhanh|In an emergency you must *think on your feet*.|Khi cấp cứu phải ứng biến nhanh.|thân mật
6|candid|adj|thẳng thắn|Thank you for your *candid* answer.|Cảm ơn câu trả lời thẳng thắn của bạn.|candid about something
6|elaborate|v|nói rõ thêm|Could you *elaborate* on that point?|Bạn nói rõ thêm điểm đó được không?|elaborate on something
6|bittersweet|adj|vui buồn lẫn lộn|Leaving the ward was *bittersweet*.|Rời khoa vừa vui vừa buồn.|a bittersweet moment`,
toeic: `
1|meeting|n|cuộc họp|The *meeting* starts at nine.|Cuộc họp bắt đầu lúc chín giờ.|hold / attend a meeting
1|office|n|văn phòng|Her *office* is on the third floor.|Văn phòng cô ấy ở tầng ba.|at the office
1|customer|n|khách hàng|The *customer* asked for a receipt.|Khách xin hóa đơn.|customer service
1|order|v, n|đặt hàng|I would like to *order* two boxes.|Tôi muốn đặt hai hộp.|place an order
1|pay|v|trả tiền|You can *pay* by card.|Bạn có thể trả bằng thẻ.|pay FOR something
1|schedule|n, v|lịch|Please check the *schedule* for changes.|Vui lòng xem lịch có thay đổi không.|on schedule = đúng lịch
2|invoice|n|hóa đơn (yêu cầu trả tiền)|The *invoice* was sent yesterday.|Hóa đơn đã gửi hôm qua.|issue an invoice
2|deadline|n|hạn chót|The *deadline* is next Monday.|Hạn chót là thứ Hai tới.|meet / miss a deadline
2|available|adj|có sẵn, rảnh|The room is *available* after two.|Phòng trống sau hai giờ.|available to someone
2|hire|v|tuyển|The clinic plans to *hire* three nurses.|Phòng khám định tuyển ba điều dưỡng.|đồng nghĩa: recruit
2|attach|v|đính kèm|I will *attach* the file to this email.|Tôi sẽ đính kèm tệp vào thư này.|attached is / please find attached
2|refund|n, v|hoàn tiền|You may request a full *refund*.|Bạn có thể xin hoàn tiền toàn bộ.|get a refund
3|submit|v|nộp|Please *submit* the form by Friday.|Vui lòng nộp mẫu trước hết thứ Sáu.|submit an application
3|postpone|v|hoãn|They had to *postpone* the training session.|Họ phải hoãn buổi tập huấn.|postpone until next week
3|supplier|n|nhà cung cấp|We changed our main *supplier*.|Chúng tôi đổi nhà cung cấp chính.|a reliable supplier
3|requirement|n|yêu cầu|Experience is a *requirement* for this job.|Kinh nghiệm là yêu cầu của việc này.|meet the requirements
3|warranty|n|bảo hành|The device has a two-year *warranty*.|Thiết bị bảo hành hai năm.|under warranty
3|inventory|n|hàng tồn kho|Staff check the *inventory* every month.|Nhân viên kiểm kho hằng tháng.|take inventory
4|negotiate|v|thương lượng|She helped *negotiate* a lower price.|Cô ấy giúp thương lượng giá thấp hơn.|negotiate with someone
4|reimburse|v|hoàn trả chi phí|The hospital will *reimburse* your travel costs.|Bệnh viện sẽ hoàn tiền đi lại.|reimburse someone for something
4|comply|v|tuân thủ|All staff must *comply* with the policy.|Mọi nhân viên phải tuân thủ quy định.|comply WITH
4|renew|v|gia hạn|Remember to *renew* your license.|Nhớ gia hạn giấy phép.|renew a contract
4|shipment|n|lô hàng|The *shipment* arrived two days late.|Lô hàng đến trễ hai ngày.|track a shipment
4|candidate|n|ứng viên|Each *candidate* had two interviews.|Mỗi ứng viên phỏng vấn hai lần.|a qualified candidate
5|streamline|v|tinh gọn|The new software will *streamline* patient check-in.|Phần mềm mới sẽ tinh gọn khâu tiếp nhận.|streamline a process
5|tentative|adj|tạm thời, dự kiến|Here is the *tentative* agenda.|Đây là chương trình dự kiến.|a tentative date
5|outsource|v|thuê ngoài|Many hospitals *outsource* cleaning services.|Nhiều bệnh viện thuê ngoài dịch vụ vệ sinh.|outsource something to
5|discrepancy|n|sự chênh lệch|We found a *discrepancy* in the accounts.|Chúng tôi thấy chênh lệch trong sổ sách.|discrepancy between A and B
5|expedite|v|đẩy nhanh|Can you *expedite* this request?|Bạn đẩy nhanh yêu cầu này được không?|expedite delivery
5|overhead|n, adj|chi phí chung|Moving online reduced our *overhead* costs.|Chuyển sang trực tuyến giảm chi phí chung.|overhead costs
6|procurement|n|mua sắm, đấu thầu|*Procurement* of equipment took six months.|Mua sắm thiết bị mất sáu tháng.|procurement process
6|contingency|n|dự phòng|We need a *contingency* plan for power failure.|Cần kế hoạch dự phòng mất điện.|contingency plan / fund
6|liable|adj|chịu trách nhiệm pháp lý|The company is *liable* for the damage.|Công ty chịu trách nhiệm về thiệt hại.|liable FOR something
6|stipulate|v|quy định rõ|The contracts *stipulate* a 30-day notice.|Hợp đồng quy định báo trước 30 ngày.|stipulate that + mệnh đề
6|lucrative|adj|sinh lợi|It became a *lucrative* market.|Nó trở thành thị trường sinh lợi.|a lucrative contract
6|incur|v|phát sinh, gánh chịu|Late payments *incur* a fee.|Trả chậm sẽ phát sinh phí.|incur costs / losses`,
ielts: `
1|city|n|thành phố|This *city* is growing fast.|Thành phố này phát triển nhanh.|a capital city
1|healthy|adj|lành mạnh, khỏe|A *healthy* breakfast gives you energy.|Bữa sáng lành mạnh cho bạn năng lượng.|stay healthy
1|weather|n|thời tiết|The *weather* changes quickly here.|Thời tiết ở đây thay đổi nhanh.|không dùng a weather
1|reason|n|lý do|Cost is the main *reason*.|Chi phí là lý do chính.|the reason FOR
1|improve|v|cải thiện|Reading helps you *improve* your English.|Đọc giúp bạn cải thiện tiếng Anh.|improve skills
1|public transport|n|giao thông công cộng|*Public transport* is cheap in this town.|Giao thông công cộng ở đây rẻ.|use public transport
2|environment|n|môi trường|We should protect the *environment*.|Chúng ta nên bảo vệ môi trường.|harm the environment
2|population|n|dân số|The *population* doubled in thirty years.|Dân số tăng gấp đôi trong ba mươi năm.|an aging population
2|benefit|n, v|lợi ích|Exercise has more than one *benefit*.|Tập thể dục có nhiều lợi ích.|benefit FROM something
2|decrease|v, n|giảm|The number of visitors may *decrease* in winter.|Lượng khách có thể giảm vào mùa đông.|decrease by / to
2|opportunity|n|cơ hội|It was a great *opportunity* to learn.|Đó là cơ hội tốt để học.|have the opportunity to
2|solution|n|giải pháp|There is no simple *solution*.|Không có giải pháp đơn giản.|solution TO a problem
3|significant|adj|đáng kể|There was a *significant* change in policy.|Có thay đổi đáng kể về chính sách.|trong y văn: có ý nghĩa thống kê, chưa chắc quan trọng lâm sàng
3|consequence|n|hậu quả|Noise is a *consequence* of heavy traffic.|Tiếng ồn là hậu quả của giao thông đông.|as a consequence
3|trend|n|xu hướng|The graph shows an upward *trend*.|Biểu đồ cho thấy xu hướng tăng.|a downward trend
3|require|v|đòi hỏi|These plants *require* little water.|Loài cây này cần ít nước.|require someone to do
3|tend to|phr|có xu hướng|Older people *tend to* sleep less.|Người lớn tuổi có xu hướng ngủ ít hơn.|tend to + V
3|widespread|adj|lan rộng|Phone use is now *widespread*.|Dùng điện thoại nay rất phổ biến.|widespread use
4|contribute|v|góp phần|Trees *contribute* to cooler streets.|Cây xanh góp phần làm mát đường phố.|contribute TO + V-ing / N
4|inevitable|adj|không tránh khỏi|Some change is *inevitable*.|Một số thay đổi là không tránh khỏi.|an inevitable result
4|allocate|v|phân bổ|Governments must *allocate* money carefully.|Chính phủ phải phân bổ tiền cẩn thận.|allocate resources
4|sustainable|adj|bền vững|The town chose *sustainable* energy.|Thị trấn chọn năng lượng bền vững.|sustainable development
4|whereas|conj|trong khi|Cities grew, *whereas* villages became smaller.|Thành phố lớn lên, trong khi làng thu nhỏ lại.|nối hai vế đối lập
4|impact|n, v|tác động|Tourism has an *impact* on local life.|Du lịch tác động đến đời sống địa phương.|have an impact ON
5|mitigate|v|giảm nhẹ|New barriers *mitigate* flood damage.|Rào chắn mới giảm nhẹ thiệt hại lũ.|mitigate the effects of
5|controversial|adj|gây tranh cãi|The policy remains *controversial*.|Chính sách vẫn gây tranh cãi.|a controversial issue
5|undermine|v|làm suy yếu|Poor sleep can *undermine* memory.|Ngủ kém có thể làm suy yếu trí nhớ.|undermine trust
5|disparity|n|sự chênh lệch|The *disparity* in income has widened.|Chênh lệch thu nhập đã nới rộng.|health disparities
5|feasible|adj|khả thi|The plan is *feasible* but expensive.|Kế hoạch khả thi nhưng tốn kém.|economically feasible
5|compelling|adj|thuyết phục|The report offers *compelling* evidence.|Báo cáo đưa ra bằng chứng thuyết phục.|a compelling argument
6|exacerbate|v|làm trầm trọng thêm|Drought may *exacerbate* food shortages.|Hạn hán có thể làm trầm trọng thiếu lương thực.|exacerbate a problem
6|ubiquitous|adj|có mặt khắp nơi|Plastic is *ubiquitous* in modern life.|Nhựa có mặt khắp nơi trong đời sống.|become ubiquitous
6|nuanced|adj|nhiều sắc thái, tinh tế|The author gives a *nuanced* view.|Tác giả đưa ra cái nhìn nhiều sắc thái.|a nuanced argument
6|plausible|adj|hợp lý, có thể đúng|It is a *plausible* explanation.|Đó là lời giải thích hợp lý.|biologically plausible
6|hinder|v|cản trở|Strict rules may *hinder* innovation.|Quy định chặt có thể cản trở đổi mới.|hinder progress
6|scrutiny|n|sự xem xét kỹ|The claim did not survive close *scrutiny*.|Tuyên bố đó không đứng vững khi xem xét kỹ.|under scrutiny`,
};

export const VOCAB = Object.entries(RAW).flatMap(([deck, raw]) =>
  raw.trim().split('\n').map(line => {
    const [lv, w, pos, vi, ex, exVi, note = ''] = line.split('|');
    return { id: deck + ':' + w.toLowerCase().replace(/[^a-z]+/g, '-'), deck, lv: +lv, w, pos, vi, ex, exVi, note };
  }));
