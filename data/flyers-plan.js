// ===== LỘ TRÌNH LỚP (cú pháp JSON) =====
// title, desc: tiêu đề và mô tả ở trang lộ trình. start: ngày buổi đầu tiên trong "sessions". days: thứ có buổi học (2 = Thứ 3, 4 = Thứ 5…).
// skip: các ngày nghỉ, dạng "2026-12-24" – các buổi sau đó tự lùi lại.
// extra: các buổi học thêm ngoài lịch thường (học bù), dạng "2026-12-05" – buổi đó học bài tiếp theo, các buổi sau tự lên sớm. done: các buổi đã học trước "start" ("date" không bắt buộc).
// sessions: các buổi theo thứ tự. k = tên buổi, type = loại buổi, id = mã bài giảng (lesson.html?id=…), để "" nếu chưa có bài.
// Sau khi sửa: tăng version trong config.js.
window.PLAN_flyers = {
 "title": "Lộ trình A2 Flyers",
 "desc": "Mỗi buổi một chủ đề từ vựng Flyers và một kỹ năng làm đề, kèm bài về nhà. Mục tiêu: lấp lỗ hổng từ vựng Movers → Flyers, làm chắc Part 2, Part 6, Part 7.",
 "start": "2026-12-03",
 "days": [2, 4],
 "skip": ["2026-12-31"],
 "extra": ["2027-01-01"],
 "done": [
  {"k": "Buổi 1", "date": "2026-12-01", "type": "Test", "title": "Đầu vào: Flyers Reading & Writing (14–18/26)", "link": "quiz.html?id=flyers-rw"}
 ],
 "sessions": [
  {"k": "Buổi 2", "type": "Vocabulary", "title": "Words & short answers (Part 1, 2)", "id": "tan-w1b1"},
  {"k": "Buổi 3", "type": "Skills", "title": "Small words (Part 6)", "id": "tan-w1b2"},
  {"k": "Review 1", "type": "Review", "title": "Mini test: Parts 1, 2, 6", "id": "tan-w3b2"},
  {"k": "Buổi 4", "type": "Vocabulary", "title": "Jobs & health (Part 1, 2)", "id": "tan-w2b1"},
  {"k": "Buổi 5", "type": "Skills", "title": "Weather & seasons (Part 6, 7)", "id": "tan-w2b2"},
  {"k": "Buổi 6", "type": "Skills", "title": "The world around us (Part 3, 4)", "id": "tan-w4b1"},
  {"k": "Buổi 7", "type": "Vocabulary", "title": "Food & materials (Part 5)", "id": "tan-w4b2"},
  {"k": "Buổi 8", "type": "Skills", "title": "Future plans: going to, will (Part 6)", "id": "tan-w5b1"},
  {"k": "Super test", "type": "Test", "title": "Ôn tập tháng 12: Buổi 2–8 (35 phút)", "id": "tan-st1"},
  {"k": "Buổi 9", "type": "Vocabulary", "title": "School & subjects (Part 2, 7)", "id": "tan-w5b2"},
  {"k": "Buổi 10", "type": "Vocabulary", "title": "Sports & leisure (Part 1, 4)", "id": "tan-w6b1"},
  {"k": "Review 2", "type": "Review", "title": "Mini test: Parts 3–7", "id": "tan-w6b2"},
  {"k": "Buổi 11", "type": "Skills", "title": "Places & directions (Speaking)", "id": "tan-w7b1"},
  {"k": "Buổi 12", "type": "Skills", "title": "Telling a story (Speaking, Part 7)", "id": "tan-w7b2"},
  {"k": "Thi thử", "type": "Mock test", "title": "Reading & Writing – full test", "id": "tan-w8b1"},
  {"k": "Chữa đề", "type": "Review", "title": "Review the mock test & next steps", "id": "tan-w8b2"}
 ]
};
