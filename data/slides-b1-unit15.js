// Slide trình chiếu buổi 22/04 của Nhã. Mở: slides.html?id=b1-unit15 · Giáo án: giaoan.html?id=b1-unit15
// Cách viết slide: xem data/slides-tan-w1b1.js và slides.html. Mission lấy từ data/missions-nha.js (buổi có id trùng "id"). "plan" = giáo án.
window.DECK = {
 "id": "b1-unit15",
 "title": "Unit 15 (1/3): The passive",
 "student": "nha",
 "plan": {"time": "45 phút", "goals": ["Chữa nhanh 3 lỗi của Progress Test 1.", "Tạo câu bị động be + V3 ở các thì.", "Biết khi nào dùng by + người làm.", "Viết câu bị động về một đồ vật."], "steps": [["2′", "Chào, xem mission", "Câu hỏi mở đầu: Where was your phone made?", "1–2"], ["5′", "Chữa Progress Test 1", "Mở kết quả, Nhã sửa 3 câu.", "3"], ["7′", "Bị động", "Slide rule: Nhã nói thì của mỗi câu.", "4–5"], ["8′", "Luyện bị động", "6 câu chọn.", "6–11"], ["5′", "by + agent", "Slide rule.", "12–13"], ["5′", "Luyện by", "4 câu chọn.", "14–17"], ["8′", "Viết", "Made in…: giáo viên sửa thì của be.", "18"], ["2′", "Tổng kết", "Mission report.", "19–20"]], "hw": "Đọc lại phần The passive trong bài giảng Unit 15.", "tips": ["Lỗi hay gặp: quên be (The bridge built in 2010), dùng from thay cho by."]},
 "slides": [
  {"type": "title", "kicker": "Destination B1 · Unit 15 (1/3)", "title": "It Was Made… 🏭", "sub": "The passive · Thứ 5, 22/04", "bubble": "Where was your phone made?", "art": "🏭📦", "note": "Chữa nhanh Progress Test 1 (5′) → bị động: be + V3 ở các thì → khi nào dùng by → viết về một đồ vật."},
  {"type": "missions"},
  {"type": "rule", "say": "none", "title": "Progress Test 1: quick fix 🔧", "sub": "Xem lại 3 lỗi sai nhiều nhất", "rows": [["1. Mở kết quả Progress Test 1", "quiz.html?id=progress1"], ["2. Chọn 3 câu sai", "nói lại câu đúng"], ["3. Ghi vào vở lỗi", ""]], "note": "Chỉ khoảng 5 phút. Nhã sửa 3 câu → ✓ Done."},
  {"type": "section", "n": "1", "title": "be + V3 🏭", "sub": "Câu bị động ở các thì", "arts": ["🏭", "🌍", "🌉"]},
  {"type": "rule", "title": "The passive 🏭", "sub": "be (chia theo thì) + V3", "rows": [["English [[is spoken]] all over the world.", "hiện tại đơn"], ["The bridge [[was built]] in 2010.", "quá khứ đơn"], ["Our house [[is being painted]].", "hiện tại tiếp diễn"], ["The email [[hasn't been sent]] yet.", "hiện tại hoàn thành"], ["The letters [[will be delivered]] tomorrow.", "tương lai"]]},
  {"type": "gap", "q": "English ___ all over the world.", "opts": ["speaks", "is spoken", "is speaking"], "a": 1, "why": "Tiếng Anh **được** nói → **is spoken**.", "mission": "u15-form"},
  {"type": "gap", "q": "The bridge ___ in 2010.", "opts": ["was built", "built", "is built"], "a": 0, "why": "Quá khứ, bị động → **was built**.", "mission": "u15-form"},
  {"type": "gap", "q": "My bike ___ yesterday!", "opts": ["stole", "was stolen", "has stolen"], "a": 1, "why": "Xe **bị** lấy trộm → **was stolen**.", "mission": "u15-form"},
  {"type": "gap", "q": "The letters ___ tomorrow morning.", "opts": ["will deliver", "will be delivered", "are delivering"], "a": 1, "why": "Tương lai, bị động → **will be delivered**.", "mission": "u15-form"},
  {"type": "gap", "q": "Our house ___ at the moment.", "opts": ["is painting", "is being painted", "is painted"], "a": 1, "why": "Đang được sơn → **is being painted**.", "mission": "u15-form"},
  {"type": "gap", "q": "The email ___ yet.", "opts": ["hasn't sent", "hasn't been sent", "wasn't sending"], "a": 1, "why": "Hiện tại hoàn thành, bị động → **hasn't been sent**.", "mission": "u15-form"},
  {"type": "section", "n": "2", "title": "Who did it? 🕵️", "sub": "Khi nào dùng by", "arts": ["🎨", "📱", "🍫"]},
  {"type": "rule", "title": "by + agent 🎨", "sub": "Chỉ nói người làm khi quan trọng", "rows": [["The Mona Lisa was painted [[by Leonardo da Vinci]].", "người làm quan trọng → có by"], ["My wallet was stolen.", "không biết ai lấy → bỏ by"], ["Rice is grown in Vietnam.", "ai trồng không quan trọng → bỏ by"]]},
  {"type": "gap", "q": "The cake was eaten ___ the children.", "opts": ["from", "by", "with"], "a": 1, "why": "Người làm → **by**.", "mission": "u15-by"},
  {"type": "gap", "q": "Rice ___ in many parts of Asia.", "opts": ["is grown", "is growing", "grows up"], "a": 0, "why": "→ **is grown**.", "mission": "u15-by"},
  {"type": "gap", "q": "This song ___ by a famous singer in 2019.", "opts": ["wrote", "was written", "is written"], "a": 1, "why": "Quá khứ, bị động → **was written**.", "mission": "u15-by"},
  {"type": "gap", "q": "Phones must ___ during the exam.", "opts": ["switch off", "be switched off", "be switch off"], "a": 1, "why": "Modal + **be + V3**.", "mission": "u15-by"},
  {"type": "write", "mission": "u15-object", "title": "Made in… 📦", "toolsLabel": "Use:", "panels": ["📱", "🏭", "🌍"], "tools": ["is made", "was made in", "is used", "was invented by", "is sold"], "starters": ["My phone was made in…", "It is used for…", "The first phone was invented by…"], "note": "Nhã viết 4–5 câu bị động về một đồ vật quen thuộc (30 từ trở lên) → mission tự hoàn thành."},
  {"type": "missions", "report": true},
  {"type": "end", "title": "Well done, Nhã! 🏭", "sub": "Tuesday: active → passive · have something done", "art": "🏭✨"}
 ]
};
