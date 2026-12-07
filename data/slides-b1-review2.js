// Slide trình chiếu buổi 10/12 của Nhã. Mở: slides.html?id=b1-review2
// Cách viết slide: xem data/slides-tan-w1b1.js và slides.html. Mission lấy từ data/missions-nha.js (buổi có id trùng "id").
window.DECK = {
 "id": "b1-review2",
 "title": "Review 2: Units 3 & 4",
 "student": "nha",
 "slides": [
  {"type": "title", "kicker": "Destination B1 · Review 2", "title": "Review Day 📝", "sub": "Units 3 & 4 · Thứ 5, 10/12", "bubble": "Let's see how much you remember! 💪", "art": "📝🧠", "note": "Ôn nhanh 10 phút → làm bài Review 2 (khoảng 30 phút) → cùng tìm lỗi sai."},
  {"type": "missions"},
  {"type": "section", "n": "1", "title": "Past time ⏳", "sub": "Unit 3 trong 1 phút", "arts": ["⏪", "🔁", "📖"]},
  {"type": "rule", "title": "Past tenses recap ⏳", "sub": "Chọn thì theo **mốc thời gian** trong câu", "rows": [["I [[was taking]] a shower when the phone [[rang]].", "**đang làm** (past continuous) + **xen vào** (past simple)"], ["When I arrived, the film [[had started]].", "**xảy ra trước** một việc quá khứ → past perfect"], ["Her eyes were red because she [[had been crying]].", "**kéo dài trước** việc quá khứ → past perfect continuous"], ["We [[used to]] / [[would]] swim in the lake.", "**thói quen** trong quá khứ (would: chỉ hành động)"]]},
  {"type": "gap", "q": "While I ___ my homework, the lights went out.", "opts": ["did", "was doing", "had done"], "a": 1, "why": "Việc **đang diễn ra** bị xen vào → past continuous."},
  {"type": "gap", "q": "By the time we got there, the match ___.", "opts": ["started", "had started", "has started"], "a": 1, "why": "**By the time** + quá khứ → việc kia **had** + V3."},
  {"type": "gap", "q": "I ___ have long hair, but now it's short.", "opts": ["used to", "would", "was used to"], "a": 0, "why": "Trạng thái trong quá khứ → **used to** (không dùng would)."},
  {"type": "gap", "q": "I'm not used to ___ up so early.", "opts": ["get", "getting", "got"], "a": 1, "why": "**be used to + V-ing** = quen với."},
  {"type": "section", "n": "2", "title": "Hobbies & sport 🏅", "sub": "Unit 4 trong 1 phút", "arts": ["⚽", "🏸", "⛸️"]},
  {"type": "gap", "q": "Let's go ice skating at the ___.", "opts": ["rink", "court", "ring"], "a": 0, "why": "Sân băng → **rink**. ring = võ đài."},
  {"type": "gap", "q": "Do you want to join ___? We need one more player.", "opts": ["in", "up", "on"], "a": 0, "why": "**join in** = tham gia cùng."},
  {"type": "gap", "q": "I take great pleasure ___ helping beginners.", "opts": ["in", "from", "of"], "a": 0, "why": "**take pleasure in** sth/doing."},
  {"type": "link", "mission": "r2-score", "title": "Review 2 📝", "sub": "31 câu · khoảng 30 phút. Cần đạt **60%** trở lên. Làm xong bấm **Nộp bài**!", "href": "quiz.html?id=review2", "btn": "Start ▶", "art": "📝", "note": "Bài nộp đạt 60% → mission Review 60 tự hoàn thành."},
  {"type": "read", "mission": "r2-errors", "title": "Error Hunter 🔍", "sub": "Mỗi câu có MỘT lỗi. Tìm và sửa!", "art": "🔍", "text": ["Sau khi nộp bài, xem lại các câu sai trong Review 2.", "Thử sửa 4 câu này trước để khởi động."], "qs": [["I was knowing her when we were children.", "I **knew** her… (know không dùng tiếp diễn)"], ["When I got home, my sister already left.", "my sister **had** already **left**"], ["We beat the match 3–0!", "We **won** the match 3–0!"], ["She's interested on joining the club.", "interested **in** joining"]], "note": "Tự tìm và sửa ít nhất 3 lỗi trong bài Review 2 → ✓ Done."},
  {"type": "missions", "report": true},
  {"type": "end", "title": "Great job, Nhã! 🌟", "sub": "Next: Unit 5 – Future time 🔮", "art": "🌟📚"}
 ]
};
