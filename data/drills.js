// Mỗi dòng: bậc | câu có ___ | đáp án ĐÚNG ; sai ; sai ; sai | giải thích. Ứng dụng tự trộn thứ tự.
const parse = (raw, set) => raw.trim().split('\n').map((l, i) => {
  const [lv, q, opts, why] = l.split('|');
  return { id: set + (i + 1), set, lv: +lv, q, o: opts.split(';').map(s => s.trim()), a: 0, why };
});
const grammar = parse(`
1|She ___ at a children's hospital.|works;work;working;to work|Chủ ngữ ngôi ba số ít ở hiện tại đơn: thêm -s.
1|There ___ two nurses in the room.|are;is;be;was|Hai người là số nhiều: there are.
1|I ___ to the market yesterday.|went;go;have gone;am going|Yesterday là mốc đã qua: quá khứ đơn.
1|The clinic opens ___ 7 a.m.|at;in;on;to|Giờ cụ thể dùng AT.
1|My coat is ___ than yours.|warmer;warm;warmest;more warm|Tính từ ngắn so sánh hơn: thêm -er.
2|He has been coughing ___ Monday.|since;for;from;during|SINCE + mốc thời gian; FOR + khoảng thời gian.
2|You ___ wear a mask in this area. It is required.|must;might;would;could|Required là bắt buộc: must.
2|If it rains, we ___ at home.|will stay;stayed;would stay;staying|Điều kiện loại 1: if + hiện tại, will + V.
2|The report was ___ by the head nurse.|written;wrote;writing;write|Bị động: be + quá khứ phân từ.
2|We don't have ___ information about the case.|much;many;a few;several|Information không đếm được: much.
3|She is responsible ___ training new staff.|for;to;of;with|Responsible FOR + việc.
3|All forms must be submitted ___ Friday at the latest.|by;until;in;since|BY = chậm nhất là; UNTIL = kéo dài đến.
3|The patient ___ was admitted last night is improving.|who;which;whose;whom|Thay cho người, làm chủ ngữ: who.
3|I look forward to ___ from you.|hearing;hear;heard;be heard|Look forward TO + V-ing.
3|The new system is ___ efficient than the old one.|more;most;much;very|Than báo hiệu so sánh hơn: more efficient.
4|___ the heavy rain, the conference started on time.|Despite;Although;Because;However|DESPITE + danh từ; ALTHOUGH + mệnh đề.
4|By the time the doctor arrived, the seizure ___.|had stopped;has stopped;stops;is stopping|Việc xảy ra trước một mốc quá khứ: had + V3.
4|Employees are encouraged ___ in the survey.|to participate;participating;participate;participated|Be encouraged TO do.
4|The number of cases ___ rising.|is;are;have;were|THE number of + động từ số ít; A number of + số nhiều.
4|Neither the manager nor the employees ___ informed.|were;was;is;has|Neither...nor: động từ theo chủ ngữ gần nhất (employees).
5|Had we known about the allergy, we ___ a different drug.|would have used;will use;would use;had used|Đảo ngữ điều kiện loại 3: would have + V3.
5|The committee recommended that the policy ___ revised.|be;is;was;being|Sau recommend that dùng động từ nguyên mẫu: be.
5|Not until the results came back ___ the cause.|did we know;we knew;we did know;had known we|Not until đứng đầu: đảo trợ động từ.
5|The equipment, ___ was purchased last year, is already outdated.|which;that;what;who|Mệnh đề không xác định (có dấu phẩy) dùng which, không dùng that.
5|She speaks clearly, ___ makes her lectures easy to follow.|which;that;what;it|Which thay cho cả mệnh đề phía trước.
6|___ the findings appear promising, they should be interpreted with caution.|While;Despite;Whereas of;Regardless|WHILE = mặc dù, đi với mệnh đề. Despite cần danh từ.
6|Rarely ___ such a rapid improvement.|have we seen;we have seen;we saw;did we saw|Rarely đứng đầu: đảo have + chủ ngữ + V3.
6|The contract is subject ___ approval by the board.|to;for;of;with|Be subject TO = tùy thuộc vào.
6|The data ___ from three hospitals were pooled.|collected;collecting;were collected;collects|Rút gọn mệnh đề bị động: data (that were) collected.
6|He denied ___ the document before the meeting.|having seen;to have seen;to see;have seen|Deny + V-ing / having + V3.`, 'g');

