// Slide trình chiếu buổi 22/04 của Nhã. Mở: slides.html?id=b1-progress1 · Giáo án: giaoan.html?id=b1-progress1
// Cách viết slide: xem data/slides-tan-w1b1.js và slides.html. Mission lấy từ data/missions-nha.js (buổi có id trùng "id"). "plan" = giáo án.
window.DECK = {
 "id": "b1-progress1",
 "title": "Progress Test 1: Units 1–14",
 "student": "nha",
 "plan": {"time": "45 phút", "goals": ["Làm Progress Test 1 (Units 1–14) trong khoảng 40 phút, đạt 60% trở lên.", "Tự nhận ra điểm mạnh, điểm cần ôn."], "steps": [["2′", "Chào, xem mission", "Slide Today’s missions.", "1–2"], ["3′", "Mẹo làm bài", "Slide ask: Nhã nói mẹo trước.", "3"], ["38′", "Progress Test 1", "Nhã tự làm, không gợi ý, bấm giờ.", "4"], ["2′", "Xem kết quả", "Slide After the test: nói điểm mạnh, điểm yếu (nếu hết giờ thì làm ở đầu buổi sau).", "5–7"]], "hw": "Không có bài mới. Xem lại các câu sai trong Progress Test 1.", "tips": ["Ghi điểm từng phần để chọn nội dung ôn trong tháng 5."], "prep": ["Đồng hồ bấm giờ 40 phút."]},
 "slides": [
  {"type": "title", "kicker": "Destination B1 · Progress Test 1", "title": "Halfway There! 🏁", "sub": "Units 1–14 · Thứ 5, 22/04", "bubble": "Half of the book done!", "art": "🏁📘", "note": "Khởi động nhanh (5′) → Progress Test 1 (40 câu, khoảng 40′). Giáo viên không gợi ý. Chữa lỗi ở đầu buổi sau."},
  {"type": "missions"},
  {"type": "rule", "mission": "pt1-ready", "ask": 1, "say": "none", "title": "Before you start 💡", "sub": "Nhã nói mẹo trước, rồi bấm ▶", "rows": [["**A** – ngữ pháp", "nhìn từ khoá thời gian: every day, while, already, as soon as, if"], ["**B** – từ vựng", "cặp dễ nhầm: steal/rob, win/beat, invent/discover"], ["**C** – điền một từ", "giới từ, than, never, will"], ["**D** – đổi dạng từ", "từ loại? phủ định? (il-, un-)"], ["**E** – viết lại câu", "**2–5 từ**, giữ nguyên từ cho sẵn"]]},
  {"type": "link", "mission": "pt1-score", "title": "Progress Test 1 🏁", "sub": "40 câu · khoảng **40 phút**. Cần đạt **60%** trở lên.", "href": "quiz.html?id=progress1", "btn": "Start ▶", "art": "🏁", "note": "Bấm giờ 40 phút. Đạt 60% → mission tự hoàn thành."},
  {"type": "rule", "mission": "pt1-review", "say": "none", "title": "After the test 🔍", "sub": "Xem kết quả theo từng phần", "rows": [["Phần nào đúng nhiều nhất?", "điểm mạnh"], ["Phần nào sai nhiều nhất?", "ôn lại Unit tương ứng"], ["Chọn 3 câu sai", "nói vì sao sai"]], "note": "Nhã nói điểm mạnh, điểm yếu và sửa 3 câu sai → ✓ Done."},
  {"type": "missions", "report": true},
  {"type": "end", "title": "Halfway there, Nhã! 🏁", "sub": "Thursday: Unit 15 – The passive", "art": "🏁✨"}
 ]
};
