// Slide trình chiếu buổi 02/02 của Nhã. Mở: slides.html?id=b1-review4 · Giáo án: giaoan.html?id=b1-review4
// Cách viết slide: xem data/slides-tan-w1b1.js và slides.html. Mission lấy từ data/missions-nha.js (buổi có id trùng "id").
window.DECK = {
 "id": "b1-review4",
 "title": "Review 4: Units 7 & 8",
 "student": "nha",
 "plan": {"time": "45 phút", "goals": ["Ôn nhanh Unit 7 (mạo từ, danh từ đếm được, từ chỉ số lượng) và Unit 8 (The media).", "Làm Review 4 đạt 60% trở lên.", "Tự tìm và sửa ít nhất 3 lỗi sai."], "steps": [["2′", "Chào, xem mission", "Slide Today’s missions.", "1–2"], ["5′", "Quick Recall", "Nhã nói nghĩa trước khi lật thẻ.", "3"], ["8′", "Ôn nhanh, mẹo làm bài", "6 câu chọn ôn Unit 7 và 8 (Nhã nói lý do), rồi slide Before you start: nhắc các dạng bài.", "4–12"], ["25′", "Review 4", "Nhã tự làm, không gợi ý. Hết giờ nộp bài, phần còn lại làm ở nhà.", "13"], ["5′", "Chữa lỗi, tổng kết", "Mở kết quả, Nhã tự tìm lỗi của 3 câu sai. Mission report.", "14–16"]], "hw": "Làm nốt Review 4 nếu chưa xong (gộp điểm cao nhất từng phần). Chuẩn bị: Unit 9 – Conditionals.", "tips": ["Nếu Nhã làm chậm, ưu tiên phần viết lại câu (2 điểm mỗi câu)."]},
 "slides": [
  {"type": "title", "kicker": "Destination B1 · Review 4", "title": "Review Day 📝", "sub": "Units 7 & 8 · Thứ 3, 02/02", "bubble": "First review of February!", "art": "📝🧠", "note": "Ôn nhanh Unit 7 & 8 (khoảng 15′) → mẹo làm bài → Review 4 (khoảng 30′) → chữa lỗi."},
  {"type": "missions"},
  {"type": "flip", "front": "w", "title": "Quick Recall 🧠", "sub": "Nói nghĩa tiếng Việt trước, rồi lật thẻ!", "cards": [{"art": "💬", "w": "a piece of advice", "vi": "một lời khuyên"}, {"art": "🤏", "w": "a few / a little", "vi": "một vài / một chút"}, {"art": "📉", "w": "fewer", "vi": "ít … hơn (đếm được)"}, {"art": "👥", "w": "audience", "vi": "khán giả (trường quay)"}, {"art": "💿", "w": "come out", "vi": "phát hành"}, {"art": "💡", "w": "find out", "vi": "phát hiện ra"}], "mission": "r4-recall"},
  {"type": "section", "n": "1", "title": "Articles & quantifiers 📘", "sub": "Unit 7 trong 1 phút", "arts": ["🔤", "⚖️"]},
  {"type": "gap", "q": "The news ___ very surprising.", "opts": ["were", "was", "are"], "a": 1, "why": "**news** không đếm được → số ít."},
  {"type": "gap", "q": "There are ___ cars than before.", "opts": ["less", "fewer", "little"], "a": 1, "why": "cars đếm được → **fewer**."},
  {"type": "gap", "q": "___ of my classmates has a laptop.", "opts": ["All", "Each", "Most"], "a": 1, "why": "**has** số ít → **Each** of."},
  {"type": "section", "n": "2", "title": "The media 📺", "sub": "Unit 8 trong 1 phút", "arts": ["📰", "📺"]},
  {"type": "gap", "q": "Millions of ___ watched the final on TV.", "opts": ["spectators", "viewers", "audience"], "a": 1, "why": "Xem trên TV → **viewers**."},
  {"type": "gap", "q": "This is boring. Let's switch ___.", "opts": ["over", "out", "up"], "a": 0, "why": "**switch over** = chuyển kênh."},
  {"type": "gap", "q": "The documentary was really ___. (INFORM)", "opts": ["information", "informative", "informed"], "a": 1, "why": "Sau **really** cần tính từ → **informative**."},
  {"type": "rule", "title": "Before you start 🎯", "ask": 1, "say": "none", "sub": "Nhã nói mẹo trước, rồi bấm ▶ hiện đáp án", "rows": [["Cloze: [[nhìn danh từ sau chỗ trống]]", "đếm được? → a/an, many, a few · không đếm được → much, a little"], ["Word formation: [[từ loại]]", "sau **a / the** → n · sau **very / really** → adj"], ["Key word: [[giữ nguyên từ]]", "viết **2–5 từ**, phrasal verb chia đúng thì"], ["MCQ: [[đọc cả câu]]", "audience / viewers / spectators · on TV · live"]]},
  {"type": "link", "mission": "r4-score", "title": "Review 4 📝", "sub": "30 câu · khoảng 30 phút. Cần đạt **60%** trở lên. Làm xong bấm **Nộp bài**!", "href": "quiz.html?id=review4", "btn": "Start ▶", "art": "📝", "note": "Bài nộp đạt 60% → mission Review 60 tự hoàn thành."},
  {"type": "rule", "mission": "r4-errors", "ask": 1, "say": "b", "title": "Error Hunter 🔍", "sub": "Mỗi câu có MỘT lỗi. Tìm và sửa!", "rows": [["She gave me [[an advice]].", "She gave me **some advice / a piece of advice**."], ["The police [[is]] here.", "The police **are** here."], ["I watched it [[in]] TV.", "I watched it **on** TV."], ["The show was a big [[successful]].", "The show was a big **success**."]], "note": "Sau đó mở bài Review 4 đã nộp, Nhã tự sửa thêm 3 câu sai → ✓ Done."},
  {"type": "missions", "report": true},
  {"type": "end", "title": "Great work, Nhã! 🌟", "sub": "Next: Unit 9 🚀", "art": "🌟📚"}
 ]
};
