// Slide trình chiếu buổi 02/03 của Nhã. Mở: slides.html?id=b1-unit11 · Giáo án: giaoan.html?id=b1-unit11
// Cách viết slide: xem data/slides-tan-w1b1.js và slides.html. Mission lấy từ data/missions-nha.js (buổi có id trùng "id"). "plan" = giáo án.
window.DECK = {
 "id": "b1-unit11",
 "title": "Unit 11 (1/3): Comparatives & superlatives",
 "student": "nha",
 "plan": {"time": "45 phút", "goals": ["Tạo đúng dạng so sánh hơn, so sánh nhất (quy tắc và bất quy tắc).", "Dùng as … as, less, much + so sánh hơn và so sánh kép.", "Viết đoạn so sánh hai thành phố."], "steps": [["2′", "Chào, xem mission", "Câu hỏi mở đầu: Which is the best city in Vietnam? Why?", "1–2"], ["8′", "Cách tạo so sánh", "Hai slide rule: Nhã tự nói dạng so sánh trước khi giáo viên chỉ đáp án.", "3–5"], ["8′", "Luyện so sánh", "6 câu chọn: Nhã nói lý do.", "6–11"], ["7′", "Cấu trúc khác", "Slide More ways to compare: Nhã đặt một câu với mỗi cấu trúc.", "12–13"], ["8′", "Luyện cấu trúc", "6 câu chọn.", "14–19"], ["10′", "Viết", "So sánh hai thành phố, giáo viên sửa lỗi ngay.", "20"], ["2′", "Tổng kết", "Mission report.", "21–22"]], "hw": "Đọc lại phần Comparatives, as … as, double comparatives trong bài giảng Unit 11.", "tips": ["Lỗi hay gặp: more taller, very easier, the most good. Cho Nhã tự sửa trước."]},
 "slides": [
  {"type": "title", "kicker": "Destination B1 · Unit 11 (1/3)", "title": "Bigger & Better 📈", "sub": "Comparatives & superlatives · Thứ 3, 02/03", "bubble": "Which is the best city in Vietnam?", "art": "📈🏙️", "note": "So sánh hơn, so sánh nhất (quy tắc, bất quy tắc) → as … as, much + so sánh hơn → so sánh kép → viết so sánh hai thành phố."},
  {"type": "missions"},
  {"type": "section", "n": "1", "title": "-er, -est, more, most 📈", "sub": "So sánh hơn và so sánh nhất", "arts": ["📏", "🏔️", "🏆"]},
  {"type": "rule", "title": "How to form them 📏", "sub": "Tính từ ngắn và tính từ dài", "rows": [["cold → [[colder]] → [[the coldest]]", "1 âm tiết: -er, -est"], ["big → [[bigger]] → [[the biggest]]", "gấp đôi phụ âm cuối"], ["happy → [[happier]] → [[the happiest]]", "-y → -ier, -iest"], ["interesting → [[more]] interesting → [[the most]] interesting", "từ dài: more, the most"]]},
  {"type": "rule", "title": "Irregular ⚠️", "sub": "Bất quy tắc: phải nhớ", "rows": [["good → [[better]] → [[the best]]", "tốt"], ["bad → [[worse]] → [[the worst]]", "tệ"], ["far → [[further]] → [[the furthest]]", "xa"], ["many / much → [[more]] → [[the most]]", "nhiều"]]},
  {"type": "gap", "q": "This book is ___ than the film.", "opts": ["interestinger", "more interesting", "most interesting"], "a": 1, "why": "Tính từ dài → **more** interesting than.", "mission": "u11-form"},
  {"type": "gap", "q": "Fansipan is ___ mountain in Vietnam.", "opts": ["the highest", "the higher", "highest"], "a": 0, "why": "So sánh nhất → **the highest**.", "mission": "u11-form"},
  {"type": "gap", "q": "My test result was ___ than yours.", "opts": ["worst", "badder", "worse"], "a": 2, "why": "bad → **worse** → the worst.", "mission": "u11-form"},
  {"type": "gap", "q": "Ho Chi Minh City is ___ than Hue.", "opts": ["biger", "bigger", "more big"], "a": 1, "why": "big → **bigger** (gấp đôi g).", "mission": "u11-form"},
  {"type": "gap", "q": "Could you speak ___, please?", "opts": ["more slowly", "slowlier", "slower more"], "a": 0, "why": "Trạng từ -ly → **more slowly**.", "mission": "u11-form"},
  {"type": "gap", "q": "That was ___ film I've ever seen!", "opts": ["the worse", "the worst", "worst"], "a": 1, "why": "…I've ever seen → so sánh nhất **the worst**.", "mission": "u11-form"},
  {"type": "section", "n": "2", "title": "as … as · much · the more 🔁", "sub": "Các cấu trúc so sánh khác", "arts": ["⚖️", "🔁", "📉"]},
  {"type": "rule", "title": "More ways to compare ⚖️", "sub": "Bằng nhau, kém hơn, nhấn mạnh, so sánh kép", "rows": [["Lan is [[as tall as]] her brother.", "bằng nhau"], ["My bike [[isn't as expensive as]] yours.", "không bằng"], ["The test was [[much easier]] than I expected.", "**much / far / a bit** + so sánh hơn"], ["[[The more]] you practise, [[the better]] you get.", "càng … càng"], ["It's getting [[darker and darker]].", "ngày càng"]]},
  {"type": "gap", "q": "Lan is ___ tall as her brother.", "opts": ["so", "as", "more"], "a": 1, "why": "Bằng nhau → **as** … as.", "mission": "u11-more"},
  {"type": "gap", "q": "The test was ___ easier than I expected.", "opts": ["very", "much", "more"], "a": 1, "why": "Nhấn mạnh so sánh hơn → **much** (không dùng very).", "mission": "u11-more"},
  {"type": "gap", "q": "The ___ you practise, the better you get.", "opts": ["more", "most", "much"], "a": 0, "why": "**The more** …, the better …", "mission": "u11-more"},
  {"type": "gap", "q": "It's getting darker and ___.", "opts": ["dark", "darkest", "darker"], "a": 2, "why": "Ngày càng → **darker and darker**.", "mission": "u11-more"},
  {"type": "gap", "q": "This film is ___ interesting than the book.", "opts": ["less", "least", "fewer"], "a": 0, "why": "Kém hơn (tính từ dài) → **less** interesting.", "mission": "u11-more"},
  {"type": "gap", "q": "My sister is the ___ person in our family.", "opts": ["younger", "youngest", "most young"], "a": 1, "why": "So sánh nhất trong gia đình → **the youngest**.", "mission": "u11-more"},
  {"type": "write", "mission": "u11-cities", "title": "Compare two cities 🏙️", "toolsLabel": "Use:", "panels": ["🏙️", "🏖️", "⚖️"], "tools": ["-er than", "more … than", "the most", "as … as", "much"], "starters": ["Hanoi is bigger than…", "Da Nang is much … than…", "In my opinion, … is the most … city in Vietnam because…"], "note": "Nhã viết 4–5 câu so sánh hai thành phố, dùng ít nhất 3 cấu trúc khác nhau (30 từ trở lên) → mission tự hoàn thành."},
  {"type": "missions", "report": true},
  {"type": "end", "title": "Well done, Nhã! 📈", "sub": "Thursday: so, such, too, enough", "art": "📈✨"}
 ]
};
