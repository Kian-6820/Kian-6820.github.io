// ===== MISSION CỦA NHÃ (cú pháp JSON) =====
// Cách viết giống data/missions-tan.js (xem chú thích ở đó). Tiến độ nằm trong data/missions-progress.json, không sửa tay.
//
// Nhã: mỗi buổi 2–3 mission (ít hơn Tan), bài luyện tập chỉ cần 60% trở lên.
// Mốc tháng tính như Tan: số mission tối thiểu mỗi buổi × số buổi trong tháng.
//   Tháng 12/2026 có 10 buổi × 2 = 20 (Big Gift), Small Gift = 75% → 15. Mỗi tháng sau +10%, làm tròn lên.
// Sau khi sửa: tăng version trong config.js.
window.MISSIONS = {
 "sid": "nha",
 "name": "Nhã",
 "goal": {"month": "2026-12", "base": 20, "growth": 0.1, "small": 0.75, "targets": {}},
 "sessions": [
  {"id": "b1-unit3", "date": "2026-12-01", "title": "Unit 3: Past time", "missions": [
   {"id": "u3-story", "icon": "🗣️", "title": "Story Time", "desc": "Kể một chuyện đã xảy ra, ít nhất 4 câu, có cả past simple và past continuous.", "where": "class"},
   {"id": "u3-practice", "icon": "🎯", "title": "Practice 60", "desc": "Bài luyện tập Unit 3 đạt 60% trở lên, nộp trước hết ngày 05/12.", "where": "hw", "auto": [{"quiz": "b1-unit3", "pct": 0.6, "by": "2026-12-05"}]}
  ]},
  {"id": "b1-unit4", "date": "2026-12-03", "title": "Unit 4: Hobbies, sport and games", "missions": [
   {"id": "u4-talk", "icon": "🗣️", "title": "Talk About It", "desc": "Dùng ít nhất 3 phrasal verb của Unit 4 (take up, give up, go in for…) để nói về sở thích của mình.", "where": "class"},
   {"id": "u4-practice", "icon": "🎯", "title": "Practice 60", "desc": "Bài luyện tập Unit 4 đạt 60% trở lên, nộp trước hết ngày 07/12.", "where": "hw", "auto": [{"quiz": "b1-unit4", "pct": 0.6, "by": "2026-12-07"}]},
   {"id": "u4-fix", "icon": "🔁", "title": "Fix It", "desc": "Xem lại bài luyện tập Unit 4, tự sửa và giải thích được ít nhất 3 câu sai.", "where": "bonus"}
  ]},
  {"id": "b1-review2", "date": "2026-12-08", "title": "Review 2: Units 3 & 4", "missions": [
   {"id": "r2-score", "icon": "📝", "title": "Review 60", "desc": "Bài Review 2 đạt 60% trở lên.", "where": "class"},
   {"id": "r2-errors", "icon": "🔍", "title": "Error Hunter", "desc": "Tự tìm và sửa ít nhất 3 lỗi sai trong bài Review 2.", "where": "class"}
  ]}
 ]
};
