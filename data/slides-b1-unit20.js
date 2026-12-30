// Slide trình chiếu buổi 22/06 của Nhã. Mở: slides.html?id=b1-unit20 · Giáo án: giaoan.html?id=b1-unit20
// Cách viết slide: xem data/slides-tan-w1b1.js và slides.html. Mission lấy từ data/missions-nha.js (buổi có id trùng "id"). "plan" = giáo án.
window.DECK = {
 "id": "b1-unit20",
 "title": "Unit 20 (1/3): Weather and the environment – từ mới",
 "student": "nha",
 "plan": {"time": "45 phút", "goals": ["Hiểu và dùng 10 từ về thời tiết và môi trường.", "Phân biệt flood/drought, forecast/climate, recycle/reuse, extinct/endangered.", "Viết về vấn đề môi trường ở Việt Nam."], "steps": [["2′", "Chào, xem mission", "Câu hỏi mở đầu: What's the weather like today? What's the weather like in Vietnam in June?", "1–2"], ["8′", "Từ mới: Weather", "5 từ: đoán từ hình → nghe → đọc câu ví dụ.", "3–8"], ["8′", "Từ mới: Environment", "5 từ tiếp theo.", "9–14"], ["5′", "Cặp từ dễ nhầm", "Slide Easily confused.", "15"], ["10′", "Luyện từ", "6 câu chọn rồi lật thẻ kiểm tra.", "16–22"], ["10′", "Viết", "Our planet: giáo viên sửa cách dùng từ.", "23"], ["2′", "Tổng kết", "Mission report.", "24–25"]], "hw": "Đọc lại phần 1 trong bài giảng Unit 20, bấm 🔊 để nghe phát âm.", "tips": ["Liên hệ thời tiết thật (mùa mưa, bão miền Trung) để Nhã nhớ từ."]},
 "slides": [
  {"type": "title", "kicker": "Destination B1 · Unit 20 (1/3)", "title": "Save Our Planet 🌍", "sub": "Weather and the environment · Thứ 3, 22/06", "bubble": "What's the weather like today?", "art": "🌍🌦️", "note": "Từ mới Unit 20: thời tiết (5 từ) + môi trường (5 từ) → cặp từ dễ nhầm → viết về vấn đề môi trường ở Việt Nam."},
  {"type": "missions"},
  {"type": "section", "n": "1", "title": "Weather 🌦️", "sub": "Thời tiết", "arts": ["🌊", "🏜️", "🌀", "🌫️"], "note": "Mỗi từ: cho Nhã đoán từ hình → hiện từ, phiên âm → nghĩa, ví dụ."},
  {"type": "word", "group": "Weather", "art": "🌊", "w": "flood", "pos": "noun", "vi": "lũ lụt", "ex": "There was a **flood** after the heavy rain."},
  {"type": "word", "group": "Weather", "art": "🏜️", "w": "drought", "pos": "noun", "vi": "hạn hán", "ex": "During the **drought**, there was no rain for six months."},
  {"type": "word", "group": "Weather", "art": "🌀", "w": "typhoon", "pos": "noun", "vi": "bão nhiệt đới", "ex": "A strong **typhoon** hit central Vietnam."},
  {"type": "word", "group": "Weather", "art": "🌫️", "w": "fog", "pos": "noun", "vi": "sương mù", "ex": "The **fog** was so thick that we couldn't see the road."},
  {"type": "word", "group": "Weather", "art": "📺", "w": "forecast", "pos": "noun", "vi": "dự báo thời tiết", "ex": "The weather **forecast** for tomorrow is sunny."},
  {"type": "section", "n": "2", "title": "Environment 🌳", "sub": "Môi trường", "arts": ["🏭", "🗑️", "🌳", "♻️"]},
  {"type": "word", "group": "Environment", "art": "🏭", "w": "pollution", "pos": "noun", "vi": "sự ô nhiễm", "ex": "Cars and factories cause air **pollution**."},
  {"type": "word", "group": "Environment", "art": "🗑️", "w": "litter", "pos": "noun", "vi": "rác vứt bừa bãi", "ex": "Please put your **litter** in the bin."},
  {"type": "word", "group": "Environment", "art": "🌳", "w": "habitat", "pos": "noun", "vi": "môi trường sống", "ex": "Many animals are losing their natural **habitats**."},
  {"type": "word", "group": "Environment", "art": "♻️", "w": "recycle", "pos": "verb", "vi": "tái chế", "ex": "Plastic bottles can be **recycled**."},
  {"type": "word", "group": "Environment", "art": "☀️", "w": "renewable", "pos": "adjective", "vi": "tái tạo được", "ex": "Solar power is a type of **renewable** energy."},
  {"type": "cols", "title": "Easily confused 🤔", "sub": "Cặp từ hay nhầm", "items": [{"art": "🌊", "w": "flood / drought", "clue": "**flood**: quá nhiều nước · **drought**: không có mưa", "vi": "lũ / hạn", "c": "#2563eb"}, {"art": "📺", "w": "forecast / climate", "clue": "**forecast**: ngày mai · **climate**: thời tiết lâu dài", "vi": "dự báo / khí hậu", "c": "#0f766e"}, {"art": "♻️", "w": "recycle / reuse", "clue": "**recycle**: làm thành đồ mới · **reuse**: dùng lại", "vi": "tái chế / tái sử dụng", "c": "#b45309"}, {"art": "🐅", "w": "extinct / endangered", "clue": "**extinct**: không còn · **endangered**: sắp mất", "vi": "tuyệt chủng / có nguy cơ", "c": "#7c3aed"}]},
  {"type": "gap", "q": "There was a ___ after the heavy rain, and many homes were under water.", "opts": ["drought", "flood", "fog"], "a": 1, "why": "Lũ lụt → **flood**.", "mission": "u20-words"},
  {"type": "gap", "q": "The weather ___ for tomorrow is sunny and warm.", "opts": ["climate", "forecast", "habitat"], "a": 1, "why": "Dự báo → **forecast**.", "mission": "u20-words"},
  {"type": "gap", "q": "Cars and factories cause air ___.", "opts": ["pollution", "litter", "drought"], "a": 0, "why": "Ô nhiễm → **pollution**.", "mission": "u20-words"},
  {"type": "gap", "q": "Please put your ___ in the bin.", "opts": ["litter", "pollution", "habitat"], "a": 0, "why": "Rác → **litter**.", "mission": "u20-words"},
  {"type": "gap", "q": "Many animals' natural ___ are being destroyed.", "opts": ["houses", "habitats", "climates"], "a": 1, "why": "Môi trường sống → **habitats**.", "mission": "u20-words"},
  {"type": "gap", "q": "Solar power is a type of ___ energy.", "opts": ["renewable", "renewing", "recycled"], "a": 0, "why": "Năng lượng tái tạo → **renewable**.", "mission": "u20-words"},
  {"type": "flip", "front": "w", "title": "Planet words check ✅", "sub": "Nói nghĩa tiếng Việt trước, rồi lật thẻ!", "cards": [{"art": "🌊", "w": "flood", "vi": "lũ lụt"}, {"art": "🏜️", "w": "drought", "vi": "hạn hán"}, {"art": "🌀", "w": "typhoon", "vi": "bão nhiệt đới"}, {"art": "🌫️", "w": "fog", "vi": "sương mù"}, {"art": "📺", "w": "forecast", "vi": "dự báo thời tiết"}, {"art": "🏭", "w": "pollution", "vi": "sự ô nhiễm"}], "mission": "u20-check"},
  {"type": "write", "mission": "u20-planet", "title": "Our planet ✍️", "toolsLabel": "New words:", "panels": ["🌍", "🏭", "♻️"], "tools": ["pollution", "flood", "litter", "recycle", "renewable"], "starters": ["One big problem in my city is…", "Every year, there are… in…", "To help, we can…"], "note": "Nhã viết 4–5 câu về một vấn đề môi trường ở Việt Nam và cách giải quyết, dùng ít nhất 3 từ mới (30 từ trở lên) → mission tự hoàn thành."},
  {"type": "missions", "report": true},
  {"type": "end", "title": "Great work, Nhã! 🌍", "sub": "Thursday: phrasal verbs & collocations", "art": "🌍✨"}
 ]
};
