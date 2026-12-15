// Slide trình chiếu buổi 15/12 của Nhã. Mở: slides.html?id=b1-review2
// Cách viết slide: xem data/slides-tan-w1b1.js và slides.html. Mission lấy từ data/missions-nha.js (buổi có id trùng "id").
window.DECK = {
 "id": "b1-review2",
 "title": "Review 2: Units 3 & 4",
 "student": "nha",
 "slides": [
  {"type": "title", "kicker": "Destination B1 · Review 2", "title": "Review Day 📝", "sub": "Units 3 & 4 · Thứ 3, 15/12", "bubble": "Let's see how much you remember! 💪", "art": "📝🧠", "note": "Ôn nhanh Unit 3 & 4 (khoảng 15′) → mẹo làm bài → Review 2 (khoảng 30′) → chữa lỗi."},
  {"type": "missions"},
  {"type": "flip", "front": "w", "mission": "r2-recall", "title": "Quick Recall 🧠", "sub": "Nói nghĩa tiếng Việt trước, rồi lật thẻ!", "cards": [{"art": "🔁", "w": "used to", "vi": "đã từng (nay không còn)"}, {"art": "⏰", "w": "get used to", "vi": "dần quen với"}, {"art": "🏸", "w": "take up", "vi": "bắt đầu (một sở thích)"}, {"art": "📅", "w": "put off", "vi": "hoãn lại"}, {"art": "🤺", "w": "opponent", "vi": "đối thủ"}, {"art": "🏟️", "w": "spectator", "vi": "khán giả xem trực tiếp"}], "note": "Nhã nói nghĩa, không nhìn sách. Đúng 5/6 → bấm ✓ Done."},
  {"type": "section", "n": "1", "title": "Past time ⏳", "sub": "Unit 3 trong 1 phút", "arts": ["⏪", "🔁", "📖"]},
  {"type": "rule", "title": "Past tenses recap ⏳", "sub": "Việc này **đang** diễn ra, xảy ra **trước**, **kéo dài**, hay là **thói quen**?", "rows": [["I [[was cooking]] when he [[rang]].", "**đang** làm + **xen vào**"], ["When I arrived, the film [[had started]].", "xảy ra **trước**"], ["Her eyes were red: she [[had been crying]].", "**kéo dài** đến lúc đó"], ["We [[used to]] / [[would]] swim there.", "**thói quen** cũ"]], "ask": 1, "note": "Vẽ trục thời gian lên bảng. Mỗi dòng: Nhã đọc câu, tự nói việc nào đang diễn ra / xảy ra trước / kéo dài / thói quen, rồi bấm ▶ hiện đáp án. Dòng 2: so sánh 'the film started when I arrived' (vừa đến thì phim mới chiếu). Dòng 4: trạng thái chỉ dùng used to (I used to have long hair, không dùng would)."},
  {"type": "gap", "q": "While I ___ my homework, the lights went out.", "opts": ["did", "was doing", "had done"], "a": 1, "why": "Việc **đang diễn ra** bị xen vào → past continuous."},
  {"type": "gap", "q": "By the time we got there, the match ___.", "opts": ["started", "had started", "has started"], "a": 1, "why": "**By the time** + quá khứ → việc kia **had** + V3."},
  {"type": "gap", "q": "I ___ have long hair, but now it's short.", "opts": ["used to", "would", "was used to"], "a": 0, "why": "Trạng thái trong quá khứ → **used to** (không dùng would)."},
  {"type": "gap", "q": "I'm not used to ___ up so early.", "opts": ["get", "getting", "got"], "a": 1, "why": "**be used to + V-ing** = quen với."},
  {"type": "section", "n": "2", "title": "Hobbies & sport 🏅", "sub": "Unit 4 trong 1 phút", "arts": ["⚽", "🏸", "⛸️"]},
  {"type": "gap", "q": "Let's go ice skating at the ___.", "opts": ["rink", "court", "ring"], "a": 0, "why": "Sân băng → **rink**. ring = võ đài."},
  {"type": "gap", "q": "Do you want to join ___? We need one more player.", "opts": ["in", "up", "on"], "a": 0, "why": "**join in** = tham gia cùng."},
  {"type": "gap", "q": "I take great pleasure ___ helping beginners.", "opts": ["in", "from", "of"], "a": 0, "why": "**take pleasure in** sth/doing."},
  {"type": "gap", "q": "Our team ___ the final 2–1!", "opts": ["won", "beat", "scored"], "a": 0, "why": "**win** + trận đấu, giải · **beat** + đối thủ · **score** + bàn, điểm."},
  {"type": "gap", "q": "The tennis ___ starts tomorrow. (COMPETE)", "opts": ["competitor", "competition", "competitive"], "a": 1, "why": "Sau **The tennis** cần danh từ chỉ sự việc → **competition** (cuộc thi)."},
  {"type": "gap", "q": "She's a very ___ player – she hates losing. (COMPETE)", "opts": ["competition", "competitive", "competitively"], "a": 1, "why": "Trước danh từ **player** cần tính từ → **competitive**."},
  {"type": "section", "n": "3", "title": "Test tricks 🎯", "sub": "Mẹo cho từng dạng bài trong Review 2", "arts": ["🔤", "🔑", "✏️"]},
  {"type": "rule", "title": "Before you start 🎯", "ask": 1, "say": "none", "sub": "Nhã nói mẹo trước, rồi bấm ▶ hiện đáp án", "rows": [["Word formation: [[từ loại]]", "Sau **the** → n · trước n → adj"], ["Key word: [[giữ nguyên từ]]", "Viết **2–5 từ**, đúng nghĩa câu gốc"], ["Cloze, MCQ: [[đọc cả câu]]", "Nhìn trước và sau. **Không bỏ trống!**"]]},
  {"type": "gap", "sub": "Key word: HAD", "q": "The film started before we arrived. → When we arrived, the film ___.", "opts": ["had already started", "has already started", "already started"], "a": 0, "why": "Việc xảy ra **trước** một việc quá khứ → **had + V3**. Giữ nguyên từ **HAD**."},
  {"type": "link", "mission": "r2-score", "title": "Review 2 📝", "sub": "31 câu · khoảng 30 phút. Cần đạt **60%** trở lên. Làm xong bấm **Nộp bài**!", "href": "quiz.html?id=review2", "btn": "Start ▶", "art": "📝", "note": "Bài nộp đạt 60% → mission Review 60 tự hoàn thành."},
  {"type": "read", "mission": "r2-errors", "title": "Error Hunter 🔍", "sub": "Mỗi câu có MỘT lỗi. Tìm và sửa!", "art": "🔍", "text": ["Sau khi nộp bài, xem lại các câu sai trong Review 2.", "Thử sửa 4 câu này trước để khởi động."], "qs": [["I was knowing her when we were children.", "I **knew** her… (know không dùng tiếp diễn)"], ["When I got home, my sister already left.", "my sister **had** already **left**"], ["We beat the match 3–0!", "We **won** the match 3–0!"], ["She's interested on joining the club.", "interested **in** joining"]], "note": "Tự tìm và sửa ít nhất 3 lỗi trong bài Review 2 → ✓ Done."},
  {"type": "missions", "report": true},
  {"type": "end", "title": "Great job, Nhã! 🌟", "sub": "Next: Unit 5 – Future time 🔮", "art": "🌟📚"}
 ]
};
