// Slide trình chiếu Buổi 2 của Tan. Mở: slides.html?id=tan-w1b1
// Mỗi slide có "type" (title, missions, section, flip, word, pick, cols, hot, rule, chat, reply, story, write, link, hw, end, gap, read) – xem slides.html.
// "art" có thể là emoji (ví dụ "🌈" hay "👩‍🚀🚀") nếu slides/art.js chưa có hình.
// Mission: "student" = mã học sinh (đọc data/missions-<mã>.js, lấy các mission của buổi có id trùng "id" của deck).
//   Slide "missions" = giới thiệu mission của buổi ("report": true = tổng kết cuối giờ). "mission": "<mã>" trên một slide = hiện thẻ mission ở góc dưới.
// "art" = tên hình trong slides/art.js. "note" = ghi chú giáo viên (bấm N khi trình chiếu).
// Định dạng chữ: **đậm** · ==dấu hiệu== · [[từ phát sáng]] · ~~từ nối~~ (chỉ trong story).
window.DECK = {
 "id": "tan-w1b1",
 "title": "Buổi 2: Words & short answers",
 "student": "tan",
 "plan": {"time": "40 phút", "goals": ["Từ dễ nhầm.", "Hỏi–đáp.", "Viết theo tranh."], "steps": [["1′", "Chào, xem mission", "Câu hỏi mở đầu: Hi Tan! Ready? Tan trả lời bằng tiếng Anh. Slide Today’s missions: nhắc mục tiêu buổi học.", "1–2"], ["2′", "Warm-up: Do you remember?", "Lật 6 thẻ: Tan nói từ trước khi lật.", "3"], ["3′", "On the road", "4 từ mới: đoán từ qua hình → nghe 🔊 → đọc câu ví dụ.", "4–8"], ["3′", "People at work", "3 từ mới: đoán từ qua hình → nghe 🔊 → đọc câu ví dụ.", "9–12"], ["9′", "Read & write", "4 từ mới: đoán từ qua hình → nghe 🔊 → đọc câu ví dụ; 1 slide quy tắc: Tan đọc ví dụ, đoán quy tắc trước khi giáo viên giải thích; slide bấm nhãn: nghe và chỉ; 4 câu chọn: Tan nói đáp án và lý do trước khi bấm.", "13–23"], ["1′", "Look at the FIRST word!", "17–27′. Nhấn mạnh: nhìn từ đầu câu hỏi. Bấm → hiện từng dòng, Tan đoán câu đáp trước khi hiện.", "24"], ["2′", "Nói: Anna asks, you answer", "Đọc hội thoại, bấm 🔊 nghe, rồi đóng vai và đổi vai.", "25"], ["2′", "Nói: Anna asks, you answer", "Đọc hội thoại, bấm 🔊 nghe, rồi đóng vai và đổi vai.", "26"], ["2′", "Luyện tập", "4 câu chọn: Tan nói đáp án và lý do trước khi bấm.", "27–30"], ["4′", "Viết: Tell the story: A day at the beach", "27–35′. Mỗi tranh 1–2 câu là đủ 20 từ. Thì hiện tại tiếp diễn: is/are + V-ing. Bấm → hiện từng câu, đếm từ tự cộng.", "31"], ["4′", "Viết: Your turn: A picnic in the park", "Tan nói miệng từng tranh, giáo viên gõ lại vào ô (hoặc Tan tự gõ). Đếm từ tự động, đủ 20 từ có pháo giấy. Chưa cần đủ 20 từ, ưu tiên tự tin.", "32"], ["5′", "Exit ticket", "10 câu · khoảng 5 phút. Làm xong bấm Nộp bài nhé! 35–40′. Mở trong tab mới; điểm tự gửi vào Google Sheet.", "33"], ["1′", "Giao bài về nhà", "Slide Homework: Bài 1 – Từ vựng – hạn Thứ 7, 05/12; Bài 2 – Hỏi và đáp – hạn Thứ 2, 07/12", "34"], ["1′", "Tổng kết", "Mission report: đếm sao của buổi, khen phần làm tốt.", "35–36"]], "hw": "Bài 1 – Từ vựng (Đọc định nghĩa chọn từ, viết đúng chính tả. ~10 phút.), hạn hết Thứ 7, 05/12; Bài 2 – Hỏi và đáp (Chọn câu đáp đúng như Part 2. ~10 phút.), hạn hết Thứ 2, 07/12", "tips": ["Ghi chú chi tiết cho từng slide ở cuối trang."]},
 "slides": [
  {"type": "title", "kicker": "A2 Flyers · Mission 1", "title": "Word Explorer", "sub": "Words & short answers · Thứ 5, 03/12", "bubble": "Hi Tan! Ready? 🚀", "art": "dino",
   "note": "Chào Tan, giới thiệu: hôm nay đi 4 chặng: từ vựng → từ dễ nhầm → hỏi–đáp → viết theo tranh."},

  {"type": "missions", "note": "Giới thiệu 5 mission hôm nay: bấm → hiện từng thẻ. Nhắc Tan: đủ mốc tháng 12 là có quà!"},

  {"type": "flip", "mission": "w1b1-warmup", "title": "Warm-up: Do you remember? 🧠", "sub": "Nhìn tranh, nói từ tiếng Anh, rồi lật thẻ!",
   "cards": [{"art": "calendar", "w": "calendar", "vi": "lịch"}, {"art": "dictionary", "w": "dictionary", "vi": "từ điển"}, {"art": "tyre", "w": "tyre", "vi": "lốp xe"},
             {"art": "waiter", "w": "waiter", "vi": "người phục vụ bàn"}, {"art": "engine", "w": "engine", "vi": "động cơ"}, {"art": "motorway", "w": "motorway", "vi": "đường cao tốc"}],
   "note": "0–5′. 6 từ sai trong đề đầu vào. Tan nói từ + giải thích bằng tiếng Việt, rồi bấm → (hoặc bấm vào thẻ) để lật. Ghi lại từ nào còn ngập ngừng."},

  {"type": "section", "n": "1", "title": "On the road 🚗", "sub": "Đường xá và xe cộ", "arts": ["motorway", "tyre", "engine", "ambulance"],
   "note": "5–12′: 11 từ theo 3 nhóm. Mỗi từ: cho Tan đoán từ tranh trước → hiện từ → hiện nghĩa + câu ví dụ, Tan đọc to."},
  {"type": "word", "group": "On the road", "art": "motorway", "w": "motorway", "pos": "noun", "vi": "đường cao tốc", "ex": "Cars can go very fast on the **motorway**."},
  {"type": "word", "group": "On the road", "art": "tyre", "w": "tyre", "pos": "noun", "vi": "lốp xe", "ex": "Oh no! My bike has got a flat **tyre**."},
  {"type": "word", "group": "On the road", "art": "engine", "w": "engine", "pos": "noun", "vi": "động cơ", "ex": "The car can’t go because the **engine** is broken."},
  {"type": "word", "group": "On the road", "art": "ambulance", "w": "ambulance", "pos": "noun", "vi": "xe cứu thương", "ex": "The **ambulance** took the man to hospital."},

  {"type": "section", "n": "2", "title": "People at work 👩‍⚕️", "sub": "Nghề nghiệp", "arts": ["waiter", "dentist", "businessman"]},
  {"type": "word", "group": "People at work", "art": "waiter", "w": "waiter", "pos": "noun", "vi": "người phục vụ bàn", "ex": "The **waiter** brought us two bowls of noodles."},
  {"type": "word", "group": "People at work", "art": "dentist", "w": "dentist", "pos": "noun", "vi": "nha sĩ", "ex": "I go to the **dentist** when I have toothache."},
  {"type": "word", "group": "People at work", "art": "businessman", "w": "businessman", "pos": "noun", "vi": "doanh nhân", "ex": "The **businessman** flies to Singapore every month."},

  {"type": "section", "n": "3", "title": "Read & write 📚", "sub": "Đồ để đọc và viết", "arts": ["calendar", "diary", "dictionary", "postcard"]},
  {"type": "word", "group": "Read & write", "art": "calendar", "w": "calendar", "pos": "noun", "vi": "lịch (treo tường, để bàn)", "ex": "Look at the **calendar**. Tomorrow is Friday."},
  {"type": "word", "group": "Read & write", "art": "diary", "w": "diary", "pos": "noun", "vi": "nhật ký", "ex": "She writes in her **diary** every night."},
  {"type": "word", "group": "Read & write", "art": "dictionary", "w": "dictionary", "pos": "noun", "vi": "từ điển", "ex": "Look in the **dictionary** to find what a word means."},
  {"type": "word", "group": "Read & write", "art": "postcard", "w": "postcard", "pos": "noun", "vi": "bưu thiếp", "ex": "I sent Grandma a **postcard** from Da Nang."},

  {"type": "cols", "title": "Tricky words! 🤔", "sub": "Đọc kỹ **động từ** trong định nghĩa",
   "items": [{"art": "calendar", "w": "calendar", "c": "#ef4444", "clue": "==find the date==", "vi": "xem ngày, tháng"},
             {"art": "diary", "w": "diary", "c": "#a855f7", "clue": "==write about your day==", "vi": "viết chuyện mỗi ngày"},
             {"art": "dictionary", "w": "dictionary", "c": "#2563eb", "clue": "==find what a word means== / ==spell==", "vi": "tra nghĩa, cách viết"}],
   "note": "12–17′. Hỏi: “Định nghĩa có từ nào giúp em đoán?” Bấm → hiện từng cột."},
  {"type": "hot", "title": "Tyre or engine? 🚗", "sub": "Cái nào ở đâu trên xe?", "art": "car",
   "spots": [{"x": 28.5, "y": 74, "w": "tyre", "t": "==round, black, on the wheels==", "up": true}, {"x": 84, "y": 46, "w": "engine", "t": "==makes the car go==", "up": true}],
   "note": "Định nghĩa có round, black, wheels → tyre. Có makes it go / move → engine."},

  {"type": "pick", "mission": "w1b1-quiz", "group": "Quiz time", "q": "You **write about your day** in this book.", "a": 1,
   "opts": [{"art": "calendar", "w": "calendar"}, {"art": "diary", "w": "diary"}, {"art": "dictionary", "w": "dictionary"}],
   "note": "Tan nói đáp án trước, giáo viên bấm vào tranh Tan chọn (sai sẽ rung, đúng sẽ có pháo giấy). Bấm → để hiện đáp án."},
  {"type": "pick", "mission": "w1b1-quiz", "group": "Quiz time", "q": "It is **round and black**. It is **on the wheels** of a car.", "a": 2,
   "opts": [{"art": "engine", "w": "engine"}, {"art": "motorway", "w": "motorway"}, {"art": "tyre", "w": "tyre"}]},
  {"type": "pick", "mission": "w1b1-quiz", "group": "Quiz time", "q": "This person **looks at your teeth**.", "a": 0,
   "opts": [{"art": "dentist", "w": "dentist"}, {"art": "waiter", "w": "waiter"}, {"art": "businessman", "w": "businessman"}]},
  {"type": "pick", "mission": "w1b1-quiz", "group": "Quiz time", "q": "You **send** this to a friend when you are **on holiday**.", "a": 1,
   "opts": [{"art": "calendar", "w": "calendar"}, {"art": "postcard", "w": "postcard"}, {"art": "ambulance", "w": "ambulance"}]},

  {"type": "rule", "title": "Look at the FIRST word! 👀", "sub": "Câu hỏi bắt đầu bằng gì, câu đáp dùng đúng từ đó",
   "rows": [["[[Did]] you go to the park?", "Yes, I **did**. / No, I **didn’t**."], ["[[Have you got]] a bike?", "Yes, I **have**. / No, I **haven’t**."], ["[[Can]] you swim?", "Yes, I **can**. / No, I **can’t**."],
            ["[[Where]] did you go?", "a place: **To** the zoo."], ["[[When]] is your party?", "a time: **On** Saturday."]],
   "note": "17–27′. Nhấn mạnh: nhìn từ đầu câu hỏi. Bấm → hiện từng dòng, Tan đoán câu đáp trước khi hiện."},
  {"type": "chat", "title": "Anna asks, you answer 💬", "sub": "Đóng vai: cô là Anna, Tan trả lời. Rồi đổi vai!",
   "pairs": [["[[Would you like]] some cake?", "**Yes, please!** I’d love some."], ["[[What’s the matter?]]", "I’ve got a **headache**."]],
   "note": "Mỗi mẫu 2 lượt. Hiện câu hỏi → Tan đáp miệng → bấm → hiện câu mẫu."},
  {"type": "chat", "title": "Anna asks, you answer 💬", "sub": "Đồng ý hay không đồng ý?",
   "pairs": [["I [[love]] ice cream.", "**So do I!** / Me too!"], ["I [[don’t like]] spiders.", "**Neither do I.** / Me neither."]],
   "note": "So do I = mình cũng thích (câu khẳng định). Neither do I = mình cũng không (câu phủ định)."},
  {"type": "reply", "title": "Your turn! What do you say? 💬", "q": "[[Have you got]] a pet?", "opts": ["Yes, I do.", "Yes, I have.", "Yes, I am."], "a": 1},
  {"type": "reply", "title": "Your turn! What do you say? 💬", "q": "[[Where]] did you go on Sunday?", "opts": ["On Sunday.", "Yes, I did.", "To the zoo."], "a": 2},
  {"type": "reply", "title": "Your turn! What do you say? 💬", "q": "I [[don’t like]] snakes.", "opts": ["So do I!", "Neither do I.", "Yes, please."], "a": 1},
  {"type": "reply", "title": "Your turn! What do you say? 💬", "q": "[[Can]] you ride a bike?", "opts": ["Yes, I can.", "Yes, I have.", "I’m fine, thanks."], "a": 0},

  {"type": "story", "title": "Tell the story: A day at the beach 🏖️", "panels": ["beach1", "beach2", "beach3"], "tools": ["and", "then", "because", "but"],
   "lines": ["In picture 1, **a boy and his dad** are **walking** to the beach. The sun is hot.", "~~Then~~, the boy is **building** a sandcastle ~~and~~ his dad is **reading** a book.", "In the end, a big wave breaks the sandcastle, ~~but~~ the boy is **laughing**."],
   "note": "27–35′. Mỗi tranh 1–2 câu là đủ 20 từ. Thì hiện tại tiếp diễn: is/are + V-ing. Bấm → hiện từng câu, đếm từ tự cộng."},
  {"type": "write", "mission": "w1b1-story", "title": "Your turn: A picnic in the park 🧺", "panels": ["park1", "park2", "park3"], "tools": ["and", "then", "because", "but"],
   "starters": ["In picture 1, a girl and her mum are…", "Then, they are… and a dog is…", "In the end, the dog…"],
   "note": "Tan nói miệng từng tranh, giáo viên gõ lại vào ô (hoặc Tan tự gõ). Đếm từ tự động, đủ 20 từ có pháo giấy. Chưa cần đủ 20 từ, ưu tiên tự tin."},

  {"type": "link", "mission": "w1b1-exit", "title": "Exit ticket 🎟️", "sub": "10 câu · khoảng 5 phút. Làm xong bấm **Nộp bài** nhé!", "href": "quiz.html?id=tan-w1b1-lop", "btn": "Start ▶", "art": "dino",
   "note": "35–40′. Mở trong tab mới; điểm tự gửi vào Google Sheet."},
  {"type": "hw", "mission": "w1b1-hw", "title": "Homework 🏠", "sub": "Vào trang chủ → mục Bài về nhà",
   "items": [{"t": "Bài 1 – Từ vựng", "d": "Đọc định nghĩa chọn từ, viết đúng chính tả. ~10 phút.", "due": "Thứ 7, 05/12"}, {"t": "Bài 2 – Hỏi và đáp", "d": "Chọn câu đáp đúng như Part 2. ~10 phút.", "due": "Thứ 2, 07/12"}]},
  {"type": "missions", "report": true, "note": "Tổng kết: mission nào xong, tiến độ tháng. Exit ticket tự chấm sau khi Tan nộp bài (khoảng 15 giây sau)."},
  {"type": "end", "title": "Great job, Tan! 🎉", "sub": "See you on Tuesday! 👋", "art": "trophy"}
 ]
};
