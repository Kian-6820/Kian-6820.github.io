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
 "goal": {"month": "2026-12", "base": 30, "growth": 0.1, "small": 0.75, "targets": {}},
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
  ]}
 ]
};
