// Slide trình chiếu buổi 30/03 của Nhã. Mở: slides.html?id=b1-unit13-2 · Giáo án: giaoan.html?id=b1-unit13-2
// Cách viết slide: xem data/slides-tan-w1b1.js và slides.html. Mission lấy từ data/missions-nha.js (buổi có id trùng "id"). "plan" = giáo án.
window.DECK = {
 "id": "b1-unit13-2",
 "title": "Unit 13 (2/3): Obligation & deduction",
 "student": "nha",
 "plan": {"time": "45 phút", "goals": ["Phân biệt must / have to / mustn't / don't have to / needn't.", "Suy đoán bằng must, might, can't (hiện tại và quá khứ)."], "steps": [["2′", "Chào, xem mission", "Câu hỏi mở đầu: What rules do you have at school?", "1–2"], ["5′", "Warm-up", "Lật thẻ ôn buổi trước.", "3"], ["8′", "Rules", "Slide mustn't vs don't have to + rule: Nhã nói luật ở nhà, ở trường.", "4–6"], ["9′", "Luyện rules", "6 câu chọn.", "7–12"], ["7′", "Deduction", "Slide rule: giáo viên đưa tình huống, Nhã đoán bằng must/might/can't.", "13–14"], ["8′", "Luyện suy đoán", "4 câu chọn.", "15–18"], ["6′", "Tổng kết", "Mission report. Nếu còn thời gian: trò chơi đoán đồ vật trong túi (It must be…).", "19–20"]], "hw": "Làm phần A–C của Unit 13 Practice nếu muốn làm trước. Hạn cả bài: hết Thứ 3, 06/04.", "tips": ["mustn't ≠ don't have to là điểm khó nhất, ôn lại vào buổi sau."]},
 "slides": [
  {"type": "title", "kicker": "Destination B1 · Unit 13 (2/3)", "title": "Must or Mustn't? ⚠️", "sub": "Obligation · necessity · deduction · Thứ 3, 30/03", "bubble": "What rules do you have at school?", "art": "⚠️🕵️", "note": "Ôn can/could/should → must, have to, mustn't, don't have to → suy đoán must, might, can't."},
  {"type": "missions"},
  {"type": "flip", "front": "w", "title": "Warm-up 🧠", "sub": "Nói nghĩa tiếng Việt trước, rồi lật thẻ!", "cards": [{"art": "🏊", "w": "could", "vi": "đã từng có thể (quá khứ)"}, {"art": "🐱", "w": "was able to", "vi": "xoay xở làm được"}, {"art": "🙋", "w": "May I…?", "vi": "xin phép lịch sự"}, {"art": "💡", "w": "should", "vi": "nên"}, {"art": "🩺", "w": "ought to", "vi": "nên (có to)"}, {"art": "🚫", "w": "Do you can…?", "vi": "sai! → Can you…?"}]},
  {"type": "section", "n": "1", "title": "Rules ⚠️", "sub": "Bắt buộc, cấm, không cần", "arts": ["⚠️", "🚫", "🆗"]},
  {"type": "cols", "mission": "u13-why", "title": "mustn't vs don't have to ⚠️", "sub": "Rất hay nhầm!", "items": [{"art": "🚫", "w": "mustn't", "clue": "You **mustn't** use your phone in the exam.", "vi": "cấm, không được phép", "c": "#b91c1c"}, {"art": "🆗", "w": "don't have to", "clue": "You **don't have to** bring food.", "vi": "không cần (làm cũng được)", "c": "#0f766e"}]},
  {"type": "rule", "title": "must · have to · needn't ⚠️", "sub": "Bắt buộc và không cần thiết", "rows": [["We [[have to]] wear a uniform at school.", "quy định"], ["I [[must]] study harder.", "tự thấy cần"], ["We [[needn't]] hurry.", "không cần"], ["I [[had to]] get up early yesterday.", "quá khứ của must / have to"]]},
  {"type": "gap", "q": "You ___ wear a uniform at our school – it's a rule.", "opts": ["have to", "can", "needn't"], "a": 0, "why": "Quy định → **have to** / must.", "mission": "u13-rules"},
  {"type": "gap", "q": "You ___ bring food – there will be plenty.", "opts": ["don't have to", "mustn't", "can't"], "a": 0, "why": "Không cần → **don't have to**.", "mission": "u13-rules"},
  {"type": "gap", "q": "You ___ use your phone during the exam.", "opts": ["don't have to", "mustn't", "needn't"], "a": 1, "why": "Cấm → **mustn't**.", "mission": "u13-rules"},
  {"type": "gap", "q": "We ___ hurry – the film doesn't start for an hour.", "opts": ["needn't", "mustn't", "can't"], "a": 0, "why": "Không cần vội → **needn't**.", "mission": "u13-rules"},
  {"type": "gap", "q": "Yesterday I ___ get up at 5 a.m.", "opts": ["must", "had to", "have to"], "a": 1, "why": "Quá khứ → **had to**.", "mission": "u13-rules"},
  {"type": "gap", "q": "You ___ be quiet in the library.", "opts": ["must to", "must", "mustn't to"], "a": 1, "why": "**must** + V (không có to).", "mission": "u13-rules"},
  {"type": "section", "n": "2", "title": "Deduction 🕵️", "sub": "Suy đoán", "arts": ["🕵️", "🚗", "✈️"]},
  {"type": "rule", "title": "must · might · can't 🕵️", "sub": "Mức độ chắc chắn", "rows": [["She [[must]] be at home – her car is outside.", "chắc chắn đúng"], ["He [[might]] be at the library.", "có thể"], ["That [[can't]] be Tom. He's in Japan.", "chắc chắn không"], ["She [[must have forgotten]] the meeting.", "suy đoán về **quá khứ**"]]},
  {"type": "gap", "q": "She ___ be at home – her car is outside.", "opts": ["must", "can't", "mustn't"], "a": 0, "why": "Có bằng chứng → chắc chắn → **must**.", "mission": "u13-guess"},
  {"type": "gap", "q": "That ___ be Tom. He's in Japan this week.", "opts": ["mustn't", "can't", "must"], "a": 1, "why": "Chắc chắn không → **can't** (không dùng mustn't).", "mission": "u13-guess"},
  {"type": "gap", "q": "She ___ about the meeting – she didn't come.", "opts": ["must forget", "must have forgotten", "can't forget"], "a": 1, "why": "Suy đoán quá khứ → **must have** + V3.", "mission": "u13-guess"},
  {"type": "gap", "q": "They ___ us – it was too dark.", "opts": ["can't have seen", "must have seen", "mustn't see"], "a": 0, "why": "Chắc chắn không thấy (quá khứ) → **can't have seen**.", "mission": "u13-guess"},
  {"type": "missions", "report": true},
  {"type": "end", "title": "Great job, Nhã! ⚠️", "sub": "Thursday: should have · Unit 13 practice", "art": "⚠️✨"}
 ]
};
