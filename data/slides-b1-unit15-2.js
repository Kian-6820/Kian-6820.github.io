// Slide trình chiếu buổi 27/04 của Nhã. Mở: slides.html?id=b1-unit15-2 · Giáo án: giaoan.html?id=b1-unit15-2
// Cách viết slide: xem data/slides-tan-w1b1.js và slides.html. Mission lấy từ data/missions-nha.js (buổi có id trùng "id"). "plan" = giáo án.
window.DECK = {
 "id": "b1-unit15-2",
 "title": "Unit 15 (2/3): Active → passive & causative",
 "student": "nha",
 "plan": {"time": "45 phút", "goals": ["Chuyển câu chủ động sang bị động, giữ nguyên thì.", "Dùng have / get something done.", "Dùng đúng thứ tự tân ngữ (give me a scarf / give a scarf to me)."], "steps": [["2′", "Chào, xem mission", "Câu hỏi mở đầu: Who cuts your hair? Do you ever have things repaired?", "1–2"], ["5′", "Warm-up", "Lật thẻ ôn bị động.", "3"], ["8′", "Active → passive", "Slide ask: Nhã viết câu bị động ra giấy trước.", "4–5"], ["5′", "have something done", "Slide Do it or have it done?: Nhã kể 3 việc nhờ người khác làm.", "6–7"], ["6′", "Luyện causative", "4 câu chọn.", "8–11"], ["5′", "Tân ngữ", "Slide rule.", "12"], ["6′", "Luyện tân ngữ", "4 câu chọn.", "13–16"], ["3′", "Tổng kết", "Mission report.", "17–18"]], "hw": "Làm phần A–C của Unit 15 Practice nếu muốn làm trước. Hạn cả bài: hết Thứ 5, 29/04.", "tips": ["have my hair cut là cụm rất hay gặp trong đề B1."]},
 "slides": [
  {"type": "title", "kicker": "Destination B1 · Unit 15 (2/3)", "title": "Get It Done 💇", "sub": "Active → passive · causative · Thứ 3, 27/04", "bubble": "Who cuts your hair?", "art": "💇✂️", "note": "Ôn bị động → chuyển chủ động sang bị động → have/get something done → tân ngữ trực tiếp, gián tiếp."},
  {"type": "missions"},
  {"type": "flip", "front": "w", "title": "Warm-up 🧠", "sub": "Nói nghĩa tiếng Việt trước, rồi lật thẻ!", "cards": [{"art": "🌍", "w": "is spoken", "vi": "được nói (hiện tại)"}, {"art": "🌉", "w": "was built", "vi": "được xây (quá khứ)"}, {"art": "🏠", "w": "is being painted", "vi": "đang được sơn"}, {"art": "📧", "w": "hasn't been sent", "vi": "chưa được gửi"}, {"art": "📮", "w": "will be delivered", "vi": "sẽ được giao"}, {"art": "🎨", "w": "by + người làm", "vi": "bởi ai"}]},
  {"type": "section", "n": "1", "title": "Active → passive 🔁", "sub": "Chuyển câu chủ động sang bị động", "arts": ["🔁", "👜", "🏫"]},
  {"type": "rule", "mission": "u15-change", "ask": 1, "title": "Change it! 🔁", "sub": "Nhã chuyển câu trước, rồi bấm ▶", "rows": [["Someone stole my wallet.", "My wallet **was stolen**."], ["They will open the new school next month.", "The new school **will be opened** next month."], ["The police are questioning him.", "He **is being questioned** by the police."], ["They have cleaned the room.", "The room **has been cleaned**."]]},
  {"type": "section", "n": "2", "title": "have something done 💇", "sub": "Thể nhờ bảo", "arts": ["💇", "🔧", "🎨"]},
  {"type": "cols", "title": "Do it or have it done? 💇", "sub": "Tự làm hay nhờ người khác làm?", "items": [{"art": "✂️", "w": "I cut my hair.", "clue": "**Tôi tự** cắt tóc.", "vi": "tự làm", "c": "#2563eb"}, {"art": "💇", "w": "I had my hair cut.", "clue": "Thợ cắt tóc **cho tôi**.", "vi": "have / get + vật + V3", "c": "#0f766e"}]},
  {"type": "gap", "q": "I ___ my hair cut last week.", "opts": ["had", "made", "did"], "a": 0, "why": "**have** + vật + V3.", "mission": "u15-have"},
  {"type": "gap", "q": "We're having our kitchen ___ next week.", "opts": ["paint", "painted", "painting"], "a": 1, "why": "have + vật + **V3**.", "mission": "u15-have"},
  {"type": "gap", "q": "I got my phone ___ at the shop.", "opts": ["repair", "repaired", "to repair"], "a": 1, "why": "get + vật + **V3**.", "mission": "u15-have"},
  {"type": "gap", "q": "She had her nails ___ yesterday.", "opts": ["do", "did", "done"], "a": 2, "why": "do → **done**.", "mission": "u15-have"},
  {"type": "rule", "title": "give me a scarf / give a scarf to me 🎁", "sub": "Tân ngữ trực tiếp, gián tiếp", "rows": [["My grandmother gave [[me a scarf]].", "người + vật"], ["My grandmother gave [[a scarf to me]].", "vật + **to** + người"], ["Dad bought a present [[for]] Mum.", "buy, make, cook → **for**"], ["[[I was given]] a scarf.", "bị động: người làm chủ ngữ"]]},
  {"type": "gap", "q": "My uncle sent ___.", "opts": ["me a postcard", "a postcard me", "to me a postcard"], "a": 0, "why": "Người + vật (không giới từ) → **me a postcard**.", "mission": "u15-obj"},
  {"type": "gap", "q": "The prize was given ___ the best student.", "opts": ["at", "for", "to"], "a": 2, "why": "give sth **to** sb.", "mission": "u15-obj"},
  {"type": "gap", "q": "Dad cooked dinner ___ us.", "opts": ["to", "for", "with"], "a": 1, "why": "cook sth **for** sb.", "mission": "u15-obj"},
  {"type": "gap", "q": "I ___ a new bike for my birthday.", "opts": ["gave", "was given", "was giving"], "a": 1, "why": "Tôi **được** tặng → **was given**.", "mission": "u15-obj"},
  {"type": "missions", "report": true},
  {"type": "end", "title": "Great job, Nhã! 💇", "sub": "Thursday: Unit 15 review & practice", "art": "💇✨"}
 ]
};
