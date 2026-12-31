// Slide trình chiếu buổi 25/05 của Nhã. Mở: slides.html?id=b1-unit17-2 · Giáo án: giaoan.html?id=b1-unit17-2
// Cách viết slide: xem data/slides-tan-w1b1.js và slides.html. Mission lấy từ data/missions-nha.js (buổi có id trùng "id"). "plan" = giáo án.
window.DECK = {
 "id": "b1-unit17-2",
 "title": "Unit 17 (2/3): remember, stop · prefer, would rather, had better",
 "student": "nha",
 "plan": {"time": "45 phút", "goals": ["Phân biệt remember / stop + V-ing và + to V.", "Dùng prefer … to, would rather (than), had better.", "Tự tìm lỗi -ing / to V."], "steps": [["2′", "Chào, xem mission", "Câu hỏi mở đầu: Would you rather go to the beach or the mountains? Why?", "1–2"], ["5′", "Warm-up", "Lật thẻ ôn buổi trước.", "3"], ["7′", "remember / stop", "Slide cols: Nhã đặt câu thật cho mỗi ô.", "4–5"], ["6′", "Luyện", "4 câu chọn.", "6–9"], ["6′", "prefer / rather / better", "Slide rule: hỏi Nhã những câu Would you rather…?", "10–11"], ["6′", "Luyện", "4 câu chọn.", "12–15"], ["7′", "Spot the mistake", "Nhã tìm lỗi trước khi bấm ▶.", "16"], ["3′", "Tổng kết", "Mission report.", "17–18"]], "hw": "Làm phần A–C của Unit 17 Practice nếu muốn làm trước. Hạn cả bài: hết Thứ 5, 27/05.", "tips": ["Trò chơi Would you rather…? giúp Nhã nói nhiều hơn."]},
 "slides": [
  {"type": "title", "kicker": "Destination B1 · Unit 17 (2/3)", "title": "I'd Rather… 🤔", "sub": "remember, stop · prefer, would rather, had better · Thứ 3, 25/05", "bubble": "Would you rather go to the beach or the mountains?", "art": "🤔⛰️", "note": "Ôn -ing / to V → remember, stop (đổi nghĩa) → prefer, would rather, had better → tìm lỗi."},
  {"type": "missions"},
  {"type": "flip", "front": "w", "title": "Warm-up 🧠", "sub": "Nói nghĩa tiếng Việt trước, rồi lật thẻ!", "cards": [{"art": "🎧", "w": "enjoy + V-ing", "vi": "thích làm"}, {"art": "🍔", "w": "avoid + V-ing", "vi": "tránh làm"}, {"art": "📱", "w": "decide + to V", "vi": "quyết định làm"}, {"art": "🛒", "w": "to V (mục đích)", "vi": "để làm gì"}, {"art": "🌙", "w": "let sb + V", "vi": "cho phép ai làm"}, {"art": "🤝", "w": "look forward to + V-ing", "vi": "mong chờ"}]},
  {"type": "section", "n": "1", "title": "remember · stop 🔁", "sub": "Đổi nghĩa khi đổi dạng", "arts": ["🧠", "🔒", "📸"]},
  {"type": "cols", "title": "remember / stop 🔁", "sub": "+ V-ing hay + to V?", "items": [{"art": "🧠", "w": "remember + V-ing", "clue": "I **remember meeting** him years ago.", "vi": "nhớ **đã** làm", "c": "#2563eb"}, {"art": "🔒", "w": "remember + to V", "clue": "**Remember to lock** the door!", "vi": "nhớ **phải** làm", "c": "#0f766e"}, {"art": "🤫", "w": "stop + V-ing", "clue": "Please **stop talking**.", "vi": "ngừng làm", "c": "#b45309"}, {"art": "📸", "w": "stop + to V", "clue": "She **stopped to take** a photo.", "vi": "dừng lại **để** làm", "c": "#7c3aed"}]},
  {"type": "gap", "q": "I remember ___ him at a party years ago.", "opts": ["to meet", "meeting", "meet"], "a": 1, "why": "Nhớ đã làm → **remember meeting**.", "mission": "u17-change"},
  {"type": "gap", "q": "Remember ___ the door when you leave!", "opts": ["locking", "to lock", "lock"], "a": 1, "why": "Nhớ phải làm → **remember to lock**.", "mission": "u17-change"},
  {"type": "gap", "q": "Please stop ___ – the film is starting.", "opts": ["talking", "to talk", "talk"], "a": 0, "why": "Ngừng nói → **stop talking**.", "mission": "u17-change"},
  {"type": "gap", "q": "She stopped the car ___ a photo of the sunset.", "opts": ["taking", "to take", "take"], "a": 1, "why": "Dừng lại để chụp → **stopped to take**.", "mission": "u17-change"},
  {"type": "section", "n": "2", "title": "prefer · rather · better 🤔", "sub": "Thích hơn và lời khuyên", "arts": ["☕", "🏠", "🧥"]},
  {"type": "rule", "title": "prefer · would rather · had better 🤔", "sub": "Cấu trúc đi sau", "rows": [["I [[prefer]] tea [[to]] coffee.", "prefer A **to** B"], ["I'd [[rather stay]] at home tonight.", "would rather + **V**"], ["He'd rather walk [[than]] take the bus.", "would rather A **than** B"], ["You'd [[better take]] a jacket.", "had better + **V** (không to)"]]},
  {"type": "gap", "q": "I'd rather ___ at home tonight.", "opts": ["stay", "to stay", "staying"], "a": 0, "why": "would rather + **V**.", "mission": "u17-rather"},
  {"type": "gap", "q": "You'd better ___ a jacket – it's cold.", "opts": ["to take", "take", "taking"], "a": 1, "why": "had better + **V**.", "mission": "u17-rather"},
  {"type": "gap", "q": "I prefer tea ___ coffee.", "opts": ["than", "to", "from"], "a": 1, "why": "prefer A **to** B.", "mission": "u17-rather"},
  {"type": "gap", "q": "He would rather walk ___ take the bus.", "opts": ["to", "than", "that"], "a": 1, "why": "would rather A **than** B.", "mission": "u17-rather"},
  {"type": "rule", "ask": 1, "say": "b", "mission": "u17-spot", "title": "Spot the mistake 🔍", "sub": "Nhã tìm lỗi trước, rồi bấm ▶", "rows": [["I'm interested in [[learn]] Japanese.", "I'm interested in **learning** Japanese."], ["She [[wants going]] to the beach.", "She **wants to go** to the beach."], ["You had better [[to see]] a doctor.", "You had better **see** a doctor."], ["I avoid [[to eat]] junk food.", "I avoid **eating** junk food."]]},
  {"type": "missions", "report": true},
  {"type": "end", "title": "Great job, Nhã! 🤔", "sub": "Tuesday: Unit 17 review & practice", "art": "🤔✨"}
 ]
};
