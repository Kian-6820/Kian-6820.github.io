// Slide trình chiếu Buổi 6 của Tan. Mở: slides.html?id=tan-w4b1
// Cách viết slide: xem data/slides-tan-w1b1.js và slides.html. "art" = tên hình trong slides/art.js hoặc emoji.
// Thêm: "gap" (điền từ, ___ là chỗ trống, "why" = giải thích) · "read" (bài đọc + câu hỏi "qs").
window.DECK = {
 "id": "tan-w4b1",
 "title": "Buổi 6: The world around us (Part 3, 4)",
 "student": "tan",
 "slides": [
  {"type": "title", "kicker": "A2 Flyers · Buổi 6", "title": "Space Explorer", "sub": "The world around us · Thứ 3, 22/12", "bubble": "3, 2, 1… Blast off! 🚀", "art": "🚀", "note": "Sắp Giáng sinh! Hôm nay: vũ trụ → đọc Part 4 → hội thoại Part 3 → bonus thiệp Giáng sinh."},
  {"type": "missions"},
  {"type": "flip", "mission": "w4b1-warmup", "title": "Warm-up: Health check 🧠", "sub": "Từ sức khoẻ của Buổi 4", "cards": [{"art": "🤕", "w": "headache", "vi": "đau đầu"}, {"art": "🦷", "w": "toothache", "vi": "đau răng"}, {"art": "🤢", "w": "stomach-ache", "vi": "đau bụng"}, {"art": "👂", "w": "earache", "vi": "đau tai"}, {"art": "😷", "w": "cough", "vi": "ho"}, {"art": "🤒", "w": "temperature", "vi": "sốt (nhiệt độ cao)"}], "note": "Đúng 5/6 → ✓ Done."},
  {"type": "section", "n": "1", "title": "Space & our world 🌍", "sub": "Vũ trụ và Trái Đất", "arts": ["🪐", "🌍", "🌙", "🚀"]},
  {"type": "word", "group": "Space & our world", "art": "🪐", "w": "planet", "pos": "noun", "vi": "hành tinh", "ex": "Jupiter is the biggest **planet**."},
  {"type": "word", "group": "Space & our world", "art": "🌍", "w": "Earth", "pos": "noun", "vi": "Trái Đất", "ex": "We live on the **Earth**."},
  {"type": "word", "group": "Space & our world", "art": "🌙", "w": "moon", "pos": "noun", "vi": "mặt trăng", "ex": "The **moon** goes around the Earth."},
  {"type": "word", "group": "Space & our world", "art": "⭐", "w": "star", "pos": "noun", "vi": "ngôi sao", "ex": "You can see lots of **stars** at night."},
  {"type": "word", "group": "Space & our world", "art": "🚀", "w": "rocket", "pos": "noun", "vi": "tên lửa", "ex": "The **rocket** flew into space."},
  {"type": "word", "group": "Space & our world", "art": "🌌", "w": "space", "pos": "noun", "vi": "vũ trụ, không gian", "ex": "Astronauts travel into **space**."},
  {"type": "section", "n": "2", "title": "Part 4: Read & choose 📖", "sub": "Đọc bài, chọn từ đúng cho mỗi chỗ trống", "arts": ["🌙", "👩‍🚀"]},
  {"type": "gap", "q": "The Moon is the biggest thing we can see ___ the night sky.", "opts": ["in", "at", "by"], "a": 0, "why": "**in** the sky.", "title": "The Moon 🌙", "sub": "Part 4: chọn từ đúng", "mission": "w4b1-reader"},
  {"type": "gap", "q": "It goes around the Earth ___ 27 days.", "opts": ["every", "all", "many"], "a": 0, "why": "**every** 27 days = cứ 27 ngày một vòng.", "title": "The Moon 🌙", "mission": "w4b1-reader"},
  {"type": "gap", "q": "In 1969, two astronauts ___ on the Moon.", "opts": ["walk", "walked", "walking"], "a": 1, "why": "**In 1969** → quá khứ: **walked**.", "title": "The Moon 🌙", "mission": "w4b1-reader"},
  {"type": "gap", "q": "There ___ no air or water there.", "opts": ["is", "are", "be"], "a": 0, "why": "**air** không đếm được → **is**.", "title": "The Moon 🌙", "mission": "w4b1-reader"},
  {"type": "gap", "q": "One day, people ___ live on the Moon!", "opts": ["will", "did", "was"], "a": 0, "why": "Đoán tương lai → **will** + V.", "title": "The Moon 🌙", "mission": "w4b1-reader"},
  {"type": "read", "title": "The Moon 🌙", "sub": "Đọc lại cả bài và trả lời", "art": "🌙", "text": ["The Moon is the biggest thing we can see **in** the night sky. It goes around the Earth **every** 27 days.", "In 1969, two astronauts **walked** on the Moon. They took photos and brought [[rocks]] back to Earth.", "There **is** [[no air]] or water there, so nothing can live on the Moon. But one day, people **will** live there!"], "qs": [["How often does the Moon go around the Earth?", "**Every 27 days.**"], ["What did the astronauts bring back?", "**Rocks.**"], ["Why can’t anything live on the Moon?", "Because there is **no air or water**."], ["Choose the best title: A) Our Moon B) A Big Star C) My Rocket", "**A) Our Moon**"]], "note": "Part 4 thường có câu chọn tiêu đề: tiêu đề phải nói về CẢ bài."},
  {"type": "rule", "title": "Part 3: Who? When? How? 💬", "sub": "Câu hỏi nào → câu đáp nào", "rows": [["[[Really?]] Was it good?", "**Yes, it was!** / It was great."], ["[[How]] did you get there?", "**By** bus / car / train."], ["[[Who]] did you go with?", "**With** my mum."], ["[[When]] did you go?", "**On** Saturday. / **Yesterday.**"]]},
  {"type": "reply", "title": "Chat with Anna 💬", "q": "I went to the space museum yesterday!", "opts": ["Really? Was it good?", "Yes, I am.", "At eight o’clock."], "a": 0, "mission": "w4b1-chat"},
  {"type": "reply", "title": "Chat with Anna 💬", "q": "[[Did you see]] a real rocket?", "opts": ["Yes, I did. It was huge!", "Yes, I saw.", "No, I don’t."], "a": 0, "mission": "w4b1-chat"},
  {"type": "reply", "title": "Chat with Anna 💬", "q": "[[How]] did you get there?", "opts": ["Yesterday.", "By bus.", "With my mum."], "a": 1, "mission": "w4b1-chat"},
  {"type": "reply", "title": "Chat with Anna 💬", "q": "[[Would you like to]] come with me next time?", "opts": ["Yes, I’d love to!", "I’m ten.", "No, I didn’t."], "a": 0, "mission": "w4b1-chat"},
  {"type": "write", "title": "Bonus: A Christmas card 🎄", "panels": ["🎄", "🎁", "⛄"], "tools": ["and", "because", "will"], "starters": ["Dear …, Merry Christmas!", "This Christmas I am going to…", "I hope you… Love, Tan"], "note": "Bonus: viết thiệp cho người thân, đủ 20 từ (không tính mission)."},
  {"type": "link", "mission": "w4b1-exit", "title": "Exit ticket 🎟️", "sub": "10 câu · khoảng 5 phút. Làm xong bấm **Nộp bài** nhé!", "href": "quiz.html?id=tan-w4b1-lop", "btn": "Start ▶", "art": "dino"},
  {"type": "hw", "mission": "w4b1-hw", "title": "Homework 🏠", "sub": "Vào trang chủ → mục Bài về nhà", "items": [{"t": "Bài 8 – Vũ trụ", "d": "Chọn từ Part 4, hội thoại Part 3, viết về ngày Giáng sinh. ~20 phút.", "due": "Thứ 5, 24/12"}], "note": "Đạt 11/15 và nộp trước hết ngày 24/12 → mission tự hoàn thành."},
  {"type": "missions", "report": true},
  {"type": "end", "title": "Great job, Space Explorer! 🚀", "sub": "See you on Thursday! 👋", "art": "trophy"}
 ]
};
