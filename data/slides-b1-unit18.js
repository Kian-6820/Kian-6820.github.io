// Slide trình chiếu buổi 01/06 của Nhã. Mở: slides.html?id=b1-unit18 · Giáo án: giaoan.html?id=b1-unit18
// Cách viết slide: xem data/slides-tan-w1b1.js và slides.html. Mission lấy từ data/missions-nha.js (buổi có id trùng "id"). "plan" = giáo án.
window.DECK = {
 "id": "b1-unit18",
 "title": "Unit 18 (1/3): Education and learning – từ mới",
 "student": "nha",
 "plan": {"time": "45 phút", "goals": ["Hiểu và dùng 10 từ chủ đề trường lớp, thi cử.", "Phân biệt teach/learn, revise/repeat, pass/succeed, mark/note.", "Viết về trường và cách học của mình."], "steps": [["2′", "Chào, xem mission", "Câu hỏi mở đầu: What's your favourite subject? Why?", "1–2"], ["8′", "Từ mới: School", "5 từ: đoán từ hình → nghe → đọc câu ví dụ.", "3–8"], ["8′", "Từ mới: Exams", "5 từ tiếp theo.", "9–14"], ["5′", "Cặp từ dễ nhầm", "Slide Easily confused.", "15"], ["10′", "Luyện từ", "6 câu chọn rồi lật thẻ kiểm tra.", "16–22"], ["10′", "Viết", "My school: giáo viên sửa cách dùng từ.", "23"], ["2′", "Tổng kết", "Mission report.", "24–25"]], "hw": "Đọc lại phần 1 trong bài giảng Unit 18, bấm 🔊 để nghe phát âm.", "tips": ["Lỗi hay gặp: learn me (→ teach me), succeed the exam (→ pass the exam)."]},
 "slides": [
  {"type": "title", "kicker": "Destination B1 · Unit 18 (1/3)", "title": "Back to School 🎓", "sub": "Education and learning · Thứ 3, 01/06", "bubble": "What's your favourite subject?", "art": "🎓📚", "note": "Từ mới Unit 18: trường lớp (5 từ) + thi cử, bằng cấp (5 từ) → cặp từ dễ nhầm (teach/learn, revise/repeat, pass/succeed…) → nói về trường của mình."},
  {"type": "missions"},
  {"type": "section", "n": "1", "title": "At school 🎒", "sub": "Trường lớp", "arts": ["🎒", "📚", "💯", "📝"], "note": "Mỗi từ: cho Nhã đoán từ hình → hiện từ, phiên âm → nghĩa, ví dụ."},
  {"type": "word", "group": "School", "art": "🎒", "w": "pupil", "pos": "noun", "vi": "học sinh", "ex": "There are 30 **pupils** in my class."},
  {"type": "word", "group": "School", "art": "📚", "w": "subject", "pos": "noun", "vi": "môn học", "ex": "Maths is my favourite **subject**."},
  {"type": "word", "group": "School", "art": "💯", "w": "mark", "pos": "noun", "vi": "điểm", "ex": "I got a high **mark** in the test."},
  {"type": "word", "group": "School", "art": "📝", "w": "assignment", "pos": "noun", "vi": "bài tập lớn", "ex": "Our teacher gave us a difficult **assignment**."},
  {"type": "word", "group": "School", "art": "🎓", "w": "degree", "pos": "noun", "vi": "bằng đại học", "ex": "He has a **degree** in engineering."},
  {"type": "section", "n": "2", "title": "Exams & beyond 🎓", "sub": "Thi cử và hơn thế", "arts": ["🏅", "👩‍🏫", "🔁", "✅"]},
  {"type": "word", "group": "Exams", "art": "🏅", "w": "scholarship", "pos": "noun", "vi": "học bổng", "ex": "She won a **scholarship** to study abroad."},
  {"type": "word", "group": "Exams", "art": "👩‍🏫", "w": "headteacher", "pos": "noun", "vi": "hiệu trưởng", "ex": "The **headteacher** talked to all the pupils."},
  {"type": "word", "group": "Exams", "art": "🔁", "w": "revise", "pos": "verb", "vi": "ôn bài", "ex": "I need to **revise** for my test."},
  {"type": "word", "group": "Exams", "art": "✅", "w": "pass", "pos": "verb", "vi": "đỗ, qua (kỳ thi)", "ex": "Did you **pass** the exam?"},
  {"type": "word", "group": "Exams", "art": "🗓️", "w": "term", "pos": "noun", "vi": "học kỳ", "ex": "The summer **term** ends in May."},
  {"type": "cols", "title": "Easily confused 🤔", "sub": "Cặp từ hay nhầm", "items": [{"art": "👩‍🏫", "w": "teach / learn", "clue": "**teach** sb sth: dạy · **learn** sth: học", "vi": "dạy / học", "c": "#2563eb"}, {"art": "🔁", "w": "revise / repeat", "clue": "**revise**: ôn bài · **repeat**: nói lại, làm lại", "vi": "ôn / lặp lại", "c": "#0f766e"}, {"art": "✅", "w": "pass / succeed", "clue": "**pass** an exam · **succeed in** doing sth", "vi": "đỗ / thành công", "c": "#b45309"}, {"art": "💯", "w": "mark / note", "clue": "**mark**: điểm · **notes**: ghi chép", "vi": "điểm / ghi chép", "c": "#7c3aed"}]},
  {"type": "gap", "q": "I need to ___ for my test tomorrow.", "opts": ["repeat", "revise", "review again"], "a": 1, "why": "Ôn bài → **revise**.", "mission": "u18-words"},
  {"type": "gap", "q": "Did you ___ the exam?", "opts": ["succeed", "pass", "win"], "a": 1, "why": "Đỗ kỳ thi → **pass** the exam.", "mission": "u18-words"},
  {"type": "gap", "q": "Can you ___ me how to play chess?", "opts": ["learn", "teach", "study"], "a": 1, "why": "Dạy ai → **teach** sb.", "mission": "u18-words"},
  {"type": "gap", "q": "She got a high ___ in her final exam.", "opts": ["mark", "note", "degree"], "a": 0, "why": "Điểm → **mark**.", "mission": "u18-words"},
  {"type": "gap", "q": "Maths is my favourite ___.", "opts": ["subject", "course", "lesson"], "a": 0, "why": "Môn học → **subject**.", "mission": "u18-words"},
  {"type": "gap", "q": "She won a ___ to study in Australia.", "opts": ["degree", "scholarship", "mark"], "a": 1, "why": "Học bổng → **scholarship**.", "mission": "u18-words"},
  {"type": "flip", "front": "w", "title": "School words check ✅", "sub": "Nói nghĩa tiếng Việt trước, rồi lật thẻ!", "cards": [{"art": "🎒", "w": "pupil", "vi": "học sinh"}, {"art": "📚", "w": "subject", "vi": "môn học"}, {"art": "💯", "w": "mark", "vi": "điểm"}, {"art": "📝", "w": "assignment", "vi": "bài tập lớn"}, {"art": "🎓", "w": "degree", "vi": "bằng đại học"}, {"art": "🏅", "w": "scholarship", "vi": "học bổng"}], "mission": "u18-check"},
  {"type": "write", "mission": "u18-school", "title": "My school ✍️", "toolsLabel": "New words:", "panels": ["🏫", "📚", "💯"], "tools": ["subject", "mark", "revise", "pass", "term"], "starters": ["My favourite subject is… because…", "Before an exam, I usually revise by…", "This term, I want to get good marks in…"], "note": "Nhã viết 4–5 câu về trường và cách học của mình, dùng ít nhất 3 từ mới (30 từ trở lên) → mission tự hoàn thành."},
  {"type": "missions", "report": true},
  {"type": "end", "title": "Great work, Nhã! 🎓", "sub": "Tuesday: phrasal verbs & collocations", "art": "🎓✨"}
 ]
};
