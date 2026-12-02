// ===== LỘ TRÌNH LỚP (cú pháp JSON) =====
// title, desc: tiêu đề và mô tả ở trang lộ trình. start: ngày buổi đầu tiên trong "sessions". days: thứ có buổi học (2 = Thứ 3, 4 = Thứ 5…).
// skip: các ngày nghỉ, dạng "2026-12-24" – các buổi sau đó tự lùi lại. done: các buổi đã học trước "start" (không có ngày).
// sessions: các buổi theo thứ tự. k = tên buổi, type = loại buổi, id = mã bài giảng (lesson.html?id=…), để "" nếu chưa có bài.
// Sau khi sửa: tăng version trong config.js.
window.PLAN_b1 = {
 "title": "Lộ trình B1+ Upper-Intermediate",
 "desc": "Mỗi buổi một Unit (hoặc một bài Review/Test). Giáo trình: Destination B2 Grammar & Vocabulary.",
 "start": "2026-12-01",
 "days": [2, 4],
 "skip": [],
 "done": [
  {"k": "Unit 1", "type": "Grammar", "title": "Present time", "link": "lesson.html?id=b1-unit1"},
  {"k": "Unit 2", "type": "Vocabulary", "title": "Travel and transport", "link": "lesson.html?id=b1-unit2"},
  {"k": "Review 1", "type": "Review", "title": "Units 1 and 2", "link": "quiz.html?id=review1"}
 ],
 "sessions": [
  {"k": "Unit 3", "type": "Grammar", "title": "Past time: past simple, past continuous, past perfect, would, used to, be/get used to", "id": "b1-unit3"},
  {"k": "Unit 4", "type": "Vocabulary", "title": "Hobbies, sport and games", "id": "b1-unit4"},
  {"k": "Review 2", "type": "Review", "title": "Units 3 and 4", "id": ""},
  {"k": "Unit 5", "type": "Grammar", "title": "Future time / present tenses in time clauses / prepositions of time and place", "id": ""},
  {"k": "Unit 6", "type": "Vocabulary", "title": "Science and technology", "id": ""},
  {"k": "Review 3", "type": "Review", "title": "Units 5 and 6", "id": ""},
  {"k": "Unit 7", "type": "Grammar", "title": "Articles / countable and uncountable nouns / quantifiers", "id": ""},
  {"k": "Unit 8", "type": "Vocabulary", "title": "The media", "id": ""},
  {"k": "Review 4", "type": "Review", "title": "Units 7 and 8", "id": ""},
  {"k": "Unit 9", "type": "Grammar", "title": "Conditionals / unless, in case, as/so long as, provided (that)", "id": ""},
  {"k": "Unit 10", "type": "Vocabulary", "title": "People and society", "id": ""},
  {"k": "Review 5", "type": "Review", "title": "Units 9 and 10", "id": ""},
  {"k": "Unit 11", "type": "Grammar", "title": "Comparatives and superlatives / so, such, enough, too", "id": ""},
  {"k": "Unit 12", "type": "Vocabulary", "title": "The law and crime", "id": ""},
  {"k": "Review 6", "type": "Review", "title": "Units 11 and 12", "id": ""},
  {"k": "Unit 13", "type": "Grammar", "title": "Modals: ability, permission, advice, criticism, obligation, certainty", "id": ""},
  {"k": "Unit 14", "type": "Vocabulary", "title": "Health and fitness", "id": ""},
  {"k": "Review 7", "type": "Review", "title": "Units 13 and 14", "id": ""},
  {"k": "Progress Test 1", "type": "Test", "title": "Units 1–14", "id": ""},
  {"k": "Unit 15", "type": "Grammar", "title": "The passive / the causative / direct and indirect objects", "id": ""},
  {"k": "Unit 16", "type": "Vocabulary", "title": "Food and drink", "id": ""},
  {"k": "Review 8", "type": "Review", "title": "Units 15 and 16", "id": ""},
  {"k": "Unit 17", "type": "Grammar", "title": "-ing form or infinitive / prefer, would rather, had better / infinitives of purpose", "id": ""},
  {"k": "Unit 18", "type": "Vocabulary", "title": "Education and learning", "id": ""},
  {"k": "Review 9", "type": "Review", "title": "Units 17 and 18", "id": ""},
  {"k": "Unit 19", "type": "Grammar", "title": "Questions / question tags / indirect questions", "id": ""},
  {"k": "Unit 20", "type": "Vocabulary", "title": "Weather and the environment", "id": ""},
  {"k": "Review 10", "type": "Review", "title": "Units 19 and 20", "id": ""},
  {"k": "Unit 21", "type": "Grammar", "title": "Reported speech / reported questions / reporting verbs", "id": ""},
  {"k": "Unit 22", "type": "Vocabulary", "title": "Money and shopping", "id": ""},
  {"k": "Review 11", "type": "Review", "title": "Units 21 and 22", "id": ""},
  {"k": "Unit 23", "type": "Grammar", "title": "Relative clauses / participles", "id": ""},
  {"k": "Unit 24", "type": "Vocabulary", "title": "Entertainment", "id": ""},
  {"k": "Review 12", "type": "Review", "title": "Units 23 and 24", "id": ""},
  {"k": "Unit 25", "type": "Grammar", "title": "Unreal past, wishes / contrast", "id": ""},
  {"k": "Unit 26", "type": "Vocabulary", "title": "Fashion and design", "id": ""},
  {"k": "Review 13", "type": "Review", "title": "Units 25 and 26", "id": ""},
  {"k": "Unit 27", "type": "Grammar", "title": "Inversions / possessives", "id": ""},
  {"k": "Unit 28", "type": "Vocabulary", "title": "Work and business", "id": ""},
  {"k": "Review 14", "type": "Review", "title": "Units 27 and 28", "id": ""},
  {"k": "Progress Test 2", "type": "Test", "title": "Units 15–28", "id": ""}
 ]
};
