// Cụm từ hay dùng và linking verb. Định dạng giống phrasal.js
export const PHRASE = `
## Mở lời, hỏi thăm
1|How is it going?|dạo này thế nào?|Hi Mark! *How is it going?*|Chào Mark! Dạo này thế nào?|Good morning. *How is it going?*|Chào buổi sáng. Hôm nay sao rồi?|thân mật
1|nice to meet you|rất vui được gặp|Hi, I am Lan. *Nice to meet you*.|Chào, tôi là Lan. Rất vui được gặp bạn.|*Nice to meet you*, I am your son's doctor.|Rất vui được gặp chị, tôi là bác sĩ của bé.|
1|take a seat|mời ngồi|Come in and *take a seat*.|Mời vào và ngồi.|Please *take a seat*, the doctor is coming.|Mời ngồi, bác sĩ đang tới.|lịch sự hơn sit down
1|take care of|chăm sóc; lo liệu|I will *take care of* the bill.|Để tôi trả tiền.|We will *take good care of* him.|Chúng tôi sẽ chăm sóc bé chu đáo.|
1|have a good day|chúc một ngày tốt lành|Thanks for your help. *Have a good day*!|Cảm ơn đã giúp. Chúc một ngày tốt lành!|You are all done. *Have a good day*!|Xong cả rồi. Chúc chị một ngày tốt lành!|
2|by the way|nhân tiện|*By the way*, are you free on Friday?|Nhân tiện, thứ Sáu bạn rảnh không?|*By the way*, does he take any vitamins?|Nhân tiện, bé có uống vitamin gì không?|
2|long time no see|lâu quá không gặp|Hey, *long time no see*!|Này, lâu quá không gặp!|*Long time no see*! He has grown so much.|Lâu quá không gặp! Bé lớn quá rồi.|chỉ dùng thân mật
2|sorry to keep you waiting|xin lỗi để anh chị chờ|*Sorry to keep you waiting*, traffic was bad.|Xin lỗi để bạn chờ, kẹt xe quá.|*Sorry to keep you waiting*. It has been a busy night.|Xin lỗi để anh chị chờ. Đêm nay rất bận.|
2|What brings you in?|điều gì đưa anh chị đến đây?|It is late! *What brings you in?*|Khuya rồi! Có việc gì mà ghé thế?|Hello, I am the doctor. *What brings you in?*|Chào chị, tôi là bác sĩ. Hôm nay chị đến khám vì gì?|mở đầu hỏi bệnh rất tự nhiên

## Hỏi bệnh
1|have a fever|bị sốt|I *have a fever*, so I am staying home.|Tôi sốt nên ở nhà.|Does he *have a fever* now?|Giờ bé có sốt không?|không nói "is fever"
1|have a runny nose|chảy nước mũi|I *have a runny nose* every spring.|Xuân nào tôi cũng chảy nước mũi.|Does she *have a runny nose* or a cough?|Bé có chảy mũi hay ho không?|
1|a sore throat|đau họng|I cannot sing, I have *a sore throat*.|Tôi không hát được, đau họng.|Does he have *a sore throat* when he swallows?|Bé nuốt có đau họng không?|
2|how long|bao lâu|*How long* is the movie?|Phim dài bao lâu?|*How long* has she had the cough?|Bé ho bao lâu rồi?|How long + hiện tại hoàn thành
2|how often|bao lâu một lần|*How often* do you cook?|Bạn nấu ăn bao lâu một lần?|*How often* does he need the inhaler?|Bé cần ống hít bao lâu một lần?|
2|on and off|lúc có lúc không|It rained *on and off* all day.|Cả ngày mưa lúc tạnh lúc rơi.|She has had pain *on and off* for a week.|Cả tuần nay bé đau lúc có lúc không.|
2|lose weight|sụt cân, giảm cân|I want to *lose weight* before summer.|Tôi muốn giảm cân trước hè.|Has he *lost weight* recently?|Gần đây bé có sụt cân không?|trái nghĩa: gain weight
2|lose your appetite|chán ăn|I *lose my appetite* when I am stressed.|Căng thẳng là tôi chán ăn.|Has she *lost her appetite*?|Bé có chán ăn không?|đổi your theo người
2|have trouble sleeping|khó ngủ|I *have trouble sleeping* in hotels.|Tôi khó ngủ ở khách sạn.|Does he *have trouble sleeping* because of the itch?|Bé có khó ngủ vì ngứa không?|have trouble + V-ing
2|be allergic to|dị ứng với|I *am allergic to* cats.|Tôi dị ứng với mèo.|*Is* she *allergic to* any medicine?|Bé có dị ứng thuốc nào không?|allergic TO
3|run in the family|có tính gia đình|Good looks *run in the family*.|Đẹp là di truyền cả nhà.|Does asthma *run in the family*?|Trong nhà có ai bị hen không?|
3|make it worse|làm nặng thêm|Do not scratch, you will *make it worse*.|Đừng gãi, sẽ nặng thêm đấy.|Does anything *make it worse*?|Có gì làm nặng thêm không?|cặp đôi: make it better
3|on a scale of one to ten|trên thang một đến mười|*On a scale of one to ten*, how was the movie?|Thang mười điểm, phim được mấy?|*On a scale of one to ten*, how bad is the pain?|Trên thang mười điểm, đau mức nào?|
3|apart from|ngoài ra, trừ|*Apart from* the rain, the trip was great.|Trừ mưa ra thì chuyến đi rất vui.|*Apart from* the cough, is he well?|Ngoài ho ra bé có khỏe không?|
3|up to date|đầy đủ, cập nhật|Is your passport *up to date*?|Hộ chiếu của bạn còn hạn không?|Are his vaccines *up to date*?|Bé đã tiêm chủng đầy đủ chưa?|

## Trấn an, chia sẻ
1|do not worry|đừng lo|*Do not worry*, I have a spare key.|Đừng lo, tôi có chìa dự phòng.|*Do not worry*, crying during the test is normal.|Đừng lo, bé khóc khi làm xét nghiệm là bình thường.|chỉ nói khi thật sự yên tâm
1|take your time|cứ từ từ|*Take your time*, we are not in a hurry.|Cứ từ từ, không vội đâu.|*Take your time* and tell me what happened.|Cứ từ từ kể tôi nghe chuyện gì đã xảy ra.|
2|you are doing great|bạn đang làm rất tốt|Keep going, *you are doing great*!|Tiếp đi, bạn làm tốt lắm!|Almost finished, *you are doing great*.|Sắp xong rồi, con giỏi lắm.|
2|in good hands|được chăm sóc tốt|Your dog is *in good hands* with us.|Chó của bạn ở với chúng tôi là yên tâm.|She is *in good hands* with this team.|Bé được kíp này chăm sóc tốt.|
2|it is not your fault|không phải lỗi của bạn|The bus was late, *it is not your fault*.|Xe buýt trễ, đâu phải lỗi của bạn.|Please remember, *it is not your fault*.|Xin nhớ rằng đây không phải lỗi của chị.|
2|I know how you feel|tôi hiểu cảm giác của bạn|I failed once too. *I know how you feel*.|Tôi cũng từng trượt. Tôi hiểu cảm giác đó.|I am a parent too, so *I know how you feel*.|Tôi cũng làm cha mẹ nên tôi hiểu.|chỉ dùng khi đã trải qua điều tương tự
3|I can see that|tôi thấy rằng|*I can see that* you worked hard.|Tôi thấy bạn đã rất cố gắng.|*I can see that* this is hard for you.|Tôi thấy điều này thật khó với chị.|mở đầu câu thấu cảm
3|do our best|cố gắng hết sức|We will *do our best* to win.|Chúng tôi sẽ cố hết sức để thắng.|We will *do our best* to keep her comfortable.|Chúng tôi sẽ cố hết sức để bé dễ chịu.|đổi our theo người
3|keep you informed|báo tin thường xuyên cho bạn|I will *keep you informed* about the sale.|Có tin về đợt giảm giá tôi sẽ báo.|We will *keep you informed* during the surgery.|Trong lúc mổ chúng tôi sẽ báo tin cho anh chị.|
3|by your side|ở bên cạnh bạn|A good friend stays *by your side*.|Bạn tốt luôn ở bên bạn.|You can stay *by her side* the whole time.|Chị có thể ở bên bé suốt.|
4|one step at a time|từng bước một|Learning English? *One step at a time*.|Học tiếng Anh ư? Từng bước một thôi.|Let us take this *one step at a time*.|Mình đi từng bước một nhé.|
4|hope for the best|mong điều tốt nhất|We can only *hope for the best*.|Chỉ còn biết mong điều tốt nhất.|We *hope for the best* and prepare for the rest.|Mình mong điều tốt nhất và chuẩn bị cho mọi khả năng.|

## Giải thích cho dễ hiểu
2|in other words|nói cách khác|It is closed. *In other words*, go home.|Đóng cửa rồi. Nói cách khác, về đi.|*In other words*, his lungs need some help.|Nói cách khác, phổi của bé cần được hỗ trợ.|
2|for example|ví dụ|Eat more fruit, *for example*, bananas.|Ăn thêm trái cây, ví dụ chuối.|Give soft food, *for example*, rice soup.|Cho ăn đồ mềm, ví dụ cháo.|
2|make sense|hợp lý, dễ hiểu|Your idea *makes sense*.|Ý của bạn hợp lý.|Does that *make sense* so far?|Tới đây anh chị thấy rõ chưa?|hỏi vậy nhẹ hơn "Do you understand?"
2|as soon as|ngay khi|Text me *as soon as* you land.|Hạ cánh thì nhắn tôi ngay nhé.|Call us *as soon as* you see a rash.|Thấy nổi ban thì gọi chúng tôi ngay.|sau as soon as dùng hiện tại đơn
2|just in case|phòng khi|Take an umbrella *just in case*.|Mang ô phòng khi mưa.|We will do one more test *just in case*.|Chúng tôi làm thêm một xét nghiệm cho chắc.|
3|at the moment|lúc này|I am busy *at the moment*.|Lúc này tôi đang bận.|*At the moment*, she is sleeping.|Lúc này bé đang ngủ.|
3|as far as I know|theo tôi biết|*As far as I know*, the shop is open.|Theo tôi biết thì cửa hàng mở.|*As far as I know*, he has no allergies.|Theo tôi biết thì bé không dị ứng gì.|
3|it depends on|còn tùy vào|*It depends on* the weather.|Còn tùy thời tiết.|*It depends on* how he feels tomorrow.|Còn tùy ngày mai bé thấy thế nào.|
3|in the long run|về lâu dài|Good shoes save money *in the long run*.|Giày tốt về lâu dài lại tiết kiệm.|This will help her *in the long run*.|Về lâu dài điều này sẽ giúp bé.|
3|chances are|nhiều khả năng là|*Chances are* he forgot.|Nhiều khả năng anh ấy quên.|*Chances are* it is only a cold.|Nhiều khả năng chỉ là cảm lạnh.|
4|to be honest|nói thật là|*To be honest*, I did not like it.|Nói thật là tôi không thích.|*To be honest*, we do not know yet.|Nói thật là chúng tôi chưa biết.|
4|the bottom line is|điều cốt lõi là|*The bottom line is* we need more time.|Điều cốt lõi là ta cần thêm thời gian.|*The bottom line is* that she needs to stay tonight.|Điều cốt lõi là tối nay bé cần ở lại.|
4|on the safe side|cho chắc ăn|Leave early to be *on the safe side*.|Đi sớm cho chắc.|To be *on the safe side*, we will keep him overnight.|Cho chắc, chúng tôi giữ bé lại qua đêm.|to be on the safe side
4|a matter of time|chỉ là vấn đề thời gian|Winning is just *a matter of time*.|Thắng chỉ là vấn đề thời gian.|Healing is often *a matter of time*.|Lành bệnh thường chỉ là vấn đề thời gian.|

## Xin phép và thủ thuật
1|Is it okay if|được không nếu|*Is it okay if* I open the window?|Tôi mở cửa sổ được không?|*Is it okay if* I listen to his chest?|Tôi nghe phổi bé được không?|lịch sự, dùng được mọi nơi
2|Would you mind|phiền bạn|*Would you mind* closing the door?|Phiền bạn đóng cửa giúp?|*Would you mind* waiting outside?|Phiền anh chị đợi bên ngoài nhé?|Would you mind + V-ing
2|a little bit|một chút|I am *a little bit* tired.|Tôi hơi mệt một chút.|This may hurt *a little bit*.|Có thể hơi đau một chút.|
2|let me know|cho tôi biết|*Let me know* when you are ready.|Khi nào sẵn sàng cho tôi biết nhé.|*Let me know* if it hurts.|Nếu đau thì cho tôi biết nhé.|
2|take a deep breath|hít một hơi sâu|*Take a deep breath* before you speak.|Hít sâu trước khi nói.|*Take a deep breath* and hold it.|Hít sâu và nín thở.|
2|make a fist|nắm tay lại|He *made a fist* and shouted.|Anh ta nắm tay và hét lên.|*Make a fist* so I can find the vein.|Nắm tay lại để tôi tìm ven.|
2|have a look|xem qua|Can I *have a look* at the menu?|Cho tôi xem thực đơn nhé?|Let me *have a look* at that rash.|Để tôi xem chỗ ban đó.|have a look AT
3|give permission|cho phép, đồng ý|My boss *gave permission* to leave early.|Sếp cho phép về sớm.|We need you to *give permission* first.|Chúng tôi cần anh chị đồng ý trước.|
3|sign a consent form|ký giấy đồng ý|Parents *sign a consent form* for the school trip.|Phụ huynh ký giấy đồng ý cho chuyến đi.|Please read and *sign a consent form* before surgery.|Xin đọc và ký giấy đồng ý trước khi mổ.|
3|on an empty stomach|lúc bụng đói|Do not drink coffee *on an empty stomach*.|Đừng uống cà phê lúc đói.|Take this medicine *on an empty stomach*.|Uống thuốc này lúc bụng đói.|

## Dặn dò về nhà
1|get some rest|nghỉ ngơi|You look tired, *get some rest*.|Trông bạn mệt, nghỉ đi.|Go home and *get some rest*.|Về nhà nghỉ ngơi nhé.|
1|drink plenty of water|uống nhiều nước|It is hot, *drink plenty of water*.|Trời nóng, uống nhiều nước vào.|Help him *drink plenty of water*.|Giúp bé uống nhiều nước nhé.|
1|twice a day|ngày hai lần|I brush my teeth *twice a day*.|Tôi đánh răng ngày hai lần.|Use this cream *twice a day*.|Bôi kem này ngày hai lần.|
2|get better|khá lên|My English is *getting better*.|Tiếng Anh của tôi đang khá lên.|If she does not *get better*, come back.|Nếu bé không đỡ thì quay lại.|
2|right away|ngay lập tức|I will reply *right away*.|Tôi trả lời ngay.|If he turns blue, call an ambulance *right away*.|Nếu bé tím tái, gọi cấp cứu ngay.|
2|make an appointment|đặt lịch hẹn|I *made an appointment* at the bank.|Tôi đã hẹn với ngân hàng.|Please *make an appointment* for next week.|Xin đặt lịch hẹn cho tuần sau.|make, không dùng do
2|keep an eye on|để mắt tới|Can you *keep an eye on* my bag?|Trông giúp tôi cái túi nhé?|*Keep an eye on* her temperature tonight.|Tối nay để ý nhiệt độ của bé.|
2|before bed|trước khi ngủ|I read *before bed*.|Tôi đọc sách trước khi ngủ.|Give him this syrup *before bed*.|Cho bé uống siro này trước khi ngủ.|
2|out of reach|ngoài tầm với|The top shelf is *out of reach*.|Kệ trên cùng quá tầm với.|Keep all medicine *out of reach* of children.|Để mọi loại thuốc xa tầm tay trẻ em.|
3|finish the course|dùng hết đợt; học hết khóa|I will *finish the course* in June.|Tháng Sáu tôi học xong khóa này.|*Finish the course* even if he feels fine.|Hãy uống hết đợt thuốc dù bé đã khỏe.|
3|side effects|tác dụng phụ|Working late has *side effects* on family life.|Làm khuya có mặt trái với gia đình.|Call us if you notice any *side effects*.|Thấy tác dụng phụ thì gọi chúng tôi.|
3|get in touch|liên lạc|Let us *get in touch* next month.|Tháng sau liên lạc nhé.|*Get in touch* if you have any questions.|Có câu hỏi gì thì liên lạc nhé.|
3|back to normal|trở lại bình thường|Life is *back to normal* now.|Cuộc sống đã bình thường trở lại.|She should be *back to normal* in a few days.|Vài ngày nữa bé sẽ trở lại bình thường.|
4|when in doubt|khi không chắc|*When in doubt*, ask a friend.|Khi không chắc, hãy hỏi bạn bè.|*When in doubt*, bring her in.|Nếu không chắc, cứ đưa bé đến.|

## Nhờ vả, đề nghị
1|Could you help me|bạn giúp tôi được không|*Could you help me* with this bag?|Bạn xách giúp tôi túi này được không?|*Could you help me* hold his arm?|Anh giữ tay bé giúp tôi được không?|
1|I would like to|tôi muốn (lịch sự)|*I would like to* order some tea.|Tôi muốn gọi trà.|*I would like to* ask a few questions.|Tôi muốn hỏi vài câu.|lịch sự hơn I want to
2|do me a favor|giúp tôi một việc|Can you *do me a favor*?|Giúp tôi một việc nhé?|Could you *do me a favor* and bring his records?|Chị giúp tôi mang hồ sơ của bé đến nhé?|
2|how about|hay là|*How about* pizza tonight?|Tối nay ăn pizza nhé?|*How about* trying a spoon instead?|Hay là thử dùng thìa xem?|how about + V-ing
2|feel free to|cứ tự nhiên|*Feel free to* use the kitchen.|Cứ tự nhiên dùng bếp.|*Feel free to* ask me anything.|Cứ hỏi tôi bất cứ điều gì.|
2|no problem|không sao, không có gì|Thanks! *No problem* at all.|Cảm ơn! Không có gì đâu.|*No problem*, I can explain it again.|Không sao, tôi giải thích lại được.|
3|had better|nên (kẻo có hậu quả)|You *had better* hurry.|Bạn nên nhanh lên.|You *had better* stay in bed today.|Hôm nay anh nên nằm nghỉ.|had better + động từ nguyên mẫu
3|if I were you|nếu tôi là bạn|*If I were you*, I would say yes.|Nếu là bạn tôi sẽ đồng ý.|*If I were you*, I would stay one more night.|Nếu là chị, tôi sẽ ở thêm một đêm.|
3|give someone a hand|giúp một tay|Can you *give me a hand*?|Giúp tôi một tay nhé?|The nurse will *give you a hand* with the bath.|Điều dưỡng sẽ giúp chị tắm cho bé.|

## Trò chuyện và ý kiến
1|of course|tất nhiên|Can I sit here? *Of course*.|Tôi ngồi đây được không? Tất nhiên.|*Of course* you can stay with him.|Tất nhiên chị được ở lại với bé.|
1|I am not sure|tôi không chắc|*I am not sure* about the time.|Tôi không chắc về giờ.|*I am not sure*, let me check.|Tôi không chắc, để tôi kiểm tra.|
1|have fun|vui chơi|*Have fun* at the party!|Đi tiệc vui nhé!|You can *have fun* in the playroom.|Con vào phòng chơi chơi nhé.|
2|make a decision|ra quyết định|We need to *make a decision* today.|Hôm nay cần quyết định.|You do not have to *make a decision* now.|Anh chị chưa phải quyết định ngay.|make, không dùng do
2|change your mind|đổi ý|Call me if you *change your mind*.|Đổi ý thì gọi tôi.|You can *change your mind* at any time.|Anh chị có thể đổi ý bất cứ lúc nào.|
2|sounds good|nghe được đó|Lunch at noon? *Sounds good*.|Trưa ăn nhé? Được đó.|*Sounds good*, I will see you on Monday.|Được, thứ Hai gặp lại.|
2|it is up to you|tùy bạn|Tea or coffee? *It is up to you*.|Trà hay cà phê? Tùy bạn.|Both options are safe, so *it is up to you*.|Cả hai cách đều an toàn nên tùy anh chị.|
2|make friends|kết bạn|It is easy to *make friends* here.|Ở đây dễ kết bạn.|He has *made friends* with the boy next door.|Bé đã kết bạn với cậu bé phòng bên.|
2|spend time with|dành thời gian với|I *spend time with* my parents on Sundays.|Chủ nhật tôi dành thời gian cho cha mẹ.|You can *spend time with* her this afternoon.|Chiều nay chị có thể ở chơi với bé.|
3|in my opinion|theo ý tôi|*In my opinion*, it is too expensive.|Theo tôi thì đắt quá.|*In my opinion*, waiting is safe.|Theo ý tôi, chờ thêm là an toàn.|
3|I see your point|tôi hiểu ý bạn|*I see your point*, but it is late.|Tôi hiểu ý bạn, nhưng trễ rồi.|*I see your point*, let us talk about other options.|Tôi hiểu ý anh, mình bàn cách khác nhé.|
3|on the other hand|mặt khác|It is small; *on the other hand*, it is cheap.|Nó nhỏ, nhưng mặt khác lại rẻ.|*On the other hand*, surgery works faster.|Mặt khác, mổ thì nhanh hơn.|
3|on the same page|cùng hiểu như nhau|Let us meet to get *on the same page*.|Gặp nhau để thống nhất nhé.|I want the whole team *on the same page*.|Tôi muốn cả nhóm hiểu thống nhất.|
4|keep in mind|ghi nhớ, lưu ý|*Keep in mind* that shops close early.|Nhớ là cửa hàng đóng sớm.|*Keep in mind* that recovery takes time.|Xin lưu ý là hồi phục cần thời gian.|

## Ăn uống, mua sắm, thời gian
1|How much is it?|bao nhiêu tiền?|I like this hat. *How much is it?*|Tôi thích mũ này. Bao nhiêu tiền?|I need a copy of the scan. *How much is it?*|Tôi cần bản sao phim chụp. Bao nhiêu tiền?|
1|on time|đúng giờ|The train left *on time*.|Tàu chạy đúng giờ.|Please give the medicine *on time*.|Xin cho uống thuốc đúng giờ.|in time = kịp lúc
2|have breakfast|ăn sáng|We *have breakfast* at seven.|Chúng tôi ăn sáng lúc bảy giờ.|Did he *have breakfast* this morning?|Sáng nay bé có ăn sáng không?|have, không cần a
2|pay the bill|thanh toán|Who will *pay the bill*?|Ai trả tiền?|You can *pay the bill* on the first floor.|Chị thanh toán ở tầng một nhé.|
2|be in a hurry|đang vội|Sorry, I *am in a hurry*.|Xin lỗi, tôi đang vội.|I know you *are in a hurry*, but this matters.|Tôi biết anh đang vội, nhưng việc này quan trọng.|
2|in the middle of|đang giữa lúc|I am *in the middle of* cooking.|Tôi đang nấu dở.|She woke up *in the middle of* the night.|Bé thức giấc giữa đêm.|
2|take turns|thay phiên nhau|The kids *take turns* on the swing.|Bọn trẻ thay phiên chơi xích đu.|Parents can *take turns* staying with him.|Cha mẹ có thể thay phiên ở với bé.|take turns + V-ing
3|from now on|từ giờ trở đi|*From now on*, I will walk to work.|Từ giờ tôi sẽ đi bộ đi làm.|*From now on*, check the label for nuts.|Từ giờ hãy xem nhãn có đậu phộng, hạt không.|
3|sooner or later|sớm hay muộn|*Sooner or later*, he will call.|Sớm muộn gì anh ấy cũng gọi.|*Sooner or later*, every child gets a cold.|Sớm muộn gì trẻ nào cũng bị cảm.|
3|once in a while|thỉnh thoảng|We eat out *once in a while*.|Thỉnh thoảng chúng tôi ăn ngoài.|Sweets are fine *once in a while*.|Thỉnh thoảng ăn kẹo thì không sao.|
`;

