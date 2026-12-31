// Slide trình chiếu Review 1 của Tan. Mở: slides.html?id=tan-w3b2
// Cách viết slide: xem data/slides-tan-w1b1.js và slides.html. "art" = tên hình trong slides/art.js hoặc emoji.
// Thêm: "gap" (điền từ, ___ là chỗ trống, "why" = giải thích) · "read" (bài đọc + câu hỏi "qs").
window.DECK = {
 "id": "tan-w3b2",
 "title": "Review 1: Mini test (Parts 1, 2, 6)",
 "student": "tan",
 "plan": {"time": "40 phút", "goals": ["Buổi ôn: khởi động.", "Nhắc 3 mẹo.", "Mini test 15 câu (~15′).", "Chữa lỗi."], "steps": [["2′", "Chào, xem mission", "Câu hỏi mở đầu: You can do it, Tan! Tan trả lời bằng tiếng Anh. Slide Today’s missions: nhắc mục tiêu buổi học.", "1–2"], ["6′", "Do you remember?", "Lật 6 thẻ: Tan nói từ trước khi lật.", "3"], ["5′", "Three tricks", "Tan tự nói lại mẹo trước, rồi bấm ▶ để kiểm tra.", "4–5"], ["4′", "Luyện tập", "3 câu chọn: Tan nói đáp án và lý do trước khi bấm.", "6–8"], ["15′", "Mini test", "15 câu · khoảng 15 phút · Part 1, 2, 6. Đọc kỹ, không bỏ trống, rồi bấm Nộp bài! Đạt 11/15 → mission tự hoàn thành (sau khi nộp khoảng 15 giây).", "9"], ["5′", "Spot the mistake!", "Tan tự tìm lỗi trước, bấm ▶ lần 1 hiện câu sai, lần 2 hiện câu đúng.", "10–11"], ["1′", "Giao bài về nhà", "Slide Homework: Bài 7 – Sửa lỗi sai – hạn Thứ 3, 15/12", "12"], ["2′", "Tổng kết", "Mission report: đếm sao của buổi, khen phần làm tốt.", "13–14"]], "hw": "Bài 7 – Sửa lỗi sai (Chọn câu đúng, điền từ Part 6 – các lỗi hay gặp trong mini test. ~10 phút.), hạn hết Thứ 3, 15/12", "tips": ["Ghi chú chi tiết cho từng slide ở cuối trang."]},
 "slides": [
  {"type": "title", "kicker": "A2 Flyers · Review 1", "title": "Mini Test Day", "sub": "Parts 1, 2, 6 · Thứ 5, 10/12", "bubble": "You can do it, Tan! 💪", "art": "trophy", "note": "Buổi ôn: khởi động → nhắc 3 mẹo → mini test 15 câu (~15′) → chữa lỗi."},
  {"type": "missions"},
  {"type": "flip", "mission": "w3b2-recall", "title": "Do you remember? 🧠", "sub": "Từ của Buổi 2 và Buổi 3", "cards": [{"art": "tyre", "w": "tyre", "vi": "lốp xe"}, {"art": "dictionary", "w": "dictionary", "vi": "từ điển"}, {"art": "🏜️", "w": "desert", "vi": "sa mạc"}, {"art": "motorway", "w": "motorway", "vi": "đường cao tốc"}, {"art": "engine", "w": "engine", "vi": "động cơ"}, {"art": "🦇", "w": "cave", "vi": "hang động"}], "note": "Đúng 5/6 → ✓ Done."},
  {"type": "section", "n": "1", "title": "Remember the tricks 💡", "sub": "3 bí kíp cho 3 phần thi", "arts": ["📚", "💬", "✏️"]},
  {"type": "rule", "mission": "w3b2-strategy", "title": "Three tricks 💡", "ask": 1, "say": "none", "sub": "Tan nói mẹo trước, rồi bấm ▶ hiện đáp án", "rows": [["Part 1: [[Read the definition]]", "Tìm **dấu hiệu**: ==flies a plane== → pilot"], ["Part 2: [[Look at the FIRST word]]", "**Did…?** → Yes, I did. **Have you got…?** → Yes, I have."], ["Part 6: [[ONE word only]]", "Nhìn **trước và sau** chỗ trống. **Không bỏ trống!**"]], "note": "Tan tự nói được mẹo của cả 3 phần → ✓ Done (Strategy Star)."},
  {"type": "pick", "q": "This person **looks after your teeth**.", "a": 1, "opts": [{"art": "waiter", "w": "waiter"}, {"art": "dentist", "w": "dentist"}, {"art": "🧑‍✈️", "w": "pilot"}], "group": "Quiz time"},
  {"type": "reply", "title": "Your turn! What do you say? 💬", "q": "[[Did]] you see the rainbow?", "opts": ["Yes, I did!", "Yes, I saw.", "Yes, I do."], "a": 0},
  {"type": "gap", "q": "My brother loves ___ football in the rain.", "opts": ["play", "playing", "played"], "a": 1, "why": "Sau **love** dùng **V-ing**."},
  {"type": "link", "mission": "w3b2-test", "title": "Mini test 📝", "sub": "15 câu · khoảng 15 phút · Part 1, 2, 6. Đọc kỹ, **không bỏ trống**, rồi bấm **Nộp bài**!", "href": "quiz.html?id=tan-w3b2-lop", "btn": "Start ▶", "art": "✏️📒", "note": "Đạt 11/15 → mission tự hoàn thành (sau khi nộp khoảng 15 giây)."},
  {"type": "section", "n": "2", "title": "Error hunter 🔍", "sub": "Cùng chữa bài", "arts": ["🔍", "✅"]},
  {"type": "rule", "mission": "w3b2-fix", "title": "Spot the mistake! 🔍", "say": "b", "ask": 1, "sub": "Câu bên trái sai ở đâu?", "rows": [["I like [[swim]].", "I like **swimming**."], ["Did you go? – Yes, I [[have]].", "Yes, I **did**."], ["He has [[be]] a pilot for ten years.", "He has **been** a pilot."], ["It is very [[fog]] today.", "It is very **foggy**."]], "note": "Sau đó mở bài test đã nộp, Tan tự tìm và sửa câu sai. Đủ 3 câu → ✓ Done."},
  {"type": "hw", "mission": "w3b2-hw", "title": "Homework 🏠", "sub": "Vào trang chủ → mục Bài về nhà", "items": [{"t": "Bài 7 – Sửa lỗi sai", "d": "Chọn câu đúng, điền từ Part 6 – các lỗi hay gặp trong mini test. ~10 phút.", "due": "Thứ 3, 15/12"}], "note": "Đạt 7/10 và nộp trước hết ngày 15/12 → mission tự hoàn thành."},
  {"type": "missions", "report": true},
  {"type": "end", "title": "Great job, Tan! 🌟", "sub": "Next time: Jobs & places of work 👷", "art": "trophy"}
 ]
};
