// ===== MISSION CỦA NHÃ (cú pháp JSON) =====
// Cách viết giống data/missions-tan.js (xem chú thích ở đó). Tiến độ nằm trong data/missions-progress.json, không sửa tay.
//
// Nhã: mỗi buổi 2–3 mission (ít hơn Tan), bài luyện tập chỉ cần 60% trở lên. Mỗi Unit thường học 3 buổi (xem data/b1-plan.js; Unit 3 học xong trong 1 buổi),
// bài luyện tập của Unit làm sau buổi 3/3. Mã bài luyện tập Unit N là "b1-unitN" (đã có bài Unit 3–28).
// Mốc tháng tính như Tan: số mission tối thiểu mỗi buổi × số buổi trong tháng.
//   Tháng 12/2026 có 11 buổi: 8 buổi thường (nghỉ 08/12, 10/12) + 3 buổi học bù Thứ 7 (05/12 bù 26/11, 12/12 bù 08/12, 19/12 bù 10/12)
//   × 2 = 22 (Big Gift), Small Gift = 75% → 17.
//   Mỗi tháng sau +10%, làm tròn lên.
// Slide các buổi: data/slides-<id buổi>.js (ví dụ slides-b1-unit5-2.js), mission có "deck" thì slide tự chấm.
// Sau khi sửa: tăng version trong config.js.
window.MISSIONS = {
 "sid": "nha",
 "name": "Nhã",
 "goal": {"month": "2026-12", "base": 22, "growth": 0.1, "small": 0.75, "targets": {}},
 "sessions": [
  {"id": "b1-unit3", "date": "2026-12-01", "title": "Unit 3: Past time (học xong trong 1 buổi)", "missions": [
   {"id": "u3-story", "icon": "🗣️", "title": "Story Time", "desc": "Kể một chuyện đã xảy ra, ít nhất 4 câu, có cả past simple và past continuous.", "where": "class"},
   {"id": "u3-used", "icon": "🔁", "title": "Used To", "desc": "Kể 3 điều em từng làm khi còn nhỏ, dùng used to hoặc would.", "where": "class"},
   {"id": "u3-practice", "icon": "🎯", "title": "Practice 60", "desc": "Bài luyện tập Unit 3 đạt 60% trở lên, nộp trước hết ngày 15/12.", "where": "hw", "auto": [{"quiz": "b1-unit3", "pct": 0.6, "by": "2026-12-15"}]}
  ]},
  {"id": "b1-unit4", "date": "2026-12-03", "title": "Unit 4 (1/3): Hobbies, sport and games – từ mới", "missions": [
   {"id": "u4-words", "icon": "📚", "title": "Word Pairs", "desc": "Phân biệt đúng ít nhất 3/5 cặp từ dễ nhầm của Unit 4 (pitch/court/course, win/beat…).", "where": "class"},
   {"id": "u4-sport", "icon": "🏅", "title": "Sports Talk", "desc": "Nói 4 câu về môn thể thao hoặc trò chơi em thích, dùng ít nhất 3 từ mới.", "where": "class"}
  ]},
  {"id": "b1-unit4-2", "date": "2026-12-05", "title": "Unit 4 (2/3): Phrasal verbs & collocations (học bù 26/11)", "missions": [
   {"id": "u4-talk", "icon": "🗣️", "title": "Talk About It", "desc": "Dùng ít nhất 3 phrasal verb của Unit 4 (take up, give up, go in for…) để nói về sở thích của mình.", "where": "class"},
   {"id": "u4-partners", "icon": "🧩", "title": "Word Partners", "desc": "Ghép đúng ít nhất 4/6 cụm từ đi kèm (collocation, giới từ) của Unit 4.", "where": "class"}
  ]},
  {"id": "b1-unit4-3", "date": "2026-12-12", "title": "Unit 4 (3/3): Ôn tập & bài luyện tập (học bù 08/12)", "missions": [
   {"id": "u4-recall", "icon": "🧠", "title": "Quick Recall", "desc": "Nói lại nghĩa ít nhất 6/8 từ, cụm từ của Unit 4 không nhìn sách.", "where": "class"},
   {"id": "u4-practice", "icon": "🎯", "title": "Practice 60", "desc": "Bài luyện tập Unit 4 đạt 60% trở lên, nộp trước hết ngày 15/12.", "where": "hw", "auto": [{"quiz": "b1-unit4", "pct": 0.6, "by": "2026-12-15"}]},
   {"id": "u4-fix", "icon": "🔁", "title": "Fix It", "desc": "Xem lại bài luyện tập Unit 4, tự sửa và giải thích được ít nhất 3 câu sai.", "where": "bonus"}
  ]},
  {"id": "b1-review2", "date": "2026-12-15", "title": "Review 2: Units 3 & 4", "missions": [
   {"id": "r2-recall", "icon": "🧠", "title": "Quick Recall", "desc": "Khởi động: nói đúng nghĩa ít nhất 5/6 từ của Unit 3 và 4.", "where": "class"},
   {"id": "r2-score", "icon": "📝", "title": "Review 60", "desc": "Bài Review 2 đạt 60% trở lên.", "where": "class", "auto": [{"quiz": "review2", "pct": 0.6, "by": "2026-12-15"}]},
   {"id": "r2-errors", "icon": "🔍", "title": "Error Hunter", "desc": "Tự tìm và sửa ít nhất 3 lỗi sai trong bài Review 2.", "where": "class"}
  ]},
  {"id": "b1-unit5", "date": "2026-12-17", "title": "Unit 5 (1/3): Future time", "missions": [
   {"id": "u5-plans", "icon": "🗓️", "title": "Future Plans", "desc": "Nói về kế hoạch nghỉ Tết, dùng đúng ít nhất 2 cách nói tương lai (will, going to, present continuous).", "where": "class"},
   {"id": "u5-right", "icon": "🎯", "title": "Right Future", "desc": "Bài tập trong sách phần thì tương lai: đúng từ 60% trở lên.", "where": "class"}
  ]},
  {"id": "b1-unit5-2", "date": "2026-12-19", "title": "Unit 5 (2/3): Time clauses, prepositions of time & place (học bù 10/12)", "missions": [
   {"id": "u5-which", "icon": "🔮", "title": "Which Future?", "desc": "Khởi động: đọc câu và nói đúng cách dùng ít nhất 5/6 thẻ.", "where": "class"},
   {"id": "u5-when", "icon": "⏰", "title": "Time Clauses", "desc": "Đặt 3 câu đúng với when / as soon as / until + hiện tại để nói về tương lai.", "where": "class"},
   {"id": "u5-place", "icon": "📍", "title": "In, On, At", "desc": "Chọn đúng giới từ chỉ thời gian, nơi chốn ít nhất 6/10 câu.", "where": "class", "deck": {"firstTry": 6}}
  ]},
  {"id": "b1-unit5-3", "date": "2026-12-22", "title": "Unit 5 (3/3): Ôn tập & bài luyện tập", "missions": [
   {"id": "u5-recall", "icon": "🧠", "title": "Quick Recall", "desc": "Khởi động: nói đúng nghĩa ít nhất 5/6 cụm từ chỉ thời gian.", "where": "class"},
   {"id": "u5-wish", "icon": "🎆", "title": "New Year Goals", "desc": "Viết 3 mục tiêu cho năm 2027, mỗi câu dùng một cách nói tương lai khác nhau.", "where": "class"},
   {"id": "u5-practice", "icon": "🎯", "title": "Practice 60", "desc": "Bài luyện tập Unit 5 đạt 60% trở lên, nộp trước hết ngày 29/12.", "where": "hw", "auto": [{"quiz": "b1-unit5", "pct": 0.6, "by": "2026-12-29"}]}
  ]},
  {"id": "b1-unit6", "date": "2026-12-29", "title": "Unit 6 (1/3): Science and technology – từ mới", "missions": [
   {"id": "u6-words", "icon": "🔬", "title": "Tech Words", "desc": "Nói đúng nghĩa ít nhất 6/8 từ mới về khoa học, công nghệ của Unit 6.", "where": "class"},
   {"id": "u6-gadget", "icon": "📱", "title": "My Gadget", "desc": "Mô tả một thiết bị em dùng hằng ngày trong 4 câu, dùng ít nhất 3 từ mới.", "where": "class"}
  ]},
  {"id": "b1-unit6-2", "date": "2026-12-30", "title": "Unit 6 (2/3): Phrasal verbs & collocations (học bù 24/12)", "missions": [
   {"id": "u6-pv", "icon": "👀", "title": "Phrasal Check", "desc": "Chọn đúng ngay lần đầu ít nhất 4/6 câu phrasal verb trên slide.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "u6-phrasal", "icon": "🔧", "title": "Phrasal Power", "desc": "Dùng đúng ít nhất 3 phrasal verb của Unit 6 trong câu của mình.", "where": "class"},
   {"id": "u6-partners", "icon": "🧩", "title": "Word Partners", "desc": "Ghép đúng ít nhất 4/6 cụm từ đi kèm (collocation, giới từ) của Unit 6.", "where": "class", "deck": {"firstTry": 4}}
  ]},
  {"id": "b1-unit6-3", "date": "2026-12-31", "title": "Unit 6 (3/3): Ôn tập & bài luyện tập", "missions": [
   {"id": "u6-recall", "icon": "🧠", "title": "Tech Recall", "desc": "Nói lại nghĩa ít nhất 6/8 từ, cụm từ của Unit 6 không nhìn sách.", "where": "class"},
   {"id": "u6-practice", "icon": "🎯", "title": "Practice 60", "desc": "Bài luyện tập Unit 6 đạt 60% trở lên, nộp trước hết ngày 02/01.", "where": "hw", "auto": [{"quiz": "b1-unit6", "pct": 0.6, "by": "2027-01-02"}]}
  ]}
 ]
};
