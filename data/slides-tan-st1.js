// Slide trình chiếu buổi Super test của Tan. Mở: slides.html?id=tan-st1
// Cách viết slide: xem data/slides-tan-w1b1.js và slides.html. "art" = tên hình trong slides/art.js hoặc emoji.
window.DECK = {
 "id": "tan-st1",
 "title": "Super test: ôn tập tháng 12 (Buổi 2–8)",
 "student": "tan",
 "plan": {"time": "40 phút", "goals": ["Buổi đầu năm 2027: nhắc mẹo 3 phút.", "Super test 35 phút (Buổi 2–8, đủ 7 phần).", "Nói chuyện sau bài thi."], "steps": [["1′", "Chào, xem mission", "Câu hỏi mở đầu: Happy New Year, Tan! Show what you know! Tan trả lời bằng tiếng Anh. Slide Today’s missions: nhắc mục tiêu buổi học.", "1–2"], ["1′", "Warm-up: December words", "Lật 6 thẻ: Tan nói từ trước khi lật.", "3"], ["1′", "Ready? Remember!", "Tan tự nói lại mẹo trước, rồi bấm ▶ để kiểm tra.", "4"], ["35′", "Super test", "7 phần · 29 câu + viết truyện · 35 phút. Cần đạt 21/29 (70%). Bấm T để bật đồng hồ. Ghi giờ bắt đầu; nộp trong 35 phút → mission Beat the Clock.", "5"], ["1′", "How was it?", "Nộp trong 35 phút → bấm Done mission Beat the Clock.", "6"], ["1′", "Tổng kết", "Mission report: đếm sao của buổi, khen phần làm tốt.", "7–8"]], "hw": "Xem mục Bài về nhà trên trang chủ.", "tips": ["Ghi chú chi tiết cho từng slide ở cuối trang."]},
 "slides": [
  {"type": "title", "kicker": "A2 Flyers · Super test", "title": "Super Test Day", "sub": "Ôn tập tháng 12 · Thứ 6, 01/01", "bubble": "Happy New Year, Tan! Show what you know! 💪", "art": "🏆", "note": "Buổi đầu năm 2027: nhắc mẹo 3 phút → Super test 35 phút (Buổi 2–8, đủ 7 phần) → nói chuyện sau bài thi."},
  {"type": "missions"},
  {"type": "flip", "title": "Warm-up: December words 🧠", "sub": "Nhìn hình, nói từ, rồi lật!", "cards": [{"art": "🚑", "w": "ambulance", "vi": "xe cứu thương"}, {"art": "🏝️", "w": "island", "vi": "hòn đảo"}, {"art": "🧑‍✈️", "w": "pilot", "vi": "phi công"}, {"art": "🌈", "w": "rainbow", "vi": "cầu vồng"}, {"art": "🚀", "w": "rocket", "vi": "tên lửa"}, {"art": "🎆", "w": "fireworks", "vi": "pháo hoa"}]},
  {"type": "rule", "mission": "st1-ready", "ask": 1, "say": "none", "title": "Ready? Remember! 💡", "sub": "Tan nói mẹo từng phần, rồi bấm ▶", "rows": [["**Part 1, 3**: chọn từ", "đọc **cả câu**, gạch từ đã dùng"], ["**Part 2, 4**: chọn câu / chọn A, B, C", "nhìn **từ đầu câu hỏi**, từ trước – sau ___"], ["**Part 5, 6**: viết từ", "chép **đúng** chính tả · nhìn chữ cái đầu"], ["**Part 7**: viết 20+ từ", "mỗi tranh 1 câu, **then, so**"]], "note": "Tan tự nói lại mẹo trước khi bấm ▶ lần 2 → mission Ready Set Go."},
  {"type": "link", "mission": "st1-score", "title": "Super test 📝", "sub": "7 phần · 29 câu + viết truyện · **35 phút**. Cần đạt **21/29** (70%).", "href": "quiz.html?id=tan-st1-test", "btn": "Start ▶", "art": "dino", "note": "Bấm T để bật đồng hồ. Ghi giờ bắt đầu; nộp trong 35 phút → mission Beat the Clock."},
  {"type": "rule", "mission": "st1-time", "title": "How was it? 🤔", "sub": "Nói chuyện sau bài thi", "say": "none", "rows": [["Phần nào **dễ** nhất?", "Part …"], ["Phần nào **khó** nhất?", "Part …"], ["Em nộp bài sau bao nhiêu phút?", "≤ 35 phút → ⭐ Beat the Clock"]], "note": "Nộp trong 35 phút → bấm ✓ Done mission Beat the Clock."},
  {"type": "missions", "report": true},
  {"type": "end", "title": "Super job, Tan! 🏆", "sub": "Tuesday: School & subjects 🏫", "art": "🏆🎆"}
 ]
};
