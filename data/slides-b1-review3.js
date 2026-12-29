// Slide trình chiếu buổi 05/01 của Nhã. Mở: slides.html?id=b1-review3
// Cách viết slide: xem data/slides-tan-w1b1.js và slides.html. Mission lấy từ data/missions-nha.js (buổi có id trùng "id").
window.DECK = {
 "id": "b1-review3",
 "title": "Review 3: Units 5 & 6",
 "student": "nha",
 "slides": [
  {"type": "title", "kicker": "Destination B1 · Review 3", "title": "Review Day 📝", "sub": "Units 5 & 6 · Thứ 3, 05/01", "bubble": "Happy New Year! Let's see how much you remember.", "art": "📝🧠", "note": "Buổi đầu năm 2027: ôn nhanh Unit 5 & 6 (khoảng 15′) → mẹo làm bài → Review 3 (khoảng 30′) → chữa lỗi."},
  {"type": "missions"},
  {"type": "flip", "front": "w", "title": "Quick Recall 🧠", "sub": "Nói nghĩa tiếng Việt trước, rồi lật thẻ!", "cards": [{"art": "🔮", "w": "be going to", "vi": "dự định, dự đoán có dấu hiệu"}, {"art": "⏳", "w": "will have done", "vi": "sẽ đã làm xong (trước một mốc)"}, {"art": "🧪", "w": "carry out", "vi": "tiến hành (thí nghiệm, nghiên cứu)"}, {"art": "💡", "w": "come up with", "vi": "nghĩ ra (ý tưởng)"}, {"art": "💾", "w": "back up", "vi": "sao lưu"}, {"art": "📈", "w": "make progress", "vi": "tiến bộ"}], "mission": "r3-recall"},
  {"type": "section", "n": "1", "title": "Future time 🔮", "sub": "Unit 5 trong 1 phút", "arts": ["🔮", "⏰", "📅"]},
  {"type": "rule", "title": "Which future? 🔮", "sub": "Kế hoạch, dự đoán, lịch trình hay quyết định ngay?", "rows": [["Look at the clouds! It [['s going to]] rain.", "dự đoán **có dấu hiệu**"], ["The phone's ringing. I[['ll get]] it!", "quyết định **ngay lúc nói**"], ["The train [[leaves]] at 7.15.", "**lịch trình** cố định"], ["This time tomorrow I[['ll be lying]] on the beach.", "**đang** diễn ra ở 1 lúc trong tương lai"], ["By 2030 they[['ll have found]] a cure.", "**xong trước** một mốc"]]},
  {"type": "gap", "q": "I'll phone you when I ___ at the airport.", "opts": ["will arrive", "arrive", "arrived"], "a": 1, "why": "Sau **when / as soon as / until** nói về tương lai → dùng **hiện tại**."},
  {"type": "gap", "q": "Classes start ___ Monday, 11th January.", "opts": ["in", "at", "on"], "a": 2, "why": "**on** + thứ, ngày cụ thể."},
  {"type": "gap", "q": "By the end of the year, I ___ my first app.", "opts": ["will finish", "will have finished", "finish"], "a": 1, "why": "**By** + mốc tương lai → **will have + V3**."},
  {"type": "section", "n": "2", "title": "Science & tech 🔬", "sub": "Unit 6 trong 1 phút", "arts": ["🔬", "💡", "📱"]},
  {"type": "gap", "q": "Who ___ the telephone?", "opts": ["discovered", "invented", "found"], "a": 1, "why": "Làm ra cái **chưa từng có** → **invent**."},
  {"type": "gap", "q": "Scientists have ___ great progress.", "opts": ["done", "made", "taken"], "a": 1, "why": "**make progress** = tiến bộ."},
  {"type": "gap", "q": "Edison was a famous ___. (INVENT)", "opts": ["invention", "inventor", "inventive"], "a": 1, "why": "Sau **a famous** cần danh từ chỉ **người** → **inventor**."},
  {"type": "gap", "q": "There has been a lot of ___ progress. (TECHNOLOGY)", "opts": ["technology", "technological", "technologically"], "a": 1, "why": "Trước danh từ **progress** cần tính từ → **technological**."},
  {"type": "section", "n": "3", "title": "Test tricks 🎯", "sub": "Mẹo cho từng dạng bài trong Review 3", "arts": ["🔤", "🔑", "✏️"]},
  {"type": "rule", "title": "Before you start 🎯", "ask": 1, "say": "none", "sub": "Nhã nói mẹo trước, rồi bấm ▶ hiện đáp án", "rows": [["Cloze: [[đọc cả câu]]", "giới từ (on, in, at) · từ nối (until, as soon as)"], ["Word formation: [[từ loại]]", "sau **a / the** → n · trước n → adj · người → **-or, -ist**"], ["Key word: [[giữ nguyên từ]]", "viết **2–5 từ**, đúng nghĩa câu gốc"], ["MCQ Unit 5: [[nhìn dấu hiệu]]", "by → will have · this time → will be -ing · when → hiện tại"]]},
  {"type": "link", "mission": "r3-score", "title": "Review 3 📝", "sub": "30 câu · khoảng 30 phút. Cần đạt **60%** trở lên. Làm xong bấm **Nộp bài**!", "href": "quiz.html?id=review3", "btn": "Start ▶", "art": "📝", "note": "Bài nộp đạt 60% → mission Review 60 tự hoàn thành."},
  {"type": "rule", "mission": "r3-errors", "ask": 1, "say": "b", "title": "Error Hunter 🔍", "sub": "Mỗi câu có MỘT lỗi. Tìm và sửa!", "rows": [["I'll call you when I [[will finish]].", "I'll call you when I **finish**."], ["We need some new [[equipments]].", "We need some new **equipment**."], ["She came up [[to]] a great idea.", "She came up **with** a great idea."], ["By 2030 they [[will find]] a cure.", "By 2030 they **will have found** a cure."]], "note": "Sau đó mở bài Review 3 đã nộp, Nhã tự sửa thêm 3 câu sai → ✓ Done."},
  {"type": "missions", "report": true},
  {"type": "end", "title": "Great job, Nhã! 🌟", "sub": "Next: Unit 7 – Articles & quantifiers", "art": "🌟📚"}
 ]
};