const evidence = parse(`
2|"The aim of this study was to compare..." thường nằm ở phần ___.|mở đầu hoặc mục tiêu;kết quả;bàn luận;tài liệu tham khảo|Câu nêu mục tiêu thường ở cuối phần Introduction hoặc đầu abstract.
3|"X was associated with lower mortality." Câu này nói rằng ___.|X có liên quan với tử vong thấp hơn;X làm giảm tử vong;X không ảnh hưởng tử vong;X làm tăng tử vong|Associated with chỉ nói liên quan, không chứng minh nhân quả.
3|"The incidence was 5 per 1,000 per year." Con số này là ___.|ca mới mỗi năm;tổng số ca đang có;số ca tử vong;số ca hồi phục|Incidence = ca mới; prevalence = ca hiện có.
3|"The difference was not statistically significant." Hiểu đúng là ___.|chưa đủ bằng chứng thống kê về khác biệt;hai nhóm chắc chắn như nhau;nghiên cứu bị sai;khác biệt rất nhỏ|Không có ý nghĩa thống kê không đồng nghĩa với tương đương.
4|"RR 0.82 (95% CI 0.61 to 1.10)." Hiểu đúng là ___.|khoảng tin cậy chứa 1, chưa có ý nghĩa ở mức 5%;giảm nguy cơ chắc chắn 18%;tăng nguy cơ 10%;nguy cơ tuyệt đối là 82%|Khoảng chứa 1 nên dữ liệu còn phù hợp với không khác biệt, thậm chí tăng nhẹ.
4|"Mortality fell from 10% to 8%." Mức giảm TUYỆT ĐỐI là ___.|2 điểm phần trăm;20%;8%;2 lần|Tuyệt đối 10 − 8 = 2 điểm phần trăm; tương đối 2/10 = 20%.
4|"These results may suggest a benefit." Mức độ chắc chắn là ___.|thấp, còn dè dặt;rất cao;đã được chứng minh;hoàn toàn không có|May và suggest đều là từ rào đón (hedging).
5|"In a post hoc subgroup analysis..." Nên đọc kết quả này như ___.|giả thuyết cần kiểm chứng;kết luận chính;khuyến cáo điều trị;bằng chứng mạnh nhất|Phân tích hậu định dễ dương tính giả do kiểm định nhiều lần.
5|"The lower bound of the CI did not cross the prespecified margin." Đây là cách nói của thử nghiệm ___.|không thua kém;chẩn đoán;mô tả ca bệnh;định tính|Prespecified margin là biên không thua kém.
5|"Results were robust to sensitivity analyses." Nghĩa là ___.|kết quả ít thay đổi khi đổi giả định phân tích;xét nghiệm có độ nhạy cao;hiệu quả điều trị rất mạnh;mẫu rất lớn|Sensitivity analysis = phân tích độ nhạy, khác độ nhạy của xét nghiệm.
6|"Certainty of evidence was downgraded for indirectness." Lý do là ___.|dân số, can thiệp hoặc kết cục khác với câu hỏi;cỡ mẫu nhỏ;các nghiên cứu mâu thuẫn;bài chưa được công bố|Trong GRADE, indirectness = tính gián tiếp. Cỡ mẫu nhỏ là imprecision; mâu thuẫn là inconsistency.
6|"The study was not powered to detect differences in mortality." Vì vậy ___.|không nên kết luận chắc về tử vong;tử vong chắc chắn không đổi;tử vong là kết cục chính;nghiên cứu vô giá trị|Thiếu lực mẫu: không thấy khác biệt chưa nói lên điều gì chắc chắn.`, 'e');

// Bài kiểm tra xếp bậc: 3 câu mỗi bậc, không trùng với bài luyện.
const placement = parse(`
1|My son ___ a cold.|has;have;is;having|My son = he: has.
1|Opposite of "expensive": ___.|cheap;heavy;early;tired|Expensive (đắt) trái nghĩa cheap (rẻ).
1|What time ___ you get up?|do;are;does;is|Hiện tại đơn với you: do.
2|I have lived here ___ ten years.|for;since;from;at|For + khoảng thời gian.
2|Please ___ an appointment before you come.|make;do;take on;have done|Cụm cố định: make an appointment.
2|The room was cleaned ___ the staff.|by;with;from;of|Bị động: by + người làm.
3|The meeting was ___ until Thursday because the manager was ill.|postponed;appointed;reminded;attended|Postpone = hoãn.
3|If I ___ more time, I would study every day.|had;have;will have;would have|Điều kiện loại 2: quá khứ đơn.
3|"Shortness of breath" means ___.|difficulty breathing;chest pain;a bad cough;a fast heartbeat|Shortness of breath = khó thở.
4|___ being tired, she finished her shift.|Despite;Although;Even;However|Despite + danh từ hoặc V-ing.
4|All staff must comply ___ the new rules.|with;to;for;at|Comply with.
4|Her condition may deteriorate. "Deteriorate" means ___.|get worse;get better;stay the same;become clear|Deteriorate = xấu đi.
5|Only after the test ___ the diagnosis.|did they confirm;they confirmed;they did confirm;confirmed they|Only after đứng đầu: đảo ngữ.
5|The new rules may undermine public trust. "Undermine" means ___.|weaken;support;measure;explain|Undermine = làm suy yếu.
5|The two reports do not match; there is a ___ between them.|discrepancy;consistency;necessity;frequency|Discrepancy = sự chênh lệch.
6|The evidence is far from conclusive, ___ the authors' confident tone.|notwithstanding;although;whereas;nevertheless|Notwithstanding + cụm danh từ = bất chấp.
6|The drug's popularity led to closer regulatory ___.|scrutiny;clemency;brevity;proximity|Scrutiny = sự xem xét kỹ.
6|"The trial was underpowered" means it ___.|had too few participants or events;used a weak drug dose;lacked electricity;had no control group|Underpowered = thiếu lực mẫu.`, 'p');

export const DRILLS = {
  g: { name: 'Ngữ pháp TOEIC Part 5', desc: 'Điền từ vào câu, 30 câu theo 6 bậc', items: grammar },
  e: { name: 'Bẫy câu chữ trong y văn', desc: 'Hiểu đúng RR, CI, associated with, post hoc', items: evidence },
};
export const PLACEMENT = placement;
