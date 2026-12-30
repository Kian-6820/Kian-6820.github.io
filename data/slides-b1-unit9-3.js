// Slide trình chiếu buổi 11/02 của Nhã. Mở: slides.html?id=b1-unit9-3 · Giáo án: giaoan.html?id=b1-unit9-3
// Cách viết slide: xem data/slides-tan-w1b1.js và slides.html. Mission lấy từ data/missions-nha.js (buổi có id trùng "id"). "plan" = giáo án.
window.DECK = {
 "id": "b1-unit9-3",
 "title": "Unit 9 (3/3): Ôn tập & bài luyện tập",
 "student": "nha",
 "plan": {"time": "45 phút", "goals": ["Nhớ lại cấu trúc 4 loại câu điều kiện và các từ nối.", "Làm câu tổng hợp và viết lại câu với từ cho sẵn.", "Bắt đầu bài luyện tập Unit 9."], "steps": [["2′", "Chào, xem mission", "Slide Today’s missions.", "1–2"], ["5′", "Quick Recall", "Nhã nói cấu trúc của từng loại trước khi lật.", "3"], ["10′", "Câu tổng hợp", "6 câu chọn: Nhã nói loại câu và lý do.", "4–10"], ["8′", "Viết lại câu", "Slide ask: Nhã viết ra giấy trước, rồi bấm ▶ so đáp án.", "11–12"], ["18′", "Bài luyện tập Unit 9", "Nhã làm trên lớp, giáo viên quan sát phần sai nhiều. Phần còn lại làm ở nhà.", "13"], ["2′", "Tổng kết", "Mission report.", "14–15"]], "hw": "Hoàn thành Unit 9 Practice (34 câu), đạt 60% trở lên, hạn hết Thứ 3, 16/02.", "tips": ["Bài có thể nộp nhiều lần, mỗi phần lấy điểm cao nhất."]},
 "slides": [
  {"type": "title", "kicker": "Destination B1 · Unit 9 (3/3)", "title": "Conditions Check ✅", "sub": "Unit 9 review & practice · Thứ 5, 11/02", "bubble": "Last step of Unit 9!", "art": "✅🔑", "note": "Ôn nhanh 4 loại câu điều kiện và từ nối → câu tổng hợp → viết lại câu → bài luyện tập Unit 9 (hạn 16/02)."},
  {"type": "missions"},
  {"type": "flip", "front": "w", "title": "Quick Recall 🧠", "sub": "Nói nghĩa tiếng Việt trước, rồi lật thẻ!", "cards": [{"art": "🧊", "w": "zero conditional", "vi": "if + hiện tại, hiện tại: sự thật"}, {"art": "🌧️", "w": "first conditional", "vi": "if + hiện tại, will + V"}, {"art": "💭", "w": "second conditional", "vi": "if + quá khứ, would + V"}, {"art": "⏪", "w": "third conditional", "vi": "if + had V3, would have V3"}, {"art": "✋", "w": "unless", "vi": "trừ khi (= if … not)"}, {"art": "☂️", "w": "in case", "vi": "phòng khi"}], "mission": "u9-recall"},
  {"type": "section", "n": "1", "title": "Mixed practice 🔀", "sub": "Câu tổng hợp Unit 9", "arts": ["🔀", "🧊", "⏪"]},
  {"type": "gap", "q": "If you press this button, the machine ___.", "opts": ["stops", "would stop", "stopped"], "a": 0, "why": "Quy luật, hướng dẫn → loại 0.", "mission": "u9-mixed"},
  {"type": "gap", "q": "If I ___ about the party, I would have gone.", "opts": ["knew", "had known", "know"], "a": 1, "why": "Quá khứ → loại 3: **had known**.", "mission": "u9-mixed"},
  {"type": "gap", "q": "We'll go to the beach ___ it's sunny.", "opts": ["as long as", "unless", "in case"], "a": 0, "why": "**miễn là** trời nắng.", "mission": "u9-mixed"},
  {"type": "gap", "q": "If I were taller, I ___ play basketball.", "opts": ["can", "could", "will"], "a": 1, "why": "Loại 2: **could + V**.", "mission": "u9-mixed"},
  {"type": "gap", "q": "Bring some snacks ___ we get hungry.", "opts": ["unless", "in case", "provided"], "a": 1, "why": "**phòng khi** đói.", "mission": "u9-mixed"},
  {"type": "gap", "q": "If you ___ me, I'll help you.", "opts": ["ask", "will ask", "asked"], "a": 0, "why": "Loại 1: if + **hiện tại đơn**.", "mission": "u9-mixed"},
  {"type": "section", "n": "2", "title": "Rewrite it ✍️", "sub": "Viết lại câu với từ cho sẵn (dạng bài E)", "arts": ["✍️", "🔁"]},
  {"type": "rule", "ask": 1, "title": "Key word transformation 🔁", "sub": "Nhã viết câu thứ hai trước, rồi bấm ▶", "rows": [["I don't have a ticket, so I can't go. (HAD)", "If I **had a ticket**, I could go."], ["You won't get better if you don't rest. (UNLESS)", "You won't get better **unless you rest**."], ["Take a map because you might get lost. (CASE)", "Take a map **in case you** get lost."], ["He didn't take the medicine, so he didn't get better. (TAKEN)", "If he **had taken** the medicine, he would have got better."]]},
  {"type": "link", "mission": "u9-practice", "title": "Unit 9 Practice 🎯", "sub": "34 câu, 6 dạng bài. Cần đạt **60%**. Hạn: hết **Thứ 3, 16/02**.", "href": "quiz.html?id=b1-unit9", "btn": "Start ▶", "art": "🎯", "note": "Bắt đầu trên lớp, phần còn lại làm ở nhà. Đạt 60% trước hết 16/02 → mission tự hoàn thành."},
  {"type": "missions", "report": true},
  {"type": "end", "title": "Unit 9 done, Nhã! ✅", "sub": "Next: Unit 10 – People and society", "art": "✅✨"}
 ]
};
