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
 "goal": {"month": "2026-12", "base": 22, "growth": 0.1, "small": 0.75, "targets": {"2026-12": 20, "2027-01": 19, "2027-02": 20, "2027-03": 22, "2027-04": 22, "2027-05": 20, "2027-06": 22}},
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
  {"id": "b1-unit6", "date": "2026-12-30", "title": "Unit 6 (1/3): Science and technology – từ mới", "missions": [
   {"id": "u6-words", "icon": "🔬", "title": "Tech Words", "desc": "Nói đúng nghĩa ít nhất 6/8 từ mới về khoa học, công nghệ của Unit 6.", "where": "class"},
   {"id": "u6-gadget", "icon": "📱", "title": "My Gadget", "desc": "Mô tả một thiết bị em dùng hằng ngày trong 4 câu, dùng ít nhất 3 từ mới.", "where": "class"}
  ]},
  {"id": "b1-st1", "date": "2026-12-31", "title": "Super test: Units 1–6", "missions": [
   {"id": "bst-recall", "icon": "🧠", "title": "Quick Recall", "desc": "Khởi động: nói đúng nghĩa ít nhất 5/6 cụm từ của Unit 1–6.", "where": "class"},
   {"id": "bst-score", "icon": "🏆", "title": "Super 60", "desc": "Super test đạt 60% trở lên.", "where": "class", "auto": [{"quiz": "b1-st1-test", "pct": 0.6, "by": "2026-12-31"}]},
   {"id": "bst-fix", "icon": "🔍", "title": "Error Hunter", "desc": "Tự tìm và sửa ít nhất 3 câu sai trong Super test.", "where": "class"}
  ]},
  {"id": "b1-unit6-2", "date": "2027-01-05", "title": "Unit 6 (2/3): Phrasal verbs & collocations", "missions": [
   {"id": "u6-pv", "icon": "👀", "title": "Phrasal Check", "desc": "Chọn đúng ngay lần đầu ít nhất 4/6 câu phrasal verb trên slide.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "u6-phrasal", "icon": "🔧", "title": "Phrasal Power", "desc": "Dùng đúng ít nhất 3 phrasal verb của Unit 6 trong câu của mình.", "where": "class"},
   {"id": "u6-partners", "icon": "🧩", "title": "Word Partners", "desc": "Ghép đúng ít nhất 4/6 cụm từ đi kèm (collocation, giới từ) của Unit 6.", "where": "class", "deck": {"firstTry": 4}}
  ]},
  {"id": "b1-unit6-3", "date": "2027-01-07", "title": "Unit 6 (3/3): Ôn tập & bài luyện tập", "missions": [
   {"id": "u6-recall", "icon": "🧠", "title": "Tech Recall", "desc": "Nói lại nghĩa ít nhất 6/8 từ, cụm từ của Unit 6 không nhìn sách.", "where": "class"},
   {"id": "u6-practice", "icon": "🎯", "title": "Practice 60", "desc": "Bài luyện tập Unit 6 đạt 60% trở lên, nộp trước hết ngày 12/01.", "where": "hw", "auto": [{"quiz": "b1-unit6", "pct": 0.6, "by": "2027-01-12"}]}
  ]},
  {"id": "b1-review3", "date": "2027-01-12", "title": "Review 3: Units 5 & 6", "missions": [
   {"id": "r3-recall", "icon": "🧠", "title": "Quick Recall", "desc": "Khởi động: nói đúng nghĩa ít nhất 5/6 cụm từ của Unit 5 và 6.", "where": "class"},
   {"id": "r3-score", "icon": "📝", "title": "Review 60", "desc": "Bài Review 3 đạt 60% trở lên.", "where": "class", "auto": [{"quiz": "review3", "pct": 0.6, "by": "2027-01-12"}]},
   {"id": "r3-errors", "icon": "🔍", "title": "Error Hunter", "desc": "Tự tìm và sửa ít nhất 3 lỗi sai trong bài Review 3.", "where": "class"}
  ]},
  {"id": "b1-unit7", "date": "2027-01-14", "title": "Unit 7 (1/3): Articles, countable & uncountable nouns", "missions": [
   {"id": "u7-articles", "icon": "🔤", "title": "A, An, The", "desc": "Chọn đúng mạo từ ngay lần đầu ít nhất 4/6 câu trên slide.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "u7-count", "icon": "🔢", "title": "Count or Not", "desc": "Chọn đúng ngay lần đầu ít nhất 4/6 câu danh từ đếm được, không đếm được.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "u7-fridge", "icon": "🧊", "title": "My Fridge", "desc": "Viết 4–5 câu về tủ lạnh nhà em, dùng đúng a/an/the/some/any (30 từ trở lên).", "where": "class", "deck": {"words": 30}}
  ]},
  {"id": "b1-unit7-2", "date": "2027-01-19", "title": "Unit 7 (2/3): Quantifiers", "missions": [
   {"id": "u7-quant", "icon": "⚖️", "title": "How Much, How Many", "desc": "Chọn đúng từ chỉ số lượng ngay lần đầu ít nhất 4/6 câu.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "u7-fix", "icon": "👥", "title": "Each & Another", "desc": "Chọn đúng cả 2 câu each / another ngay lần đầu.", "where": "class", "deck": {"firstTry": 2}},
   {"id": "u7-shop", "icon": "🛒", "title": "Shopping List", "desc": "Viết danh sách đi chợ 4 câu, dùng ít nhất 4 từ chỉ số lượng khác nhau (30 từ trở lên).", "where": "class", "deck": {"words": 30}}
  ]},
  {"id": "b1-unit7-3", "date": "2027-01-21", "title": "Unit 7 (3/3): Ôn tập & bài luyện tập", "missions": [
   {"id": "u7-recall", "icon": "🧠", "title": "Grammar Recall", "desc": "Nói đúng cách dùng ít nhất 5/6 thẻ của Unit 7.", "where": "class"},
   {"id": "u7-mixed", "icon": "🔀", "title": "Mixed Master", "desc": "Chọn đúng ngay lần đầu ít nhất 4/6 câu tổng hợp Unit 7.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "u7-practice", "icon": "🎯", "title": "Practice 60", "desc": "Bài luyện tập Unit 7 đạt 60% trở lên, nộp trước hết ngày 26/01.", "where": "hw", "auto": [{"quiz": "b1-unit7", "pct": 0.6, "by": "2027-01-26"}]}
  ]},
  {"id": "b1-unit8", "date": "2027-01-26", "title": "Unit 8 (1/3): The media – từ mới", "missions": [
   {"id": "u8-words", "icon": "📰", "title": "Media Words", "desc": "Chọn đúng từ ngay lần đầu ít nhất 4/6 câu trên slide.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "u8-check", "icon": "✅", "title": "Word Check", "desc": "Nói đúng nghĩa ít nhất 5/6 từ mới không nhìn slide.", "where": "class"},
   {"id": "u8-news", "icon": "🗞️", "title": "News Reporter", "desc": "Viết một bản tin ngắn (headline + 3 câu), dùng ít nhất 3 từ mới (30 từ trở lên).", "where": "class", "deck": {"words": 30}}
  ]},
  {"id": "b1-unit8-2", "date": "2027-01-28", "title": "Unit 8 (2/3): Phrasal verbs & collocations", "missions": [
   {"id": "u8-pv", "icon": "🔧", "title": "Phrasal Check", "desc": "Chọn đúng phrasal verb ngay lần đầu ít nhất 4/6 câu.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "u8-partners", "icon": "🧩", "title": "Word Partners", "desc": "Chọn đúng ngay lần đầu ít nhất 4/6 câu collocation, giới từ.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "u8-spot", "icon": "🔍", "title": "Spot the Mistake", "desc": "Tự tìm đúng cả 4 lỗi trên slide trước khi bấm hiện đáp án.", "where": "class"}
  ]},
  {"id": "b1-unit8-3", "date": "2027-02-02", "title": "Unit 8 (3/3): Word formation & bài luyện tập", "missions": [
   {"id": "u8-recall", "icon": "🧠", "title": "Media Recall", "desc": "Nói đúng nghĩa ít nhất 5/6 cụm từ của Unit 8.", "where": "class"},
   {"id": "u8-form", "icon": "🔠", "title": "Word Builder", "desc": "Chọn đúng dạng từ ngay lần đầu ít nhất 4/6 câu.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "u8-practice", "icon": "🎯", "title": "Practice 60", "desc": "Bài luyện tập Unit 8 đạt 60% trở lên, nộp trước hết ngày 04/02.", "where": "hw", "auto": [{"quiz": "b1-unit8", "pct": 0.6, "by": "2027-02-04"}]}
  ]},
  {"id": "b1-review4", "date": "2027-02-04", "title": "Review 4: Units 7 & 8", "missions": [
   {"id": "r4-recall", "icon": "🧠", "title": "Quick Recall", "desc": "Khởi động: nói đúng nghĩa ít nhất 5/6 cụm từ của Unit 7 và 8.", "where": "class"},
   {"id": "r4-score", "icon": "📝", "title": "Review 60", "desc": "Bài Review 4 đạt 60% trở lên.", "where": "class", "auto": [{"quiz": "review4", "pct": 0.6, "by": "2027-02-04"}]},
   {"id": "r4-errors", "icon": "🔍", "title": "Error Hunter", "desc": "Tự tìm và sửa ít nhất 3 lỗi sai trong bài Review 4.", "where": "class"}
  ]},
  {"id": "b1-unit9", "date": "2027-02-09", "title": "Unit 9 (1/3): Zero, first & second conditionals", "missions": [
   {"id": "u9-real", "icon": "✅", "title": "Real Conditions", "desc": "Loại 0 và 1: chọn đúng ngay lần đầu ít nhất 4/6 câu.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "u9-unreal", "icon": "💭", "title": "Dream Big", "desc": "Loại 2: chọn đúng ngay lần đầu ít nhất 4/6 câu.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "u9-ifwrite", "icon": "✍️", "title": "If I Could…", "desc": "Viết 4 câu điều kiện loại 2 về bản thân (30 từ trở lên).", "where": "class", "deck": {"words": 30}}
  ]},
  {"id": "b1-unit9-2", "date": "2027-02-11", "title": "Unit 9 (2/3): Third conditional, unless, in case", "missions": [
   {"id": "u9-third", "icon": "⏪", "title": "Back in Time", "desc": "Loại 3: chọn đúng ngay lần đầu ít nhất 4/6 câu.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "u9-link", "icon": "🔗", "title": "Linker Master", "desc": "unless, in case, as long as, provided: chọn đúng ngay lần đầu ít nhất 4/6 câu.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "u9-spot", "icon": "🔍", "title": "Mistake Finder", "desc": "Tự tìm đúng ít nhất 3/4 lỗi trên slide trước khi bấm hiện đáp án.", "where": "class"}
  ]},
  {"id": "b1-unit9-3", "date": "2027-02-16", "title": "Unit 9 (3/3): Ôn tập & bài luyện tập", "missions": [
   {"id": "u9-recall", "icon": "🧠", "title": "Grammar Recall", "desc": "Nói đúng cấu trúc ít nhất 5/6 thẻ của Unit 9.", "where": "class"},
   {"id": "u9-mixed", "icon": "🔀", "title": "Mixed Master", "desc": "Chọn đúng ngay lần đầu ít nhất 4/6 câu tổng hợp Unit 9.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "u9-practice", "icon": "🎯", "title": "Practice 60", "desc": "Bài luyện tập Unit 9 đạt 60% trở lên, nộp trước hết ngày 18/02.", "where": "hw", "auto": [{"quiz": "b1-unit9", "pct": 0.6, "by": "2027-02-18"}]}
  ]},
  {"id": "b1-unit10", "date": "2027-02-18", "title": "Unit 10 (1/3): People and society – từ mới", "missions": [
   {"id": "u10-words", "icon": "👥", "title": "Society Words", "desc": "Chọn đúng từ ngay lần đầu ít nhất 4/6 câu trên slide.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "u10-check", "icon": "✅", "title": "Word Check", "desc": "Nói đúng nghĩa ít nhất 5/6 từ mới không nhìn slide.", "where": "class"},
   {"id": "u10-hood", "icon": "🏘️", "title": "My Neighbourhood", "desc": "Viết 4–5 câu về khu phố, dùng ít nhất 3 từ mới (30 từ trở lên).", "where": "class", "deck": {"words": 30}}
  ]},
  {"id": "b1-unit10-2", "date": "2027-02-23", "title": "Unit 10 (2/3): Phrasal verbs & collocations", "missions": [
   {"id": "u10-pv", "icon": "🔧", "title": "Phrasal Check", "desc": "Chọn đúng phrasal verb ngay lần đầu ít nhất 4/6 câu.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "u10-partners", "icon": "🧩", "title": "Word Partners", "desc": "Chọn đúng ngay lần đầu ít nhất 4/6 câu collocation, giới từ.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "u10-spot", "icon": "🔍", "title": "Spot the Mistake", "desc": "Tự tìm đúng cả 4 lỗi trên slide trước khi bấm hiện đáp án.", "where": "class"}
  ]},
  {"id": "b1-unit10-3", "date": "2027-02-25", "title": "Unit 10 (3/3): Word formation & bài luyện tập", "missions": [
   {"id": "u10-recall", "icon": "🧠", "title": "Society Recall", "desc": "Nói đúng nghĩa ít nhất 5/6 cụm từ của Unit 10.", "where": "class"},
   {"id": "u10-form", "icon": "🧱", "title": "Word Builder", "desc": "Chọn đúng dạng từ ngay lần đầu ít nhất 4/6 câu.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "u10-practice", "icon": "🎯", "title": "Practice 60", "desc": "Bài luyện tập Unit 10 đạt 60% trở lên, nộp trước hết ngày 02/03.", "where": "hw", "auto": [{"quiz": "b1-unit10", "pct": 0.6, "by": "2027-03-02"}]}
  ]},
  {"id": "b1-review5", "date": "2027-03-02", "title": "Review 5: Units 9 & 10", "missions": [
   {"id": "r5-recall", "icon": "🧠", "title": "Quick Recall", "desc": "Khởi động: nói đúng ít nhất 5/6 thẻ của Unit 9 và 10.", "where": "class"},
   {"id": "r5-score", "icon": "📝", "title": "Review 60", "desc": "Bài Review 5 đạt 60% trở lên.", "where": "class", "auto": [{"quiz": "review5", "pct": 0.6, "by": "2027-03-02"}]},
   {"id": "r5-errors", "icon": "🔍", "title": "Error Hunter", "desc": "Tự tìm và sửa ít nhất 3 lỗi sai trong bài Review 5.", "where": "class"}
  ]},
  {"id": "b1-unit11", "date": "2027-03-04", "title": "Unit 11 (1/3): Comparatives & superlatives", "missions": [
   {"id": "u11-form", "icon": "📏", "title": "Form Master", "desc": "So sánh hơn, so sánh nhất: chọn đúng ngay lần đầu ít nhất 4/6 câu.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "u11-more", "icon": "⚖️", "title": "Compare More", "desc": "as … as, much, the more…: chọn đúng ngay lần đầu ít nhất 4/6 câu.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "u11-cities", "icon": "🏙️", "title": "City vs City", "desc": "Viết 4–5 câu so sánh hai thành phố (30 từ trở lên).", "where": "class", "deck": {"words": 30}}
  ]},
  {"id": "b1-unit11-2", "date": "2027-03-09", "title": "Unit 11 (2/3): so, such, too, enough", "missions": [
   {"id": "u11-so", "icon": "☕", "title": "So or Such", "desc": "Chọn đúng so / such ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "u11-too", "icon": "🧳", "title": "Too or Enough", "desc": "Chọn đúng too / enough ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "u11-spot", "icon": "🔍", "title": "Mistake Finder", "desc": "Tự tìm đúng ít nhất 3/4 lỗi trên slide trước khi bấm hiện đáp án.", "where": "class"}
  ]},
  {"id": "b1-unit11-3", "date": "2027-03-11", "title": "Unit 11 (3/3): Ôn tập & bài luyện tập", "missions": [
   {"id": "u11-recall", "icon": "🧠", "title": "Grammar Recall", "desc": "Nói đúng cấu trúc ít nhất 5/6 thẻ của Unit 11.", "where": "class"},
   {"id": "u11-mixed", "icon": "🔀", "title": "Mixed Master", "desc": "Chọn đúng ngay lần đầu ít nhất 4/6 câu tổng hợp Unit 11.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "u11-practice", "icon": "🎯", "title": "Practice 60", "desc": "Bài luyện tập Unit 11 đạt 60% trở lên, nộp trước hết ngày 16/03.", "where": "hw", "auto": [{"quiz": "b1-unit11", "pct": 0.6, "by": "2027-03-16"}]}
  ]},
  {"id": "b1-unit12", "date": "2027-03-16", "title": "Unit 12 (1/3): The law and crime – từ mới", "missions": [
   {"id": "u12-words", "icon": "🦹", "title": "Crime Words", "desc": "Chọn đúng từ ngay lần đầu ít nhất 4/6 câu trên slide.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "u12-check", "icon": "✅", "title": "Word Check", "desc": "Nói đúng nghĩa ít nhất 5/6 từ mới không nhìn slide.", "where": "class"},
   {"id": "u12-news", "icon": "📰", "title": "Crime Reporter", "desc": "Viết bản tin ngắn về một vụ trộm, dùng ít nhất 3 từ mới (30 từ trở lên).", "where": "class", "deck": {"words": 30}}
  ]},
  {"id": "b1-unit12-2", "date": "2027-03-18", "title": "Unit 12 (2/3): Phrasal verbs & collocations", "missions": [
   {"id": "u12-pv", "icon": "🔧", "title": "Phrasal Check", "desc": "Chọn đúng phrasal verb ngay lần đầu ít nhất 4/6 câu.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "u12-partners", "icon": "🧩", "title": "Word Partners", "desc": "Chọn đúng ngay lần đầu ít nhất 4/6 câu collocation, giới từ.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "u12-spot", "icon": "🔍", "title": "Spot the Mistake", "desc": "Tự tìm đúng cả 4 lỗi trên slide trước khi bấm hiện đáp án.", "where": "class"}
  ]},
  {"id": "b1-unit12-3", "date": "2027-03-23", "title": "Unit 12 (3/3): Word formation & bài luyện tập", "missions": [
   {"id": "u12-recall", "icon": "🧠", "title": "Law Recall", "desc": "Nói đúng nghĩa ít nhất 5/6 cụm từ của Unit 12.", "where": "class"},
   {"id": "u12-form", "icon": "🧱", "title": "Word Builder", "desc": "Chọn đúng dạng từ ngay lần đầu ít nhất 4/6 câu.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "u12-practice", "icon": "🎯", "title": "Practice 60", "desc": "Bài luyện tập Unit 12 đạt 60% trở lên, nộp trước hết ngày 25/03.", "where": "hw", "auto": [{"quiz": "b1-unit12", "pct": 0.6, "by": "2027-03-25"}]}
  ]},
  {"id": "b1-review6", "date": "2027-03-25", "title": "Review 6: Units 11 & 12", "missions": [
   {"id": "r6-recall", "icon": "🧠", "title": "Quick Recall", "desc": "Khởi động: nói đúng ít nhất 5/6 thẻ của Unit 11 và 12.", "where": "class"},
   {"id": "r6-score", "icon": "📝", "title": "Review 60", "desc": "Bài Review 6 đạt 60% trở lên.", "where": "class", "auto": [{"quiz": "review6", "pct": 0.6, "by": "2027-03-25"}]},
   {"id": "r6-errors", "icon": "🔍", "title": "Error Hunter", "desc": "Tự tìm và sửa ít nhất 3 lỗi sai trong bài Review 6.", "where": "class"}
  ]},
  {"id": "b1-unit13", "date": "2027-03-30", "title": "Unit 13 (1/3): Ability, permission & advice", "missions": [
   {"id": "u13-ability", "icon": "💪", "title": "Can Do", "desc": "can, could, be able to: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "u13-advice", "icon": "💡", "title": "Good Advice", "desc": "Xin phép, lời khuyên: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "u13-tips", "icon": "✍️", "title": "Advice Column", "desc": "Viết 4–5 lời khuyên cho một người bạn (30 từ trở lên).", "where": "class", "deck": {"words": 30}}
  ]},
  {"id": "b1-unit13-2", "date": "2027-04-01", "title": "Unit 13 (2/3): Obligation & deduction", "missions": [
   {"id": "u13-rules", "icon": "⚠️", "title": "Rule Keeper", "desc": "must, have to, mustn't, don't have to: chọn đúng ngay lần đầu ít nhất 4/6 câu.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "u13-guess", "icon": "🕵️", "title": "Detective", "desc": "Suy đoán must, might, can't: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "u13-why", "icon": "🗣️", "title": "My Rules", "desc": "Nói 3 luật ở nhà hoặc ở trường, dùng must, have to, mustn't, don't have to đúng nghĩa.", "where": "class"}
  ]},
  {"id": "b1-unit13-3", "date": "2027-04-06", "title": "Unit 13 (3/3): Should have & bài luyện tập", "missions": [
   {"id": "u13-recall", "icon": "🧠", "title": "Modal Recall", "desc": "Nói đúng nghĩa ít nhất 5/6 thẻ của Unit 13.", "where": "class"},
   {"id": "u13-mixed", "icon": "🔀", "title": "Mixed Master", "desc": "Chọn đúng ngay lần đầu ít nhất 4/6 câu tổng hợp Unit 13.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "u13-practice", "icon": "🎯", "title": "Practice 60", "desc": "Bài luyện tập Unit 13 đạt 60% trở lên, nộp trước hết ngày 08/04.", "where": "hw", "auto": [{"quiz": "b1-unit13", "pct": 0.6, "by": "2027-04-08"}]}
  ]},
  {"id": "b1-unit14", "date": "2027-04-08", "title": "Unit 14 (1/3): Health and fitness – từ mới", "missions": [
   {"id": "u14-words", "icon": "🩺", "title": "Health Words", "desc": "Chọn đúng từ ngay lần đầu ít nhất 4/6 câu trên slide.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "u14-check", "icon": "✅", "title": "Word Check", "desc": "Nói đúng nghĩa ít nhất 5/6 từ mới không nhìn slide.", "where": "class"},
   {"id": "u14-role", "icon": "🗣️", "title": "Doctor Doctor", "desc": "Đóng vai bác sĩ – bệnh nhân, dùng ít nhất 4 từ mới.", "where": "class"}
  ]},
  {"id": "b1-unit14-2", "date": "2027-04-13", "title": "Unit 14 (2/3): Phrasal verbs & collocations", "missions": [
   {"id": "u14-pv", "icon": "🔧", "title": "Phrasal Check", "desc": "Chọn đúng phrasal verb ngay lần đầu ít nhất 4/6 câu.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "u14-partners", "icon": "🧩", "title": "Word Partners", "desc": "Chọn đúng ngay lần đầu ít nhất 4/6 câu collocation, giới từ.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "u14-spot", "icon": "🔍", "title": "Spot the Mistake", "desc": "Tự nhận ra đúng cả 4 câu (3 câu sai, 1 câu đúng) trước khi bấm hiện đáp án.", "where": "class"}
  ]},
  {"id": "b1-unit14-3", "date": "2027-04-15", "title": "Unit 14 (3/3): Word formation & bài luyện tập", "missions": [
   {"id": "u14-recall", "icon": "🧠", "title": "Health Recall", "desc": "Nói đúng nghĩa ít nhất 5/6 cụm từ của Unit 14.", "where": "class"},
   {"id": "u14-form", "icon": "🧱", "title": "Word Builder", "desc": "Chọn đúng dạng từ ngay lần đầu ít nhất 4/6 câu.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "u14-practice", "icon": "🎯", "title": "Practice 60", "desc": "Bài luyện tập Unit 14 đạt 60% trở lên, nộp trước hết ngày 15/04.", "where": "hw", "auto": [{"quiz": "b1-unit14", "pct": 0.6, "by": "2027-04-15"}]}
  ]},
  {"id": "b1-review7", "date": "2027-04-20", "title": "Review 7: Units 13 & 14", "missions": [
   {"id": "r7-recall", "icon": "🧠", "title": "Quick Recall", "desc": "Khởi động: nói đúng ít nhất 5/6 thẻ của Unit 13 và 14.", "where": "class"},
   {"id": "r7-score", "icon": "📝", "title": "Review 60", "desc": "Bài Review 7 đạt 60% trở lên.", "where": "class", "auto": [{"quiz": "review7", "pct": 0.6, "by": "2027-04-20"}]},
   {"id": "r7-errors", "icon": "🔍", "title": "Error Hunter", "desc": "Tự tìm và sửa ít nhất 3 lỗi sai trong bài Review 7.", "where": "class"}
  ]},
  {"id": "b1-progress1", "date": "2027-04-22", "title": "Progress Test 1: Units 1–14", "missions": [
   {"id": "pt1-ready", "icon": "💡", "title": "Ready to Go", "desc": "Tự nói lại mẹo làm 5 phần trước khi làm bài.", "where": "class"},
   {"id": "pt1-score", "icon": "🏁", "title": "Halfway 60", "desc": "Progress Test 1 đạt 60% trở lên.", "where": "class", "auto": [{"quiz": "progress1", "pct": 0.6, "by": "2027-04-22"}]},
   {"id": "pt1-review", "icon": "🔍", "title": "Know Myself", "desc": "Nói được phần mạnh nhất, phần yếu nhất và sửa 3 câu sai.", "where": "class"}
  ]},
  {"id": "b1-unit15", "date": "2027-04-27", "title": "Unit 15 (1/3): The passive", "missions": [
   {"id": "u15-form", "icon": "🏭", "title": "Passive Former", "desc": "be + V3: chọn đúng ngay lần đầu ít nhất 4/6 câu.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "u15-by", "icon": "🎨", "title": "By Whom?", "desc": "Chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "u15-object", "icon": "📦", "title": "Made in…", "desc": "Viết 4–5 câu bị động về một đồ vật (30 từ trở lên).", "where": "class", "deck": {"words": 30}}
  ]},
  {"id": "b1-unit15-2", "date": "2027-04-29", "title": "Unit 15 (2/3): Active → passive & causative", "missions": [
   {"id": "u15-have", "icon": "💇", "title": "Get It Done", "desc": "have / get something done: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "u15-obj", "icon": "🎁", "title": "Object Order", "desc": "Tân ngữ trực tiếp, gián tiếp: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "u15-change", "icon": "🔁", "title": "Change It", "desc": "Tự chuyển đúng ít nhất 3/4 câu chủ động sang bị động trước khi bấm hiện đáp án.", "where": "class"}
  ]},
  {"id": "b1-unit15-3", "date": "2027-05-04", "title": "Unit 15 (3/3): Ôn tập & bài luyện tập", "missions": [
   {"id": "u15-recall", "icon": "🧠", "title": "Passive Recall", "desc": "Nói đúng cấu trúc ít nhất 5/6 thẻ của Unit 15.", "where": "class"},
   {"id": "u15-mixed", "icon": "🔀", "title": "Mixed Master", "desc": "Chọn đúng ngay lần đầu ít nhất 4/6 câu tổng hợp Unit 15.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "u15-practice", "icon": "🎯", "title": "Practice 60", "desc": "Bài luyện tập Unit 15 đạt 60% trở lên, nộp trước hết ngày 04/05.", "where": "hw", "auto": [{"quiz": "b1-unit15", "pct": 0.6, "by": "2027-05-04"}]}
  ]},
  {"id": "b1-unit16", "date": "2027-05-06", "title": "Unit 16 (1/3): Food and drink – từ mới", "missions": [
   {"id": "u16-words", "icon": "🍲", "title": "Food Words", "desc": "Chọn đúng từ ngay lần đầu ít nhất 4/6 câu trên slide.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "u16-check", "icon": "✅", "title": "Word Check", "desc": "Nói đúng nghĩa ít nhất 5/6 từ mới không nhìn slide.", "where": "class"},
   {"id": "u16-order", "icon": "🍽️", "title": "Table for One", "desc": "Đóng vai gọi món ở nhà hàng, dùng ít nhất 4 từ mới.", "where": "class"}
  ]},
  {"id": "b1-unit16-2", "date": "2027-05-11", "title": "Unit 16 (2/3): Phrasal verbs & collocations", "missions": [
   {"id": "u16-pv", "icon": "🔧", "title": "Phrasal Check", "desc": "Chọn đúng phrasal verb ngay lần đầu ít nhất 4/6 câu.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "u16-partners", "icon": "🧩", "title": "Word Partners", "desc": "Chọn đúng ngay lần đầu ít nhất 4/6 câu collocation, giới từ.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "u16-spot", "icon": "🔍", "title": "Spot the Mistake", "desc": "Tự tìm đúng ít nhất 3/4 lỗi trên slide trước khi bấm hiện đáp án.", "where": "class"}
  ]},
  {"id": "b1-unit16-3", "date": "2027-05-13", "title": "Unit 16 (3/3): Word formation & bài luyện tập", "missions": [
   {"id": "u16-recall", "icon": "🧠", "title": "Food Recall", "desc": "Nói đúng nghĩa ít nhất 5/6 cụm từ của Unit 16.", "where": "class"},
   {"id": "u16-form", "icon": "🧱", "title": "Word Builder", "desc": "Chọn đúng dạng từ ngay lần đầu ít nhất 4/6 câu.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "u16-practice", "icon": "🎯", "title": "Practice 60", "desc": "Bài luyện tập Unit 16 đạt 60% trở lên, nộp trước hết ngày 13/05.", "where": "hw", "auto": [{"quiz": "b1-unit16", "pct": 0.6, "by": "2027-05-13"}]}
  ]},
  {"id": "b1-review8", "date": "2027-05-18", "title": "Review 8: Units 15 & 16", "missions": [
   {"id": "r8-recall", "icon": "🧠", "title": "Quick Recall", "desc": "Khởi động: nói đúng ít nhất 5/6 thẻ của Unit 15 và 16.", "where": "class"},
   {"id": "r8-score", "icon": "📝", "title": "Review 60", "desc": "Bài Review 8 đạt 60% trở lên.", "where": "class", "auto": [{"quiz": "review8", "pct": 0.6, "by": "2027-05-18"}]},
   {"id": "r8-errors", "icon": "🔍", "title": "Error Hunter", "desc": "Tự tìm và sửa ít nhất 3 lỗi sai trong bài Review 8.", "where": "class"}
  ]},
  {"id": "b1-unit17", "date": "2027-05-20", "title": "Unit 17 (1/3): -ing form or infinitive", "missions": [
   {"id": "u17-ing", "icon": "🎧", "title": "-ing Expert", "desc": "Verb + -ing: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "u17-to", "icon": "🎯", "title": "To Do", "desc": "Verb + to V: chọn đúng ngay lần đầu ít nhất 4/6 câu.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "u17-me", "icon": "✍️", "title": "Likes & Plans", "desc": "Viết 4–5 câu về sở thích và kế hoạch (30 từ trở lên).", "where": "class", "deck": {"words": 30}}
  ]},
  {"id": "b1-unit17-2", "date": "2027-05-25", "title": "Unit 17 (2/3): remember, stop · prefer, would rather, had better", "missions": [
   {"id": "u17-change", "icon": "🔁", "title": "Meaning Changer", "desc": "remember / stop: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "u17-rather", "icon": "🤔", "title": "I'd Rather", "desc": "prefer, would rather, had better: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "u17-spot", "icon": "🔍", "title": "Spot the Mistake", "desc": "Tự tìm đúng ít nhất 3/4 lỗi trên slide trước khi bấm hiện đáp án.", "where": "class"}
  ]},
  {"id": "b1-unit17-3", "date": "2027-05-27", "title": "Unit 17 (3/3): Ôn tập & bài luyện tập", "missions": [
   {"id": "u17-recall", "icon": "🧠", "title": "Grammar Recall", "desc": "Nói đúng dạng đi sau ít nhất 5/6 thẻ của Unit 17.", "where": "class"},
   {"id": "u17-mixed", "icon": "🔀", "title": "Mixed Master", "desc": "Chọn đúng ngay lần đầu ít nhất 4/6 câu tổng hợp Unit 17.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "u17-practice", "icon": "🎯", "title": "Practice 60", "desc": "Bài luyện tập Unit 17 đạt 60% trở lên, nộp trước hết ngày 27/05.", "where": "hw", "auto": [{"quiz": "b1-unit17", "pct": 0.6, "by": "2027-05-27"}]}
  ]},
  {"id": "b1-unit18", "date": "2027-06-01", "title": "Unit 18 (1/3): Education and learning – từ mới", "missions": [
   {"id": "u18-words", "icon": "🎓", "title": "School Words", "desc": "Chọn đúng từ ngay lần đầu ít nhất 4/6 câu trên slide.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "u18-check", "icon": "✅", "title": "Word Check", "desc": "Nói đúng nghĩa ít nhất 5/6 từ mới không nhìn slide.", "where": "class"},
   {"id": "u18-school", "icon": "🏫", "title": "My School", "desc": "Viết 4–5 câu về trường và cách học, dùng ít nhất 3 từ mới (30 từ trở lên).", "where": "class", "deck": {"words": 30}}
  ]},
  {"id": "b1-unit18-2", "date": "2027-06-03", "title": "Unit 18 (2/3): Phrasal verbs & collocations", "missions": [
   {"id": "u18-pv", "icon": "🔧", "title": "Phrasal Check", "desc": "Chọn đúng phrasal verb ngay lần đầu ít nhất 4/6 câu.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "u18-partners", "icon": "🧩", "title": "Word Partners", "desc": "Chọn đúng ngay lần đầu ít nhất 4/6 câu collocation, giới từ.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "u18-spot", "icon": "🔍", "title": "Spot the Mistake", "desc": "Tự tìm đúng ít nhất 3/4 lỗi trên slide trước khi bấm hiện đáp án.", "where": "class"}
  ]},
  {"id": "b1-unit18-3", "date": "2027-06-08", "title": "Unit 18 (3/3): Word formation & bài luyện tập", "missions": [
   {"id": "u18-recall", "icon": "🧠", "title": "School Recall", "desc": "Nói đúng nghĩa ít nhất 5/6 cụm từ của Unit 18.", "where": "class"},
   {"id": "u18-form", "icon": "🧱", "title": "Word Builder", "desc": "Chọn đúng dạng từ ngay lần đầu ít nhất 4/6 câu.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "u18-practice", "icon": "🎯", "title": "Practice 60", "desc": "Bài luyện tập Unit 18 đạt 60% trở lên, nộp trước hết ngày 08/06.", "where": "hw", "auto": [{"quiz": "b1-unit18", "pct": 0.6, "by": "2027-06-08"}]}
  ]},
  {"id": "b1-review9", "date": "2027-06-10", "title": "Review 9: Units 17 & 18", "missions": [
   {"id": "r9-recall", "icon": "🧠", "title": "Quick Recall", "desc": "Khởi động: nói đúng ít nhất 5/6 thẻ của Unit 17 và 18.", "where": "class"},
   {"id": "r9-score", "icon": "📝", "title": "Review 60", "desc": "Bài Review 9 đạt 60% trở lên.", "where": "class", "auto": [{"quiz": "review9", "pct": 0.6, "by": "2027-06-10"}]},
   {"id": "r9-errors", "icon": "🔍", "title": "Error Hunter", "desc": "Tự tìm và sửa ít nhất 3 lỗi sai trong bài Review 9.", "where": "class"}
  ]},
  {"id": "b1-unit19", "date": "2027-06-15", "title": "Unit 19 (1/3): Wh- questions & subject questions", "missions": [
   {"id": "u19-wh", "icon": "❓", "title": "Wh- Expert", "desc": "Wh- questions: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "u19-subj", "icon": "🎯", "title": "Who Did It?", "desc": "Câu hỏi về chủ ngữ: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "u19-ask", "icon": "🎤", "title": "Interviewer", "desc": "Viết 5 câu hỏi phỏng vấn giáo viên (25 từ trở lên) rồi hỏi thật.", "where": "class", "deck": {"words": 25}}
  ]},
  {"id": "b1-unit19-2", "date": "2027-06-17", "title": "Unit 19 (2/3): Question tags & indirect questions", "missions": [
   {"id": "u19-tags", "icon": "💬", "title": "Tag Master", "desc": "Question tags: chọn đúng ngay lần đầu ít nhất 4/6 câu.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "u19-indirect", "icon": "🙏", "title": "Polite Asker", "desc": "Câu hỏi gián tiếp: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "u19-spot", "icon": "🔍", "title": "Spot the Mistake", "desc": "Tự tìm đúng ít nhất 3/4 lỗi trên slide trước khi bấm hiện đáp án.", "where": "class"}
  ]},
  {"id": "b1-unit19-3", "date": "2027-06-22", "title": "Unit 19 (3/3): Ôn tập & bài luyện tập", "missions": [
   {"id": "u19-recall", "icon": "🧠", "title": "Question Recall", "desc": "Nói đúng ít nhất 5/6 thẻ của Unit 19.", "where": "class"},
   {"id": "u19-mixed", "icon": "🔀", "title": "Mixed Master", "desc": "Chọn đúng ngay lần đầu ít nhất 4/6 câu tổng hợp Unit 19.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "u19-practice", "icon": "🎯", "title": "Practice 60", "desc": "Bài luyện tập Unit 19 đạt 60% trở lên, nộp trước hết ngày 22/06.", "where": "hw", "auto": [{"quiz": "b1-unit19", "pct": 0.6, "by": "2027-06-22"}]}
  ]},
  {"id": "b1-unit20", "date": "2027-06-24", "title": "Unit 20 (1/3): Weather and the environment – từ mới", "missions": [
   {"id": "u20-words", "icon": "🌍", "title": "Planet Words", "desc": "Chọn đúng từ ngay lần đầu ít nhất 4/6 câu trên slide.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "u20-check", "icon": "✅", "title": "Word Check", "desc": "Nói đúng nghĩa ít nhất 5/6 từ mới không nhìn slide.", "where": "class"},
   {"id": "u20-planet", "icon": "🌳", "title": "Our Planet", "desc": "Viết 4–5 câu về một vấn đề môi trường, dùng ít nhất 3 từ mới (30 từ trở lên).", "where": "class", "deck": {"words": 30}}
  ]},
  {"id": "b1-unit20-2", "date": "2027-06-29", "title": "Unit 20 (2/3): Phrasal verbs & collocations", "missions": [
   {"id": "u20-pv", "icon": "🔧", "title": "Phrasal Check", "desc": "Chọn đúng phrasal verb ngay lần đầu ít nhất 4/6 câu.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "u20-partners", "icon": "🧩", "title": "Word Partners", "desc": "Chọn đúng ngay lần đầu ít nhất 4/6 câu collocation, giới từ.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "u20-spot", "icon": "🔍", "title": "Spot the Mistake", "desc": "Tự tìm đúng ít nhất 3/4 lỗi trên slide trước khi bấm hiện đáp án.", "where": "class"}
  ]},
  {"id": "b1-unit20-3", "date": "2027-07-01", "title": "Unit 20 (3/3): Word formation & bài luyện tập", "missions": [
   {"id": "u20-recall", "icon": "🧠", "title": "Planet Recall", "desc": "Nói đúng nghĩa ít nhất 5/6 cụm từ của Unit 20.", "where": "class"},
   {"id": "u20-form", "icon": "🧱", "title": "Word Builder", "desc": "Chọn đúng dạng từ ngay lần đầu ít nhất 4/6 câu.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "u20-practice", "icon": "🎯", "title": "Practice 60", "desc": "Bài luyện tập Unit 20 đạt 60% trở lên, nộp trước hết ngày 01/07.", "where": "hw", "auto": [{"quiz": "b1-unit20", "pct": 0.6, "by": "2027-07-01"}]}
  ]}
 ]
};
