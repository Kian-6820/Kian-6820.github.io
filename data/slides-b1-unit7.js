// Slide trình chiếu buổi 12/01 của Nhã. Mở: slides.html?id=b1-unit7
// Cách viết slide: xem data/slides-tan-w1b1.js và slides.html. Mission lấy từ data/missions-nha.js (buổi có id trùng "id").
window.DECK = {
 "id": "b1-unit7",
 "title": "Unit 7 (1/3): Articles, countable & uncountable nouns",
 "student": "nha",
 "plan": {"time": "45 phút", "goals": ["Mạo từ a/an/the/không mạo từ.", "Danh từ đếm được / không đếm được.", "Danh từ dễ nhầm (news, advice, police)."], "steps": [["2′", "Chào, xem mission", "Câu hỏi mở đầu: Small words, big difference! Nhã trả lời bằng tiếng Anh. Slide Today’s missions: nhắc mục tiêu buổi học.", "1–2"], ["18′", "Articles", "3 slide quy tắc: Nhã đọc ví dụ, đoán quy tắc trước khi giáo viên giải thích; 6 câu chọn: Nhã nói đáp án và lý do trước khi bấm.", "3–12"], ["13′", "Count or not?", "2 slide quy tắc: Nhã đọc ví dụ, đoán quy tắc trước khi giáo viên giải thích; 6 câu chọn: Nhã nói đáp án và lý do trước khi bấm.", "13–21"], ["10′", "Viết: What's in your fridge?", "Nhã viết 4–5 câu, dùng đúng a/an/the/some/any ít nhất 4 lần → Done (hoặc đủ 30 từ).", "22"], ["2′", "Tổng kết", "Mission report: đếm sao của buổi, khen phần làm tốt.", "23–24"]], "hw": "Xem mục Bài về nhà trên trang chủ.", "tips": ["Ghi chú chi tiết cho từng slide ở cuối trang."]},
 "slides": [
  {"type": "title", "kicker": "Destination B1 · Unit 7 (1/3)", "title": "A, An or The? 📘", "sub": "Articles · countable & uncountable · Thứ 3, 12/01", "bubble": "Small words, big difference!", "art": "🔤📚", "note": "Mạo từ a/an/the/không mạo từ → danh từ đếm được / không đếm được → danh từ dễ nhầm (news, advice, police)."},
  {"type": "missions"},
  {"type": "section", "n": "1", "title": "Articles 📘", "sub": "Mạo từ", "arts": ["🅰️", "🔤", "∅"]},
  {"type": "rule", "title": "a / an", "sub": "Lần đầu nhắc tới, một trong nhiều", "rows": [["I saw [[a]] film last night.", "nhắc **lần đầu**"], ["My brother is [[an]] engineer.", "**nghề nghiệp**"], ["It's [[an]] hour away. · [[a]] university", "theo **âm** đầu: /aʊ/ → an · /juː/ → a"]]},
  {"type": "rule", "title": "the 🎯", "sub": "Người nghe biết đang nói cái nào", "rows": [["I saw a film. [[The]] film was great.", "nhắc **lần thứ hai**"], ["[[The]] sun was shining.", "**duy nhất**"], ["She plays [[the]] piano.", "**nhạc cụ**"], ["[[the]] United Kingdom · [[the]] best", "tên nước có **Kingdom / States** · so sánh nhất"]]},
  {"type": "rule", "title": "No article ∅", "sub": "Nói chung chung", "rows": [["[[Life]] is short.", "danh từ trừu tượng, nói **chung**"], ["I love [[music]]. · [[Dogs]] are friendly.", "không đếm được / số nhiều, nói **chung**"], ["go to [[school]] · by [[bus]] · play [[football]]", "cụm cố định"]]},
  {"type": "gap", "q": "My sister is ___ engineer.", "opts": ["a", "an", "the"], "a": 1, "why": "Nghề nghiệp + âm đầu nguyên âm → **an** engineer.", "mission": "u7-articles"},
  {"type": "gap", "q": "___ sun was shining when we woke up.", "opts": ["A", "The", "–"], "a": 1, "why": "Chỉ có một mặt trời → **the**.", "mission": "u7-articles"},
  {"type": "gap", "q": "She plays ___ piano beautifully.", "opts": ["a", "the", "–"], "a": 1, "why": "play **the** + nhạc cụ.", "mission": "u7-articles"},
  {"type": "gap", "q": "___ life is short, so enjoy every day.", "opts": ["The", "A", "–"], "a": 2, "why": "Nói **chung** về cuộc sống → không mạo từ.", "mission": "u7-articles"},
  {"type": "gap", "q": "I've visited ___ United Kingdom twice.", "opts": ["–", "the", "a"], "a": 1, "why": "**the** United Kingdom / **the** USA.", "mission": "u7-articles"},
  {"type": "gap", "q": "It takes ___ hour to get there.", "opts": ["a", "an", "the"], "a": 1, "why": "hour đọc /aʊə/ (h câm) → **an**.", "mission": "u7-articles"},
  {"type": "section", "n": "2", "title": "Count or not? 🍎", "sub": "Đếm được và không đếm được", "arts": ["🍎", "🥛", "🍞"]},
  {"type": "cols", "title": "Countable or uncountable? 🍎", "sub": "Có đếm từng cái được không?", "items": [{"art": "🍎", "w": "countable", "clue": "an apple · two apples · **many** apples · **a few** apples", "vi": "đếm được: có a/an, có số nhiều", "c": "#2563eb"}, {"art": "🥛", "w": "uncountable", "clue": "milk · **much** milk · **a little** milk · a glass **of** milk", "vi": "không đếm được: không a/an, không -s", "c": "#0f766e"}]},
  {"type": "rule", "title": "Tricky nouns ⚠️", "sub": "Tiếng Việt đếm được, tiếng Anh thì không!", "rows": [["some [[advice]] / a [[piece of]] advice", "lời khuyên"], ["some [[information]] · [[furniture]] · [[equipment]]", "thông tin · đồ nội thất · thiết bị"], ["The news [[is]] good. · Physics [[is]] fun.", "có -s nhưng **số ít**"], ["The police [[are]] coming. · My glasses [[are]] new.", "luôn **số nhiều**"]]},
  {"type": "gap", "q": "Can you give me ___ advice?", "opts": ["an", "some", "many"], "a": 1, "why": "advice không đếm được → **some** advice (hoặc a piece of advice).", "mission": "u7-count"},
  {"type": "gap", "q": "The news ___ very good today.", "opts": ["are", "is", "were"], "a": 1, "why": "**news** là danh từ không đếm được → động từ số ít.", "mission": "u7-count"},
  {"type": "gap", "q": "The police ___ looking for the thief.", "opts": ["is", "are", "was"], "a": 1, "why": "**police** luôn đi với động từ số nhiều.", "mission": "u7-count"},
  {"type": "gap", "q": "We need ___ new furniture.", "opts": ["a", "some", "many"], "a": 1, "why": "furniture không đếm được → **some**.", "mission": "u7-count"},
  {"type": "gap", "q": "I bought three ___ of bread.", "opts": ["loafs", "loaves", "breads"], "a": 1, "why": "loaf → **loaves** (f → ves).", "mission": "u7-count"},
  {"type": "gap", "q": "I need ___ information about the trains.", "opts": ["some", "an", "a few"], "a": 0, "why": "information không đếm được, không thêm -s → **some** information.", "mission": "u7-count"},
  {"type": "write", "mission": "u7-fridge", "title": "What's in your fridge? 🧊", "toolsLabel": "Use:", "panels": ["🥛", "🍎", "🧀"], "tools": ["a / an", "the", "some", "any", "a bottle of"], "starters": ["In my fridge there is a… and some…", "There isn't any… / There aren't any…", "The … is my favourite because…"], "note": "Nhã viết 4–5 câu, dùng đúng a/an/the/some/any ít nhất 4 lần → ✓ Done (hoặc đủ 30 từ)."},
  {"type": "missions", "report": true},
  {"type": "end", "title": "Well done, Nhã! 📘", "sub": "Next: quantifiers – much, many, a few, a little", "art": "🔤✨"}
 ]
};
