// Slide trình chiếu buổi Super test 31/12 của Nhã. Mở: slides.html?id=b1-st1
// Cách viết slide: xem data/slides-tan-w1b1.js và slides.html. Mission lấy từ data/missions-nha.js (buổi có id trùng "id").
window.DECK = {
 "id": "b1-st1",
 "title": "Super test: Units 1–6",
 "student": "nha",
 "plan": {"time": "45 phút", "goals": ["Buổi đầu năm 2027: ôn nhanh 5′.", "Mẹo làm bài.", "Super test 35′ (Unit 1–6).", "Tự chữa lỗi."], "steps": [["1′", "Chào, xem mission", "Câu hỏi mở đầu: Happy New Year, Nhã! Let's see how far you've come. Nhã trả lời bằng tiếng Anh. Slide Today’s missions: nhắc mục tiêu buổi học.", "1–2"], ["2′", "Quick Recall", "Lật 6 thẻ: Nhã nói nghĩa trước khi lật.", "3"], ["2′", "Grammar in 1 minute ⏱", "1 slide quy tắc: Nhã đọc ví dụ, đoán quy tắc trước khi giáo viên giải thích; 2 câu chọn: Nhã nói đáp án và lý do trước khi bấm.", "4–7"], ["1′", "Words in 1 minute", "2 câu chọn: Nhã nói đáp án và lý do trước khi bấm.", "8–10"], ["2′", "Before you start", "Nhã tự nói lại mẹo trước, rồi bấm ▶ để kiểm tra.", "11"], ["35′", "Super test", "28 câu · khoảng 35 phút. Cần đạt 60% trở lên. Làm xong bấm Nộp bài! Bấm T để bật đồng hồ. Bài nộp đạt 60% → mission Super 60 tự hoàn thành.", "12"], ["1′", "Error Hunter", "Nhã tự sửa 3 câu sai → Done.", "13"], ["1′", "Tổng kết", "Mission report: đếm sao của buổi, khen phần làm tốt.", "14–15"]], "hw": "Xem mục Bài về nhà trên trang chủ.", "tips": ["Ghi chú chi tiết cho từng slide ở cuối trang."]},
 "slides": [
  {"type": "title", "kicker": "Destination B1 · Super test", "title": "Super Test 📝", "sub": "Units 1–6 · Thứ 5, 31/12", "bubble": "Happy New Year, Nhã! Let's see how far you've come.", "art": "📝🏆", "note": "Buổi đầu năm 2027: ôn nhanh 5′ → mẹo làm bài → Super test 35′ (Unit 1–6) → tự chữa lỗi."},
  {"type": "missions"},
  {"type": "flip", "front": "w", "mission": "bst-recall", "title": "Quick Recall 🧠", "sub": "Nói nghĩa tiếng Việt trước, rồi lật thẻ!", "cards": [{"art": "🔁", "w": "used to", "vi": "đã từng (nay không còn)"}, {"art": "🛫", "w": "set off", "vi": "khởi hành"}, {"art": "📅", "w": "put off", "vi": "hoãn lại"}, {"art": "💡", "w": "come up with", "vi": "nghĩ ra (ý tưởng)"}, {"art": "🧪", "w": "carry out", "vi": "tiến hành"}, {"art": "⏳", "w": "will have done", "vi": "sẽ đã làm xong (trước một mốc)"}]},
  {"type": "section", "n": "1", "title": "Grammar in 1 minute ⏱️", "sub": "Present · Past · Future", "arts": ["⏪", "⏺️", "⏩"]},
  {"type": "rule", "title": "Which tense? ⏱️", "sub": "Nhìn dấu hiệu trong câu", "rows": [["Listen! Someone [[is knocking]].", "**đang** diễn ra"], ["I [[have seen]] it three times.", "kinh nghiệm, **đến nay**"], ["When I arrived, it [[had started]].", "xảy ra **trước** việc quá khứ"], ["Look! It[['s going to]] rain.", "dự đoán **có dấu hiệu**"], ["By June I[['ll have finished]].", "**xong trước** một mốc"]]},
  {"type": "gap", "q": "While we ___ at the airport, I lost my ticket.", "opts": ["waited", "were waiting", "had waited"], "a": 1, "why": "Việc **đang diễn ra** bị xen vào → past continuous."},
  {"type": "gap", "q": "I'll call you as soon as I ___ home.", "opts": ["get", "will get", "got"], "a": 0, "why": "Sau **as soon as** nói về tương lai → **hiện tại**."},
  {"type": "section", "n": "2", "title": "Words in 1 minute 🧩", "sub": "Travel · Sport · Science", "arts": ["✈️", "🏅", "🔬"]},
  {"type": "gap", "q": "The ___ to Da Lat took six hours.", "opts": ["travel", "journey", "voyage"], "a": 1, "why": "Chuyến đi từ A đến B → **journey** (voyage = đường biển)."},
  {"type": "gap", "q": "She is an Olympic gold ___. (MEDAL)", "opts": ["medal", "medallist", "medalled"], "a": 1, "why": "Chỉ **người** đoạt huy chương → **medallist**."},
  {"type": "rule", "title": "Before you start 🎯", "ask": 1, "say": "none", "sub": "Nhã nói mẹo trước, rồi bấm ▶ hiện đáp án", "rows": [["Cloze: [[đọc cả câu]]", "giới từ, phrasal verb, used to / were"], ["Word formation: [[từ loại]]", "sau a/the → n · trước n → adj · người → -or, -ist"], ["Key word: [[giữ nguyên từ]]", "viết **2–5 từ**, đúng nghĩa câu gốc"], ["MCQ: [[nhìn dấu hiệu]]", "already, when, by, look!"]]},
  {"type": "link", "mission": "bst-score", "title": "Super test 📝", "sub": "28 câu · khoảng **35 phút**. Cần đạt **60%** trở lên. Làm xong bấm **Nộp bài**!", "href": "quiz.html?id=b1-st1-test", "btn": "Start ▶", "art": "📝", "note": "Bấm T để bật đồng hồ. Bài nộp đạt 60% → mission Super 60 tự hoàn thành."},
  {"type": "rule", "mission": "bst-fix", "title": "Error Hunter 🔍", "sub": "Mở bài đã nộp: tìm và sửa ít nhất 3 câu sai", "say": "none", "rows": [["1. Câu sai là câu nào?", "Unit mấy?"], ["2. Vì sao sai?", "thì? giới từ? từ loại?"], ["3. Câu đúng là gì?", "đọc to câu đúng"]], "note": "Nhã tự sửa 3 câu sai → ✓ Done."},
  {"type": "missions", "report": true},
  {"type": "end", "title": "Great work, Nhã! 🏆", "sub": "Tuesday: Unit 6 – review & practice", "art": "🏆✨"}
 ]
};
