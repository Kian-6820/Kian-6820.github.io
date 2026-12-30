// Slide trình chiếu buổi 04/02 của Nhã. Mở: slides.html?id=b1-unit9 · Giáo án: giaoan.html?id=b1-unit9
// Cách viết slide: xem data/slides-tan-w1b1.js và slides.html. Mission lấy từ data/missions-nha.js (buổi có id trùng "id"). "plan" = giáo án.
window.DECK = {
 "id": "b1-unit9",
 "title": "Unit 9 (1/3): Zero, first & second conditionals",
 "student": "nha",
 "plan": {"time": "45 phút", "goals": ["Phân biệt câu điều kiện loại 0, 1, 2 theo nghĩa (sự thật / có thể xảy ra / không có thật).", "Chia đúng động từ ở hai vế, không dùng will sau if.", "Dùng If I were you… để khuyên, viết câu loại 2 về bản thân."], "steps": [["2′", "Chào, xem mission", "Câu hỏi mở đầu trên slide tiêu đề: Nhã trả lời bằng tiếng Anh.", "1–2"], ["10′", "Loại 0 và loại 1", "Hai slide rule: Nhã đọc câu, nói vì sao dùng thì đó. Slide Spot the mistake: Nhã tìm lỗi trước.", "3–6"], ["8′", "Luyện loại 0, 1", "6 câu chọn: Nhã nói đáp án và lý do trước khi bấm.", "7–12"], ["8′", "Loại 2", "Slide Real or unreal?: so sánh hai câu. Slide rule loại 2, nhấn mạnh If I were you.", "13–15"], ["7′", "Luyện loại 2", "6 câu chọn.", "16–21"], ["8′", "Viết", "Nhã viết 4 câu If I…, giáo viên sửa lỗi chia động từ ngay.", "22"], ["2′", "Tổng kết", "Mission report.", "23–24"]], "hw": "Đọc lại phần Zero, First, Second conditional trong bài giảng Unit 9.", "tips": ["Lỗi hay gặp: will sau if, was thay cho were. Cho Nhã tự sửa trước.", "Hỏi thêm câu loại 2 thật về Nhã để tạo hứng thú (If you could live anywhere…)."]},
 "slides": [
  {"type": "title", "kicker": "Destination B1 · Unit 9 (1/3)", "title": "What If…? 🤔", "sub": "Conditionals 0, 1, 2 · Thứ 5, 04/02", "bubble": "If you could live anywhere, where would you live?", "art": "🤔🌍", "note": "Câu điều kiện loại 0 (sự thật) → loại 1 (có thể xảy ra) → loại 2 (không có thật) → viết 'If I were…'."},
  {"type": "missions"},
  {"type": "section", "n": "1", "title": "Real conditionals ✅", "sub": "Loại 0 và loại 1: điều có thật, có thể xảy ra", "arts": ["🧊", "🌧️", "🚌"]},
  {"type": "rule", "title": "Zero conditional 🧊", "sub": "If + present, present: sự thật, quy luật", "rows": [["If you [[heat]] ice, it [[melts]].", "quy luật tự nhiên"], ["If I [[drink]] coffee at night, I [[can't]] sleep.", "luôn luôn như vậy"], ["If the alarm [[rings]], [[leave]] the building.", "hướng dẫn"]]},
  {"type": "rule", "title": "First conditional 🌧️", "sub": "If + present, will + V: có thể xảy ra", "rows": [["If it [[rains]] tomorrow, we[['ll stay]] at home.", "có thể xảy ra"], ["If you [[don't hurry]], you[['ll miss]] the bus.", "cảnh báo"], ["If you [[see]] Lan, [[tell]] her to call me.", "vế sau là mệnh lệnh"]]},
  {"type": "rule", "ask": 1, "say": "b", "title": "Spot the mistake 🔍", "sub": "Nhã tìm lỗi trước, rồi bấm ▶", "rows": [["If it [[will rain]], we'll stay at home.", "If it **rains**, we'll stay at home."], ["If you heat ice, it [[will melting]].", "If you heat ice, it **melts**."]]},
  {"type": "gap", "q": "If you mix blue and yellow, you ___ green.", "opts": ["get", "will got", "would get"], "a": 0, "why": "Sự thật luôn đúng → loại 0: present, **present**.", "mission": "u9-real"},
  {"type": "gap", "q": "If it ___ tomorrow, we'll stay at home.", "opts": ["will rain", "rains", "rained"], "a": 1, "why": "Sau **if** dùng hiện tại đơn, không dùng will.", "mission": "u9-real"},
  {"type": "gap", "q": "If you don't hurry, you ___ the train.", "opts": ["miss", "'ll miss", "missed"], "a": 1, "why": "Loại 1: vế chính **will + V**.", "mission": "u9-real"},
  {"type": "gap", "q": "If water ___ 100°C, it boils.", "opts": ["reaches", "will reach", "reached"], "a": 0, "why": "Quy luật tự nhiên → loại 0.", "mission": "u9-real"},
  {"type": "gap", "q": "If you see Minh, ___ him to call me.", "opts": ["you tell", "tell", "told"], "a": 1, "why": "Vế chính có thể là câu **mệnh lệnh**.", "mission": "u9-real"},
  {"type": "gap", "q": "I'll be angry if you ___ late again.", "opts": ["will be", "are", "were"], "a": 1, "why": "if-clause đứng sau vẫn dùng **hiện tại đơn**.", "mission": "u9-real"},
  {"type": "section", "n": "2", "title": "Unreal: second conditional 💭", "sub": "Loại 2: không có thật ở hiện tại", "arts": ["💭", "💰", "🏝️"]},
  {"type": "cols", "title": "Real or unreal? 🤔", "sub": "Có thể xảy ra hay chỉ tưởng tượng?", "items": [{"art": "🌧️", "w": "If it rains, I'll stay in.", "clue": "**loại 1**: có thể xảy ra thật", "vi": "If + present, will + V", "c": "#2563eb"}, {"art": "💰", "w": "If I won the lottery, I'd travel.", "clue": "**loại 2**: tưởng tượng, khó xảy ra", "vi": "If + past, would + V", "c": "#0f766e"}]},
  {"type": "rule", "title": "Second conditional 💭", "sub": "If + past simple, would / could + V", "rows": [["If I [[had]] more time, I [[would learn]] the guitar.", "hiện tại không có thời gian"], ["If I [[were]] you, I[['d apologise]].", "lời khuyên: If I **were** you"], ["What [[would]] you do if you [[saw]] a ghost?", "tưởng tượng"]]},
  {"type": "gap", "q": "If I ___ you, I would apologise.", "opts": ["am", "were", "will be"], "a": 1, "why": "Lời khuyên: **If I were you** (were cho mọi ngôi).", "mission": "u9-unreal"},
  {"type": "gap", "q": "If I won the lottery, I ___ a house by the sea.", "opts": ["will buy", "would buy", "buy"], "a": 1, "why": "Loại 2: vế chính **would + V**.", "mission": "u9-unreal"},
  {"type": "gap", "q": "If she ___ more free time, she'd learn to cook.", "opts": ["has", "had", "will have"], "a": 1, "why": "Loại 2: if + **quá khứ đơn**.", "mission": "u9-unreal"},
  {"type": "gap", "q": "What would you do if you ___ a famous singer?", "opts": ["met", "meet", "will meet"], "a": 0, "why": "Tưởng tượng → loại 2: if + **met**.", "mission": "u9-unreal"},
  {"type": "gap", "q": "If it ___ so cold, we could go swimming.", "opts": ["isn't", "weren't", "won't be"], "a": 1, "why": "Hiện tại đang lạnh → giả định ngược: **weren't**.", "mission": "u9-unreal"},
  {"type": "gap", "q": "I ___ you now if it wasn't important.", "opts": ["won't call", "wouldn't call", "don't call"], "a": 1, "why": "Loại 2: **wouldn't + V**.", "mission": "u9-unreal"},
  {"type": "write", "mission": "u9-ifwrite", "title": "If I could… ✍️", "toolsLabel": "Use:", "panels": ["🏝️", "💰", "🦸"], "tools": ["If I were…", "If I had…", "would", "could"], "starters": ["If I had a lot of money, I would…", "If I were the president of my country, I…", "If I could have one superpower, I…"], "note": "Nhã viết 4 câu loại 2 về bản thân (30 từ trở lên) → mission tự hoàn thành."},
  {"type": "missions", "report": true},
  {"type": "end", "title": "Well done, Nhã! 🤔", "sub": "Next: third conditional, unless, in case", "art": "🤔✨"}
 ]
};
