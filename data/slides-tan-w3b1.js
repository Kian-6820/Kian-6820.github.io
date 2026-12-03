// Slide trình chiếu Buổi 6 của Tan. Mở: slides.html?id=tan-w3b1
// Cách viết slide: xem data/slides-tan-w1b1.js và slides.html. "art" = tên hình trong slides/art.js hoặc emoji.
// Thêm: "gap" (điền từ, ___ là chỗ trống, "why" = giải thích) · "read" (bài đọc + câu hỏi "qs").
window.DECK = {
 "id": "tan-w3b1",
 "title": "Buổi 6: Health & the body (Part 1, 2)",
 "student": "tan",
 "slides": [
  {"type": "title", "kicker": "A2 Flyers · Buổi 6", "title": "Doctor Tan", "sub": "Health & the body · Thứ 5, 17/12", "bubble": "What’s the matter? 🩺", "art": "🧑‍⚕️", "note": "Hôm nay: bệnh thường gặp → Part 1 định nghĩa → Part 2 hỏi–đáp → đóng vai bác sĩ."},
  {"type": "missions"},
  {"type": "flip", "mission": "w3b1-warmup", "title": "Warm-up: Weather check 🧠", "sub": "Từ của Buổi 5", "cards": [{"art": "⛈️", "w": "storm", "vi": "cơn bão, giông"}, {"art": "🌫️", "w": "fog", "vi": "sương mù"}, {"art": "🧊", "w": "ice", "vi": "băng, nước đá"}, {"art": "🌈", "w": "rainbow", "vi": "cầu vồng"}, {"art": "🌸", "w": "spring", "vi": "mùa xuân"}, {"art": "🍂", "w": "autumn", "vi": "mùa thu"}], "note": "Đúng 5/6 → ✓ Done."},
  {"type": "section", "n": "1", "title": "What’s the matter? 🤒", "sub": "Em bị làm sao?", "arts": ["🤕", "🦷", "😷", "🤒"]},
  {"type": "word", "group": "What’s the matter?", "art": "🤕", "w": "headache", "pos": "noun", "vi": "đau đầu", "ex": "I’ve got a **headache**. I need to sit down."},
  {"type": "word", "group": "What’s the matter?", "art": "🦷", "w": "toothache", "pos": "noun", "vi": "đau răng", "ex": "He went to the dentist because he had **toothache**."},
  {"type": "word", "group": "What’s the matter?", "art": "🤢", "w": "stomach-ache", "pos": "noun", "vi": "đau bụng", "ex": "I ate too much cake and now I’ve got a **stomach-ache**."},
  {"type": "word", "group": "What’s the matter?", "art": "👂", "w": "earache", "pos": "noun", "vi": "đau tai", "ex": "The music was too loud. Now I’ve got an **earache**."},
  {"type": "word", "group": "What’s the matter?", "art": "😷", "w": "cough", "pos": "noun", "vi": "ho", "ex": "She’s got a bad **cough**."},
  {"type": "word", "group": "What’s the matter?", "art": "🤒", "w": "temperature", "pos": "noun", "vi": "sốt (nhiệt độ cao)", "ex": "You’re very hot. You’ve got a **temperature**."},
  {"type": "section", "n": "2", "title": "Get better! 💊", "sub": "Uống thuốc, mua thuốc", "arts": ["💊", "🏪💊"]},
  {"type": "word", "group": "Get better!", "art": "💊", "w": "medicine", "pos": "noun", "vi": "thuốc", "ex": "Take this **medicine** three times a day."},
  {"type": "word", "group": "Get better!", "art": "🏪💊", "w": "chemist’s", "pos": "noun", "vi": "hiệu thuốc", "ex": "Mum bought some medicine at the **chemist’s**."},
  {"type": "rule", "title": "-ache = đau 🤕", "sub": "Bộ phận cơ thể + **ache**", "rows": [["[[head]] + ache", "**headache** · đau đầu"], ["[[tooth]] + ache", "**toothache** · đau răng"], ["[[stomach]] + ache", "**stomach-ache** · đau bụng"], ["[[ear]] + ache", "**earache** · đau tai"]], "note": "I’ve got a headache / an earache. Toothache thường không có a."},
  {"type": "pick", "q": "You have this when your **head hurts**.", "a": 0, "opts": [{"art": "🤕", "w": "headache"}, {"art": "👂", "w": "earache"}, {"art": "😷", "w": "cough"}], "mission": "w3b1-define", "note": "Part 1. Đúng ngay lần đầu 3/4 → mission tự hoàn thành."},
  {"type": "pick", "q": "You go here to **buy medicine**.", "a": 1, "opts": [{"art": "🏭", "w": "factory"}, {"art": "🏪💊", "w": "chemist’s"}, {"art": "🏢", "w": "office"}], "mission": "w3b1-define"},
  {"type": "pick", "q": "You take this when you are **ill**. It helps you **get better**.", "a": 0, "opts": [{"art": "💊", "w": "medicine"}, {"art": "🧊", "w": "ice"}, {"art": "🌈", "w": "rainbow"}], "mission": "w3b1-define"},
  {"type": "pick", "q": "When you have this, you are **very hot** and you feel ill.", "a": 1, "opts": [{"art": "🦷", "w": "toothache"}, {"art": "🤒", "w": "temperature"}, {"art": "😷", "w": "cough"}], "mission": "w3b1-define"},
  {"type": "rule", "title": "At the doctor’s 🩺", "sub": "Hỏi – đáp khi bị ốm (Part 2)", "rows": [["[[What’s the matter?]]", "I’ve got **a headache**."], ["[[How do you feel?]]", "I feel **ill**. / **Better**, thanks."], ["You [[should]] go to bed.", "**OK, I will.** / Good idea!"], ["[[Shall I]] call the doctor?", "**Yes, please.**"], ["[[Have you got]] a temperature?", "Yes, I **have**. / No, I **haven’t**."]]},
  {"type": "chat", "mission": "w3b1-doctor", "title": "Doctor, doctor! 🩺", "sub": "Cô là bác sĩ, Tan là bệnh nhân. Rồi đổi vai!", "pairs": [["Hello! [[What’s the matter?]]", "I’ve got **a stomach-ache**."], ["[[What did you eat]] yesterday?", "I ate **too much** ice cream!"]]},
  {"type": "chat", "mission": "w3b1-doctor", "title": "Doctor, doctor! 🩺", "sub": "Lượt 2: đổi vai, Tan làm bác sĩ", "pairs": [["You [[should]] drink some water and rest.", "**OK, I will.** Thank you, doctor."], ["[[Do you feel]] better now?", "**Yes, I do.** Much better!"]], "note": "Tan nói đủ 4 lượt không nhìn câu mẫu → ✓ Done."},
  {"type": "reply", "title": "Your turn! What do you say? 💬", "q": "[[Have you got]] a temperature?", "opts": ["Yes, I am.", "No, I haven’t.", "No, I don’t."], "a": 1},
  {"type": "reply", "title": "Your turn! What do you say? 💬", "q": "You [[should]] go to the dentist.", "opts": ["OK, I will.", "Yes, I did.", "So do I."], "a": 0},
  {"type": "reply", "title": "Your turn! What do you say? 💬", "q": "[[Shall I]] get you some medicine?", "opts": ["Yes, please.", "Yes, I shall.", "I’ve got a cough."], "a": 0},
  {"type": "link", "mission": "w3b1-exit", "title": "Exit ticket 🎟️", "sub": "10 câu · khoảng 5 phút. Làm xong bấm **Nộp bài** nhé!", "href": "quiz.html?id=tan-w3b1-lop", "btn": "Start ▶", "art": "dino"},
  {"type": "hw", "mission": "w3b1-hw", "title": "Homework 🏠", "sub": "Vào trang chủ → mục Bài về nhà", "items": [{"t": "Bài 6 – Sức khoẻ", "d": "Từ vựng sức khoẻ, hỏi–đáp, viết tin nhắn xin nghỉ ốm. ~15 phút.", "due": "Thứ 3, 22/12"}], "note": "Đạt 7/10 và nộp trước hết ngày 22/12 → mission tự hoàn thành."},
  {"type": "missions", "report": true},
  {"type": "end", "title": "Well done, Doctor Tan! 🩺", "sub": "Next time: Review 1 – Mini test 💪", "art": "trophy"}
 ]
};
