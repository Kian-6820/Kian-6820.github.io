// Slide trình chiếu buổi 16/03 của Nhã. Mở: slides.html?id=b1-unit12 · Giáo án: giaoan.html?id=b1-unit12
// Cách viết slide: xem data/slides-tan-w1b1.js và slides.html. Mission lấy từ data/missions-nha.js (buổi có id trùng "id"). "plan" = giáo án.
window.DECK = {
 "id": "b1-unit12",
 "title": "Unit 12 (1/3): The law and crime – từ mới",
 "student": "nha",
 "plan": {"time": "45 phút", "goals": ["Hiểu và dùng 10 từ chủ đề tội phạm, luật pháp.", "Phân biệt steal/rob, thief/robber/burglar, evidence/proof.", "Viết bản tin ngắn về một vụ trộm."], "steps": [["2′", "Chào, xem mission", "Câu hỏi mở đầu: Have you ever seen a crime film?", "1–2"], ["8′", "Từ mới: Crime", "5 từ: đoán từ hình → nghe → đọc câu ví dụ.", "3–8"], ["8′", "Từ mới: Law", "5 từ tiếp theo.", "9–14"], ["5′", "Cặp từ dễ nhầm", "Slide Easily confused.", "15"], ["8′", "Luyện từ", "6 câu chọn rồi lật thẻ kiểm tra.", "16–22"], ["12′", "Viết", "Bản tin ngắn, giáo viên sửa cách dùng từ.", "23"], ["2′", "Tổng kết", "Mission report.", "24–25"]], "hw": "Đọc lại phần 1 trong bài giảng Unit 12, bấm 🔊 để nghe phát âm.", "tips": ["steal/rob là lỗi rất hay gặp: cho Nhã tự đặt câu với cả hai."]},
 "slides": [
  {"type": "title", "kicker": "Destination B1 · Unit 12 (1/3)", "title": "Crime Scene 🔍", "sub": "The law and crime · Thứ 3, 16/03", "bubble": "Have you ever seen a crime film?", "art": "🔍⚖️", "note": "Từ mới Unit 12: người phạm tội (5 từ) + toà án, hình phạt (5 từ) → cặp từ dễ nhầm (steal/rob, thief/robber/burglar) → viết bản tin."},
  {"type": "missions"},
  {"type": "section", "n": "1", "title": "Crime 🦹", "sub": "Tội phạm", "arts": ["🦹", "🏠", "🔫", "👁️"], "note": "Mỗi từ: cho Nhã đoán từ hình → hiện từ, phiên âm → nghĩa, ví dụ."},
  {"type": "word", "group": "Crime", "art": "🦹", "w": "criminal", "pos": "noun", "vi": "kẻ phạm tội", "ex": "The police caught the **criminal** the next day."},
  {"type": "word", "group": "Crime", "art": "🏠", "w": "burglar", "pos": "noun", "vi": "kẻ trộm đột nhập nhà", "ex": "The **burglar** broke into the house at night."},
  {"type": "word", "group": "Crime", "art": "🔫", "w": "robber", "pos": "noun", "vi": "kẻ cướp", "ex": "The bank **robber** escaped with lots of money."},
  {"type": "word", "group": "Crime", "art": "❓", "w": "suspect", "pos": "noun", "vi": "nghi phạm", "ex": "The police questioned the **suspect** for hours."},
  {"type": "word", "group": "Crime", "art": "👁️", "w": "witness", "pos": "noun", "vi": "nhân chứng", "ex": "A **witness** saw the accident."},
  {"type": "section", "n": "2", "title": "Law & court ⚖️", "sub": "Luật và toà án", "arts": ["⚖️", "👥", "💵", "🔒"]},
  {"type": "word", "group": "Law", "art": "⚖️", "w": "judge", "pos": "noun", "vi": "thẩm phán", "ex": "The **judge** sent him to prison."},
  {"type": "word", "group": "Law", "art": "👥", "w": "jury", "pos": "noun", "vi": "bồi thẩm đoàn", "ex": "The **jury** decided that the man was guilty."},
  {"type": "word", "group": "Law", "art": "🔍", "w": "clue", "pos": "noun", "vi": "manh mối", "ex": "The police found an important **clue**."},
  {"type": "word", "group": "Law", "art": "💵", "w": "fine", "pos": "noun", "vi": "tiền phạt", "ex": "She had to pay a $100 **fine**."},
  {"type": "word", "group": "Law", "art": "🔒", "w": "prison", "pos": "noun", "vi": "nhà tù", "ex": "He spent five years in **prison**."},
  {"type": "cols", "title": "Easily confused 🤔", "sub": "Cặp từ hay nhầm", "items": [{"art": "👜", "w": "steal / rob", "clue": "**steal** + đồ vật · **rob** + người / nơi chốn", "vi": "lấy trộm / cướp", "c": "#2563eb"}, {"art": "🦹", "w": "thief / robber / burglar", "clue": "lén lấy · dùng **vũ lực** · **đột nhập** nhà", "vi": "kẻ trộm / kẻ cướp / trộm đột nhập", "c": "#0f766e"}, {"art": "📄", "w": "evidence / proof", "clue": "bằng chứng nói chung · bằng chứng **chứng minh**", "vi": "bằng chứng", "c": "#b45309"}]},
  {"type": "gap", "q": "Someone ___ my phone on the bus!", "opts": ["robbed", "stole", "burgled"], "a": 1, "why": "**steal** + đồ vật (my phone).", "mission": "u12-words"},
  {"type": "gap", "q": "Two men ___ the bank yesterday.", "opts": ["stole", "robbed", "thieved"], "a": 1, "why": "**rob** + nơi chốn (the bank).", "mission": "u12-words"},
  {"type": "gap", "q": "The ___ broke into the house at night.", "opts": ["burglar", "robber", "witness"], "a": 0, "why": "Đột nhập nhà → **burglar**.", "mission": "u12-words"},
  {"type": "gap", "q": "A ___ saw the accident and told the police.", "opts": ["suspect", "witness", "judge"], "a": 1, "why": "Người chứng kiến → **witness**.", "mission": "u12-words"},
  {"type": "gap", "q": "The ___ decided that the man was guilty.", "opts": ["jury", "lawyer", "clue"], "a": 0, "why": "Bồi thẩm đoàn → **jury**.", "mission": "u12-words"},
  {"type": "gap", "q": "She had to pay a $100 ___ for parking there.", "opts": ["prison", "fine", "crime"], "a": 1, "why": "Tiền phạt → **fine**.", "mission": "u12-words"},
  {"type": "flip", "front": "w", "title": "Crime words check ✅", "sub": "Nói nghĩa tiếng Việt trước, rồi lật thẻ!", "cards": [{"art": "🦹", "w": "criminal", "vi": "kẻ phạm tội"}, {"art": "🏠", "w": "burglar", "vi": "kẻ trộm đột nhập nhà"}, {"art": "🔫", "w": "robber", "vi": "kẻ cướp"}, {"art": "❓", "w": "suspect", "vi": "nghi phạm"}, {"art": "👁️", "w": "witness", "vi": "nhân chứng"}, {"art": "⚖️", "w": "judge", "vi": "thẩm phán"}], "mission": "u12-check"},
  {"type": "write", "mission": "u12-news", "title": "Crime report 📰", "toolsLabel": "New words:", "panels": ["🦹", "👁️", "🔒"], "tools": ["burglar", "witness", "clue", "arrest", "prison"], "starters": ["Headline: …", "Last night, a burglar…", "A witness… The police found a clue…"], "note": "Nhã viết một bản tin ngắn (headline + 3–4 câu) dùng ít nhất 3 từ mới (30 từ trở lên) → mission tự hoàn thành."},
  {"type": "missions", "report": true},
  {"type": "end", "title": "Great work, Nhã! 🔍", "sub": "Tuesday: phrasal verbs & collocations", "art": "🔍✨"}
 ]
};
