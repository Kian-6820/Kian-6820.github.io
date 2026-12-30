// ===== MISSION CỦA TAN (cú pháp JSON) =====
// Định nghĩa mission theo buổi học. Tiến độ (mission nào đã xong) KHÔNG sửa ở đây: nó nằm trong data/missions-progress.json,
// do Apps Script tự ghi khi giáo viên bấm hoàn thành (trong slide hoặc trang missions.html) hoặc khi bài nộp đạt yêu cầu.
//
// goal: hai mốc quà mỗi tháng. Big Gift = mốc tháng: base = số mission cần trong tháng đầu (month), mỗi tháng sau tăng
//   growth (0.1 = +10%), làm tròn lên; muốn đặt tay cho một tháng: thêm vào "targets", ví dụ "2027-02": 36.
//   Small Gift = small × mốc tháng, làm tròn lên (0.75 → tháng 12: 23 / 30).
// sessions: mỗi buổi 3–5 mission. Mission có:
//   id (duy nhất, chữ thường-số-gạch), icon, title (tên tiếng Anh ngắn), desc (yêu cầu, tiếng Việt),
//   where: "class" (trên lớp) | "hw" (bài về nhà) | "bonus" (khác),
//   auto (không bắt buộc): tự hoàn thành khi bài nộp đạt yêu cầu. Danh sách điều kiện, phải đạt TẤT CẢ:
//     [{"quiz": "<mã bài>", "pct": 0.8, "by": "YYYY-MM-DD"}]  = bài <mã> đạt ≥ 80% và nộp trước hết ngày "by".
//   deck (không bắt buộc): slide tự hoàn thành mission khi đạt, {"firstTry": 3} = chọn đúng ngay lần đầu ≥ 3 câu,
//     {"words": 20} = ô viết đạt ≥ 20 từ. Mission không có auto/deck thì giáo viên bấm tay.
// Sau khi sửa: tăng version trong config.js.
window.MISSIONS = {
 "sid": "tan",
 "name": "Tan",
 "goal": {"month": "2026-12", "base": 30, "growth": 0.1, "small": 0.75, "targets": {"2027-01": 32, "2027-02": 31, "2027-03": 32, "2027-04": 36, "2027-05": 32, "2027-06": 33}},
 "sessions": [
  {"id": "tan-20261201", "date": "2026-12-01", "title": "Buổi 1: Đầu vào – Flyers Reading & Writing", "missions": [
   {"id": "d1-start", "icon": "🚀", "title": "Brave Start", "desc": "Làm và nộp bài kiểm tra đầu vào Flyers Reading & Writing.", "where": "class"},
   {"id": "d1-words", "icon": "📚", "title": "Word Power", "desc": "Part 1 – từ vựng: đúng 7/10 trở lên.", "where": "class"},
   {"id": "d1-part3", "icon": "🎯", "title": "Perfect Part 3", "desc": "Part 3 – điền từ có sẵn: đúng cả 6/6.", "where": "class"}
  ]},
  {"id": "tan-w1b1", "date": "2026-12-03", "title": "Buổi 2: Words & short answers", "missions": [
   {"id": "w1b1-warmup", "icon": "🧠", "title": "Word Detective", "desc": "Khởi động: nói đúng ít nhất 5/6 từ trên thẻ trước khi lật.", "where": "class"},
   {"id": "w1b1-quiz", "icon": "👀", "title": "Sharp Eyes", "desc": "Which one?: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w1b1-story", "icon": "✍️", "title": "Story Maker", "desc": "Kể về 3 bức tranh dã ngoại, đủ 20 từ trở lên.", "where": "class", "deck": {"words": 20}},
   {"id": "w1b1-exit", "icon": "🎟️", "title": "Exit Ticket", "desc": "Kiểm tra cuối giờ đạt 8/10 trở lên.", "where": "class", "auto": [{"quiz": "tan-w1b1-lop", "pct": 0.8, "by": "2026-12-03"}]},
   {"id": "w1b1-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 1 và Bài 2 đều đạt 80% trở lên, nộp đúng hạn (05/12 và 07/12).", "where": "hw", "auto": [{"quiz": "tan-hw1", "pct": 0.8, "by": "2026-12-05"}, {"quiz": "tan-hw2", "pct": 0.8, "by": "2026-12-07"}]}
  ]},
  {"id": "tan-w1b2", "date": "2026-12-08", "title": "Buổi 3: Small words (Part 6)", "missions": [
   {"id": "w1b2-memory", "icon": "🧠", "title": "Memory Master", "desc": "Ôn nhanh: nói đúng nghĩa cả 6 từ của Buổi 2.", "where": "class"},
   {"id": "w1b2-why", "icon": "💡", "title": "Tell Me Why", "desc": "Part 6: tự giải thích vì sao chọn từ đó, ít nhất 3 câu.", "where": "class"},
   {"id": "w1b2-practice", "icon": "🧩", "title": "Never Blank", "desc": "Luyện Part 6 tại lớp: không bỏ trống, đúng 7/10 trở lên.", "where": "class", "auto": [{"quiz": "tan-w1b2-lop", "pct": 0.7, "by": "2026-12-08"}]},
   {"id": "w1b2-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 3 đạt 70% trở lên, nộp đúng hạn (10/12).", "where": "hw", "auto": [{"quiz": "tan-hw3", "pct": 0.7, "by": "2026-12-10"}]}
  ]},
  {"id": "tan-w3b2", "date": "2026-12-10", "title": "Review 1: Mini test (Parts 1, 2, 6)", "missions": [
   {"id": "w3b2-recall", "icon": "🧠", "title": "Super Recall", "desc": "Ôn Buổi 2 và 3: nói đúng ít nhất 5/6 từ trước khi lật thẻ.", "where": "class"},
   {"id": "w3b2-strategy", "icon": "💡", "title": "Strategy Star", "desc": "Tự nói lại mẹo làm Part 1, 2 và 6 trước khi làm bài.", "where": "class"},
   {"id": "w3b2-test", "icon": "📝", "title": "Mini Test 70", "desc": "Mini test Parts 1, 2, 6 đạt 70% trở lên (11/15).", "where": "class", "auto": [{"quiz": "tan-w3b2-lop", "pct": 0.7, "by": "2026-12-10"}]},
   {"id": "w3b2-fix", "icon": "🔍", "title": "Error Hunter", "desc": "Sau bài test: tự tìm và sửa ít nhất 3 câu sai (hoặc giải thích 3 câu đúng).", "where": "class"},
   {"id": "w3b2-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 7 đạt 70% trở lên, nộp đúng hạn (15/12).", "where": "hw", "auto": [{"quiz": "tan-hw7", "pct": 0.7, "by": "2026-12-15"}]}
  ]},
  {"id": "tan-w2b1", "date": "2026-12-15", "title": "Buổi 4: Jobs & health (Part 1, 2)", "missions": [
   {"id": "w2b1-match", "icon": "👀", "title": "Job Matcher", "desc": "Who works here?: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w3b1-define", "icon": "👀", "title": "Definition Detective", "desc": "Part 1 – sức khoẻ: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w3b1-doctor", "icon": "🩺", "title": "Doctor Doctor", "desc": "Đóng vai bác sĩ – bệnh nhân: hỏi và trả lời đủ 4 lượt, không nhìn câu mẫu.", "where": "class"},
   {"id": "w2b1-exit", "icon": "🎟️", "title": "Exit Ticket: Jobs", "desc": "Kiểm tra cuối giờ phần Jobs đạt 8/10 trở lên.", "where": "class", "auto": [{"quiz": "tan-w2b1-lop", "pct": 0.8, "by": "2026-12-15"}]},
   {"id": "w3b1-exit", "icon": "🎟️", "title": "Exit Ticket: Health", "desc": "Kiểm tra cuối giờ phần Health đạt 8/10 trở lên.", "where": "class", "auto": [{"quiz": "tan-w3b1-lop", "pct": 0.8, "by": "2026-12-15"}]},
   {"id": "w2b1-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 4 và Bài 6 đều đạt 70% trở lên, nộp đúng hạn (17/12 và 22/12).", "where": "hw", "auto": [{"quiz": "tan-hw4", "pct": 0.7, "by": "2026-12-17"}, {"quiz": "tan-hw6", "pct": 0.7, "by": "2026-12-22"}]}
  ]},
  {"id": "tan-w2b2", "date": "2026-12-17", "title": "Buổi 5: Weather & seasons (Part 6, 7)", "missions": [
   {"id": "w2b2-warmup", "icon": "🧠", "title": "Job Recall", "desc": "Khởi động: nói đúng ít nhất 5/6 nghề của Buổi 4.", "where": "class"},
   {"id": "w2b2-gap", "icon": "🧩", "title": "Gap Master", "desc": "Fill the gap: chọn đúng ngay lần đầu ít nhất 4/5 câu.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "w2b2-story", "icon": "✍️", "title": "Weather Story", "desc": "Kể chuyện 3 bức tranh ngày tuyết rơi, đủ 20 từ trở lên.", "where": "class", "deck": {"words": 20}},
   {"id": "w2b2-exit", "icon": "🎟️", "title": "Exit Ticket", "desc": "Kiểm tra cuối giờ đạt 8/10 trở lên.", "where": "class", "auto": [{"quiz": "tan-w2b2-lop", "pct": 0.8, "by": "2026-12-17"}]},
   {"id": "w2b2-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 5 đạt 70% trở lên, nộp đúng hạn (22/12).", "where": "hw", "auto": [{"quiz": "tan-hw5", "pct": 0.7, "by": "2026-12-22"}]}
  ]},
  {"id": "tan-w4b1", "date": "2026-12-22", "title": "Buổi 6: The world around us (Part 3, 4)", "missions": [
   {"id": "w4b1-warmup", "icon": "🧠", "title": "Health Check", "desc": "Khởi động: nói đúng ít nhất 5/6 từ sức khoẻ của Buổi 4.", "where": "class"},
   {"id": "w4b1-reader", "icon": "📖", "title": "Super Reader", "desc": "Part 4 – The Moon: chọn đúng ngay lần đầu ít nhất 4/5 chỗ trống.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "w4b1-chat", "icon": "💬", "title": "Chat Champ", "desc": "Part 3 – nói chuyện với Anna: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w4b1-exit", "icon": "🎟️", "title": "Exit Ticket", "desc": "Kiểm tra cuối giờ đạt 8/10 trở lên.", "where": "class", "auto": [{"quiz": "tan-w4b1-lop", "pct": 0.8, "by": "2026-12-22"}]},
   {"id": "w4b1-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 8 đạt 70% trở lên, nộp đúng hạn (24/12).", "where": "hw", "auto": [{"quiz": "tan-hw8", "pct": 0.7, "by": "2026-12-24"}]}
  ]},
  {"id": "tan-w4b2", "date": "2026-12-24", "title": "Buổi 7: Food & materials (Part 5)", "missions": [
   {"id": "w4b2-warmup", "icon": "🧠", "title": "Space Recall", "desc": "Khởi động: nói đúng ít nhất 5/6 từ vũ trụ của Buổi 6.", "where": "class"},
   {"id": "w4b2-made", "icon": "👀", "title": "Made Of…", "desc": "What is it?: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w4b2-story", "icon": "📖", "title": "Story Detective", "desc": "Part 5: trả lời đúng ít nhất 4/5 câu về truyện, mỗi câu 1–4 từ.", "where": "class"},
   {"id": "w4b2-exit", "icon": "🎟️", "title": "Exit Ticket", "desc": "Kiểm tra cuối giờ đạt 8/10 trở lên.", "where": "class", "auto": [{"quiz": "tan-w4b2-lop", "pct": 0.8, "by": "2026-12-24"}]},
   {"id": "w4b2-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 9 đạt 70% trở lên, nộp đúng hạn (29/12).", "where": "hw", "auto": [{"quiz": "tan-hw9", "pct": 0.7, "by": "2026-12-29"}]}
  ]},
  {"id": "tan-w5b1", "date": "2026-12-29", "title": "Buổi 8: Future plans: going to, will (Part 6)", "missions": [
   {"id": "w5b1-warmup", "icon": "🧠", "title": "Kitchen Recall", "desc": "Khởi động: nói đúng ít nhất 5/6 từ của Buổi 7.", "where": "class"},
   {"id": "w5b1-gap", "icon": "🧩", "title": "Future Gap", "desc": "Fill the gap: chọn đúng ngay lần đầu ít nhất 4/5 câu.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "w5b1-plans", "icon": "✍️", "title": "My 2027 Plans", "desc": "Viết kế hoạch năm 2027 với going to / will, đủ 20 từ trở lên.", "where": "class", "deck": {"words": 20}},
   {"id": "w5b1-exit", "icon": "🎟️", "title": "Exit Ticket", "desc": "Kiểm tra cuối giờ đạt 8/10 trở lên.", "where": "class", "auto": [{"quiz": "tan-w5b1-lop", "pct": 0.8, "by": "2026-12-29"}]},
   {"id": "w5b1-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 10 đạt 70% trở lên, nộp đúng hạn (31/12).", "where": "hw", "auto": [{"quiz": "tan-hw10", "pct": 0.7, "by": "2026-12-31"}]}
  ]},
  {"id": "tan-st1", "date": "2027-01-01", "title": "Super test: ôn tập tháng 12 (Buổi 2–8)", "missions": [
   {"id": "st1-ready", "icon": "💡", "title": "Ready Set Go", "desc": "Tự nói lại mẹo làm cả 7 phần trước khi làm bài.", "where": "class"},
   {"id": "st1-score", "icon": "🏆", "title": "Super Star", "desc": "Super test đạt 70% trở lên (21/29).", "where": "class", "auto": [{"quiz": "tan-st1-test", "pct": 0.7, "by": "2027-01-01"}]},
   {"id": "st1-time", "icon": "⏱️", "title": "Beat the Clock", "desc": "Làm xong và nộp Super test trong 35 phút.", "where": "class"}
  ]},
  {"id": "tan-w5b2", "date": "2027-01-05", "title": "Buổi 9: School & subjects (Part 2, 7)", "missions": [
   {"id": "w5b2-warmup", "icon": "🧠", "title": "New Year Recall", "desc": "Khởi động: nói đúng ít nhất 4/5 từ của Buổi 8.", "where": "class"},
   {"id": "w5b2-match", "icon": "👀", "title": "Subject Spotter", "desc": "Which subject?: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w5b2-story", "icon": "✍️", "title": "My School Day", "desc": "Viết về một ngày ở trường, đủ 20 từ trở lên.", "where": "class", "deck": {"words": 20}},
   {"id": "w5b2-exit", "icon": "🎟️", "title": "Exit Ticket", "desc": "Kiểm tra cuối giờ đạt 8/10 trở lên.", "where": "class", "auto": [{"quiz": "tan-w5b2-lop", "pct": 0.8, "by": "2027-01-05"}]},
   {"id": "w5b2-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 11 đạt 70% trở lên, nộp đúng hạn (07/01).", "where": "hw", "auto": [{"quiz": "tan-hw11", "pct": 0.7, "by": "2027-01-07"}]}
  ]},
  {"id": "tan-w6b1", "date": "2027-01-07", "title": "Buổi 10: Sports & leisure (Part 1, 4)", "missions": [
   {"id": "w6b1-define", "icon": "👀", "title": "Sport Spotter", "desc": "Part 1 – thể thao: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w6b1-part4", "icon": "✏️", "title": "Word Chooser", "desc": "Part 4: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w6b1-sport", "icon": "✍️", "title": "My Sport", "desc": "Viết về môn thể thao em thích, đủ 20 từ trở lên.", "where": "class", "deck": {"words": 20}},
   {"id": "w6b1-exit", "icon": "🎟️", "title": "Exit Ticket", "desc": "Kiểm tra cuối giờ đạt 8/10 trở lên.", "where": "class", "auto": [{"quiz": "tan-w6b1-lop", "pct": 0.8, "by": "2027-01-07"}]},
   {"id": "w6b1-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 12 đạt 70% trở lên, nộp đúng hạn (12/01).", "where": "hw", "auto": [{"quiz": "tan-hw12", "pct": 0.7, "by": "2027-01-12"}]}
  ]},
  {"id": "tan-w6b2", "date": "2027-01-12", "title": "Review 2: Mini test (Parts 3–7)", "missions": [
   {"id": "w6b2-recall", "icon": "🧠", "title": "Super Recall", "desc": "Ôn Buổi 6–10: nói đúng ít nhất 5/6 từ trước khi lật thẻ.", "where": "class"},
   {"id": "w6b2-strategy", "icon": "💡", "title": "Strategy Star", "desc": "Tự nói lại mẹo làm Parts 3–7 trước khi làm bài.", "where": "class"},
   {"id": "w6b2-test", "icon": "📝", "title": "Mini Test 70", "desc": "Mini test Parts 3–7 đạt 70% trở lên (11/15).", "where": "class", "auto": [{"quiz": "tan-w6b2-lop", "pct": 0.7, "by": "2027-01-12"}]},
   {"id": "w6b2-fix", "icon": "🔍", "title": "Error Hunter", "desc": "Sau bài test: tự tìm và sửa ít nhất 3 câu sai.", "where": "class"},
   {"id": "w6b2-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 13 đạt 70% trở lên, nộp đúng hạn (14/01).", "where": "hw", "auto": [{"quiz": "tan-hw13", "pct": 0.7, "by": "2027-01-14"}]}
  ]},
  {"id": "tan-w7b1", "date": "2027-01-14", "title": "Buổi 11: Places & directions (Speaking)", "missions": [
   {"id": "w7b1-where", "icon": "👀", "title": "Where Is It?", "desc": "Vị trí và địa điểm: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w7b1-guide", "icon": "🧭", "title": "Tour Guide", "desc": "Chỉ đường đúng cho 3 địa điểm trên bản đồ, không nhìn câu mẫu.", "where": "class"},
   {"id": "w7b1-diff", "icon": "🔍", "title": "Spot the Difference", "desc": "Speaking: nói đúng 4 điểm khác nhau giữa hai bức tranh.", "where": "class"},
   {"id": "w7b1-exit", "icon": "🎟️", "title": "Exit Ticket", "desc": "Kiểm tra cuối giờ đạt 8/10 trở lên.", "where": "class", "auto": [{"quiz": "tan-w7b1-lop", "pct": 0.8, "by": "2027-01-14"}]},
   {"id": "w7b1-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 14 đạt 70% trở lên, nộp đúng hạn (19/01).", "where": "hw", "auto": [{"quiz": "tan-hw14", "pct": 0.7, "by": "2027-01-19"}]}
  ]},
  {"id": "tan-w7b2", "date": "2027-01-19", "title": "Buổi 12: Telling a story (Speaking, Part 7)", "missions": [
   {"id": "w7b2-verbs", "icon": "⏪", "title": "Past Master", "desc": "Động từ quá khứ: chọn đúng ngay lần đầu ít nhất 4/6 câu.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "w7b2-tell", "icon": "🗣️", "title": "Storyteller", "desc": "Kể lại câu chuyện 3 tranh, dùng ít nhất 3 động từ quá khứ, không nhìn chữ.", "where": "class"},
   {"id": "w7b2-story", "icon": "✍️", "title": "Story Writer", "desc": "Viết truyện theo tranh, đủ 20 từ trở lên.", "where": "class", "deck": {"words": 20}},
   {"id": "w7b2-exit", "icon": "🎟️", "title": "Exit Ticket", "desc": "Kiểm tra cuối giờ đạt 8/10 trở lên.", "where": "class", "auto": [{"quiz": "tan-w7b2-lop", "pct": 0.8, "by": "2027-01-19"}]},
   {"id": "w7b2-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 15 đạt 70% trở lên, nộp đúng hạn (21/01).", "where": "hw", "auto": [{"quiz": "tan-hw15", "pct": 0.7, "by": "2027-01-21"}]}
  ]},
  {"id": "tan-w8b1", "date": "2027-01-21", "title": "Thi thử: Reading & Writing – full test", "missions": [
   {"id": "w8b1-ready", "icon": "💡", "title": "Ready Set Go", "desc": "Tự nói lại mẹo làm cả 7 phần trước khi thi.", "where": "class"},
   {"id": "w8b1-mock", "icon": "📝", "title": "Mock Star", "desc": "Đề thi thử đạt 70% trở lên (24/34).", "where": "class", "auto": [{"quiz": "tan-mock1", "pct": 0.7, "by": "2027-01-21"}]},
   {"id": "w8b1-time", "icon": "⏱️", "title": "On Time", "desc": "Làm xong và nộp đề thi thử trong 40 phút.", "where": "class"}
  ]},
  {"id": "tan-w8b2", "date": "2027-01-26", "title": "Chữa đề: Review the mock test & next steps", "missions": [
   {"id": "w8b2-fix", "icon": "🔍", "title": "Error Hunter", "desc": "Tự tìm và sửa ít nhất 5 câu sai trong đề thi thử.", "where": "class"},
   {"id": "w8b2-goal", "icon": "🎯", "title": "Goal Setter", "desc": "Chọn 2 mục tiêu cho chặng tiếp theo và nói vì sao.", "where": "class"},
   {"id": "w8b2-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 16 đạt 70% trở lên, nộp đúng hạn (28/01).", "where": "hw", "auto": [{"quiz": "tan-hw16", "pct": 0.7, "by": "2027-01-28"}]}
  ]},
  {"id": "tan-w9b1", "date": "2027-01-28", "title": "Buổi 13: Describing people (Listening Part 1)", "missions": [
   {"id": "w9b1-warmup", "icon": "🧠", "title": "Quick Recall", "desc": "Khởi động: nói đúng ít nhất 5/6 từ của Buổi 11–12.", "where": "class"},
   {"id": "w9b1-words", "icon": "👀", "title": "People Spotter", "desc": "Từ mới: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w9b1-skill", "icon": "🎧", "title": "Name Matcher", "desc": "Listening Part 1: nghe và chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w9b1-exit", "icon": "🎟️", "title": "Exit Ticket", "desc": "Kiểm tra cuối giờ đạt 8/10 trở lên.", "where": "class", "auto": [{"quiz": "tan-w9b1-lop", "pct": 0.8, "by": "2027-01-28"}]},
   {"id": "w9b1-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 17 đạt 70% trở lên, nộp đúng hạn (02/02).", "where": "hw", "auto": [{"quiz": "tan-hw17", "pct": 0.7, "by": "2027-02-02"}]}
  ]},
  {"id": "tan-w9b2", "date": "2027-02-02", "title": "Buổi 14: Names, numbers & spelling (Listening Part 2)", "missions": [
   {"id": "w9b2-warmup", "icon": "🧠", "title": "Quick Recall", "desc": "Khởi động: nói đúng ít nhất 5/6 từ của Buổi 13.", "where": "class"},
   {"id": "w9b2-words", "icon": "👀", "title": "Info Spotter", "desc": "Từ mới: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w9b2-skill", "icon": "🔤", "title": "Spelling Bee", "desc": "Đánh vần đúng tên, họ và địa chỉ của mình bằng tiếng Anh, không nhìn chữ.", "where": "class"},
   {"id": "w9b2-exit", "icon": "🎟️", "title": "Exit Ticket", "desc": "Kiểm tra cuối giờ đạt 8/10 trở lên.", "where": "class", "auto": [{"quiz": "tan-w9b2-lop", "pct": 0.8, "by": "2027-02-02"}]},
   {"id": "w9b2-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 18 đạt 70% trở lên, nộp đúng hạn (04/02).", "where": "hw", "auto": [{"quiz": "tan-hw18", "pct": 0.7, "by": "2027-02-04"}]}
  ]},
  {"id": "tan-w10b1", "date": "2027-02-04", "title": "Buổi 15: Presents & shopping (Listening Part 3)", "missions": [
   {"id": "w10b1-warmup", "icon": "🧠", "title": "Quick Recall", "desc": "Khởi động: nói đúng ít nhất 5/6 từ của Buổi 14.", "where": "class"},
   {"id": "w10b1-words", "icon": "👀", "title": "Gift Spotter", "desc": "Từ mới: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w10b1-skill", "icon": "🎁", "title": "Present Matcher", "desc": "Listening Part 3: nghe và chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w10b1-exit", "icon": "🎟️", "title": "Exit Ticket", "desc": "Kiểm tra cuối giờ đạt 8/10 trở lên.", "where": "class", "auto": [{"quiz": "tan-w10b1-lop", "pct": 0.8, "by": "2027-02-04"}]},
   {"id": "w10b1-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 19 đạt 70% trở lên, nộp đúng hạn (09/02).", "where": "hw", "auto": [{"quiz": "tan-hw19", "pct": 0.7, "by": "2027-02-09"}]}
  ]},
  {"id": "tan-w10b2", "date": "2027-02-09", "title": "Buổi 16: Times & daily routines (Listening Part 4)", "missions": [
   {"id": "w10b2-warmup", "icon": "🧠", "title": "Quick Recall", "desc": "Khởi động: nói đúng ít nhất 5/6 từ của Buổi 15.", "where": "class"},
   {"id": "w10b2-words", "icon": "👀", "title": "Time Spotter", "desc": "Từ mới: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w10b2-skill", "icon": "✅", "title": "Tick the Box", "desc": "Listening Part 4: nghe và chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w10b2-exit", "icon": "🎟️", "title": "Exit Ticket", "desc": "Kiểm tra cuối giờ đạt 8/10 trở lên.", "where": "class", "auto": [{"quiz": "tan-w10b2-lop", "pct": 0.8, "by": "2027-02-09"}]},
   {"id": "w10b2-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 20 đạt 70% trở lên, nộp đúng hạn (11/02).", "where": "hw", "auto": [{"quiz": "tan-hw20", "pct": 0.7, "by": "2027-02-11"}]}
  ]},
  {"id": "tan-w11b1", "date": "2027-02-11", "title": "Review 3: Listening mini test (Parts 1–4)", "missions": [
   {"id": "w11b1-recall", "icon": "🧠", "title": "Super Recall", "desc": "Ôn Buổi 13–16: nói đúng ít nhất 5/6 từ trước khi lật thẻ.", "where": "class"},
   {"id": "w11b1-strategy", "icon": "💡", "title": "Strategy Star", "desc": "Tự nói lại mẹo Listening Parts 1–4 trước khi làm bài.", "where": "class"},
   {"id": "w11b1-test", "icon": "🎧", "title": "Mini Test 70", "desc": "Listening mini test đạt 70% trở lên (11/15).", "where": "class", "auto": [{"quiz": "tan-w11b1-lop", "pct": 0.7, "by": "2027-02-11"}]},
   {"id": "w11b1-fix", "icon": "🔍", "title": "Error Hunter", "desc": "Nghe lại và sửa ít nhất 3 câu sai.", "where": "class"},
   {"id": "w11b1-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 21 đạt 70% trở lên, nộp đúng hạn (16/02).", "where": "hw", "auto": [{"quiz": "tan-hw21", "pct": 0.7, "by": "2027-02-16"}]}
  ]},
  {"id": "tan-w11b2", "date": "2027-02-16", "title": "Buổi 17: In the playground (Listening Part 5)", "missions": [
   {"id": "w11b2-warmup", "icon": "🧠", "title": "Quick Recall", "desc": "Khởi động: nói đúng ít nhất 5/6 từ của Buổi 16.", "where": "class"},
   {"id": "w11b2-words", "icon": "👀", "title": "Playground Spotter", "desc": "Từ mới: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w11b2-skill", "icon": "🖍️", "title": "Colour Master", "desc": "Listening Part 5: chọn đúng màu và vị trí ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w11b2-exit", "icon": "🎟️", "title": "Exit Ticket", "desc": "Kiểm tra cuối giờ đạt 8/10 trở lên.", "where": "class", "auto": [{"quiz": "tan-w11b2-lop", "pct": 0.8, "by": "2027-02-16"}]},
   {"id": "w11b2-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 22 đạt 70% trở lên, nộp đúng hạn (18/02).", "where": "hw", "auto": [{"quiz": "tan-hw22", "pct": 0.7, "by": "2027-02-18"}]}
  ]},
  {"id": "tan-w12b1", "date": "2027-02-18", "title": "Buổi 18: Animals (Speaking Parts 1–2)", "missions": [
   {"id": "w12b1-warmup", "icon": "🧠", "title": "Quick Recall", "desc": "Khởi động: nói đúng ít nhất 5/6 từ của Buổi 17.", "where": "class"},
   {"id": "w12b1-words", "icon": "👀", "title": "Animal Spotter", "desc": "Từ mới: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w12b1-skill", "icon": "❓", "title": "Question Master", "desc": "Speaking Part 2: hỏi đúng 5 câu hỏi thông tin (What / Where / How many…) và trả lời đủ câu.", "where": "class"},
   {"id": "w12b1-exit", "icon": "🎟️", "title": "Exit Ticket", "desc": "Kiểm tra cuối giờ đạt 8/10 trở lên.", "where": "class", "auto": [{"quiz": "tan-w12b1-lop", "pct": 0.8, "by": "2027-02-18"}]},
   {"id": "w12b1-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 23 đạt 70% trở lên, nộp đúng hạn (23/02).", "where": "hw", "auto": [{"quiz": "tan-hw23", "pct": 0.7, "by": "2027-02-23"}]}
  ]},
  {"id": "tan-w12b2", "date": "2027-02-23", "title": "Buổi 19: Holidays (Speaking Parts 3–4)", "missions": [
   {"id": "w12b2-warmup", "icon": "🧠", "title": "Quick Recall", "desc": "Khởi động: nói đúng ít nhất 5/6 từ của Buổi 18.", "where": "class"},
   {"id": "w12b2-words", "icon": "👀", "title": "Travel Spotter", "desc": "Từ mới: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w12b2-skill", "icon": "📖", "title": "Storyteller", "desc": "Speaking Part 3: kể đủ 5 tranh bằng thì quá khứ, mỗi tranh ít nhất một câu.", "where": "class"},
   {"id": "w12b2-exit", "icon": "🎟️", "title": "Exit Ticket", "desc": "Kiểm tra cuối giờ đạt 8/10 trở lên.", "where": "class", "auto": [{"quiz": "tan-w12b2-lop", "pct": 0.8, "by": "2027-02-23"}]},
   {"id": "w12b2-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 24 đạt 70% trở lên, nộp đúng hạn (25/02).", "where": "hw", "auto": [{"quiz": "tan-hw24", "pct": 0.7, "by": "2027-02-25"}]}
  ]},
  {"id": "tan-w13b1", "date": "2027-02-25", "title": "Review 4: Listening & Speaking mock", "missions": [
   {"id": "w13b1-ready", "icon": "💡", "title": "Ready Set Go", "desc": "Tự nói lại mẹo Listening và Speaking trước khi làm bài.", "where": "class"},
   {"id": "w13b1-mock", "icon": "🎧", "title": "Listening Star", "desc": "Listening mock đạt 70% trở lên (14/20).", "where": "class", "auto": [{"quiz": "tan-w13b1-lop", "pct": 0.7, "by": "2027-02-25"}]},
   {"id": "w13b1-speak", "icon": "🎤", "title": "Speaking Star", "desc": "Làm đủ 4 phần Speaking mock, nói cả câu.", "where": "class"},
   {"id": "w13b1-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 25 đạt 70% trở lên, nộp đúng hạn (02/03).", "where": "hw", "auto": [{"quiz": "tan-hw25", "pct": 0.7, "by": "2027-03-02"}]}
  ]},
  {"id": "tan-w13b2", "date": "2027-03-02", "title": "Buổi 20: Flyers word booster 1 (Part 1, Listening Part 5)", "missions": [
   {"id": "w13b2-warmup", "icon": "🧠", "title": "Quick Recall", "desc": "Khởi động: nói đúng ít nhất 5/6 từ của Buổi 18–19.", "where": "class"},
   {"id": "w13b2-words", "icon": "👀", "title": "Word Spotter", "desc": "Từ mới: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w13b2-skill", "icon": "🔍", "title": "Definition Detective", "desc": "Reading Part 1: chọn đúng ngay lần đầu ít nhất 3/4 câu định nghĩa.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w13b2-exit", "icon": "🎟️", "title": "Exit Ticket", "desc": "Kiểm tra cuối giờ đạt 8/10 trở lên.", "where": "class", "auto": [{"quiz": "tan-w13b2-lop", "pct": 0.8, "by": "2027-03-02"}]},
   {"id": "w13b2-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 26 đạt 70% trở lên, nộp đúng hạn (04/03).", "where": "hw", "auto": [{"quiz": "tan-hw26", "pct": 0.7, "by": "2027-03-04"}]}
  ]},
  {"id": "tan-w14b1", "date": "2027-03-04", "title": "Buổi 21: Present perfect: ever, never, just, already, yet (Part 6)", "missions": [
   {"id": "w14b1-warmup", "icon": "🧠", "title": "Quick Recall", "desc": "Khởi động: nói đúng ít nhất 5/6 từ của Buổi 20.", "where": "class"},
   {"id": "w14b1-words", "icon": "👀", "title": "Adventure Spotter", "desc": "Từ mới: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w14b1-skill", "icon": "🌍", "title": "Ever Explorer", "desc": "Present perfect: chọn đúng ngay lần đầu ít nhất 4/6 câu.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "w14b1-exit", "icon": "🎟️", "title": "Exit Ticket", "desc": "Kiểm tra cuối giờ đạt 8/10 trở lên.", "where": "class", "auto": [{"quiz": "tan-w14b1-lop", "pct": 0.8, "by": "2027-03-04"}]},
   {"id": "w14b1-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 27 đạt 70% trở lên, nộp đúng hạn (09/03).", "where": "hw", "auto": [{"quiz": "tan-hw27", "pct": 0.7, "by": "2027-03-09"}]}
  ]},
  {"id": "tan-w14b2", "date": "2027-03-09", "title": "Buổi 22: Long stories (Reading Parts 3, 5)", "missions": [
   {"id": "w14b2-warmup", "icon": "🧠", "title": "Quick Recall", "desc": "Khởi động: nói đúng ít nhất 5/6 từ của Buổi 21.", "where": "class"},
   {"id": "w14b2-words", "icon": "👀", "title": "Story Spotter", "desc": "Từ mới: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w14b2-skill", "icon": "📖", "title": "Story Reader", "desc": "Reading Parts 3 & 5: chọn đúng ngay lần đầu ít nhất 3/4 câu về truyện.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w14b2-exit", "icon": "🎟️", "title": "Exit Ticket", "desc": "Kiểm tra cuối giờ đạt 8/10 trở lên.", "where": "class", "auto": [{"quiz": "tan-w14b2-lop", "pct": 0.8, "by": "2027-03-09"}]},
   {"id": "w14b2-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 28 đạt 70% trở lên, nộp đúng hạn (11/03).", "where": "hw", "auto": [{"quiz": "tan-hw28", "pct": 0.7, "by": "2027-03-11"}]}
  ]},
  {"id": "tan-w15b1", "date": "2027-03-11", "title": "Buổi 23: Flyers word booster 2: M–Z (Listening Parts 3, 5)", "missions": [
   {"id": "w15b1-warmup", "icon": "🧠", "title": "Quick Recall", "desc": "Khởi động: nói đúng ít nhất 5/6 từ của Buổi 22.", "where": "class"},
   {"id": "w15b1-words", "icon": "👀", "title": "Word Spotter", "desc": "Từ mới: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w15b1-skill", "icon": "🪤", "title": "Trap Spotter", "desc": "Listening Part 3: chọn đúng ngay lần đầu ít nhất 3/4 câu (có bẫy).", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w15b1-exit", "icon": "🎟️", "title": "Exit Ticket", "desc": "Kiểm tra cuối giờ đạt 8/10 trở lên.", "where": "class", "auto": [{"quiz": "tan-w15b1-lop", "pct": 0.8, "by": "2027-03-11"}]},
   {"id": "w15b1-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 29 đạt 70% trở lên, nộp đúng hạn (16/03).", "where": "hw", "auto": [{"quiz": "tan-hw29", "pct": 0.7, "by": "2027-03-16"}]}
  ]},
  {"id": "tan-w15b2", "date": "2027-03-16", "title": "Review 5: Mini test (Listening, Reading & Writing)", "missions": [
   {"id": "w15b2-recall", "icon": "🧠", "title": "Super Recall", "desc": "Ôn Buổi 20–23: nói đúng ít nhất 5/6 từ trước khi lật thẻ.", "where": "class"},
   {"id": "w15b2-strategy", "icon": "💡", "title": "Strategy Star", "desc": "Tự nói lại mẹo làm bài trước khi làm.", "where": "class"},
   {"id": "w15b2-test", "icon": "📝", "title": "Mini Test 70", "desc": "Mini test đạt 70% trở lên (11/15).", "where": "class", "auto": [{"quiz": "tan-w15b2-lop", "pct": 0.7, "by": "2027-03-16"}]},
   {"id": "w15b2-fix", "icon": "🔍", "title": "Error Hunter", "desc": "Tự sửa ít nhất 3 câu sai.", "where": "class"},
   {"id": "w15b2-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 30 đạt 70% trở lên, nộp đúng hạn (23/03).", "where": "hw", "auto": [{"quiz": "tan-hw30", "pct": 0.7, "by": "2027-03-23"}]}
  ]},
  {"id": "tan-w16b1", "date": "2027-03-18", "title": "Thi thử 2: Flyers full test (Listening + Reading & Writing)", "missions": [
   {"id": "w16b1-ready", "icon": "💡", "title": "Ready Set Go", "desc": "Tự nói lại mẹo làm cả Listening và Reading & Writing trước khi thi.", "where": "class"},
   {"id": "w16b1-mock", "icon": "🏆", "title": "Mock Star", "desc": "Đề thi thử 2 đạt 70% trở lên (22/31).", "where": "class", "auto": [{"quiz": "tan-mock2", "pct": 0.7, "by": "2027-03-18"}]},
   {"id": "w16b1-time", "icon": "⏱️", "title": "On Time", "desc": "Làm xong và nộp đề thi thử trong 40 phút.", "where": "class"}
  ]},
  {"id": "tan-w16b2", "date": "2027-03-23", "title": "Chữa đề 2: Review the mock test + Speaking mock", "missions": [
   {"id": "w16b2-fix", "icon": "🔍", "title": "Error Hunter", "desc": "Tự tìm và sửa ít nhất 5 câu sai trong đề thi thử 2.", "where": "class"},
   {"id": "w16b2-speak", "icon": "🎤", "title": "Speaking Star", "desc": "Làm đủ 4 phần Speaking mock, nói cả câu.", "where": "class"},
   {"id": "w16b2-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 31 đạt 70% trở lên, nộp đúng hạn (25/03).", "where": "hw", "auto": [{"quiz": "tan-hw31", "pct": 0.7, "by": "2027-03-25"}]}
  ]},
  {"id": "tan-w17b1", "date": "2027-03-25", "title": "Buổi 24: Tổng kết Flyers – điểm mạnh, điểm cần luyện", "missions": [
   {"id": "w17b1-recall", "icon": "🧠", "title": "Flyers Recall", "desc": "Nói đúng ít nhất 5/6 từ Flyers trước khi lật thẻ.", "where": "class"},
   {"id": "w17b1-check", "icon": "🎟️", "title": "Flyers Check", "desc": "Flyers check đạt 8/10 trở lên.", "where": "class", "auto": [{"quiz": "tan-w17b1-lop", "pct": 0.8, "by": "2027-03-25"}]},
   {"id": "w17b1-goal", "icon": "🎯", "title": "Goal Setter", "desc": "Tự chấm sao 3 kỹ năng và nói 1 mục tiêu cho A2 Key.", "where": "class"},
   {"id": "w17b1-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 32 đạt 70% trở lên, nộp đúng hạn (30/03).", "where": "hw", "auto": [{"quiz": "tan-hw32", "pct": 0.7, "by": "2027-03-30"}]}
  ]},
  {"id": "tan-w17b2", "date": "2027-03-30", "title": "Buổi 25: Làm quen A2 Key: cấu trúc đề, Reading Part 1 (notices)", "missions": [
   {"id": "w17b2-warmup", "icon": "🧠", "title": "Quick Recall", "desc": "Khởi động: nói đúng ít nhất 5/6 từ của tháng 3.", "where": "class"},
   {"id": "w17b2-words", "icon": "👀", "title": "Sign Spotter", "desc": "Từ mới: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w17b2-skill", "icon": "🪧", "title": "Notice Reader", "desc": "A2 Key Reading Part 1: chọn đúng ngay lần đầu ít nhất 3/4 biển báo.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w17b2-exit", "icon": "🎟️", "title": "Exit Ticket", "desc": "Kiểm tra cuối giờ đạt 8/10 trở lên.", "where": "class", "auto": [{"quiz": "tan-w17b2-lop", "pct": 0.8, "by": "2027-03-30"}]},
   {"id": "w17b2-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 33 đạt 70% trở lên, nộp đúng hạn (01/04).", "where": "hw", "auto": [{"quiz": "tan-hw33", "pct": 0.7, "by": "2027-04-01"}]}
  ]},
  {"id": "tan-w18b1", "date": "2027-04-01", "title": "Key 1: Personal details & family · Reading Part 1 (notices)", "missions": [
   {"id": "w18b1-warmup", "icon": "🧠", "title": "Quick Recall", "desc": "Khởi động: nói đúng ít nhất 5/6 từ của Buổi 25.", "where": "class"},
   {"id": "w18b1-words", "icon": "👀", "title": "Family Spotter", "desc": "Từ mới: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w18b1-skill", "icon": "📩", "title": "Message Reader", "desc": "Reading Part 1: chọn đúng ngay lần đầu ít nhất 3/4 tin nhắn.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w18b1-exit", "icon": "🎟️", "title": "Exit Ticket", "desc": "Kiểm tra cuối giờ đạt 8/10 trở lên.", "where": "class", "auto": [{"quiz": "tan-w18b1-lop", "pct": 0.8, "by": "2027-04-01"}]},
   {"id": "w18b1-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 34 đạt 70% trở lên, nộp đúng hạn (06/04).", "where": "hw", "auto": [{"quiz": "tan-hw34", "pct": 0.7, "by": "2027-04-06"}]}
  ]},
  {"id": "tan-w18b2", "date": "2027-04-06", "title": "Key 2: Personal details & family · present simple & continuous + Speaking Part 1", "missions": [
   {"id": "w18b2-warmup", "icon": "🧠", "title": "Quick Recall", "desc": "Khởi động: nói đúng ít nhất 5/6 từ của Key 1.", "where": "class"},
   {"id": "w18b2-words", "icon": "👀", "title": "Personality Spotter", "desc": "Từ mới: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w18b2-skill", "icon": "⏳", "title": "Tense Master", "desc": "Present simple / continuous: chọn đúng ngay lần đầu ít nhất 4/6 câu.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "w18b2-exit", "icon": "🎟️", "title": "Exit Ticket", "desc": "Kiểm tra cuối giờ đạt 8/10 trở lên.", "where": "class", "auto": [{"quiz": "tan-w18b2-lop", "pct": 0.8, "by": "2027-04-06"}]},
   {"id": "w18b2-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 35 đạt 70% trở lên, nộp đúng hạn (08/04).", "where": "hw", "auto": [{"quiz": "tan-hw35", "pct": 0.7, "by": "2027-04-08"}]}
  ]},
  {"id": "tan-w19b1", "date": "2027-04-08", "title": "Key 3: Personal details & family · luyện đề: Listening Parts 1–2", "missions": [
   {"id": "w19b1-warmup", "icon": "🧠", "title": "Quick Recall", "desc": "Khởi động: nói đúng ít nhất 5/6 từ của Key 2.", "where": "class"},
   {"id": "w19b1-words", "icon": "👀", "title": "Party Spotter", "desc": "Từ mới: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w19b1-skill", "icon": "🎧", "title": "Sharp Ears", "desc": "Listening Parts 1–2: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w19b1-exit", "icon": "🎟️", "title": "Exit Ticket", "desc": "Kiểm tra cuối giờ đạt 8/10 trở lên.", "where": "class", "auto": [{"quiz": "tan-w19b1-lop", "pct": 0.8, "by": "2027-04-08"}]},
   {"id": "w19b1-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 36 đạt 70% trở lên, nộp đúng hạn (13/04).", "where": "hw", "auto": [{"quiz": "tan-hw36", "pct": 0.7, "by": "2027-04-13"}]}
  ]},
  {"id": "tan-w19b2", "date": "2027-04-13", "title": "Key 4: House & home · từ vựng + Reading Part 2 (matching)", "missions": [
   {"id": "w19b2-warmup", "icon": "🧠", "title": "Quick Recall", "desc": "Khởi động: nói đúng ít nhất 5/6 từ của Key 3.", "where": "class"},
   {"id": "w19b2-words", "icon": "👀", "title": "Home Spotter", "desc": "Từ mới: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w19b2-skill", "icon": "🔗", "title": "Who's Who", "desc": "Reading Part 2: chọn đúng người ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w19b2-exit", "icon": "🎟️", "title": "Exit Ticket", "desc": "Kiểm tra cuối giờ đạt 8/10 trở lên.", "where": "class", "auto": [{"quiz": "tan-w19b2-lop", "pct": 0.8, "by": "2027-04-13"}]},
   {"id": "w19b2-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 37 đạt 70% trở lên, nộp đúng hạn (15/04).", "where": "hw", "auto": [{"quiz": "tan-hw37", "pct": 0.7, "by": "2027-04-15"}]}
  ]},
  {"id": "tan-w20b1", "date": "2027-04-15", "title": "Key 5: House & home · past simple + Writing Part 6 (email)", "missions": [
   {"id": "w20b1-warmup", "icon": "🧠", "title": "Quick Recall", "desc": "Khởi động: nói đúng ít nhất 5/6 từ của Key 4.", "where": "class"},
   {"id": "w20b1-words", "icon": "👀", "title": "Moving Spotter", "desc": "Từ mới: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w20b1-skill", "icon": "⏪", "title": "Past Master", "desc": "Past simple: chọn đúng ngay lần đầu ít nhất 4/6 câu.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "w20b1-exit", "icon": "🎟️", "title": "Exit Ticket", "desc": "Kiểm tra cuối giờ đạt 8/10 trở lên.", "where": "class", "auto": [{"quiz": "tan-w20b1-lop", "pct": 0.8, "by": "2027-04-15"}]},
   {"id": "w20b1-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 38 đạt 70% trở lên, nộp đúng hạn (20/04).", "where": "hw", "auto": [{"quiz": "tan-hw38", "pct": 0.7, "by": "2027-04-20"}]}
  ]},
  {"id": "tan-w20b2", "date": "2027-04-20", "title": "Key 6: House & home · luyện đề: Reading Parts 1–3", "missions": [
   {"id": "w20b2-warmup", "icon": "🧠", "title": "Quick Recall", "desc": "Khởi động: nói đúng ít nhất 5/6 từ của Key 5.", "where": "class"},
   {"id": "w20b2-words", "icon": "👀", "title": "Housework Spotter", "desc": "Từ mới: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w20b2-skill", "icon": "📖", "title": "Long Reader", "desc": "Reading Part 3: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w20b2-exit", "icon": "🎟️", "title": "Exit Ticket", "desc": "Kiểm tra cuối giờ đạt 8/10 trở lên.", "where": "class", "auto": [{"quiz": "tan-w20b2-lop", "pct": 0.8, "by": "2027-04-20"}]},
   {"id": "w20b2-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 39 đạt 70% trở lên, nộp đúng hạn (22/04).", "where": "hw", "auto": [{"quiz": "tan-hw39", "pct": 0.7, "by": "2027-04-22"}]}
  ]},
  {"id": "tan-w21b1", "date": "2027-04-22", "title": "Key Review 1: Mini test (Personal details & family, House & home)", "missions": [
   {"id": "w21b1-recall", "icon": "🧠", "title": "Super Recall", "desc": "Nói đúng ít nhất 5/6 từ trước khi lật thẻ.", "where": "class"},
   {"id": "w21b1-strategy", "icon": "💡", "title": "Strategy Star", "desc": "Tự nói lại mẹo làm bài trước khi làm.", "where": "class"},
   {"id": "w21b1-test", "icon": "📝", "title": "Mini Test 70", "desc": "Mini test đạt 70% trở lên.", "where": "class", "auto": [{"quiz": "tan-w21b1-lop", "pct": 0.7, "by": "2027-04-22"}]},
   {"id": "w21b1-fix", "icon": "🔍", "title": "Error Hunter", "desc": "Tự sửa ít nhất 3 câu sai.", "where": "class"},
   {"id": "w21b1-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 40 đạt 70% trở lên, nộp đúng hạn (27/04).", "where": "hw", "auto": [{"quiz": "tan-hw40", "pct": 0.7, "by": "2027-04-27"}]}
  ]},
  {"id": "tan-w21b2", "date": "2027-04-27", "title": "Key 7: Daily life & routines · từ vựng + Listening Part 1", "missions": [
   {"id": "w21b2-warmup", "icon": "🧠", "title": "Quick Recall", "desc": "Khởi động: nói đúng ít nhất 5/6 từ của Key 6.", "where": "class"},
   {"id": "w21b2-words", "icon": "👀", "title": "Routine Spotter", "desc": "Từ mới: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w21b2-skill", "icon": "🎧", "title": "Listening Pro", "desc": "Listening Part 1: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w21b2-exit", "icon": "🎟️", "title": "Exit Ticket", "desc": "Kiểm tra cuối giờ đạt 8/10 trở lên.", "where": "class", "auto": [{"quiz": "tan-w21b2-lop", "pct": 0.8, "by": "2027-04-27"}]},
   {"id": "w21b2-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 41 đạt 70% trở lên, nộp đúng hạn (29/04).", "where": "hw", "auto": [{"quiz": "tan-hw41", "pct": 0.7, "by": "2027-04-29"}]}
  ]},
  {"id": "tan-w22b1", "date": "2027-04-29", "title": "Key 8: Daily life & routines · comparatives & superlatives + Reading Part 5 (open cloze)", "missions": [
   {"id": "w22b1-warmup", "icon": "🧠", "title": "Quick Recall", "desc": "Khởi động: nói đúng ít nhất 5/6 từ của Key 7.", "where": "class"},
   {"id": "w22b1-words", "icon": "👀", "title": "Place Spotter", "desc": "Từ mới: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w22b1-skill", "icon": "🏆", "title": "Compare Champ", "desc": "So sánh hơn, so sánh nhất: chọn đúng ngay lần đầu ít nhất 4/6 câu.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "w22b1-exit", "icon": "🎟️", "title": "Exit Ticket", "desc": "Kiểm tra cuối giờ đạt 8/10 trở lên.", "where": "class", "auto": [{"quiz": "tan-w22b1-lop", "pct": 0.8, "by": "2027-04-29"}]},
   {"id": "w22b1-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 42 đạt 70% trở lên, nộp đúng hạn (04/05).", "where": "hw", "auto": [{"quiz": "tan-hw42", "pct": 0.7, "by": "2027-05-04"}]}
  ]},
  {"id": "tan-w22b2", "date": "2027-05-04", "title": "Key 9: Daily life & routines · luyện đề: Writing Parts 6–7", "missions": [
   {"id": "w22b2-warmup", "icon": "🧠", "title": "Quick Recall", "desc": "Khởi động: nói đúng ít nhất 5/6 từ của Key 8.", "where": "class"},
   {"id": "w22b2-words", "icon": "👀", "title": "Activity Spotter", "desc": "Từ mới: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w22b2-skill", "icon": "✍️", "title": "Story Builder", "desc": "Writing: chọn đúng ngay lần đầu ít nhất 4/6 câu nối câu, chia thì.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "w22b2-exit", "icon": "🎟️", "title": "Exit Ticket", "desc": "Kiểm tra cuối giờ đạt 8/10 trở lên.", "where": "class", "auto": [{"quiz": "tan-w22b2-lop", "pct": 0.8, "by": "2027-05-04"}]},
   {"id": "w22b2-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 43 đạt 70% trở lên, nộp đúng hạn (06/05).", "where": "hw", "auto": [{"quiz": "tan-hw43", "pct": 0.7, "by": "2027-05-06"}]}
  ]},
  {"id": "tan-w23b1", "date": "2027-05-06", "title": "Key 10: Food & drink · từ vựng + Reading Part 4 (multiple-choice cloze)", "missions": [
   {"id": "w23b1-warmup", "icon": "🧠", "title": "Quick Recall", "desc": "Khởi động: nói đúng ít nhất 5/6 từ của Key 9.", "where": "class"},
   {"id": "w23b1-words", "icon": "👀", "title": "Food Spotter", "desc": "Từ mới: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w23b1-skill", "icon": "🔤", "title": "Cloze Champ", "desc": "Reading Part 4: chọn đúng ngay lần đầu ít nhất 4/6 chỗ trống.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "w23b1-exit", "icon": "🎟️", "title": "Exit Ticket", "desc": "Kiểm tra cuối giờ đạt 8/10 trở lên.", "where": "class", "auto": [{"quiz": "tan-w23b1-lop", "pct": 0.8, "by": "2027-05-06"}]},
   {"id": "w23b1-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 44 đạt 70% trở lên, nộp đúng hạn (11/05).", "where": "hw", "auto": [{"quiz": "tan-hw44", "pct": 0.7, "by": "2027-05-11"}]}
  ]},
  {"id": "tan-w23b2", "date": "2027-05-11", "title": "Key 11: Food & drink · countable & uncountable + Listening Part 2", "missions": [
   {"id": "w23b2-warmup", "icon": "🧠", "title": "Quick Recall", "desc": "Khởi động: nói đúng ít nhất 5/6 từ của Key 10.", "where": "class"},
   {"id": "w23b2-words", "icon": "👀", "title": "Shopping Spotter", "desc": "Từ mới: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w23b2-skill", "icon": "🔢", "title": "Count Master", "desc": "some / any / much / many: chọn đúng ngay lần đầu ít nhất 4/6 câu.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "w23b2-exit", "icon": "🎟️", "title": "Exit Ticket", "desc": "Kiểm tra cuối giờ đạt 8/10 trở lên.", "where": "class", "auto": [{"quiz": "tan-w23b2-lop", "pct": 0.8, "by": "2027-05-11"}]},
   {"id": "w23b2-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 45 đạt 70% trở lên, nộp đúng hạn (13/05).", "where": "hw", "auto": [{"quiz": "tan-hw45", "pct": 0.7, "by": "2027-05-13"}]}
  ]},
  {"id": "tan-w24b1", "date": "2027-05-13", "title": "Key 12: Food & drink · luyện đề: Speaking Parts 1–2", "missions": [
   {"id": "w24b1-warmup", "icon": "🧠", "title": "Quick Recall", "desc": "Khởi động: nói đúng ít nhất 5/6 từ của Key 11.", "where": "class"},
   {"id": "w24b1-words", "icon": "👀", "title": "Café Spotter", "desc": "Từ mới: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w24b1-skill", "icon": "🗣️", "title": "Speaking Star", "desc": "Speaking: chọn đúng câu trả lời ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w24b1-exit", "icon": "🎟️", "title": "Exit Ticket", "desc": "Kiểm tra cuối giờ đạt 8/10 trở lên.", "where": "class", "auto": [{"quiz": "tan-w24b1-lop", "pct": 0.8, "by": "2027-05-13"}]},
   {"id": "w24b1-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 46 đạt 70% trở lên, nộp đúng hạn (18/05).", "where": "hw", "auto": [{"quiz": "tan-hw46", "pct": 0.7, "by": "2027-05-18"}]}
  ]},
  {"id": "tan-w24b2", "date": "2027-05-18", "title": "Key Review 2: Mini test (Daily life & routines, Food & drink)", "missions": [
   {"id": "w24b2-recall", "icon": "🧠", "title": "Super Recall", "desc": "Nói đúng ít nhất 5/6 từ trước khi lật thẻ.", "where": "class"},
   {"id": "w24b2-strategy", "icon": "💡", "title": "Strategy Star", "desc": "Tự nói lại mẹo làm bài trước khi làm.", "where": "class"},
   {"id": "w24b2-test", "icon": "📝", "title": "Mini Test 70", "desc": "Mini test đạt 70% trở lên.", "where": "class", "auto": [{"quiz": "tan-w24b2-lop", "pct": 0.7, "by": "2027-05-18"}]},
   {"id": "w24b2-fix", "icon": "🔍", "title": "Error Hunter", "desc": "Tự sửa ít nhất 3 câu sai.", "where": "class"},
   {"id": "w24b2-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 47 đạt 70% trở lên, nộp đúng hạn (25/05).", "where": "hw", "auto": [{"quiz": "tan-hw47", "pct": 0.7, "by": "2027-05-25"}]}
  ]},
  {"id": "tan-w25b1", "date": "2027-05-20", "title": "Key 13: Shopping & clothes · từ vựng + Reading Part 3 (long text)", "missions": [
   {"id": "w25b1-warmup", "icon": "🧠", "title": "Quick Recall", "desc": "Khởi động: nói đúng ít nhất 5/6 từ của Key 12.", "where": "class"},
   {"id": "w25b1-words", "icon": "👀", "title": "Shopping Spotter", "desc": "Từ mới: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w25b1-skill", "icon": "📖", "title": "Long Reader", "desc": "Reading Part 3: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w25b1-exit", "icon": "🎟️", "title": "Exit Ticket", "desc": "Kiểm tra cuối giờ đạt 8/10 trở lên.", "where": "class", "auto": [{"quiz": "tan-w25b1-lop", "pct": 0.8, "by": "2027-05-20"}]},
   {"id": "w25b1-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 48 đạt 70% trở lên, nộp đúng hạn (25/05).", "where": "hw", "auto": [{"quiz": "tan-hw48", "pct": 0.7, "by": "2027-05-25"}]}
  ]},
  {"id": "tan-w25b2", "date": "2027-05-25", "title": "Key 14: Shopping & clothes · going to & will + Writing Part 7 (story)", "missions": [
   {"id": "w25b2-warmup", "icon": "🧠", "title": "Quick Recall", "desc": "Khởi động: nói đúng ít nhất 5/6 từ của Key 13.", "where": "class"},
   {"id": "w25b2-words", "icon": "👀", "title": "Clothes Spotter", "desc": "Từ mới: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w25b2-skill", "icon": "🔮", "title": "Future Teller", "desc": "going to / will: chọn đúng ngay lần đầu ít nhất 4/6 câu.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "w25b2-exit", "icon": "🎟️", "title": "Exit Ticket", "desc": "Kiểm tra cuối giờ đạt 8/10 trở lên.", "where": "class", "auto": [{"quiz": "tan-w25b2-lop", "pct": 0.8, "by": "2027-05-25"}]},
   {"id": "w25b2-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 49 đạt 70% trở lên, nộp đúng hạn (27/05).", "where": "hw", "auto": [{"quiz": "tan-hw49", "pct": 0.7, "by": "2027-05-27"}]}
  ]},
  {"id": "tan-w26b1", "date": "2027-05-27", "title": "Key 15: Shopping & clothes · luyện đề: Reading Parts 4–5", "missions": [
   {"id": "w26b1-warmup", "icon": "🧠", "title": "Quick Recall", "desc": "Khởi động: nói đúng ít nhất 5/6 từ của Key 14.", "where": "class"},
   {"id": "w26b1-words", "icon": "👀", "title": "Shop Spotter", "desc": "Từ mới: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w26b1-skill", "icon": "✏️", "title": "Gap Master", "desc": "Reading Parts 4–5: chọn đúng ngay lần đầu ít nhất 4/6 câu.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "w26b1-exit", "icon": "🎟️", "title": "Exit Ticket", "desc": "Kiểm tra cuối giờ đạt 8/10 trở lên.", "where": "class", "auto": [{"quiz": "tan-w26b1-lop", "pct": 0.8, "by": "2027-05-27"}]},
   {"id": "w26b1-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 50 đạt 70% trở lên, nộp đúng hạn (01/06).", "where": "hw", "auto": [{"quiz": "tan-hw50", "pct": 0.7, "by": "2027-06-01"}]}
  ]},
  {"id": "tan-w26b2", "date": "2027-06-01", "title": "Key 16: Free time & hobbies · từ vựng + Listening Part 3", "missions": [
   {"id": "w26b2-warmup", "icon": "🧠", "title": "Quick Recall", "desc": "Khởi động: nói đúng ít nhất 5/6 từ của Key 15.", "where": "class"},
   {"id": "w26b2-words", "icon": "👀", "title": "Hobby Spotter", "desc": "Từ mới: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w26b2-skill", "icon": "🎧", "title": "Long Listener", "desc": "Listening Part 3: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w26b2-exit", "icon": "🎟️", "title": "Exit Ticket", "desc": "Kiểm tra cuối giờ đạt 8/10 trở lên.", "where": "class", "auto": [{"quiz": "tan-w26b2-lop", "pct": 0.8, "by": "2027-06-01"}]},
   {"id": "w26b2-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 51 đạt 70% trở lên, nộp đúng hạn (03/06).", "where": "hw", "auto": [{"quiz": "tan-hw51", "pct": 0.7, "by": "2027-06-03"}]}
  ]},
  {"id": "tan-w27b1", "date": "2027-06-03", "title": "Key 17: Free time & hobbies · present perfect + Speaking Part 2", "missions": [
   {"id": "w27b1-warmup", "icon": "🧠", "title": "Quick Recall", "desc": "Khởi động: nói đúng ít nhất 5/6 từ của Key 16.", "where": "class"},
   {"id": "w27b1-words", "icon": "👀", "title": "Activity Spotter", "desc": "Từ mới: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w27b1-skill", "icon": "🌟", "title": "Experience Expert", "desc": "present perfect: chọn đúng ngay lần đầu ít nhất 4/6 câu.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "w27b1-exit", "icon": "🎟️", "title": "Exit Ticket", "desc": "Kiểm tra cuối giờ đạt 8/10 trở lên.", "where": "class", "auto": [{"quiz": "tan-w27b1-lop", "pct": 0.8, "by": "2027-06-03"}]},
   {"id": "w27b1-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 52 đạt 70% trở lên, nộp đúng hạn (08/06).", "where": "hw", "auto": [{"quiz": "tan-hw52", "pct": 0.7, "by": "2027-06-08"}]}
  ]},
  {"id": "tan-w27b2", "date": "2027-06-08", "title": "Key 18: Free time & hobbies · luyện đề: Listening Parts 3–5", "missions": [
   {"id": "w27b2-warmup", "icon": "🧠", "title": "Quick Recall", "desc": "Khởi động: nói đúng ít nhất 5/6 từ của Key 17.", "where": "class"},
   {"id": "w27b2-words", "icon": "👀", "title": "Music Spotter", "desc": "Từ mới: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w27b2-skill", "icon": "🎧", "title": "Listening Pro", "desc": "Listening: chọn đúng ngay lần đầu ít nhất 4/6 câu.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "w27b2-exit", "icon": "🎟️", "title": "Exit Ticket", "desc": "Kiểm tra cuối giờ đạt 8/10 trở lên.", "where": "class", "auto": [{"quiz": "tan-w27b2-lop", "pct": 0.8, "by": "2027-06-08"}]},
   {"id": "w27b2-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 53 đạt 70% trở lên, nộp đúng hạn (10/06).", "where": "hw", "auto": [{"quiz": "tan-hw53", "pct": 0.7, "by": "2027-06-10"}]}
  ]},
  {"id": "tan-w28b1", "date": "2027-06-10", "title": "Key Review 3: Mini test (Shopping & clothes, Free time & hobbies)", "missions": [
   {"id": "w28b1-recall", "icon": "🧠", "title": "Super Recall", "desc": "Nói đúng ít nhất 5/6 từ trước khi lật thẻ.", "where": "class"},
   {"id": "w28b1-strategy", "icon": "💡", "title": "Strategy Star", "desc": "Tự nói lại mẹo làm bài trước khi làm.", "where": "class"},
   {"id": "w28b1-test", "icon": "📝", "title": "Mini Test 70", "desc": "Mini test đạt 70% trở lên.", "where": "class", "auto": [{"quiz": "tan-w28b1-lop", "pct": 0.7, "by": "2027-06-10"}]},
   {"id": "w28b1-fix", "icon": "🔍", "title": "Error Hunter", "desc": "Tự sửa ít nhất 3 câu sai.", "where": "class"},
   {"id": "w28b1-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 54 đạt 70% trở lên, nộp đúng hạn (15/06).", "where": "hw", "auto": [{"quiz": "tan-hw54", "pct": 0.7, "by": "2027-06-15"}]}
  ]},
  {"id": "tan-w28b2", "date": "2027-06-15", "title": "Key Mock 1: A2 Key full test (Listening + Reading & Writing)", "missions": [
   {"id": "w28b2-ready", "icon": "💡", "title": "Ready Set Go", "desc": "Tự nói lại mẹo làm cả Listening và Reading & Writing trước khi thi.", "where": "class"},
   {"id": "w28b2-mock", "icon": "🏆", "title": "Mock Star", "desc": "Đề thi thử Key 1 đạt 70% trở lên (23/32).", "where": "class", "auto": [{"quiz": "tan-keymock1", "pct": 0.7, "by": "2027-06-15"}]},
   {"id": "w28b2-time", "icon": "⏱️", "title": "On Time", "desc": "Làm xong và nộp đề thi thử trong 40 phút.", "where": "class"}
  ]},
  {"id": "tan-w29b1", "date": "2027-06-17", "title": "Chữa đề Key 1: Review the mock test + Speaking mock", "missions": [
   {"id": "w29b1-fix", "icon": "🔍", "title": "Error Hunter", "desc": "Tự tìm và sửa ít nhất 5 câu sai trong đề thi thử Key 1.", "where": "class"},
   {"id": "w29b1-speak", "icon": "🎤", "title": "Speaking Star", "desc": "Làm Speaking mock Part 1 và Part 2, nói cả câu, có lý do.", "where": "class"},
   {"id": "w29b1-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 55 đạt 70% trở lên, nộp đúng hạn (22/06).", "where": "hw", "auto": [{"quiz": "tan-hw55", "pct": 0.7, "by": "2027-06-22"}]}
  ]},
  {"id": "tan-w29b2", "date": "2027-06-22", "title": "Key 19: Sport · từ vựng + Reading Part 1 (notices)", "missions": [
   {"id": "w29b2-warmup", "icon": "🧠", "title": "Quick Recall", "desc": "Khởi động: nói đúng ít nhất 5/6 từ của Key 18.", "where": "class"},
   {"id": "w29b2-words", "icon": "👀", "title": "Sport Spotter", "desc": "Từ mới: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w29b2-skill", "icon": "🪧", "title": "Notice Reader", "desc": "Reading Part 1: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w29b2-exit", "icon": "🎟️", "title": "Exit Ticket", "desc": "Kiểm tra cuối giờ đạt 8/10 trở lên.", "where": "class", "auto": [{"quiz": "tan-w29b2-lop", "pct": 0.8, "by": "2027-06-22"}]},
   {"id": "w29b2-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 56 đạt 70% trở lên, nộp đúng hạn (24/06).", "where": "hw", "auto": [{"quiz": "tan-hw56", "pct": 0.7, "by": "2027-06-24"}]}
  ]},
  {"id": "tan-w30b1", "date": "2027-06-24", "title": "Key 20: Sport · must, have to, should + Listening Part 4", "missions": [
   {"id": "w30b1-warmup", "icon": "🧠", "title": "Quick Recall", "desc": "Khởi động: nói đúng ít nhất 5/6 từ của Key 19.", "where": "class"},
   {"id": "w30b1-words", "icon": "👀", "title": "Rules Spotter", "desc": "Từ mới: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w30b1-skill", "icon": "📏", "title": "Rule Maker", "desc": "must / have to / should: chọn đúng ngay lần đầu ít nhất 4/6 câu.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "w30b1-exit", "icon": "🎟️", "title": "Exit Ticket", "desc": "Kiểm tra cuối giờ đạt 8/10 trở lên.", "where": "class", "auto": [{"quiz": "tan-w30b1-lop", "pct": 0.8, "by": "2027-06-24"}]},
   {"id": "w30b1-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 57 đạt 70% trở lên, nộp đúng hạn (29/06).", "where": "hw", "auto": [{"quiz": "tan-hw57", "pct": 0.7, "by": "2027-06-29"}]}
  ]},
  {"id": "tan-w30b2", "date": "2027-06-29", "title": "Key 21: Sport · luyện đề: Listening Parts 1–2", "missions": [
   {"id": "w30b2-warmup", "icon": "🧠", "title": "Quick Recall", "desc": "Khởi động: nói đúng ít nhất 5/6 từ của Key 20.", "where": "class"},
   {"id": "w30b2-words", "icon": "👀", "title": "Prize Spotter", "desc": "Từ mới: chọn đúng ngay lần đầu ít nhất 3/4 câu.", "where": "class", "deck": {"firstTry": 3}},
   {"id": "w30b2-skill", "icon": "✏️", "title": "Info Catcher", "desc": "Listening Parts 1–2: chọn đúng ngay lần đầu ít nhất 4/6 câu.", "where": "class", "deck": {"firstTry": 4}},
   {"id": "w30b2-exit", "icon": "🎟️", "title": "Exit Ticket", "desc": "Kiểm tra cuối giờ đạt 8/10 trở lên.", "where": "class", "auto": [{"quiz": "tan-w30b2-lop", "pct": 0.8, "by": "2027-06-29"}]},
   {"id": "w30b2-hw", "icon": "🏠", "title": "Homework Hero", "desc": "Bài 58 đạt 70% trở lên, nộp đúng hạn (01/07).", "where": "hw", "auto": [{"quiz": "tan-hw58", "pct": 0.7, "by": "2027-07-01"}]}
  ]}
 ]
};
