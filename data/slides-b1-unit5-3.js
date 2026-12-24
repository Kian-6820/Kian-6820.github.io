// Slide trình chiếu buổi 22/12 của Nhã. Mở: slides.html?id=b1-unit5-3
// Cách viết slide: xem data/slides-tan-w1b1.js và slides.html. Mission lấy từ data/missions-nha.js (buổi có id trùng "id").
window.DECK = {
 "id": "b1-unit5-3",
 "title": "Unit 5 (3/3): Ôn tập & bài luyện tập",
 "student": "nha",
 "slides": [
  {"type": "title", "kicker": "Destination B1 · Unit 5 (3/3)", "title": "Future Check ✅", "sub": "Future time · Thứ 3, 22/12", "bubble": "2027 is coming! What will you do? 🎆", "art": "🎆🔮", "note": "Ôn tập: khởi động → tóm tắt các cách nói tương lai → luyện hỗn hợp → giới từ, time clauses → sửa lỗi → viết mục tiêu 2027 → bài luyện tập."},
  {"type": "missions"},
  {"type": "flip", "front": "w", "mission": "u5-recall", "title": "Quick Recall 🧠", "sub": "Nói nghĩa tiếng Việt trước, rồi lật thẻ!", "cards": [{"art": "⚡", "w": "as soon as", "vi": "ngay khi"}, {"art": "⏳", "w": "until", "vi": "cho đến khi"}, {"art": "📌", "w": "by Friday", "vi": "trước thứ Sáu (hạn chót)"}, {"art": "🕗", "w": "this time tomorrow", "vi": "giờ này ngày mai"}, {"art": "🏁", "w": "by the time", "vi": "trước lúc, vào lúc mà"}, {"art": "⏱️", "w": "in ten minutes", "vi": "mười phút nữa"}], "note": "Nhã nói nghĩa, không nhìn sách. Đúng 5/6 → ✓ Done."},
  {"type": "section", "n": "1", "title": "Mixed practice 🔀", "sub": "Chọn cách nói tương lai đúng", "arts": ["🔮", "⏰", "📍"]},
  {"type": "rule", "title": "Future forms recap 🔮", "ask": 1, "sub": "Mỗi cách nói tương lai dùng khi nào?", "rows": [["I'm [[going to]] learn the guitar.", "**kế hoạch** đã quyết từ trước"], ["Wait, I[[’ll]] help you!", "**quyết định ngay**, lời hứa"], ["I[[’m meeting]] Lan at 5.", "**lịch hẹn** đã sắp xếp"], ["The film [[starts]] at 8.", "**thời gian biểu**"]]},
  {"type": "gap", "q": "I've already decided. I ___ learn the guitar next year.", "opts": ["will", "'m going to", "'m learning"], "a": 1, "why": "Dự định **đã quyết từ trước** → going to."},
  {"type": "gap", "q": "The concert ___ at 8 p.m., so let's leave at 7.", "opts": ["starts", "will be starting", "is going to start"], "a": 0, "why": "Giờ diễn **theo lịch** → present simple."},
  {"type": "gap", "q": "Don't worry, I ___ tell anyone. I promise!", "opts": ["won't", "'m not going to", "don't"], "a": 0, "why": "**Lời hứa** → will / won't."},
  {"type": "gap", "q": "I'll lend you my book after I ___ it.", "opts": ["will read", "have read", "am reading"], "a": 1, "why": "Sau **after** → hiện tại (hoàn thành)."},
  {"type": "gap", "q": "This time next week, we ___ in Da Lat.", "opts": ["will be staying", "will have stayed", "stay"], "a": 0, "why": "Đang diễn ra **tại** một lúc trong tương lai → will be + V-ing."},
  {"type": "gap", "q": "By 2030, I ___ from university.", "opts": ["will graduate", "will have graduated", "am graduating"], "a": 1, "why": "**By** + mốc → will have + V3."},
  {"type": "section", "n": "2", "title": "Time & place ⏰📍", "sub": "Time clauses và giới từ", "arts": ["⏰", "🗓️", "📍"]},
  {"type": "gap", "q": "We'll start the game when everyone ___.", "opts": ["arrives", "will arrive", "arrived"], "a": 0, "why": "Sau **when** (nói về tương lai) dùng **hiện tại đơn**."},
  {"type": "gap", "q": "Hurry up! The bus leaves ___ ten minutes.", "opts": ["in", "after", "on"], "a": 0, "why": "**in** + khoảng thời gian = **sau bao lâu nữa**."},
  {"type": "gap", "q": "Please send me the photos ___ Sunday – I need them for Monday.", "opts": ["by", "until", "in"], "a": 0, "why": "**by** = không muộn hơn (hạn chót). until = kéo dài đến."},
  {"type": "gap", "q": "The café is ___ the bank and the school.", "opts": ["between", "opposite", "next"], "a": 0, "why": "**between A and B** = ở giữa A và B."},
  {"type": "read", "title": "Fix the mistakes 🔍", "sub": "Mỗi câu có MỘT lỗi", "art": "🔍", "text": ["Đọc kỹ từng câu.", "Tìm chỗ sai, nói cách sửa và giải thích."], "qs": [["I'll call you when I will get home.", "when I **get** home"], ["Look out! You fall!", "You**’re going to** fall!"], ["See you in Monday!", "**on** Monday"], ["By next June, I will finish the course.", "I **will have finished**"]]},
  {"type": "write", "mission": "u5-wish", "title": "My goals for 2027 🎆", "toolsLabel": "Future forms:", "panels": ["🎯", "📚", "🌏"], "tools": ["going to", "will", "will be + -ing", "will have + V3"], "starters": ["In 2027, I'm going to…", "This time next year, I'll be…", "By the end of 2027, I will have…"], "note": "3 câu, mỗi câu một cách nói tương lai khác nhau → ✓ Done."},
  {"type": "link", "mission": "u5-practice", "title": "Practice time 🎯", "sub": "Bài luyện tập Unit 5 · 34 câu. Cần đạt **60%** trở lên.", "href": "quiz.html?id=b1-unit5", "btn": "Start ▶", "art": "🎯"},
  {"type": "hw", "mission": "u5-practice", "title": "Homework 🏠", "sub": "Vào trang chủ → mục Bài về nhà", "items": [{"t": "Unit 5 – Bài luyện tập", "d": "Future time, time clauses, giới từ chỉ thời gian và nơi chốn. Đạt 60% trở lên. ~20 phút.", "due": "Thứ 3, 29/12"}], "note": "Đạt 60% và nộp trước hết ngày 29/12 → mission tự hoàn thành."},
  {"type": "missions", "report": true},
  {"type": "end", "title": "Unit 5 done! 🎉", "sub": "Next: Unit 6 – Science and technology 🔬", "art": "🎉🔮"}
 ]
};
