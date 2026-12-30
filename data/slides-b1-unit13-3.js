// Slide trình chiếu buổi 01/04 của Nhã. Mở: slides.html?id=b1-unit13-3 · Giáo án: giaoan.html?id=b1-unit13-3
// Cách viết slide: xem data/slides-tan-w1b1.js và slides.html. Mission lấy từ data/missions-nha.js (buổi có id trùng "id"). "plan" = giáo án.
window.DECK = {
 "id": "b1-unit13-3",
 "title": "Unit 13 (3/3): Should have & bài luyện tập",
 "student": "nha",
 "plan": {"time": "45 phút", "goals": ["Dùng should have / shouldn't have để phê bình, tiếc nuối.", "Làm câu tổng hợp về modals và viết lại câu.", "Bắt đầu bài luyện tập Unit 13."], "steps": [["2′", "Chào, xem mission", "Câu hỏi mở đầu: What should you have done differently last week?", "1–2"], ["5′", "Quick Recall", "Nhã nói nghĩa trước khi lật.", "3"], ["5′", "should have", "Slide rule: Nhã kể một việc tiếc nuối của mình.", "4–5"], ["8′", "Câu tổng hợp", "6 câu chọn.", "6–11"], ["7′", "Viết lại câu", "Slide ask: Nhã viết ra giấy trước.", "12–13"], ["16′", "Bài luyện tập Unit 13", "Nhã làm trên lớp, phần còn lại làm ở nhà.", "14"], ["2′", "Tổng kết", "Mission report.", "15–16"]], "hw": "Hoàn thành Unit 13 Practice (34 câu), đạt 60% trở lên, hạn hết Thứ 3, 06/04.", "tips": ["Buổi này rơi vào tháng 4: mission được tính cho tháng 4."]},
 "slides": [
  {"type": "title", "kicker": "Destination B1 · Unit 13 (3/3)", "title": "Should Have… ⏪", "sub": "Modal perfect · Unit 13 practice · Thứ 5, 01/04", "bubble": "What should you have done differently?", "art": "⏪🧭", "note": "Ôn nhanh modals → should have / shouldn't have → câu tổng hợp → bài luyện tập Unit 13 (hạn 06/04)."},
  {"type": "missions"},
  {"type": "flip", "front": "w", "title": "Quick Recall 🧠", "sub": "Nói nghĩa tiếng Việt trước, rồi lật thẻ!", "cards": [{"art": "💪", "w": "be able to", "vi": "có thể (mọi thì)"}, {"art": "💡", "w": "ought to", "vi": "nên"}, {"art": "🚫", "w": "mustn't", "vi": "cấm"}, {"art": "🆗", "w": "don't have to", "vi": "không cần"}, {"art": "🕵️", "w": "must be", "vi": "chắc hẳn là"}, {"art": "❌", "w": "can't be", "vi": "không thể nào là"}], "mission": "u13-recall"},
  {"type": "section", "n": "1", "title": "Should have ⏪", "sub": "Lẽ ra nên / không nên", "arts": ["⏪", "💸", "⏰"]},
  {"type": "rule", "title": "should have + V3 ⏪", "sub": "Phê bình, tiếc nuối về quá khứ", "rows": [["You [[should have told]] me earlier!", "lẽ ra nên nói (nhưng đã không)"], ["You [[shouldn't have spent]] so much money.", "lẽ ra không nên (nhưng đã tiêu)"], ["I [[should have studied]] harder.", "tiếc nuối"]]},
  {"type": "gap", "q": "You ___ me earlier! Now it's too late.", "opts": ["should tell", "should have told", "must tell"], "a": 1, "why": "Lẽ ra nên (quá khứ) → **should have told**.", "mission": "u13-mixed"},
  {"type": "gap", "q": "You ___ so much money. Now you can't buy a ticket!", "opts": ["shouldn't have spent", "mustn't spend", "can't have spent"], "a": 0, "why": "Phê bình → **shouldn't have spent**.", "mission": "u13-mixed"},
  {"type": "gap", "q": "You ___ have seen the film – it isn't out yet!", "opts": ["can't", "must", "should"], "a": 0, "why": "Chắc chắn không → **can't have seen**.", "mission": "u13-mixed"},
  {"type": "gap", "q": "I ___ get up early tomorrow – it's Sunday!", "opts": ["don't have to", "mustn't", "can't"], "a": 0, "why": "Không cần → **don't have to**.", "mission": "u13-mixed"},
  {"type": "gap", "q": "We were lucky. We ___ escape before the fire spread.", "opts": ["were able to", "could", "can"], "a": 0, "why": "Xoay xở được một lần → **were able to**.", "mission": "u13-mixed"},
  {"type": "gap", "q": "He ___ have been very frightened when he got lost.", "opts": ["must", "mustn't", "needn't"], "a": 0, "why": "Suy đoán quá khứ, chắc chắn → **must have been**.", "mission": "u13-mixed"},
  {"type": "section", "n": "2", "title": "Rewrite it ✍️", "sub": "Viết lại câu với từ cho sẵn", "arts": ["✍️", "🔁"]},
  {"type": "rule", "ask": 1, "title": "Key word transformation 🔁", "sub": "Nhã viết câu thứ hai trước, rồi bấm ▶", "rows": [["It isn't necessary for you to bring a dictionary. (HAVE)", "You **don't have to** bring a dictionary."], ["I'm sure he left his bag on the bus. (MUST)", "He **must have left** his bag on the bus."], ["It was a mistake to tell her the secret. (SHOULDN'T)", "You **shouldn't have told** her the secret."], ["Students are not allowed to eat in the classroom. (MUSTN'T)", "Students **mustn't eat** in the classroom."]]},
  {"type": "link", "mission": "u13-practice", "title": "Unit 13 Practice 🎯", "sub": "34 câu, 6 dạng bài. Cần đạt **60%**. Hạn: hết **Thứ 3, 06/04**.", "href": "quiz.html?id=b1-unit13", "btn": "Start ▶", "art": "🎯", "note": "Bắt đầu trên lớp, phần còn lại làm ở nhà. Đạt 60% trước hết 06/04 → mission tự hoàn thành."},
  {"type": "missions", "report": true},
  {"type": "end", "title": "Unit 13 done, Nhã! ✅", "sub": "Next: Unit 14 – Health and fitness", "art": "✅✨"}
 ]
};
