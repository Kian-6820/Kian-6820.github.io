// Slide trình chiếu buổi 04/05 của Nhã. Mở: slides.html?id=b1-unit16 · Giáo án: giaoan.html?id=b1-unit16
// Cách viết slide: xem data/slides-tan-w1b1.js và slides.html. Mission lấy từ data/missions-nha.js (buổi có id trùng "id"). "plan" = giáo án.
window.DECK = {
 "id": "b1-unit16",
 "title": "Unit 16 (1/3): Food and drink – từ mới",
 "student": "nha",
 "plan": {"time": "45 phút", "goals": ["Hiểu và dùng 10 từ về nhà hàng, nhà bếp, mùi vị.", "Phân biệt bake/roast, stale/rotten/off, ripe/raw.", "Đóng vai gọi món ở nhà hàng."], "steps": [["2′", "Chào, xem mission", "Câu hỏi mở đầu: What's your favourite dish? Who cooks it?", "1–2"], ["9′", "Từ mới: Kitchen", "6 từ: đoán từ hình → nghe → đọc câu ví dụ.", "3–9"], ["6′", "Từ mới: Taste", "4 từ tiếp theo.", "10–14"], ["5′", "Cặp từ dễ nhầm", "Slide Easily confused.", "15"], ["10′", "Luyện từ", "6 câu chọn rồi lật thẻ kiểm tra.", "16–22"], ["10′", "Đóng vai", "Slide At the restaurant: đóng vai rồi đổi vai.", "23"], ["3′", "Tổng kết", "Mission report.", "24–25"]], "hw": "Đọc lại phần 1 trong bài giảng Unit 16, bấm 🔊 để nghe phát âm.", "tips": ["Hỏi Nhã về món ăn Việt Nam để luyện dish, spicy, sour."]},
 "slides": [
  {"type": "title", "kicker": "Destination B1 · Unit 16 (1/3)", "title": "Bon Appétit! 🍲", "sub": "Food and drink · Thứ 3, 04/05", "bubble": "What's your favourite dish?", "art": "🍲🍜", "note": "Từ mới Unit 16: nhà hàng, dụng cụ (6 từ) + mùi vị, độ tươi (4 từ) → cặp từ dễ nhầm → đóng vai gọi món."},
  {"type": "missions"},
  {"type": "section", "n": "1", "title": "Restaurant & kitchen 🍳", "sub": "Nhà hàng và nhà bếp", "arts": ["📋", "🧾", "🍲", "🍳"], "note": "Mỗi từ: cho Nhã đoán từ hình → hiện từ, phiên âm → nghĩa, ví dụ."},
  {"type": "word", "group": "Kitchen", "art": "📋", "w": "menu", "pos": "noun", "vi": "thực đơn", "ex": "Let's look at the **menu** and decide."},
  {"type": "word", "group": "Kitchen", "art": "🧾", "w": "bill", "pos": "noun", "vi": "hoá đơn", "ex": "Can we have the **bill**, please?"},
  {"type": "word", "group": "Kitchen", "art": "🍲", "w": "dish", "pos": "noun", "vi": "món ăn", "ex": "Pho is a famous Vietnamese **dish**."},
  {"type": "word", "group": "Kitchen", "art": "🥣", "w": "bowl", "pos": "noun", "vi": "bát, tô", "ex": "Mix the eggs in a large **bowl**."},
  {"type": "word", "group": "Kitchen", "art": "🍳", "w": "pan", "pos": "noun", "vi": "chảo", "ex": "Fry the onions in a **pan**."},
  {"type": "word", "group": "Kitchen", "art": "🫖", "w": "kettle", "pos": "noun", "vi": "ấm đun nước", "ex": "Put the **kettle** on – let's have tea."},
  {"type": "section", "n": "2", "title": "Taste & freshness 🌶️", "sub": "Mùi vị và độ tươi", "arts": ["🌶️", "🍋", "🍞", "🥭"]},
  {"type": "word", "group": "Taste", "art": "🌶️", "w": "spicy", "pos": "adjective", "vi": "cay", "ex": "This curry is too **spicy** for me."},
  {"type": "word", "group": "Taste", "art": "🍋", "w": "sour", "pos": "adjective", "vi": "chua", "ex": "Lemons are **sour**."},
  {"type": "word", "group": "Taste", "art": "🍞", "w": "stale", "pos": "adjective", "vi": "cũ, ôi (bánh mì)", "ex": "This bread is **stale**."},
  {"type": "word", "group": "Taste", "art": "🥭", "w": "ripe", "pos": "adjective", "vi": "chín (hoa quả)", "ex": "This mango isn't **ripe** yet."},
  {"type": "cols", "title": "Easily confused 🤔", "sub": "Cặp từ hay nhầm", "items": [{"art": "🎂", "w": "bake / roast", "clue": "**bake**: bánh, bánh mì · **roast**: thịt, rau", "vi": "nướng bánh / quay thịt", "c": "#2563eb"}, {"art": "🍞", "w": "stale / rotten / off", "clue": "**stale**: bánh mì · **rotten**: hoa quả, trứng · **go off**: sữa, thịt", "vi": "ôi / thối / hỏng", "c": "#0f766e"}, {"art": "🥭", "w": "ripe / raw", "clue": "**ripe**: hoa quả chín · **raw**: chưa nấu", "vi": "chín / sống", "c": "#b45309"}]},
  {"type": "gap", "q": "Let's look at the ___ and decide what to order.", "opts": ["menu", "bill", "dish"], "a": 0, "why": "Thực đơn → **menu**.", "mission": "u16-words"},
  {"type": "gap", "q": "I like to ___ cakes at the weekend.", "opts": ["roast", "bake", "fry"], "a": 1, "why": "Nướng bánh → **bake**.", "mission": "u16-words"},
  {"type": "gap", "q": "This curry is too ___ – my mouth is on fire!", "opts": ["sour", "spicy", "stale"], "a": 1, "why": "Cay → **spicy**.", "mission": "u16-words"},
  {"type": "gap", "q": "This bread is ___ – it was made last week.", "opts": ["rotten", "stale", "raw"], "a": 1, "why": "Bánh mì cũ → **stale**.", "mission": "u16-words"},
  {"type": "gap", "q": "This mango isn't ___ yet – it's still green.", "opts": ["ripe", "raw", "rare"], "a": 0, "why": "Hoa quả chín → **ripe**.", "mission": "u16-words"},
  {"type": "gap", "q": "The waiter brought us the ___, and we paid.", "opts": ["menu", "bill", "plate"], "a": 1, "why": "Hoá đơn → **bill**.", "mission": "u16-words"},
  {"type": "flip", "front": "w", "title": "Food words check ✅", "sub": "Nói nghĩa tiếng Việt trước, rồi lật thẻ!", "cards": [{"art": "📋", "w": "menu", "vi": "thực đơn"}, {"art": "🧾", "w": "bill", "vi": "hoá đơn"}, {"art": "🍲", "w": "dish", "vi": "món ăn"}, {"art": "🥣", "w": "bowl", "vi": "bát, tô"}, {"art": "🍳", "w": "pan", "vi": "chảo"}, {"art": "🫖", "w": "kettle", "vi": "ấm đun nước"}], "mission": "u16-check"},
  {"type": "chat", "mission": "u16-order", "title": "At the restaurant 🍽️", "sub": "Đóng vai, rồi đổi vai", "pairs": [["Are you ready to order?", "Yes. Could I have the **menu** again? … I'd like the beef **dish**, please."], ["How would you like your steak?", "**Well done**, please. Is the soup **spicy**?"], ["Anything else?", "No, thanks. Could we have the **bill**, please?"]], "note": "Nhã đóng vai khách, rồi đổi vai làm người phục vụ, dùng ít nhất 4 từ mới → ✓ Done."},
  {"type": "missions", "report": true},
  {"type": "end", "title": "Delicious work, Nhã! 🍲", "sub": "Thursday: phrasal verbs & collocations", "art": "🍲✨"}
 ]
};
