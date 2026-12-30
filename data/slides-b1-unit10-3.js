// Slide trình chiếu buổi 23/02 của Nhã. Mở: slides.html?id=b1-unit10-3 · Giáo án: giaoan.html?id=b1-unit10-3
// Cách viết slide: xem data/slides-tan-w1b1.js và slides.html. Mission lấy từ data/missions-nha.js (buổi có id trùng "id"). "plan" = giáo án.
window.DECK = {
 "id": "b1-unit10-3",
 "title": "Unit 10 (3/3): Word formation & bài luyện tập",
 "student": "nha",
 "plan": {"time": "45 phút", "goals": ["Nhớ lại phrasal verbs và collocations của Unit 10.", "Tạo từ bằng hậu tố (-ty, -ship, -ence, -hood, -ful, -less, -al) và tiền tố trái nghĩa (un-, dis-, in-).", "Bắt đầu bài luyện tập Unit 10."], "steps": [["2′", "Chào, xem mission", "Slide Today’s missions.", "1–2"], ["5′", "Quick Recall", "Nhã nói nghĩa trước khi lật.", "3"], ["8′", "Word formation", "Hai slide rule: Nhã đoán từ phái sinh trước khi giáo viên chỉ vào đáp án.", "4–6"], ["8′", "Luyện word formation", "6 câu chọn: Nhã nói từ loại cần điền trước.", "7–12"], ["20′", "Bài luyện tập Unit 10", "Nhã làm trên lớp, phần còn lại làm ở nhà.", "13"], ["2′", "Tổng kết", "Mission report.", "14–15"]], "hw": "Hoàn thành Unit 10 Practice (35 câu), đạt 60% trở lên, hạn hết Thứ 5, 25/02.", "tips": ["Nhắc cách làm word formation: xác định từ loại cần điền (sau a/the → danh từ, trước danh từ → tính từ)."]},
 "slides": [
  {"type": "title", "kicker": "Destination B1 · Unit 10 (3/3)", "title": "Society Check ✅", "sub": "Unit 10 review & practice · Thứ 3, 23/02", "bubble": "Last step of Unit 10!", "art": "✅🏘️", "note": "Ôn phrasal verbs, collocations → word formation (poverty, equality, friendship…) → bài luyện tập Unit 10 (hạn 25/02)."},
  {"type": "missions"},
  {"type": "flip", "front": "w", "title": "Quick Recall 🧠", "sub": "Nói nghĩa tiếng Việt trước, rồi lật thẻ!", "cards": [{"art": "👶", "w": "bring up", "vi": "nuôi nấng"}, {"art": "🤝", "w": "get on with", "vi": "hoà hợp với"}, {"art": "😤", "w": "fall out", "vi": "cãi nhau"}, {"art": "🙏", "w": "look up to", "vi": "kính trọng"}, {"art": "🤲", "w": "lend a hand", "vi": "giúp một tay"}, {"art": "📞", "w": "keep in touch", "vi": "giữ liên lạc"}], "mission": "u10-recall"},
  {"type": "section", "n": "1", "title": "Word formation 🧱", "sub": "Từ phái sinh", "arts": ["🧱", "➕", "🔁"]},
  {"type": "rule", "title": "Noun endings 🧱", "sub": "Hậu tố tạo danh từ", "rows": [["poor → [[poverty]] · equal → [[equality]]", "-ty / -ity"], ["friend → [[friendship]] · hard → [[hardship]]", "-ship"], ["differ → [[difference]]", "-ence"], ["neighbour → [[neighbourhood]]", "-hood"], ["generous → [[generosity]]", "-osity"]]},
  {"type": "rule", "title": "Adjectives & opposites 🔁", "sub": "Hậu tố tạo tính từ, tiền tố trái nghĩa", "rows": [["help → [[helpful]] / [[helpless]]", "-ful (có) · -less (không có)"], ["tradition → [[traditional]] · society → [[social]]", "-al"], ["friendly → [[unfriendly]] · respectful → [[disrespectful]]", "un- / dis- = không"], ["equality → [[inequality]]", "in- = không"]]},
  {"type": "gap", "q": "The ___ in some areas is shocking. (POOR)", "opts": ["poorness", "poverty", "poorly"], "a": 1, "why": "poor → **poverty** (n).", "mission": "u10-form"},
  {"type": "gap", "q": "We believe in ___ between men and women. (EQUAL)", "opts": ["equality", "equally", "equalness"], "a": 0, "why": "Sau giới từ in cần danh từ → **equality**.", "mission": "u10-form"},
  {"type": "gap", "q": "There is a big ___ between city and country life. (DIFFER)", "opts": ["different", "difference", "differently"], "a": 1, "why": "a big + **danh từ** → difference.", "mission": "u10-form"},
  {"type": "gap", "q": "My neighbour is very ___ – she always carries my bags. (HELP)", "opts": ["helpless", "helpful", "unhelpful"], "a": 1, "why": "Hay giúp đỡ → **helpful**.", "mission": "u10-form"},
  {"type": "gap", "q": "Ao dai is the ___ dress of Vietnam. (TRADITION)", "opts": ["traditional", "traditionally", "traditions"], "a": 0, "why": "Trước danh từ cần **tính từ**.", "mission": "u10-form"},
  {"type": "gap", "q": "Nam is very ___ – he loves meeting new people. (SOCIETY)", "opts": ["social", "sociable", "society"], "a": 1, "why": "Hoà đồng → **sociable** (social = thuộc xã hội).", "mission": "u10-form"},
  {"type": "link", "mission": "u10-practice", "title": "Unit 10 Practice 🎯", "sub": "35 câu, 6 dạng bài. Cần đạt **60%**. Hạn: hết **Thứ 5, 25/02**.", "href": "quiz.html?id=b1-unit10", "btn": "Start ▶", "art": "🎯", "note": "Bắt đầu trên lớp, phần còn lại làm ở nhà. Đạt 60% trước hết 25/02 → mission tự hoàn thành."},
  {"type": "missions", "report": true},
  {"type": "end", "title": "Unit 10 done, Nhã! ✅", "sub": "Thursday: Review 5 – Units 9 & 10", "art": "✅✨"}
 ]
};
