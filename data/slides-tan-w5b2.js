// Slide trình chiếu Buổi 9 của Tan. Mở: slides.html?id=tan-w5b2
// Cách viết slide: xem data/slides-tan-w1b1.js và slides.html. "art" = tên hình trong slides/art.js hoặc emoji.
// Thêm: "gap" (điền từ, ___ là chỗ trống, "why" = giải thích) · "read" (bài đọc + câu hỏi "qs").
window.DECK = {
 "id": "tan-w5b2",
 "title": "Buổi 9: School & subjects (Part 2, 7)",
 "student": "tan",
 "slides": [
  {"type": "title", "kicker": "A2 Flyers · Buổi 9", "title": "School Star", "sub": "School & subjects · Thứ 5, 31/12", "bubble": "What’s your favourite subject? 📚", "art": "🏫", "note": "Buổi cuối năm: môn học → hỏi–đáp Part 2 → kể chuyện Part 7 → tổng kết mission tháng 12."},
  {"type": "missions"},
  {"type": "flip", "mission": "w5b2-warmup", "title": "Warm-up: New Year words 🧠", "sub": "Từ của Buổi 8", "cards": [{"art": "🎆", "w": "fireworks", "vi": "pháo hoa"}, {"art": "🕛", "w": "midnight", "vi": "nửa đêm"}, {"art": "🥳", "w": "celebrate", "vi": "ăn mừng"}, {"art": "🔮", "w": "future", "vi": "tương lai"}, {"art": "📝", "w": "plan", "vi": "kế hoạch"}], "note": "Đúng 4/5 → ✓ Done."},
  {"type": "section", "n": "1", "title": "School subjects 📚", "sub": "Các môn học", "arts": ["🌍", "🏛️", "🔬", "🗣️"]},
  {"type": "word", "group": "School subjects", "art": "🌍", "w": "geography", "pos": "noun", "vi": "môn địa lý", "ex": "In **geography**, we learn about mountains and rivers."},
  {"type": "word", "group": "School subjects", "art": "🏛️", "w": "history", "pos": "noun", "vi": "môn lịch sử", "ex": "We learn about kings and queens in **history**."},
  {"type": "word", "group": "School subjects", "art": "🔬", "w": "science", "pos": "noun", "vi": "môn khoa học", "ex": "We did an experiment in **science** today."},
  {"type": "word", "group": "School subjects", "art": "🗣️", "w": "language", "pos": "noun", "vi": "ngôn ngữ", "ex": "English is my favourite **language**."},
  {"type": "word", "group": "School subjects", "art": "📚", "w": "subject", "pos": "noun", "vi": "môn học", "ex": "What’s your favourite **subject**?"},
  {"type": "word", "group": "School subjects", "art": "🗓️", "w": "timetable", "pos": "noun", "vi": "thời khoá biểu", "ex": "Look at the **timetable**. We’ve got art today!"},
  {"type": "section", "n": "2", "title": "At school 🏫", "sub": "Ở trường", "arts": ["📋", "🎓"]},
  {"type": "word", "group": "At school", "art": "📋", "w": "project", "pos": "noun", "vi": "dự án, bài làm nhóm", "ex": "Our **project** is about the ocean."},
  {"type": "word", "group": "At school", "art": "🎓", "w": "university", "pos": "noun", "vi": "trường đại học", "ex": "My sister studies at **university**."},
  {"type": "pick", "q": "In this subject, you learn about **countries, mountains and rivers**.", "a": 0, "opts": [{"art": "🌍", "w": "geography"}, {"art": "🏛️", "w": "history"}, {"art": "🔬", "w": "science"}], "mission": "w5b2-match", "note": "Tan nói đáp án trước, giáo viên bấm. Đúng ngay lần đầu 3/4 → mission tự hoàn thành."},
  {"type": "pick", "q": "You look at this to know **which lessons** you have today.", "a": 1, "opts": [{"art": "📋", "w": "project"}, {"art": "🗓️", "w": "timetable"}, {"art": "📖", "w": "dictionary"}], "mission": "w5b2-match", "note": "Tan nói đáp án trước, giáo viên bấm. Đúng ngay lần đầu 3/4 → mission tự hoàn thành."},
  {"type": "pick", "q": "In this subject, you **do experiments**.", "a": 2, "opts": [{"art": "🗣️", "w": "language"}, {"art": "🏛️", "w": "history"}, {"art": "🔬", "w": "science"}], "mission": "w5b2-match", "note": "Tan nói đáp án trước, giáo viên bấm. Đúng ngay lần đầu 3/4 → mission tự hoàn thành."},
  {"type": "pick", "q": "Students can study here **after they finish school**.", "a": 0, "opts": [{"art": "🎓", "w": "university"}, {"art": "🏭", "w": "factory"}, {"art": "🏥", "w": "hospital"}], "mission": "w5b2-match", "note": "Tan nói đáp án trước, giáo viên bấm. Đúng ngay lần đầu 3/4 → mission tự hoàn thành."},
  {"type": "rule", "title": "Talking about school 🏫", "sub": "Nhìn từ đầu câu hỏi để chọn câu đáp (Part 2)", "rows": [["[[What’s]] your best subject?", "**Art**! I love drawing."], ["[[When]] do you have history?", "**On** Fridays."], ["[[Who]] is your teacher?", "**Mr Brown**."], ["[[Have you got]] maths today?", "**Yes, I have.**"]]},
  {"type": "chat", "title": "My school day 💬", "sub": "Đóng vai rồi đổi vai!", "pairs": [["[[What’s]] your favourite subject?", "**Geography**! I love maps."], ["[[Did you finish]] your project?", "**Yes, I did.** It was about rivers."]]},
  {"type": "reply", "title": "Your turn! What do you say? 💬", "q": "[[Have you got]] science today?", "opts": ["Yes, I have.", "Yes, I do.", "Yes, I am."], "a": 0},
  {"type": "reply", "title": "Your turn! What do you say? 💬", "q": "[[When]] do you have music?", "opts": ["In the music room.", "On Wednesdays.", "Because I like it."], "a": 1},
  {"type": "reply", "title": "Your turn! What do you say? 💬", "q": "[[Who]] teaches you English?", "opts": ["Mrs Lan.", "At school.", "Yes, she does."], "a": 0},
  {"type": "story", "title": "Tell the story: The school project 📋", "panels": ["📚👦👧", "🌍✂️🖍️", "🏆😄"], "tools": ["then", "and", "so"], "lines": ["In picture 1, Tom and Lucy **are reading** books about rivers in the library.", "~~Then~~ they **are making** a big poster ~~and~~ drawing a map.", "In the end, their **project** wins a prize, ~~so~~ they are very happy!"], "note": "Part 7: mỗi tranh 1 câu, ai đang làm gì (is/are + V-ing)."},
  {"type": "write", "mission": "w5b2-story", "title": "Your turn: My school day ✍️", "panels": ["🏫", "📚🔬", "⚽🎨"], "tools": ["and", "because", "then"], "starters": ["My favourite subject is… because…", "On Mondays I have…", "After school, I…"], "note": "Tan nói, giáo viên gõ (hoặc Tan tự gõ). Đủ 20 từ → mission tự hoàn thành."},
  {"type": "link", "mission": "w5b2-exit", "title": "Exit ticket 🎟️", "sub": "10 câu · khoảng 5 phút. Làm xong bấm **Nộp bài** nhé!", "href": "quiz.html?id=tan-w5b2-lop", "btn": "Start ▶", "art": "dino"},
  {"type": "hw", "mission": "w5b2-hw", "title": "Homework 🏠", "sub": "Vào trang chủ → mục Bài về nhà", "items": [{"t": "Bài 11 – Trường học", "d": "Điền từ Part 6, từ vựng môn học, viết về trường của em. ~20 phút.", "due": "Thứ 3, 05/01"}], "note": "Đạt 11/15 và nộp trước hết ngày 05/01 → mission tự hoàn thành."},
  {"type": "missions", "report": true, "note": "Buổi cuối tháng 12: xem tổng số ⭐ so với Small Gift / Big Gift."},
  {"type": "end", "title": "Happy New Year, Tan! 🎆", "sub": "See you in 2027! 👋", "art": "🎆🥳"}
 ]
};
