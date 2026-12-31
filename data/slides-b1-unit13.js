// Slide trình chiếu buổi 30/03 của Nhã. Mở: slides.html?id=b1-unit13 · Giáo án: giaoan.html?id=b1-unit13
// Cách viết slide: xem data/slides-tan-w1b1.js và slides.html. Mission lấy từ data/missions-nha.js (buổi có id trùng "id"). "plan" = giáo án.
window.DECK = {
 "id": "b1-unit13",
 "title": "Unit 13 (1/3): Ability, permission & advice",
 "student": "nha",
 "plan": {"time": "45 phút", "goals": ["Dùng đúng can, could, be able to cho khả năng.", "Xin phép (can, could, may) và khuyên (should, ought to).", "Viết lời khuyên cho bạn."], "steps": [["2′", "Chào, xem mission", "Câu hỏi mở đầu: What can you do that your parents can't?", "1–2"], ["8′", "Ability", "Slide rule: phân biệt could và was able to bằng ví dụ thật của Nhã.", "3–4"], ["6′", "Luyện ability", "4 câu chọn.", "5–8"], ["7′", "Permission & advice", "Slide rule: Nhã đóng vai xin phép và khuyên.", "9–10"], ["6′", "Luyện", "4 câu chọn.", "11–14"], ["12′", "Viết", "Lời khuyên cho bạn, giáo viên sửa lỗi to/không to.", "15"], ["4′", "Tổng kết", "Mission report.", "16–17"]], "hw": "Đọc lại phần Ability, Permission & advice trong bài giảng Unit 13.", "tips": ["Lỗi hay gặp: must to, Do you can, could cho một việc làm được trong quá khứ."]},
 "slides": [
  {"type": "title", "kicker": "Destination B1 · Unit 13 (1/3)", "title": "Can, Could, Should 🧭", "sub": "Ability · permission · advice · Thứ 3, 30/03", "bubble": "What can you do that your parents can't?", "art": "🧭💬", "note": "Khả năng (can, could, be able to) → xin phép (can, could, may) → lời khuyên (should, ought to) → viết lời khuyên."},
  {"type": "missions"},
  {"type": "section", "n": "1", "title": "Ability 💪", "sub": "can · could · be able to", "arts": ["💪", "🏊", "🎹"]},
  {"type": "rule", "title": "Ability 💪", "sub": "Khả năng ở hiện tại, quá khứ, tương lai", "rows": [["I [[can]] swim.", "hiện tại"], ["When I was five, I [[could]] swim.", "khả năng chung trong quá khứ"], ["After two hours, they [[were able to]] find the cat.", "xoay xở được **một lần** cụ thể"], ["[[Will]] you [[be able to]] come?", "tương lai"]]},
  {"type": "gap", "q": "When I was five, I ___ swim.", "opts": ["could", "can", "was able"], "a": 0, "why": "Khả năng chung trong quá khứ → **could**.", "mission": "u13-ability"},
  {"type": "gap", "q": "After two hours of searching, they ___ find the cat.", "opts": ["could", "were able to", "can"], "a": 1, "why": "Xoay xở làm được một lần → **were able to**.", "mission": "u13-ability"},
  {"type": "gap", "q": "Will you ___ come to my party?", "opts": ["can", "be able to", "could"], "a": 1, "why": "Sau will → **be able to**.", "mission": "u13-ability"},
  {"type": "gap", "q": "I ___ find my keys anywhere this morning.", "opts": ["couldn't", "mustn't", "needn't"], "a": 0, "why": "Không tìm được (quá khứ) → **couldn't**.", "mission": "u13-ability"},
  {"type": "section", "n": "2", "title": "Permission & advice 🙋", "sub": "Xin phép và khuyên", "arts": ["🙋", "🩺", "💡"]},
  {"type": "rule", "title": "May I…? You should… 🙋", "sub": "Xin phép và lời khuyên", "rows": [["[[May]] I borrow your pen?", "xin phép (lịch sự)"], ["[[Could]] I use your phone?", "xin phép"], ["You look tired. You [[should]] go to bed.", "lời khuyên"], ["You [[ought to]] see a doctor.", "ought **to** + V"]]},
  {"type": "gap", "q": "___ I borrow your pen, please?", "opts": ["May", "Must", "Should"], "a": 0, "why": "Xin phép → **May** I…?", "mission": "u13-advice"},
  {"type": "gap", "q": "You look tired. You ___ go to bed early.", "opts": ["should", "mustn't", "can't"], "a": 0, "why": "Lời khuyên → **should**.", "mission": "u13-advice"},
  {"type": "gap", "q": "You ought ___ see a doctor about that cough.", "opts": ["–", "to", "for"], "a": 1, "why": "**ought to** + V.", "mission": "u13-advice"},
  {"type": "gap", "q": "___ you speak French?", "opts": ["Do you can", "Can", "Are you able"], "a": 1, "why": "Câu hỏi: **Can** you…? (không dùng do).", "mission": "u13-advice"},
  {"type": "write", "mission": "u13-tips", "title": "Give advice 💡", "toolsLabel": "Use:", "panels": ["😴", "📚", "🤒"], "tools": ["should", "shouldn't", "ought to", "could", "can"], "starters": ["My friend is always tired. She should…", "If you want to pass the exam, you ought to…", "You shouldn't… because…"], "note": "Nhã viết 4–5 lời khuyên cho một người bạn (30 từ trở lên) → mission tự hoàn thành."},
  {"type": "missions", "report": true},
  {"type": "end", "title": "Well done, Nhã! 🧭", "sub": "Tuesday: must, have to, mustn't · deduction", "art": "🧭✨"}
 ]
};
