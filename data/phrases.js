// Câu dùng ngay bên giường bệnh. Nội dung chỉ để giao tiếp, không phải chỉ định.
const RAW = {
'Chào hỏi': `Hello, I'm the doctor looking after your child today.|Chào anh/chị, tôi là bác sĩ phụ trách bé hôm nay.
How would you like me to address you?|Tôi nên xưng hô với anh/chị thế nào?
Are you the child's mother or father?|Anh/chị là ba hay mẹ của bé?
Would you like an interpreter?|Anh/chị có cần phiên dịch không?
Is now a good time to talk?|Bây giờ nói chuyện có tiện không ạ?
Please have a seat.|Mời anh/chị ngồi.
I'm sorry to keep you waiting.|Xin lỗi đã để anh/chị chờ.`,
'Hỏi bệnh': `What brings you in today?|Hôm nay anh/chị đưa bé đến vì lý do gì?
When did it start?|Bắt đầu từ khi nào?
Is it getting better, worse, or staying the same?|Đang đỡ, nặng hơn hay vẫn vậy?
How high was the temperature?|Sốt cao nhất bao nhiêu độ?
Has she been eating and drinking as usual?|Bé ăn uống có như thường ngày không?
When did he last pass urine?|Lần gần nhất bé đi tiểu là khi nào?
Does your child have any allergies?|Bé có dị ứng gì không?
Is he taking any medicines, including herbal ones?|Bé có đang dùng thuốc gì không, kể cả thuốc nam?
Are her vaccinations up to date?|Bé tiêm chủng đầy đủ chưa?
Has anyone at home been sick?|Ở nhà có ai bị bệnh không?`,
'Khám': `I'd like to examine your child now. Is that okay?|Bây giờ tôi muốn khám cho bé, được không ạ?
Please hold him on your lap.|Anh/chị bế bé ngồi trên đùi giúp tôi.
Take a deep breath in, and out.|Hít sâu vào, rồi thở ra.
Can you show me where it hurts?|Con chỉ cho cô/chú chỗ đau nhé?
Tell me if this hurts.|Nếu đau thì nói nhé.
Open your mouth wide and say "ah".|Há miệng to và nói "a".
You're doing great.|Con giỏi lắm.
All done!|Xong rồi!`,
'Giải thích thủ thuật': `We need to take a small blood sample.|Chúng tôi cần lấy một ít máu.
You will feel a small pinch.|Con sẽ thấy hơi nhói một chút.
We are going to place a small tube in the vein.|Chúng tôi sẽ đặt một ống nhỏ vào tĩnh mạch.
This test helps us find the cause.|Xét nghiệm này giúp tìm nguyên nhân.
It will take about twenty minutes.|Mất khoảng hai mươi phút.
You can stay with your child if you wish.|Anh/chị có thể ở lại với bé nếu muốn.
Do you have any questions before we start?|Trước khi bắt đầu anh/chị có câu hỏi gì không?
You can change your mind at any time.|Anh/chị có thể đổi ý bất cứ lúc nào.`,
'Giải thích tình trạng': `Your child is stable at the moment.|Hiện tại bé ổn định.
He is seriously ill, and we are watching him closely.|Bé đang bệnh nặng và chúng tôi theo dõi sát.
We don't have a clear answer yet.|Chúng tôi chưa có câu trả lời rõ ràng.
The next 24 hours are important.|24 giờ tới rất quan trọng.
She is getting medicine so she is not in pain.|Bé đang được dùng thuốc để không đau.
The results are back.|Đã có kết quả.
I'll update you again this evening.|Tối nay tôi sẽ báo tình hình cho anh/chị.
This is not your fault.|Đây không phải lỗi của anh/chị.`,
'Đồng cảm': `I can see how worried you are.|Tôi thấy anh/chị rất lo lắng.
That must have been frightening.|Lúc đó chắc hẳn rất sợ.
I wish I had better news.|Tôi ước mình có tin tốt hơn.
Take all the time you need.|Anh/chị cứ từ từ.
What worries you the most right now?|Lúc này điều gì làm anh/chị lo nhất?
You know your child best.|Anh/chị là người hiểu bé nhất.
We are here to help you.|Chúng tôi ở đây để giúp anh/chị.`,
'Kiểm tra đã hiểu': `I've given you a lot of information.|Tôi vừa nói khá nhiều thông tin.
Could you tell me in your own words what we will do next?|Anh/chị nói lại theo cách của mình bước tiếp theo là gì nhé?
Let me say that another way.|Để tôi nói lại cách khác.
What questions do you have?|Anh/chị có những câu hỏi gì?
Sorry, could you speak more slowly?|Xin lỗi, anh/chị nói chậm hơn được không?
Let me check that I understood you correctly.|Để tôi kiểm tra xem mình hiểu đúng chưa.
Could you write that down for me?|Anh/chị viết ra giúp tôi được không?`,
'Xuất viện': `Your child can go home today.|Hôm nay bé có thể về nhà.
Please finish all the medicine, even if he feels better.|Uống hết thuốc theo đơn, kể cả khi bé đã đỡ.
Come back right away if she has trouble breathing.|Quay lại ngay nếu bé khó thở.
Come back if he is very sleepy or hard to wake.|Quay lại nếu bé li bì hoặc khó đánh thức.
Encourage small sips of fluid often.|Cho bé uống từng ngụm nhỏ, nhiều lần.
We'd like to see her again in one week.|Hẹn khám lại sau một tuần.
Here is the number to call if you are worried.|Đây là số để gọi nếu anh/chị lo lắng.`,
'Với đồng nghiệp': `Could I run a case by you?|Tôi xin ý kiến anh/chị một ca được không?
I'm calling about a patient I'm concerned about.|Tôi gọi về một bệnh nhân tôi đang lo.
Could you come and review the patient now?|Anh/chị đến xem bệnh nhân ngay được không?
Let me read that back to you.|Để tôi đọc lại cho chắc.
What would you do in this situation?|Trong tình huống này anh/chị sẽ làm gì?
I'll take over from here.|Từ đây tôi tiếp nhận.
Thanks for your help tonight.|Cảm ơn đã giúp đỡ đêm nay.`,
};
export const PHRASES = Object.entries(RAW).map(([cat, raw]) => ({ cat, items: raw.split('\n').map(l => { const [en, vi] = l.split('|'); return { en, vi }; }) }));
