// ===== DANH MỤC LỚP, HỌC SINH VÀ BÀI HỌC =====
// File này dùng chung cho trang chủ, trang làm bài, trang phụ huynh và Apps Script (email hằng tuần).
// Viết đúng cú pháp JSON: tên trường và chữ đều đặt trong dấu nháy kép "...", giữa các dòng có dấu phẩy, dòng cuối của danh sách KHÔNG có dấu phẩy.
//
// students: học sinh. id = mã (dùng trong link riêng index.html#hs=<id>), g = thư mục của học sinh.
// groups: thư mục. who = tiêu đề lớn, name = trình độ, days = thứ có buổi học (0 = Chủ nhật, 2 = Thứ 3, 4 = Thứ 5…), time = giờ học,
//   c1/c2 = hai màu chủ đạo (#rrggbb), stickers = emoji trang trí, links = link ở đầu thư mục, open = mở sẵn lần đầu,
//   words = các từ chạy trong dải chữ ở trang chủ (mỗi lớp một hàng, xen kẽ nhau).
// secs: thứ tự và biểu tượng các nhóm bài.
// list: các bài. g = thư mục, sec = nhóm bài, lesson: 1 = trang bài giảng, hide: true = ẩn khỏi trang chủ.
//   Bài giảng theo buổi: "sec": "Bài học", "lesson": 1, "qid" = mã bài kiểm tra cuối giờ. Ngày học lấy từ lộ trình data/<mã thư mục>-plan.js
//   (buổi có "id" trùng với mã bài giảng). Bài không có trong lộ trình có thể ghi "date": "YYYY-MM-DD".
//   Bài về nhà: "sec": "Bài về nhà", "due": "YYYY-MM-DD" (hạn nộp), "from": "YYYY-MM-DD" (ngày bắt đầu hiện bài).
// Sau khi sửa: tăng version trong config.js.
window.CATALOG = {
 "students": [
  {"id": "nha", "name": "Nhã", "g": "b1"},
  {"id": "tan", "name": "Tan", "g": "flyers"}
 ],
 "groups": [
  {"id": "b1", "who": "Dành cho Nhã", "icon": "🌷", "name": "B1+ Upper-Intermediate", "days": [2, 4], "time": "18:15–19:00", "c1": "#d45d8c", "c2": "#8b5cf6", "stickers": ["🌸", "☕", "📖", "✨", "🌙"], "desc": "Ngữ pháp và từ vựng theo từng Unit, kèm bài Review sau mỗi 2 Unit. Mỗi ngày một chút nhé ☕", "open": true, "links": [["schedule.html?g=b1", "📅 Lộ trình học"]], "words": ["journey", "destination", "fare", "abroad", "sightseeing", "set off", "check in", "see off", "take off", "catch up with", "excursion", "delay", "take up", "give up", "go in for", "join in", "referee", "opponent", "spectator", "championship", "amateur", "score a goal"]},
  {"id": "flyers", "who": "Dành cho Tan", "icon": "🦖", "name": "A2 Flyers", "days": [2, 4], "time": "19:00–19:40", "c1": "#0ea5e9", "c2": "#16a34a", "stickers": ["🚀", "⚽", "⭐", "🦕", "🎈"], "desc": "Từ vựng và kỹ năng làm đề Flyers theo từng buổi, kèm bài về nhà sau mỗi buổi. Sẵn sàng chưa nào? 🚀", "links": [["schedule.html?g=flyers", "📅 Lộ trình học"]], "words": ["motorway", "tyre", "engine", "ambulance", "waiter", "dentist", "businessman", "calendar", "diary", "dictionary", "postcard", "desert", "ocean", "cave", "woods", "bridge", "island", "circus", "clown", "balloon"]}
 ],
 "secs": {"Bài về nhà": "🏠", "Bài học": "📘", "Review": "📝", "Đề luyện": "🧩"},
 "list": [
  {"id": "b1-unit1", "g": "b1", "sec": "Bài học", "lesson": 1, "title": "Unit 1: Present time", "desc": "Bài ngữ pháp. Sách: trang 8–11.", "pts": ["Present simple & present continuous", "Present perfect simple & continuous", "Stative verbs, động từ có hai nghĩa (have, think, see...)", "Khác biệt Anh–Mỹ và lỗi thường gặp"], "n": 59, "max": 64},
  {"id": "b1-unit2", "g": "b1", "sec": "Bài học", "lesson": 1, "title": "Unit 2: Travel and transport", "desc": "Bài từ vựng. Sách: trang 12–15.", "pts": ["15 nhóm từ dễ nhầm (journey/trip/travel, fare/ticket/fee, arrive/reach...)", "15 phrasal verbs (check in, set off, see off, take off...)", "Collocations, word patterns, word formation"], "n": 56, "max": 62},
  {"id": "b1-unit3", "g": "b1", "sec": "Bài học", "lesson": 1, "title": "Unit 3: Past time", "desc": "Bài ngữ pháp. Sách: trang 18–23.", "pts": ["Past simple & past continuous", "Past perfect simple & continuous", "would, used to, be/get used to", "Lỗi thường gặp"], "n": 60, "max": 65},
  {"id": "b1-unit4", "g": "b1", "sec": "Bài học", "lesson": 1, "title": "Unit 4: Hobbies, sport and games", "desc": "Bài từ vựng. Sách: trang 24–27.", "pts": ["18 nhóm từ dễ nhầm (pitch/court/course, win/beat/score...)", "14 phrasal verbs (put off, take up, go in for...)", "Collocations, word patterns, word formation"], "n": 56, "max": 62},
  {"id": "review1", "g": "b1", "sec": "Review", "title": "Review 1 – Units 1 & 2", "desc": "Điền từ, đổi dạng từ, viết lại câu, trắc nghiệm.", "n": 42, "max": 50},
  {"id": "flyers-rw", "g": "flyers", "sec": "Đề luyện", "title": "Reading & Writing", "desc": "Chọn từ, ghép hội thoại, điền từ vào truyện, viết theo tranh.", "n": 26, "max": 26},
  {"id": "tan-w1b1", "g": "flyers", "sec": "Bài học", "lesson": 1, "date": "2026-12-03", "title": "Buổi 1: Words & short answers (Part 1, 2)", "desc": "Ôn 11 từ trong đề (calendar, dictionary, tyre, waiter, engine, motorway…), mẫu hỏi–đáp Part 2, khung viết Part 7.", "n": 10, "max": 10, "qid": "tan-w1b1-lop"},
  {"id": "tan-hw1", "g": "flyers", "sec": "Bài về nhà", "due": "2026-12-05", "from": "2026-12-03", "title": "Bài 1 – Từ vựng", "desc": "Đọc định nghĩa chọn từ, viết đúng chính tả. Khoảng 10 phút.", "n": 14, "max": 14},
  {"id": "tan-hw2", "g": "flyers", "sec": "Bài về nhà", "due": "2026-12-07", "from": "2026-12-03", "title": "Bài 2 – Hỏi và đáp", "desc": "Chọn câu đáp đúng như Part 2. Khoảng 10 phút.", "n": 10, "max": 10},
  {"id": "tan-w1b2", "g": "flyers", "sec": "Bài học", "lesson": 1, "date": "2026-12-08", "title": "Buổi 2: Small words (Part 6)", "desc": "Cách làm Part 6, các từ nhỏ hay gặp (at, been, next, which, watching…), từ vựng nơi chốn.", "n": 10, "max": 10, "qid": "tan-w1b2-lop"},
  {"id": "tan-hw3", "g": "flyers", "sec": "Bài về nhà", "due": "2026-12-10", "from": "2026-12-08", "title": "Bài 3 – Điền từ & viết", "desc": "Điền từ (có gợi ý), viết 20+ từ về 3 bức tranh rạp xiếc. Khoảng 15 phút.", "n": 10, "max": 10},
  {"id": "reading-slow-travel", "g": "b1", "sec": "Review", "hide": true, "title": "Reading: Slow Travel", "desc": "Bài đọc hiểu mẫu, 8 câu trắc nghiệm.", "n": 8, "max": 8}
 ]
};