export const LINKING = `
## Nhìn, nghe, cảm thấy
1|feel sick|thấy buồn nôn, mệt|I *feel sick* on long bus rides.|Đi xe buýt lâu tôi thấy buồn nôn.|Do you *feel sick* after eating?|Ăn xong con có buồn nôn không?|feel + tính từ
1|feel better|thấy đỡ hơn|I *feel better* after a nap.|Ngủ một giấc tôi thấy đỡ.|Is she *feeling better* today?|Hôm nay bé thấy đỡ hơn chưa?|
1|look tired|trông mệt|You *look tired* today.|Hôm nay trông bạn mệt.|You *look tired*, have you slept?|Trông chị mệt, chị đã ngủ chưa?|look tired, không nói look tiredly
1|look good|trông ổn, đẹp|That dress *looks good* on you.|Bạn mặc váy đó đẹp.|His test results *look good*.|Kết quả xét nghiệm của bé tốt.|look good, không nói look well cho đồ vật
2|look pale|trông xanh xao|She *looked pale* after the flight.|Sau chuyến bay trông cô ấy xanh xao.|He *looks pale* and tired.|Bé trông xanh xao và mệt.|look + tính từ, không dùng palely
2|look worried|trông lo lắng|Dad *looks worried* about the bill.|Bố trông lo về hóa đơn.|You *look worried*, would you like to talk?|Trông chị lo lắng, chị muốn nói chuyện không?|
2|feel dizzy|thấy chóng mặt|I *feel dizzy* on boats.|Đi tàu tôi thấy chóng mặt.|Tell me if you *feel dizzy*.|Nếu chóng mặt thì cho tôi biết.|
2|feel nervous|thấy hồi hộp|I *feel nervous* before exams.|Trước kỳ thi tôi hồi hộp.|It is normal to *feel nervous* before surgery.|Hồi hộp trước khi mổ là bình thường.|
2|feel warm|sờ thấy ấm, thấy ấm|This room *feels warm*.|Phòng này ấm.|His forehead *feels warm*.|Trán bé sờ thấy ấm.|vật + feel + tính từ
2|sound good|nghe hay, nghe ổn|A trip to Hue *sounds good*.|Đi Huế nghe hay đấy.|Her lungs *sound good* this morning.|Sáng nay nghe phổi bé tốt.|
2|taste bitter|có vị đắng|This tea *tastes bitter*.|Trà này đắng.|The syrup *tastes bitter*, so give water after it.|Siro này đắng, cho uống xong thì uống nước.|taste + tính từ
2|smell bad|có mùi khó chịu|The fridge *smells bad*.|Tủ lạnh có mùi hôi.|Tell us if the wound *smells bad*.|Nếu vết thương có mùi hôi thì báo chúng tôi.|không nói smell badly
3|sound hoarse|nghe khàn|You *sound hoarse*, do you have a cold?|Giọng bạn khàn, bị cảm à?|His voice *sounds hoarse* today.|Hôm nay giọng bé khàn.|
3|feel numb|thấy tê|My fingers *feel numb* in the cold.|Trời lạnh ngón tay tôi tê.|Does your foot *feel numb*?|Bàn chân bác có thấy tê không?|
3|seem upset|có vẻ buồn bực|He *seemed upset* on the phone.|Qua điện thoại anh ấy có vẻ buồn.|She *seems upset* about the needle.|Bé có vẻ sợ và buồn vì kim tiêm.|
3|seem confused|có vẻ bối rối, lú lẫn|The tourists *seem confused*.|Mấy du khách có vẻ bối rối.|Did he *seem confused* after the fall?|Sau khi ngã bác có vẻ lú lẫn không?|
3|appear normal|có vẻ bình thường|Everything *appeared normal* that day.|Hôm đó mọi thứ có vẻ bình thường.|The scan *appears normal*.|Phim chụp có vẻ bình thường.|trang trọng hơn look normal
4|feel relieved|thấy nhẹ nhõm|I *felt relieved* when the exam ended.|Thi xong tôi thấy nhẹ nhõm.|Most parents *feel relieved* after the result.|Đa số cha mẹ thấy nhẹ nhõm khi có kết quả.|

## Trở nên, chuyển sang
1|get tired|bị mệt|I *get tired* after lunch.|Ăn trưa xong tôi hay mệt.|Does he *get tired* when he feeds?|Khi bú bé có mau mệt không?|get + tính từ = trở nên
1|get worse|nặng hơn, tệ hơn|The traffic *gets worse* every year.|Mỗi năm giao thông một tệ hơn.|Come back if the cough *gets worse*.|Nếu ho nặng hơn thì quay lại.|
1|fall asleep|ngủ thiếp đi|I *fell asleep* on the sofa.|Tôi ngủ quên trên ghế.|She *fell asleep* after the medicine.|Uống thuốc xong bé ngủ.|fall asleep, không nói go asleep
2|get dark|trời tối|It *gets dark* early in winter.|Mùa đông trời mau tối.|His urine is *getting dark*.|Nước tiểu của bé đang sẫm lại.|
2|get hungry|đói bụng|The kids *get hungry* at four.|Bốn giờ là bọn trẻ đói.|If she *gets hungry*, give her small meals.|Nếu bé đói, cho ăn từng bữa nhỏ.|
2|get lost|bị lạc|We *got lost* in the old town.|Chúng tôi bị lạc ở phố cổ.|People often *get lost* here, let me show you.|Ở đây hay bị lạc, để tôi chỉ đường.|
2|turn red|đỏ lên|His face *turned red* with anger.|Mặt anh ấy đỏ lên vì giận.|Did the skin *turn red* around the bite?|Da quanh vết cắn có đỏ lên không?|turn + màu sắc
3|turn blue|tím tái|The sky *turned blue* after the storm.|Sau bão trời xanh trở lại.|Did his lips *turn blue*?|Môi bé có tím không?|dấu hiệu cần hỏi khi trẻ khó thở
3|go numb|tê đi|My leg *went numb* during the film.|Đang xem phim thì chân tôi tê.|Your lip will *go numb* for an hour.|Môi con sẽ tê khoảng một tiếng.|go + tính từ: thường theo hướng xấu đi
3|go wrong|trục trặc|What can *go wrong*?|Có thể trục trặc gì chứ?|Please tell me what could *go wrong*.|Xin cho tôi biết điều gì có thể trục trặc.|
3|go bad|hỏng, ôi thiu|The milk has *gone bad*.|Sữa hỏng rồi.|Did he eat food that had *gone bad*?|Bé có ăn đồ ôi thiu không?|
3|become ill|đổ bệnh|My aunt *became ill* on holiday.|Dì tôi đổ bệnh khi đi nghỉ.|When did your daughter *become ill*?|Con gái chị đổ bệnh từ khi nào?|
3|become drowsy|trở nên lơ mơ|Drivers *become drowsy* after midnight.|Sau nửa đêm tài xế hay buồn ngủ.|Call us if he *becomes drowsy*.|Nếu bé lơ mơ thì gọi chúng tôi.|
4|grow tired of|chán dần|I *grew tired of* waiting.|Tôi chờ đến phát chán.|Children soon *grow tired of* staying in bed.|Trẻ mau chán khi phải nằm giường.|grow tired of + V-ing
4|come true|thành sự thật|Her dream *came true*.|Ước mơ của cô ấy thành sự thật.|Going home was his wish, and it *came true*.|Về nhà là ước muốn của bé, và nó đã thành.|
4|turn out fine|rốt cuộc ổn cả|The cake *turned out fine*.|Bánh làm ra ổn.|Many of these cases *turn out fine*.|Nhiều ca như thế này rốt cuộc đều ổn.|
4|prove difficult|hóa ra khó|Parking *proved difficult*.|Đỗ xe hóa ra khó.|Finding a vein *proved difficult*.|Tìm ven hóa ra khó.|

## Giữ nguyên trạng thái
1|stay calm|giữ bình tĩnh|*Stay calm* and call me.|Bình tĩnh và gọi tôi.|If he has a seizure, *stay calm*.|Nếu bé co giật, hãy giữ bình tĩnh.|stay + tính từ
1|keep quiet|giữ im lặng|*Keep quiet*, the baby is sleeping.|Giữ yên lặng, em bé đang ngủ.|Please *keep quiet* near the ward.|Xin giữ yên lặng gần khoa.|
1|keep warm|giữ ấm|Wear a scarf to *keep warm*.|Quàng khăn cho ấm.|Newborn babies must *keep warm*.|Trẻ sơ sinh phải được giữ ấm.|
2|stay awake|thức, tỉnh táo|Coffee helps me *stay awake*.|Cà phê giúp tôi tỉnh táo.|She needs to *stay awake* for this test.|Bé cần thức để làm xét nghiệm này.|
2|stay healthy|giữ sức khỏe|I walk every day to *stay healthy*.|Tôi đi bộ mỗi ngày để giữ sức khỏe.|Good sleep helps children *stay healthy*.|Ngủ đủ giúp trẻ khỏe mạnh.|
2|keep still|nằm yên, đứng yên|*Keep still* while I take the photo.|Đứng yên để tôi chụp ảnh.|Please *keep still* during the scan.|Xin nằm yên trong lúc chụp.|
3|stay positive|giữ tinh thần lạc quan|It is hard, but *stay positive*.|Khó đấy, nhưng cứ lạc quan.|You are doing well to *stay positive*.|Anh chị giữ được lạc quan như vậy là rất tốt.|
3|remain seated|ngồi yên tại chỗ|Please *remain seated* until the bus stops.|Xin ngồi yên đến khi xe dừng.|*Remain seated* for ten minutes after the injection.|Sau tiêm xin ngồi lại mười phút.|
4|remain stable|vẫn ổn định|Prices *remained stable* this year.|Năm nay giá vẫn ổn định.|Her blood pressure *remains stable*.|Huyết áp của bé vẫn ổn định.|remain stable, không nói remain stably
4|hold true|vẫn đúng|The old rule still *holds true*.|Quy tắc cũ vẫn đúng.|This advice *holds true* for older children too.|Lời khuyên này cũng đúng với trẻ lớn.|
`;
