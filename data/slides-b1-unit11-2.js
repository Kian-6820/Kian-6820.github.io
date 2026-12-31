// Slide trình chiếu buổi 09/03 của Nhã. Mở: slides.html?id=b1-unit11-2 · Giáo án: giaoan.html?id=b1-unit11-2
// Cách viết slide: xem data/slides-tan-w1b1.js và slides.html. Mission lấy từ data/missions-nha.js (buổi có id trùng "id"). "plan" = giáo án.
window.DECK = {
 "id": "b1-unit11-2",
 "title": "Unit 11 (2/3): so, such, too, enough",
 "student": "nha",
 "plan": {"time": "45 phút", "goals": ["Phân biệt so … that và such … that.", "Dùng đúng vị trí của too và enough.", "Tự tìm lỗi so sánh, so/such, enough."], "steps": [["2′", "Chào, xem mission", "Câu hỏi mở đầu: Is it too hot to go out today?", "1–2"], ["5′", "Warm-up", "Lật thẻ ôn so sánh.", "3"], ["7′", "so / such", "Slide so or such?: Nhã nói quy tắc dựa vào từ đứng sau.", "4–5"], ["6′", "Luyện so / such", "4 câu chọn.", "6–9"], ["7′", "too / enough", "Slide rule: nhấn mạnh vị trí của enough.", "10–11"], ["6′", "Luyện too / enough", "4 câu chọn.", "12–15"], ["8′", "Spot the mistake", "Nhã tìm lỗi của 4 câu trước khi bấm ▶. Nếu còn thời gian: Nhã đặt câu so/such về một ngày đáng nhớ.", "16"], ["4′", "Tổng kết", "Mission report.", "17–18"]], "hw": "Làm phần A–C của Unit 11 Practice nếu muốn làm trước. Hạn cả bài: hết Thứ 3, 16/03.", "tips": ["such dễ thiếu a/an: such **a** good film nhưng such nice people."]},
 "slides": [
  {"type": "title", "kicker": "Destination B1 · Unit 11 (2/3)", "title": "So Hot! 🔥", "sub": "so · such · too · enough · Thứ 3, 09/03", "bubble": "Is it too hot to go out today?", "art": "🔥🌡️", "note": "Ôn so sánh → so / such … that → too / enough → tìm lỗi."},
  {"type": "missions"},
  {"type": "flip", "front": "w", "title": "Warm-up 🧠", "sub": "Nói nghĩa tiếng Việt trước, rồi lật thẻ!", "cards": [{"art": "📏", "w": "bigger", "vi": "to hơn (big)"}, {"art": "🏆", "w": "the best", "vi": "tốt nhất (good)"}, {"art": "📉", "w": "worse", "vi": "tệ hơn (bad)"}, {"art": "⚖️", "w": "as tall as", "vi": "cao bằng"}, {"art": "🔁", "w": "the more…, the better…", "vi": "càng … càng tốt"}, {"art": "🌑", "w": "darker and darker", "vi": "ngày càng tối"}]},
  {"type": "section", "n": "1", "title": "so · such ☕", "sub": "Rất … đến nỗi", "arts": ["☕", "🌞", "🎬"]},
  {"type": "cols", "title": "so or such? ☕", "sub": "Nhìn từ đứng ngay sau", "items": [{"art": "☕", "w": "so + adjective", "clue": "The coffee was **so hot** that I couldn't drink it.", "vi": "so + tính từ / trạng từ", "c": "#2563eb"}, {"art": "🌞", "w": "such + (a) + adjective + noun", "clue": "It was **such a hot day** that we stayed in.", "vi": "such + (a/an) + (tính từ) + danh từ", "c": "#0f766e"}]},
  {"type": "gap", "q": "It was ___ a hot day that we stayed indoors.", "opts": ["so", "such", "too"], "a": 1, "why": "a hot **day** (có danh từ) → **such**.", "mission": "u11-so"},
  {"type": "gap", "q": "The coffee was ___ hot that I couldn't drink it.", "opts": ["such", "so", "enough"], "a": 1, "why": "Chỉ có tính từ → **so** hot.", "mission": "u11-so"},
  {"type": "gap", "q": "He drove ___ fast that he got a ticket.", "opts": ["such", "so", "too"], "a": 1, "why": "**so** + trạng từ + that.", "mission": "u11-so"},
  {"type": "gap", "q": "They are ___ nice people!", "opts": ["so", "such", "such a"], "a": 1, "why": "nice **people** (số nhiều) → **such**, không có a.", "mission": "u11-so"},
  {"type": "section", "n": "2", "title": "too · enough 🧳", "sub": "Quá … / đủ …", "arts": ["🧳", "🌡️", "🪑"]},
  {"type": "rule", "title": "too & enough 🧳", "sub": "Vị trí trong câu", "rows": [["This box is [[too heavy]] for me to lift.", "**too + adj** (+ for sb) + to V"], ["She isn't [[old enough]] to drive.", "**adj + enough** + to V"], ["There weren't [[enough chairs]].", "**enough + noun**"]]},
  {"type": "gap", "q": "This box is ___ heavy for me to lift.", "opts": ["too", "enough", "so"], "a": 0, "why": "Quá nặng (không nhấc được) → **too**.", "mission": "u11-too"},
  {"type": "gap", "q": "She isn't old ___ to drive a car.", "opts": ["too", "enough", "such"], "a": 1, "why": "**old enough** to drive.", "mission": "u11-too"},
  {"type": "gap", "q": "There weren't ___ for everyone.", "opts": ["chairs enough", "enough chairs", "too chairs"], "a": 1, "why": "**enough** đứng trước danh từ.", "mission": "u11-too"},
  {"type": "gap", "q": "The water isn't ___ for swimming.", "opts": ["enough warm", "warm enough", "too warm"], "a": 1, "why": "**enough** đứng sau tính từ.", "mission": "u11-too"},
  {"type": "rule", "ask": 1, "say": "b", "mission": "u11-spot", "title": "Spot the mistake 🔍", "sub": "Nhã tìm lỗi trước, rồi bấm ▶", "rows": [["My brother is [[more taller]] than me.", "My brother is **taller** than me."], ["It was [[so a good]] film that I watched it twice.", "It was **such a good** film that I watched it twice."], ["The water isn't [[enough warm]] for swimming.", "The water isn't **warm enough** for swimming."], ["This is the [[beautifullest]] beach.", "This is the **most beautiful** beach."]]},
  {"type": "missions", "report": true},
  {"type": "end", "title": "Great job, Nhã! 🔥", "sub": "Tuesday: Unit 11 review & practice", "art": "🔥✨"}
 ]
};
