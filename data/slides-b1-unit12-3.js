// Slide trình chiếu buổi 18/03 của Nhã. Mở: slides.html?id=b1-unit12-3 · Giáo án: giaoan.html?id=b1-unit12-3
// Cách viết slide: xem data/slides-tan-w1b1.js và slides.html. Mission lấy từ data/missions-nha.js (buổi có id trùng "id"). "plan" = giáo án.
window.DECK = {
 "id": "b1-unit12-3",
 "title": "Unit 12 (3/3): Word formation & bài luyện tập",
 "student": "nha",
 "plan": {"time": "45 phút", "goals": ["Nhớ lại phrasal verbs và collocations của Unit 12.", "Tạo từ phái sinh về tội phạm (robbery/robber, theft/thief, illegal, innocence…).", "Bắt đầu bài luyện tập Unit 12."], "steps": [["2′", "Chào, xem mission", "Slide Today’s missions.", "1–2"], ["5′", "Quick Recall", "Nhã nói nghĩa trước khi lật.", "3"], ["8′", "Word formation", "Hai slide rule: Nhã đoán từ phái sinh trước.", "4–6"], ["8′", "Luyện word formation", "6 câu chọn: Nhã nói từ loại cần điền trước.", "7–12"], ["20′", "Bài luyện tập Unit 12", "Nhã làm trên lớp, phần còn lại làm ở nhà.", "13"], ["2′", "Tổng kết", "Mission report.", "14–15"]], "hw": "Hoàn thành Unit 12 Practice (35 câu), đạt 60% trở lên, hạn hết Thứ 3, 23/03.", "tips": ["Phân biệt việc (robbery, theft) và người (robber, thief)."]},
 "slides": [
  {"type": "title", "kicker": "Destination B1 · Unit 12 (3/3)", "title": "Law Check ✅", "sub": "Unit 12 review & practice · Thứ 5, 18/03", "bubble": "Last step of Unit 12!", "art": "✅⚖️", "note": "Ôn phrasal verbs, collocations → word formation (robbery, theft, illegal…) → bài luyện tập Unit 12 (hạn 23/03)."},
  {"type": "missions"},
  {"type": "flip", "front": "w", "title": "Quick Recall 🧠", "sub": "Nói nghĩa tiếng Việt trước, rồi lật thẻ!", "cards": [{"art": "🚪", "w": "break into", "vi": "đột nhập vào"}, {"art": "🏃", "w": "run off", "vi": "bỏ chạy"}, {"art": "😏", "w": "get away with", "vi": "thoát tội"}, {"art": "🔍", "w": "look into", "vi": "điều tra"}, {"art": "🦹", "w": "commit a crime", "vi": "phạm tội"}, {"art": "📄", "w": "accused of", "vi": "bị cáo buộc"}], "mission": "u12-recall"},
  {"type": "section", "n": "1", "title": "Word formation 🧱", "sub": "Từ phái sinh", "arts": ["🧱", "➕", "🔁"]},
  {"type": "rule", "title": "Crime word families 🧱", "sub": "Danh từ chỉ việc và chỉ người", "rows": [["rob → [[robbery]] (việc) · [[robber]] (người)", "-ery · -er"], ["steal → [[theft]] (việc) · [[thief]] (người)", "bất quy tắc"], ["crime → [[criminal]]", "-al"], ["punish → [[punishment]] · judge → [[judgement]]", "-ment"]]},
  {"type": "rule", "title": "Opposites & nouns 🔁", "sub": "Tiền tố trái nghĩa, danh từ từ tính từ", "rows": [["legal → [[illegal]] · legally → [[illegally]]", "il- = không"], ["innocent → [[innocence]] · violent → [[violence]]", "-ent → -ence"], ["guilty → [[guilt]] · prove → [[proof]]", "bỏ đuôi / đổi âm"]]},
  {"type": "gap", "q": "The ___ took place at midnight. (ROB)", "opts": ["robbery", "robber", "robbing"], "a": 0, "why": "Sau The, cần danh từ chỉ **vụ việc** → robbery.", "mission": "u12-form"},
  {"type": "gap", "q": "The police caught the ___ the next day. (CRIME)", "opts": ["crime", "criminal", "criminally"], "a": 1, "why": "Người phạm tội → **criminal**.", "mission": "u12-form"},
  {"type": "gap", "q": "The court decided that he was ___. (INNOCENCE)", "opts": ["innocent", "innocence", "innocently"], "a": 0, "why": "Sau was cần **tính từ** → innocent.", "mission": "u12-form"},
  {"type": "gap", "q": "Stealing is ___ in every country. (LEGAL)", "opts": ["legally", "illegal", "unlegal"], "a": 1, "why": "Trái pháp luật → **illegal** (il-, không phải un-).", "mission": "u12-form"},
  {"type": "gap", "q": "The ___ for stealing a car is serious. (PUNISH)", "opts": ["punishing", "punishment", "punisher"], "a": 1, "why": "→ **punishment**.", "mission": "u12-form"},
  {"type": "gap", "q": "He was charged with ___. (STEAL)", "opts": ["stealer", "theft", "thief"], "a": 1, "why": "Tội trộm cắp → **theft**.", "mission": "u12-form"},
  {"type": "link", "mission": "u12-practice", "title": "Unit 12 Practice 🎯", "sub": "35 câu, 6 dạng bài. Cần đạt **60%**. Hạn: hết **Thứ 3, 23/03**.", "href": "quiz.html?id=b1-unit12", "btn": "Start ▶", "art": "🎯", "note": "Bắt đầu trên lớp, phần còn lại làm ở nhà. Đạt 60% trước hết 23/03 → mission tự hoàn thành."},
  {"type": "missions", "report": true},
  {"type": "end", "title": "Unit 12 done, Nhã! ✅", "sub": "Tuesday: Review 6 – Units 11 & 12", "art": "✅✨"}
 ]
};
