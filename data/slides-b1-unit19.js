// Slide trình chiếu buổi 10/06 của Nhã. Mở: slides.html?id=b1-unit19 · Giáo án: giaoan.html?id=b1-unit19
// Cách viết slide: xem data/slides-tan-w1b1.js và slides.html. Mission lấy từ data/missions-nha.js (buổi có id trùng "id"). "plan" = giáo án.
window.DECK = {
 "id": "b1-unit19",
 "title": "Unit 19 (1/3): Wh- questions & subject questions",
 "student": "nha",
 "plan": {"time": "45 phút", "goals": ["Đặt câu hỏi Wh- đúng trật tự (trợ động từ + S + V).", "Dùng How long / How often / How far, Whose.", "Phân biệt câu hỏi về chủ ngữ (Who broke…?) và tân ngữ (Who did you call?)."], "steps": [["2′", "Chào, xem mission", "Câu hỏi mở đầu: What did you do last weekend?", "1–2"], ["7′", "Wh- questions", "Slide rule: Nhã đặt câu hỏi thật cho giáo viên.", "3"], ["6′", "Luyện Wh-", "4 câu chọn.", "4–9"], ["7′", "Subject questions", "Slide cols: so sánh có did / không có did.", "10"], ["6′", "Luyện", "4 câu chọn.", "11–14"], ["12′", "Phỏng vấn", "Nhã viết 5 câu hỏi rồi phỏng vấn giáo viên.", "15"], ["3′", "Tổng kết", "Mission report.", "16–17"]], "hw": "Đọc lại phần Wh- questions, Subject questions trong bài giảng Unit 19.", "tips": ["Lỗi hay gặp: Where you went? · Who did win?"]},
 "slides": [
  {"type": "title", "kicker": "Destination B1 · Unit 19 (1/3)", "title": "Who? What? How? ❓", "sub": "Questions · Thứ 5, 10/06", "bubble": "What did you do last weekend?", "art": "❓🔍", "note": "Wh- questions → How long / How often / How far → câu hỏi về chủ ngữ (Who broke…?) → phỏng vấn nhau."},
  {"type": "missions"},
  {"type": "section", "n": "1", "title": "Wh- questions ❓", "sub": "What, Where, How…", "arts": ["❓", "📍", "⏱️"]},
  {"type": "rule", "title": "Wh- questions ❓", "sub": "Wh- + trợ động từ + S + V", "rows": [["[[What did]] you do last weekend?", "quá khứ → did"], ["[[Where does]] she live?", "hiện tại → do / does"], ["[[How long]] does it take to get to school?", "bao lâu"], ["[[How often]] do you go swimming?", "bao nhiêu lần"], ["[[Whose]] book is this?", "của ai"]]},
  {"type": "gap", "q": "Where ___ you go last summer?", "opts": ["did", "were", "do"], "a": 0, "why": "Quá khứ, động từ thường → **did**.", "mission": "u19-wh"},
  {"type": "gap", "q": "How ___ do you go swimming? – Twice a week.", "opts": ["long", "often", "much"], "a": 1, "why": "Bao nhiêu lần → **How often**.", "mission": "u19-wh"},
  {"type": "gap", "q": "How ___ does it take to get to school? – 20 minutes.", "opts": ["long", "far", "often"], "a": 0, "why": "Bao lâu → **How long**.", "mission": "u19-wh"},
  {"type": "gap", "q": "___ book is this? Is it yours?", "opts": ["Whose", "Who", "Who's"], "a": 0, "why": "Của ai → **Whose**.", "mission": "u19-wh"},
  {"type": "section", "n": "2", "title": "Subject questions 🎯", "sub": "Who broke the window?", "arts": ["🎯", "🪟", "🏆"]},
  {"type": "cols", "title": "Subject or object? 🎯", "sub": "Có did hay không?", "items": [{"art": "🪟", "w": "Who broke the window?", "clue": "Who = **chủ ngữ** → không có did", "vi": "Ai làm vỡ cửa sổ?", "c": "#2563eb"}, {"art": "📞", "w": "Who did you call?", "clue": "Who = **tân ngữ** → có did", "vi": "Bạn đã gọi cho ai?", "c": "#0f766e"}, {"art": "❓", "w": "What happened?", "clue": "What = **chủ ngữ** → không có did", "vi": "Chuyện gì đã xảy ra?", "c": "#b45309"}]},
  {"type": "gap", "q": "Who ___ the window? – Tom did.", "opts": ["broke", "did break", "did broke"], "a": 0, "why": "Who là chủ ngữ → **broke**.", "mission": "u19-subj"},
  {"type": "gap", "q": "Who ___ you call last night? – My cousin.", "opts": ["did", "have", "—"], "a": 0, "why": "Who là tân ngữ → **did** you call.", "mission": "u19-subj"},
  {"type": "gap", "q": "What ___ at the party? – Nothing special.", "opts": ["happened", "did happen", "did it happen"], "a": 0, "why": "What là chủ ngữ → **happened**.", "mission": "u19-subj"},
  {"type": "gap", "q": "Who ___ the game yesterday?", "opts": ["did win", "won", "wins"], "a": 1, "why": "Who là chủ ngữ, quá khứ → **won**.", "mission": "u19-subj"},
  {"type": "write", "mission": "u19-ask", "title": "Interview ✍️", "toolsLabel": "Use:", "panels": ["🎤", "❓", "📝"], "tools": ["What did you…?", "How often do you…?", "How long does it take…?", "Who taught you…?", "Whose… is…?"], "starters": ["What did you do last weekend?", "How often do you…?", "Who…?"], "note": "Nhã viết 5 câu hỏi để phỏng vấn giáo viên (có ít nhất 1 câu hỏi về chủ ngữ), rồi hỏi thật (25 từ trở lên) → mission tự hoàn thành."},
  {"type": "missions", "report": true},
  {"type": "end", "title": "Well done, Nhã! ❓", "sub": "Tuesday: question tags & indirect questions", "art": "❓✨"}
 ]
};
