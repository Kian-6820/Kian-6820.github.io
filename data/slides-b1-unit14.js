// Slide trình chiếu buổi 06/04 của Nhã. Mở: slides.html?id=b1-unit14 · Giáo án: giaoan.html?id=b1-unit14
// Cách viết slide: xem data/slides-tan-w1b1.js và slides.html. Mission lấy từ data/missions-nha.js (buổi có id trùng "id"). "plan" = giáo án.
window.DECK = {
 "id": "b1-unit14",
 "title": "Unit 14 (1/3): Health and fitness – từ mới",
 "student": "nha",
 "plan": {"time": "45 phút", "goals": ["Hiểu và dùng 10 từ chủ đề sức khoẻ, bệnh viện, chấn thương.", "Phân biệt injury/wound, fit/healthy, illness/disease.", "Đóng vai bác sĩ – bệnh nhân."], "steps": [["2′", "Chào, xem mission", "Câu hỏi mở đầu: When did you last see a doctor? What was wrong?", "1–2"], ["8′", "Từ mới: Hospital", "5 từ: đoán từ hình → nghe → đọc câu ví dụ.", "3–8"], ["8′", "Từ mới: Injuries", "5 từ tiếp theo.", "9–14"], ["5′", "Cặp từ dễ nhầm", "Slide Easily confused.", "15"], ["10′", "Luyện từ", "6 câu chọn rồi lật thẻ kiểm tra.", "16–22"], ["10′", "Đóng vai", "Slide At the doctor's: đóng vai rồi đổi vai, Nhã tự thêm triệu chứng.", "23"], ["2′", "Tổng kết", "Mission report.", "24–25"]], "hw": "Đọc lại phần 1 trong bài giảng Unit 14, bấm 🔊 để nghe phát âm.", "tips": ["have a temperature = bị sốt (không cần chữ high)."]},
 "slides": [
  {"type": "title", "kicker": "Destination B1 · Unit 14 (1/3)", "title": "Feeling Better? 🩺", "sub": "Health and fitness · Thứ 3, 06/04", "bubble": "When did you last see a doctor?", "art": "🩺💊", "note": "Từ mới Unit 14: ở bệnh viện (5 từ) + đau, chấn thương (5 từ) → cặp từ dễ nhầm → đóng vai bác sĩ – bệnh nhân."},
  {"type": "missions"},
  {"type": "section", "n": "1", "title": "At the hospital 🏥", "sub": "Ở bệnh viện", "arts": ["🏥", "💊", "🛏️", "🩺"], "note": "Mỗi từ: cho Nhã đoán từ hình → hiện từ, phiên âm → nghĩa, ví dụ."},
  {"type": "word", "group": "Hospital", "art": "💊", "w": "prescription", "pos": "noun", "vi": "đơn thuốc", "ex": "The doctor gave me a **prescription** for some medicine."},
  {"type": "word", "group": "Hospital", "art": "🛏️", "w": "patient", "pos": "noun", "vi": "bệnh nhân", "ex": "The **patient** was taken to the operating room."},
  {"type": "word", "group": "Hospital", "art": "🏥", "w": "ward", "pos": "noun", "vi": "khu, phòng bệnh", "ex": "She's in the children's **ward**."},
  {"type": "word", "group": "Hospital", "art": "🩺", "w": "symptom", "pos": "noun", "vi": "triệu chứng", "ex": "A sore throat is a common **symptom** of flu."},
  {"type": "word", "group": "Hospital", "art": "🔪", "w": "operation", "pos": "noun", "vi": "ca phẫu thuật", "ex": "She had an **operation** on her knee."},
  {"type": "section", "n": "2", "title": "Aches & injuries 🤕", "sub": "Đau và chấn thương", "arts": ["🤕", "🦶", "🩹", "😵‍💫"]},
  {"type": "word", "group": "Injuries", "art": "🦶", "w": "twist", "pos": "verb", "vi": "trẹo, vặn", "ex": "I **twisted** my ankle when I fell."},
  {"type": "word", "group": "Injuries", "art": "😵‍💫", "w": "dizzy", "pos": "adjective", "vi": "chóng mặt", "ex": "I feel **dizzy** – I need to sit down."},
  {"type": "word", "group": "Injuries", "art": "🗣️", "w": "sore", "pos": "adjective", "vi": "đau, rát", "ex": "I've got a **sore** throat."},
  {"type": "word", "group": "Injuries", "art": "🩹", "w": "plaster", "pos": "noun", "vi": "băng dán cá nhân", "ex": "Put a **plaster** on that cut."},
  {"type": "word", "group": "Injuries", "art": "🤕", "w": "injury", "pos": "noun", "vi": "chấn thương", "ex": "He got a back **injury** playing rugby."},
  {"type": "cols", "title": "Easily confused 🤔", "sub": "Cặp từ hay nhầm", "items": [{"art": "🤕", "w": "injury / wound", "clue": "**injury**: do tai nạn, chơi thể thao · **wound**: do dao, súng", "vi": "chấn thương / vết thương", "c": "#2563eb"}, {"art": "🏃", "w": "fit / healthy", "clue": "**fit**: khoẻ nhờ tập luyện · **healthy**: không ốm, tốt cho sức khoẻ", "vi": "khoẻ khoắn / khoẻ mạnh", "c": "#0f766e"}, {"art": "🦠", "w": "illness / disease", "clue": "**illness**: sự ốm nói chung · **disease**: một bệnh cụ thể", "vi": "sự ốm / bệnh", "c": "#b45309"}]},
  {"type": "gap", "q": "The doctor gave me a ___ for some medicine.", "opts": ["prescription", "receipt", "recipe"], "a": 0, "why": "Đơn thuốc → **prescription**.", "mission": "u14-words"},
  {"type": "gap", "q": "I ___ my ankle when I fell down the stairs.", "opts": ["hurt it", "twisted", "wounded"], "a": 1, "why": "Trẹo cổ chân → **twisted**.", "mission": "u14-words"},
  {"type": "gap", "q": "I feel ___ – I think I'm going to faint.", "opts": ["sore", "dizzy", "fit"], "a": 1, "why": "Chóng mặt → **dizzy**.", "mission": "u14-words"},
  {"type": "gap", "q": "My throat is very ___ because I've been shouting.", "opts": ["sore", "ache", "dizzy"], "a": 0, "why": "Họng rát → **sore** throat.", "mission": "u14-words"},
  {"type": "gap", "q": "He got a knee ___ playing football.", "opts": ["wound", "injury", "disease"], "a": 1, "why": "Chấn thương khi chơi thể thao → **injury**.", "mission": "u14-words"},
  {"type": "gap", "q": "He's very ___ – he goes to the gym every day.", "opts": ["fit", "healthy", "well"], "a": 0, "why": "Khoẻ nhờ tập luyện → **fit**.", "mission": "u14-words"},
  {"type": "flip", "front": "w", "title": "Health words check ✅", "sub": "Nói nghĩa tiếng Việt trước, rồi lật thẻ!", "cards": [{"art": "💊", "w": "prescription", "vi": "đơn thuốc"}, {"art": "🛏️", "w": "patient", "vi": "bệnh nhân"}, {"art": "🏥", "w": "ward", "vi": "khu, phòng bệnh"}, {"art": "🩺", "w": "symptom", "vi": "triệu chứng"}, {"art": "🔪", "w": "operation", "vi": "ca phẫu thuật"}, {"art": "🦶", "w": "twist", "vi": "trẹo, vặn"}], "mission": "u14-check"},
  {"type": "chat", "mission": "u14-role", "title": "At the doctor's 🩺", "sub": "Đóng vai, rồi đổi vai", "pairs": [["What's the matter?", "I've got a **sore throat** and a **temperature**."], ["How long have you had these **symptoms**?", "Since Monday. I also feel a bit **dizzy**."], ["I'll give you a **prescription**. Stay in bed for two days.", "Thank you, doctor."]], "note": "Nhã đóng vai bệnh nhân, rồi đổi vai làm bác sĩ, dùng ít nhất 4 từ mới → ✓ Done."},
  {"type": "missions", "report": true},
  {"type": "end", "title": "Great work, Nhã! 🩺", "sub": "Thursday: phrasal verbs & collocations", "art": "🩺✨"}
 ]
};
