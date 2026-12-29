// Slide trình chiếu buổi 12/01 của Nhã. Mở: slides.html?id=b1-unit7-2
// Cách viết slide: xem data/slides-tan-w1b1.js và slides.html. Mission lấy từ data/missions-nha.js (buổi có id trùng "id").
window.DECK = {
 "id": "b1-unit7-2",
 "title": "Unit 7 (2/3): Quantifiers",
 "student": "nha",
 "slides": [
  {"type": "title", "kicker": "Destination B1 · Unit 7 (2/3)", "title": "How Much? How Many? ⚖️", "sub": "Quantifiers · Thứ 3, 12/01", "bubble": "A few or a little?", "art": "⚖️🛒", "note": "Ôn nhanh a/an/the → much/many, a few/a little, few/little → all/each/most/none, another/other → đoạn văn đi chợ."},
  {"type": "missions"},
  {"type": "flip", "front": "w", "title": "Warm-up: count or not? 🧠", "sub": "Nói nghĩa tiếng Việt trước, rồi lật thẻ!", "cards": [{"art": "💬", "w": "advice", "vi": "không đếm được · some advice"}, {"art": "📰", "w": "news", "vi": "không đếm được · the news is"}, {"art": "🛋️", "w": "furniture", "vi": "không đếm được"}, {"art": "👮", "w": "police", "vi": "luôn số nhiều · the police are"}, {"art": "🍞", "w": "loaf → loaves", "vi": "ổ bánh mì"}, {"art": "👓", "w": "glasses", "vi": "kính · luôn số nhiều"}]},
  {"type": "section", "n": "1", "title": "Quantifiers ⚖️", "sub": "Từ chỉ số lượng", "arts": ["🔢", "⚖️"]},
  {"type": "cols", "title": "much or many? ⚖️", "sub": "Đếm được hay không?", "items": [{"art": "🍎", "w": "many · a few · few", "clue": "How **many** people? · **a few** friends", "vi": "+ danh từ **đếm được** số nhiều", "c": "#2563eb"}, {"art": "🥛", "w": "much · a little · little", "clue": "How **much** money? · **a little** time", "vi": "+ danh từ **không đếm được**", "c": "#0f766e"}]},
  {"type": "rule", "title": "a few vs few 🤏", "sub": "Có “a” → tích cực · không có “a” → gần như không", "rows": [["I've got [[a few]] friends here.", "**một vài** (đủ dùng) 🙂"], ["Very [[few]] people came.", "**rất ít** (không đủ) 🙁"], ["We've got [[a little]] time.", "**một chút** 🙂"], ["Hurry! We've got very [[little]] time.", "**rất ít** 🙁"]]},
  {"type": "gap", "q": "How ___ people came to the party?", "opts": ["much", "many", "little"], "a": 1, "why": "people đếm được → **many**.", "mission": "u7-quant"},
  {"type": "gap", "q": "There isn't ___ milk left.", "opts": ["many", "much", "few"], "a": 1, "why": "milk không đếm được, câu phủ định → **much**.", "mission": "u7-quant"},
  {"type": "gap", "q": "I've got ___ friends in Da Nang, so I visit them often.", "opts": ["a few", "a little", "few"], "a": 0, "why": "friends đếm được + nghĩa tích cực → **a few**.", "mission": "u7-quant"},
  {"type": "gap", "q": "Hurry up! We've got very ___ time.", "opts": ["few", "a few", "little"], "a": 2, "why": "time không đếm được + nghĩa “gần như không” → **little**.", "mission": "u7-quant"},
  {"type": "gap", "q": "There's ___ sugar in my coffee – it's too sweet!", "opts": ["too many", "too much", "a few"], "a": 1, "why": "sugar không đếm được, **quá nhiều** → **too much**.", "mission": "u7-quant"},
  {"type": "gap", "q": "There are ___ students this year than last year.", "opts": ["less", "fewer", "little"], "a": 1, "why": "students đếm được → **fewer** (less + không đếm được).", "mission": "u7-quant"},
  {"type": "section", "n": "2", "title": "All, each, none 👥", "sub": "Cả nhóm hay từng người?", "arts": ["👥", "☝️", "🚫"]},
  {"type": "rule", "title": "all / most / each / none 👥", "sub": "Chú ý động từ số ít hay nhiều", "rows": [["[[All of]] my friends have phones.", "**tất cả** + số nhiều"], ["[[Each of]] my friends [[has]] a phone.", "**mỗi** người + động từ **số ít**"], ["[[None of]] the students passed.", "**không ai**"], ["Would you like [[another]] piece? · the [[other]] students", "**thêm một** (số ít) · **những … khác**"]]},
  {"type": "gap", "q": "___ of my friends has a smartphone.", "opts": ["All", "Each", "Most"], "a": 1, "why": "Động từ **has** số ít → **Each** of.", "mission": "u7-fix"},
  {"type": "gap", "q": "Would you like ___ piece of cake?", "opts": ["other", "another", "others"], "a": 1, "why": "**another** + danh từ số ít = thêm một cái nữa.", "mission": "u7-fix"},
  {"type": "rule", "ask": 1, "say": "b", "title": "Spot the mistake 🔍", "sub": "Nhã tìm lỗi trước, rồi bấm ▶", "rows": [["I need some [[informations]].", "I need some **information**."], ["Can you give me [[an advice]]?", "Can you give me **some advice / a piece of advice**?"], ["There are [[less]] cars today.", "There are **fewer** cars today."], ["How [[many]] money have you got?", "How **much** money have you got?"]]},
  {"type": "read", "title": "Shopping for a picnic 🧺", "sub": "Điền một từ vào mỗi chỗ trống", "art": "🧺", "text": ["Yesterday we went to [[the]] supermarket to buy food for a picnic.", "We didn't have [[much]] money, so we were careful.", "We bought some bread, a [[few]] apples and [[a]] bottle of juice."], "qs": [["…went to ___ supermarket near my house", "**the** (siêu thị gần nhà, người nghe biết)"], ["We didn't have ___ money", "**much** (money không đếm được)"], ["a ___ apples", "**few** (apples đếm được)"], ["___ bottle of juice", "**a** (nhắc lần đầu)"]]},
  {"type": "write", "mission": "u7-shop", "title": "My shopping list 🛒", "toolsLabel": "Use:", "panels": ["🛒", "🍞", "🧃"], "tools": ["a few", "a little", "some", "any", "much", "many"], "starters": ["For the party, we need a few… and a little…", "We don't need any…", "How much / How many… do we need?"], "note": "Nhã viết 4 câu dùng đúng ít nhất 4 từ chỉ số lượng khác nhau → ✓ Done (hoặc đủ 30 từ)."},
  {"type": "missions", "report": true},
  {"type": "end", "title": "Great work, Nhã! ⚖️", "sub": "Thursday: review & practice", "art": "⚖️✨"}
 ]
};
