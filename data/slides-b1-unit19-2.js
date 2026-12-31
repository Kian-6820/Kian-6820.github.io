// Slide trình chiếu buổi 17/06 của Nhã. Mở: slides.html?id=b1-unit19-2 · Giáo án: giaoan.html?id=b1-unit19-2
// Cách viết slide: xem data/slides-tan-w1b1.js và slides.html. Mission lấy từ data/missions-nha.js (buổi có id trùng "id"). "plan" = giáo án.
window.DECK = {
 "id": "b1-unit19-2",
 "title": "Unit 19 (2/3): Question tags & indirect questions",
 "student": "nha",
 "plan": {"time": "45 phút", "goals": ["Đặt câu hỏi đuôi đúng (be, can, do / does / did, trường hợp đặc biệt).", "Đổi câu hỏi trực tiếp sang câu hỏi gián tiếp lịch sự.", "Tự tìm lỗi câu hỏi."], "steps": [["2′", "Chào, xem mission", "Câu hỏi mở đầu: It's a nice day, isn't it?", "1–2"], ["5′", "Warm-up", "Lật thẻ ôn buổi trước.", "3"], ["7′", "Question tags", "Slide rule: Nhã nói đuôi trước khi hiện.", "4–5"], ["7′", "Luyện question tags", "6 câu chọn.", "6–11"], ["6′", "Indirect questions", "Slide rule: đóng vai hỏi đường lịch sự.", "12–13"], ["6′", "Luyện", "4 câu chọn.", "14–17"], ["7′", "Spot the mistake", "Nhã tìm lỗi trước khi bấm ▶.", "18"], ["2′", "Tổng kết", "Mission report.", "19–20"]], "hw": "Làm phần A–B của Unit 19 Practice nếu muốn làm trước. Hạn cả bài: hết Thứ 3, 22/06.", "tips": ["Luyện ngữ điệu: đuôi xuống giọng khi chắc chắn, lên giọng khi hỏi thật."]},
 "slides": [
  {"type": "title", "kicker": "Destination B1 · Unit 19 (2/3)", "title": "…, Isn't It? 🤔", "sub": "Question tags & indirect questions · Thứ 5, 17/06", "bubble": "It's a nice day, isn't it?", "art": "🤔💬", "note": "Ôn Wh- → question tags (khẳng định → đuôi phủ định) → câu hỏi gián tiếp (Could you tell me where… is?) → tìm lỗi."},
  {"type": "missions"},
  {"type": "flip", "front": "w", "title": "Warm-up 🧠", "sub": "Nói nghĩa tiếng Việt trước, rồi lật thẻ!", "cards": [{"art": "❓", "w": "What did you…?", "vi": "quá khứ: did"}, {"art": "🔁", "w": "How often…?", "vi": "bao nhiêu lần"}, {"art": "⏱️", "w": "How long…?", "vi": "bao lâu"}, {"art": "📕", "w": "Whose…?", "vi": "của ai"}, {"art": "🪟", "w": "Who broke…?", "vi": "Who = chủ ngữ"}, {"art": "📞", "w": "Who did you call?", "vi": "Who = tân ngữ"}]},
  {"type": "section", "n": "1", "title": "Question tags 💬", "sub": "Câu hỏi đuôi", "arts": ["💬", "🔁", "🤔"]},
  {"type": "rule", "title": "Question tags 💬", "sub": "Khẳng định → đuôi phủ định, và ngược lại", "rows": [["You're from Hue, [[aren't you]]?", "be"], ["She can swim, [[can't she]]?", "can"], ["She likes pizza, [[doesn't she]]?", "động từ thường → does"], ["They didn't come, [[did they]]?", "phủ định → đuôi khẳng định"], ["I'm late, [[aren't I]]? · Let's go, [[shall we]]?", "đặc biệt"]]},
  {"type": "gap", "q": "You're from Hue, ___?", "opts": ["aren't you", "don't you", "isn't it"], "a": 0, "why": "be → **aren't you**.", "mission": "u19-tags"},
  {"type": "gap", "q": "She likes pizza, ___?", "opts": ["isn't she", "doesn't she", "does she"], "a": 1, "why": "Động từ thường → **doesn't she**.", "mission": "u19-tags"},
  {"type": "gap", "q": "They didn't come, ___?", "opts": ["didn't they", "did they", "do they"], "a": 1, "why": "Phủ định → **did they**.", "mission": "u19-tags"},
  {"type": "gap", "q": "Let's go to the cinema, ___?", "opts": ["will we", "shall we", "don't we"], "a": 1, "why": "Let's → **shall we**.", "mission": "u19-tags"},
  {"type": "gap", "q": "I'm late, ___?", "opts": ["amn't I", "aren't I", "am I"], "a": 1, "why": "I'm → **aren't I**.", "mission": "u19-tags"},
  {"type": "gap", "q": "Nobody called, ___?", "opts": ["did they", "didn't they", "did he"], "a": 0, "why": "Nobody (nghĩa phủ định) → **did they**.", "mission": "u19-tags"},
  {"type": "section", "n": "2", "title": "Indirect questions 🙏", "sub": "Hỏi lịch sự", "arts": ["🙏", "🚉", "🎬"]},
  {"type": "rule", "title": "Indirect questions 🙏", "sub": "Sau Could you tell me / Do you know: S + V", "rows": [["Where is the station? → Could you tell me where [[the station is]]?", "đảo lại: S + be"], ["What time does the film start? → Do you know what time [[the film starts]]?", "bỏ does, động từ thêm -s"], ["Does this bus go to the airport? → Could you tell me [[if]] this bus goes…?", "Yes/No → **if**"], ["I wonder [[if]] it will rain tomorrow.", "I wonder if…"]]},
  {"type": "gap", "q": "Could you tell me where ___?", "opts": ["is the station", "the station is", "does the station"], "a": 1, "why": "Câu gián tiếp → **the station is**.", "mission": "u19-indirect"},
  {"type": "gap", "q": "Do you know what time ___?", "opts": ["does the film start", "the film starts", "starts the film"], "a": 1, "why": "Bỏ does → **the film starts**.", "mission": "u19-indirect"},
  {"type": "gap", "q": "Can you tell me ___ he lives?", "opts": ["where", "where does", "does where"], "a": 0, "why": "**where** he lives.", "mission": "u19-indirect"},
  {"type": "gap", "q": "I wonder ___ it will rain tomorrow.", "opts": ["if", "that", "what"], "a": 0, "why": "Yes/No → **if**.", "mission": "u19-indirect"},
  {"type": "rule", "ask": 1, "say": "b", "mission": "u19-spot", "title": "Spot the mistake 🔍", "sub": "Nhã tìm lỗi trước, rồi bấm ▶", "rows": [["[[Where you went]] last night?", "**Where did you go** last night?"], ["Can you tell me what time [[is it]]?", "Can you tell me what time **it is**?"], ["She likes pizza, [[isn't she]]?", "She likes pizza, **doesn't she**?"], ["Who [[did win]] the game?", "Who **won** the game?"]]},
  {"type": "missions", "report": true},
  {"type": "end", "title": "Great job, Nhã! 🤔", "sub": "Thursday: Unit 19 review & practice", "art": "🤔✨"}
 ]
};
