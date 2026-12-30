// Slide trình chiếu buổi 13/04 của Nhã. Mở: slides.html?id=b1-unit14-3 · Giáo án: giaoan.html?id=b1-unit14-3
// Cách viết slide: xem data/slides-tan-w1b1.js và slides.html. Mission lấy từ data/missions-nha.js (buổi có id trùng "id"). "plan" = giáo án.
window.DECK = {
 "id": "b1-unit14-3",
 "title": "Unit 14 (3/3): Word formation & bài luyện tập",
 "student": "nha",
 "plan": {"time": "45 phút", "goals": ["Nhớ lại phrasal verbs và collocations của Unit 14.", "Tạo từ phái sinh về sức khoẻ (healthy, painless, recovery, carefully…).", "Làm bài luyện tập Unit 14."], "steps": [["2′", "Chào, xem mission", "Slide Today’s missions.", "1–2"], ["5′", "Quick Recall", "Nhã nói nghĩa trước khi lật.", "3"], ["8′", "Word formation", "Hai slide rule: Nhã đoán từ phái sinh trước.", "4–6"], ["8′", "Luyện word formation", "6 câu chọn: Nhã nói từ loại cần điền trước.", "7–12"], ["20′", "Bài luyện tập Unit 14", "Nhã làm trên lớp.", "13"], ["2′", "Tổng kết", "Mission report.", "14–15"]], "hw": "Hoàn thành Unit 14 Practice (35 câu), đạt 60% trở lên, hạn hết Thứ 3, 13/04.", "tips": ["Hạn bài luyện tập là chính ngày học: cố gắng làm xong trên lớp."]},
 "slides": [
  {"type": "title", "kicker": "Destination B1 · Unit 14 (3/3)", "title": "Health Check ✅", "sub": "Unit 14 review & practice · Thứ 3, 13/04", "bubble": "Last step of Unit 14!", "art": "✅🩺", "note": "Ôn phrasal verbs, collocations → word formation (healthy, painful, recovery…) → bài luyện tập Unit 14 (hạn 13/04)."},
  {"type": "missions"},
  {"type": "flip", "front": "w", "title": "Quick Recall 🧠", "sub": "Nói nghĩa tiếng Việt trước, rồi lật thẻ!", "cards": [{"art": "🧘", "w": "take up", "vi": "bắt đầu (môn mới)"}, {"art": "😵", "w": "pass out", "vi": "ngất xỉu"}, {"art": "🤧", "w": "get over", "vi": "khỏi bệnh"}, {"art": "🍬", "w": "cut down on", "vi": "cắt giảm"}, {"art": "⚖️", "w": "lose weight", "vi": "giảm cân"}, {"art": "🥜", "w": "allergic to", "vi": "dị ứng với"}], "mission": "u14-recall"},
  {"type": "section", "n": "1", "title": "Word formation 🧱", "sub": "Từ phái sinh", "arts": ["🧱", "➕", "🔁"]},
  {"type": "rule", "title": "Health word families 🧱", "sub": "Tính từ và danh từ", "rows": [["health → [[healthy]] · [[unhealthy]] · [[healthily]]", "-y · un- · -ily"], ["pain → [[painful]] · [[painless]]", "-ful (có) · -less (không)"], ["care → [[careful]] · [[careless]] · [[carefully]]", "-ful · -less · -ly"]]},
  {"type": "rule", "title": "Nouns from verbs 🔁", "sub": "Danh từ từ động từ, tính từ", "rows": [["recover → [[recovery]] · injure → [[injury]]", "-y"], ["treat → [[treatment]] · operate → [[operation]]", "-ment · -ation"], ["ill → [[illness]] · fit → [[fitness]]", "-ness"], ["breathe → [[breath]] · weigh → [[weight]]", "đổi chữ"]]},
  {"type": "gap", "q": "Eating vegetables is good for your ___. (HEALTHY)", "opts": ["health", "healthy", "healthily"], "a": 0, "why": "Sau your cần **danh từ** → health.", "mission": "u14-form"},
  {"type": "gap", "q": "Swimming is a ___ way to keep fit. (HEALTH)", "opts": ["health", "healthy", "healthily"], "a": 1, "why": "Trước danh từ (way) cần **tính từ** → healthy.", "mission": "u14-form"},
  {"type": "gap", "q": "Don't worry – the injection is ___. (PAIN)", "opts": ["painful", "painless", "pained"], "a": 1, "why": "Không đau → **painless**.", "mission": "u14-form"},
  {"type": "gap", "q": "He made a full ___ after the operation. (RECOVER)", "opts": ["recovery", "recovering", "recovered"], "a": 0, "why": "Sau a full cần **danh từ** → recovery.", "mission": "u14-form"},
  {"type": "gap", "q": "Her ___ lasted for two weeks. (ILL)", "opts": ["illness", "illly", "illed"], "a": 0, "why": "→ **illness**.", "mission": "u14-form"},
  {"type": "gap", "q": "The nurse cleaned the wound very ___. (CARE)", "opts": ["careful", "carefully", "careless"], "a": 1, "why": "Bổ nghĩa động từ → **trạng từ** carefully.", "mission": "u14-form"},
  {"type": "link", "mission": "u14-practice", "title": "Unit 14 Practice 🎯", "sub": "35 câu, 6 dạng bài. Cần đạt **60%**. Hạn: hết **Thứ 3, 13/04**.", "href": "quiz.html?id=b1-unit14", "btn": "Start ▶", "art": "🎯", "note": "Làm trên lớp, phần còn lại làm ngay sau buổi học. Đạt 60% trước hết 13/04 → mission tự hoàn thành."},
  {"type": "missions", "report": true},
  {"type": "end", "title": "Unit 14 done, Nhã! ✅", "sub": "Thursday: Review 7 – Units 13 & 14", "art": "✅✨"}
 ]
};
