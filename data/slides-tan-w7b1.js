// Slide trình chiếu Buổi 11 của Tan. Mở: slides.html?id=tan-w7b1
// Cách viết slide: xem data/slides-tan-w1b1.js và slides.html. "art" = tên hình trong slides/art.js hoặc emoji.
window.DECK = {
 "id": "tan-w7b1",
 "title": "Buổi 11: Places & directions (Speaking)",
 "student": "tan",
 "slides": [
  {"type": "title", "kicker": "A2 Flyers · Buổi 11", "title": "Find the Way", "sub": "Places & directions · Thứ 3, 12/01", "bubble": "Excuse me, where’s the museum? 🗺️", "art": "🗺️", "note": "Vị trí (opposite, between, behind…) → chỉ đường → Speaking: tìm điểm khác nhau, hỏi đường."},
  {"type": "missions"},
  {"type": "flip", "title": "Warm-up: Sports words 🧠", "sub": "Từ của Buổi 10", "cards": [{"art": "🏑", "w": "hockey", "vi": "khúc côn cầu"}, {"art": "⛳", "w": "golf", "vi": "đánh gôn"}, {"art": "🛷", "w": "sledge", "vi": "xe trượt tuyết"}, {"art": "🏁", "w": "race", "vi": "cuộc đua"}, {"art": "🏆", "w": "prize", "vi": "giải thưởng"}, {"art": "👥", "w": "team", "vi": "đội"}]},
  {"type": "section", "n": "1", "title": "Where is it? 📍", "sub": "Vị trí", "arts": ["↔️", "🏠", "🌳"]},
  {"type": "word", "group": "Where is it?", "art": "🏦↔️🏪", "w": "opposite", "pos": "preposition", "vi": "đối diện", "ex": "The bank is **opposite** the park."},
  {"type": "word", "group": "Where is it?", "art": "🏠🏪🏠", "w": "between", "pos": "preposition", "vi": "ở giữa", "ex": "The shop is **between** the café and the bank."},
  {"type": "word", "group": "Where is it?", "art": "🌳🏠", "w": "behind", "pos": "preposition", "vi": "phía sau", "ex": "The garden is **behind** the house."},
  {"type": "word", "group": "Where is it?", "art": "↩️", "w": "corner", "pos": "noun", "vi": "góc phố", "ex": "The museum is on the **corner**."},
  {"type": "word", "group": "Where is it?", "art": "⬆️", "w": "straight", "pos": "adv", "vi": "thẳng", "ex": "Go **straight** on and turn left."},
  {"type": "section", "n": "2", "title": "In town 🏙️", "sub": "Trong thành phố", "arts": ["🏛️", "🗺️", "🌉"]},
  {"type": "word", "group": "In town", "art": "🏛️", "w": "museum", "pos": "noun", "vi": "bảo tàng", "ex": "We saw dinosaurs at the **museum**."},
  {"type": "word", "group": "In town", "art": "🗺️", "w": "map", "pos": "noun", "vi": "bản đồ", "ex": "Let’s look at the **map**."},
  {"type": "word", "group": "In town", "art": "🌉", "w": "bridge", "pos": "noun", "vi": "cây cầu", "ex": "Walk over the **bridge** to get to the castle."},
  {"type": "pick", "mission": "w7b1-where", "q": "🏦 🏪 ☕ – The shop is **___** the bank and the café.", "a": 1, "opts": [{"art": "🌳🏠", "w": "behind"}, {"art": "🏠🏪🏠", "w": "between"}, {"art": "🏦↔️🏪", "w": "opposite"}], "note": "Tan nói đáp án trước, giáo viên bấm. Đúng ngay lần đầu 3/4 → mission tự hoàn thành."},
  {"type": "pick", "mission": "w7b1-where", "q": "The garden is at the **back** of the house. It’s ___ the house.", "a": 0, "opts": [{"art": "🌳🏠", "w": "behind"}, {"art": "⬆️", "w": "straight"}, {"art": "🏠🏪🏠", "w": "between"}], "note": "Tan nói đáp án trước, giáo viên bấm. Đúng ngay lần đầu 3/4 → mission tự hoàn thành."},
  {"type": "pick", "mission": "w7b1-where", "q": "You walk over this to **cross a river**.", "a": 2, "opts": [{"art": "🗺️", "w": "map"}, {"art": "🏛️", "w": "museum"}, {"art": "🌉", "w": "bridge"}], "note": "Tan nói đáp án trước, giáo viên bấm. Đúng ngay lần đầu 3/4 → mission tự hoàn thành."},
  {"type": "pick", "mission": "w7b1-where", "q": "You can see **old things** and **dinosaur bones** here.", "a": 1, "opts": [{"art": "🌉", "w": "bridge"}, {"art": "🏛️", "w": "museum"}, {"art": "↩️", "w": "corner"}], "note": "Tan nói đáp án trước, giáo viên bấm. Đúng ngay lần đầu 3/4 → mission tự hoàn thành."},
  {"type": "rule", "title": "Giving directions 🧭", "sub": "Chỉ đường", "rows": [["[[Go straight on]].", "**đi thẳng**"], ["[[Turn left]] / [[turn right]] at the corner.", "**rẽ trái** / **rẽ phải** ở góc phố"], ["[[Go over]] the bridge.", "**đi qua** cầu"], ["It’s [[next to]] / [[opposite]] the bank.", "**bên cạnh** / **đối diện**"]]},
  {"type": "chat", "mission": "w7b1-guide", "title": "Tour guide 💬", "sub": "Tan làm hướng dẫn viên, rồi đổi vai!", "pairs": [["Excuse me, [[how do I get to]] the museum?", "**Go straight on** and **turn left**. It’s **opposite** the park."], ["[[Is it far]]?", "**No, it isn’t.** About five minutes."]], "note": "Tan chỉ đường đúng cho 3 địa điểm trên bản đồ (không nhìn câu mẫu) → bấm ✓ Done."},
  {"type": "reply", "title": "What do you say? 💬", "q": "Excuse me, [[is there]] a bank near here?", "opts": ["Yes, there’s one on the corner.", "Yes, I am.", "It’s ten o’clock."], "a": 0},
  {"type": "reply", "title": "What do you say? 💬", "q": "[[How long]] does it take to walk there?", "opts": ["By bus.", "About ten minutes.", "Next to the bank."], "a": 1},
  {"type": "cols", "mission": "w7b1-diff", "title": "Speaking: find the differences 🔍", "sub": "Tranh của Tan khác tranh của cô thế nào?", "items": [{"w": "My picture", "art": "🏦🌳", "clue": "In my picture, the park is **opposite** the bank.", "vi": "Tranh của em", "c": "#0ea5e9"}, {"w": "Your picture", "art": "🏦🏫", "clue": "In your picture, the school is opposite the bank.", "vi": "Tranh của cô", "c": "#f97316"}], "note": "Speaking Part 1: giáo viên tả tranh của mình, Tan nói điểm khác. Nói đúng 4 điểm khác → bấm ✓ Done."},
  {"type": "link", "mission": "w7b1-exit", "title": "Exit ticket 🎟️", "sub": "10 câu · khoảng 5 phút. Làm xong bấm **Nộp bài** nhé!", "href": "quiz.html?id=tan-w7b1-lop", "btn": "Start ▶", "art": "dino"},
  {"type": "hw", "mission": "w7b1-hw", "title": "Homework 🏠", "sub": "Vào trang chủ → mục Bài về nhà", "items": [{"t": "Bài 14 – Chỉ đường", "d": "Từ vựng địa điểm, vị trí, hỏi–đáp đường đi, viết đường từ nhà đến trường. ~20 phút.", "due": "Thứ 5, 14/01"}], "note": "Đạt 11/15 và nộp trước hết ngày 14/01 → mission tự hoàn thành."},
  {"type": "missions", "report": true},
  {"type": "end", "title": "Great guide, Tan! 🗺️", "sub": "Thursday: Telling a story 📖", "art": "🗺️⭐"}
 ]
};
