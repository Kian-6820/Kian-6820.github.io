// ===== TỪ VỰNG CHẠY TRÊN DẢI CHỮ Ở TRANG CHỦ (cú pháp JSON) =====
// Mỗi thư mục (mã giống data/catalog.js: "b1", "flyers"…) là một danh sách từ. Mỗi lớp một hàng, các lớp xen kẽ nhau.
// Mỗi từ:
//   "w"   từ / cụm từ tiếng Anh
//   "t"   từ loại: "n" danh từ, "v" động từ, "adj" tính từ, "adv" trạng từ, "phr" cụm động từ, "col" cụm từ cố định
//   "vi"  nghĩa tiếng Việt
//   "ex"  câu ví dụ tiếng Anh
//   "hl"  (không bắt buộc) phần cần tô đậm trong câu ví dụ, khi từ đổi dạng (took off, scored a goal…)
//   "img" hình minh họa: một hoặc vài emoji (ví dụ "🚑"), hoặc đường dẫn ảnh (ví dụ "img/words/ambulance.png")
// Sau khi sửa: tăng version trong config.js.
window.WORDS = {
 "b1": [
  {"w": "journey", "t": "n", "vi": "chuyến đi, hành trình (quãng đường đi từ nơi này đến nơi khác)", "ex": "The journey from Hanoi to Sapa takes about six hours.", "img": "🛤️"},
  {"w": "destination", "t": "n", "vi": "điểm đến", "ex": "Da Lat is a popular destination for young travellers.", "img": "📍"},
  {"w": "fare", "t": "n", "vi": "giá vé (tàu, xe, máy bay)", "ex": "The bus fare has gone up again.", "img": "🎫"},
  {"w": "abroad", "t": "adv", "vi": "ở nước ngoài, ra nước ngoài", "ex": "She wants to study abroad next year.", "img": "🌍"},
  {"w": "sightseeing", "t": "n", "vi": "việc đi tham quan, ngắm cảnh", "ex": "We went sightseeing in Hoi An all afternoon.", "img": "📸"},
  {"w": "set off", "t": "phr", "vi": "khởi hành, lên đường", "ex": "We set off at 5 a.m. to avoid the traffic.", "img": "🚗💨"},
  {"w": "check in", "t": "phr", "vi": "làm thủ tục nhận phòng / lên máy bay", "ex": "You need to check in two hours before your flight.", "img": "🛎️"},
  {"w": "see off", "t": "phr", "vi": "tiễn ai đó (ở sân bay, nhà ga)", "ex": "My parents came to the airport to see me off.", "hl": "see me off", "img": "👋"},
  {"w": "take off", "t": "phr", "vi": "(máy bay) cất cánh", "ex": "The plane took off on time.", "hl": "took off", "img": "🛫"},
  {"w": "catch up with", "t": "phr", "vi": "đuổi kịp ai đó", "ex": "Walk slowly so I can catch up with you.", "img": "🏃"},
  {"w": "excursion", "t": "n", "vi": "chuyến tham quan ngắn (thường đi theo nhóm)", "ex": "The hotel organises a boat excursion to the islands.", "img": "🚤"},
  {"w": "delay", "t": "n", "vi": "sự chậm trễ, sự hoãn lại", "ex": "There was a two-hour delay because of the storm.", "img": "⏰"},
  {"w": "take up", "t": "phr", "vi": "bắt đầu (một sở thích, môn thể thao mới)", "ex": "I took up yoga last year.", "hl": "took up", "img": "🧘"},
  {"w": "give up", "t": "phr", "vi": "từ bỏ", "ex": "Don't give up – you're nearly there!", "img": "🏳️"},
  {"w": "go in for", "t": "phr", "vi": "tham gia (cuộc thi)", "ex": "Are you going to go in for the singing competition?", "img": "🎤"},
  {"w": "join in", "t": "phr", "vi": "cùng tham gia (hoạt động với người khác)", "ex": "Everyone joined in the dancing.", "hl": "joined in", "img": "💃"},
  {"w": "referee", "t": "n", "vi": "trọng tài (bóng đá, quyền anh…)", "ex": "The referee showed him a yellow card.", "img": "🟨"},
  {"w": "opponent", "t": "n", "vi": "đối thủ", "ex": "Her opponent in the final was the world champion.", "img": "🤺"},
  {"w": "spectator", "t": "n", "vi": "khán giả (xem thể thao)", "ex": "Thousands of spectators watched the final.", "img": "🏟️"},
  {"w": "championship", "t": "n", "vi": "giải vô địch", "ex": "Our team won the national championship.", "img": "🏆"},
  {"w": "amateur", "t": "adj", "vi": "nghiệp dư, không chuyên", "ex": "He's an amateur photographer, not a professional.", "img": "📷"},
  {"w": "score a goal", "t": "col", "vi": "ghi bàn", "ex": "He scored a goal in the last minute.", "hl": "scored a goal", "img": "⚽"}
 ],
 "flyers": [
  {"w": "motorway", "t": "n", "vi": "đường cao tốc", "ex": "Cars can go very fast on the motorway.", "img": "🛣️"},
  {"w": "tyre", "t": "n", "vi": "lốp xe", "ex": "Oh no! My bike has got a flat tyre.", "img": "🛞"},
  {"w": "engine", "t": "n", "vi": "động cơ", "ex": "The car can't go because the engine is broken.", "img": "⚙️"},
  {"w": "ambulance", "t": "n", "vi": "xe cứu thương", "ex": "The ambulance took the man to hospital.", "img": "🚑"},
  {"w": "waiter", "t": "n", "vi": "người phục vụ bàn", "ex": "The waiter brought us two bowls of noodles.", "img": "🤵"},
  {"w": "dentist", "t": "n", "vi": "nha sĩ", "ex": "I go to the dentist when I have toothache.", "img": "🦷"},
  {"w": "businessman", "t": "n", "vi": "doanh nhân", "ex": "The businessman flies to Singapore every month.", "img": "💼"},
  {"w": "calendar", "t": "n", "vi": "lịch (treo tường, để bàn)", "ex": "Look at the calendar. Tomorrow is Friday.", "img": "📅"},
  {"w": "diary", "t": "n", "vi": "nhật ký", "ex": "She writes in her diary every night.", "img": "📔"},
  {"w": "dictionary", "t": "n", "vi": "từ điển", "ex": "Look in the dictionary to find what a word means.", "img": "📖"},
  {"w": "postcard", "t": "n", "vi": "bưu thiếp", "ex": "I sent Grandma a postcard from Da Nang.", "img": "💌"},
  {"w": "desert", "t": "n", "vi": "sa mạc", "ex": "It is very hot and dry in the desert.", "img": "🏜️"},
  {"w": "ocean", "t": "n", "vi": "đại dương", "ex": "Whales live in the ocean.", "img": "🌊"},
  {"w": "cave", "t": "n", "vi": "hang động", "ex": "Bats sleep in dark caves.", "hl": "caves", "img": "🦇"},
  {"w": "woods", "t": "n", "vi": "khu rừng nhỏ", "ex": "We went for a walk in the woods.", "img": "🌳"},
  {"w": "bridge", "t": "n", "vi": "cây cầu", "ex": "There is a bridge across the river.", "img": "🌉"},
  {"w": "island", "t": "n", "vi": "hòn đảo", "ex": "Phu Quoc is a big island.", "img": "🏝️"},
  {"w": "circus", "t": "n", "vi": "rạp xiếc", "ex": "We watched the clowns at the circus.", "img": "🎪"},
  {"w": "clown", "t": "n", "vi": "chú hề", "ex": "The clown rode a tiny bike.", "img": "🤡"},
  {"w": "balloon", "t": "n", "vi": "quả bóng bay", "ex": "The clown gave me a red balloon.", "img": "🎈"}
 ]
};
