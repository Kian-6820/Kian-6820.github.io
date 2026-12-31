# Cùng học Tiếng Anh với Kian

Trang luyện tập tiếng Anh tĩnh, chạy trên GitHub Pages: https://kian-6820.github.io

## Cấu trúc thư mục

```
index.html      Trang chủ: chọn Phụ huynh hoặc Học sinh
hocsinh.html    Trang học sinh – danh sách bài (đọc từ data/catalog.js)
quiz.html       Làm bài:   quiz.html?id=<id>    → đọc data/<id>.js
lesson.html     Bài giảng: lesson.html?id=<id>  → đọc data/lesson-<id>.js
missions.html   Mission & phần thưởng: missions.html?hs=<id> → data/missions-<id>.js + data/missions-progress.json
slides.html     Slide trình chiếu: slides.html?id=<id> → đọc data/slides-<id>.js (hình vẽ trong slides/art.js)
schedule.html   Lộ trình: schedule.html?g=<mã thư mục> → đọc data/<mã>-plan.js (b1, flyers)
giaovien.html   Góc giáo viên: buổi tới / vừa học của từng em (mở nhanh slide, bài giảng), bài về nhà đã nộp chưa, bài nộp mới nhất, công cụ
teacher.html    Bảng điểm, nhận xét tuần cho phụ huynh
phuhuynh.html   Trang phụ huynh: điểm số, nội dung bài học, lộ trình, học phí (đăng nhập bằng mã phụ huynh hoặc link riêng)
invoice.html    Hóa đơn học phí tháng: buổi học thực tế, nội dung, điểm, đánh giá, QR chuyển khoản
voice.html      Chọn giọng đọc tiếng Anh cho nút nghe phát âm

nav.js          Máy đã nhập mật khẩu giáo viên: nút "← Trang chủ" ở bài giảng, bài làm, lộ trình, mission, giọng đọc về Góc giáo viên (dùng chung, không cần sửa)
combine.js      Gộp điểm nhiều lần nộp của cùng một bài: mỗi phần lấy lần nộp cao nhất (dùng chung, không cần sửa)
config.js       Cấu hình giao diện: tiêu đề, ảnh nền, màu, số phiên bản  ← thường chỉ sửa file này
theme.js        Áp dụng cấu hình (không cần sửa)
plan.js         Tính ngày các buổi học từ lộ trình (dùng chung, không cần sửa)
speak.js        Đọc phát âm tiếng Anh (dùng chung, không cần sửa)
style.css       CSS dùng chung cho mọi trang

data/           Nội dung bài: đề luyện tập, bài giảng, lộ trình; data/catalog.js = danh mục học sinh, lớp và bài
img/            Ảnh (ảnh nền, ảnh minh họa trong đề)
apps-script/    Mã Google Apps Script để lưu bảng điểm vào Google Sheet
giao-an/        Giáo án theo tuần cho từng học sinh (đọc trực tiếp trên GitHub)
tools/          Công cụ kiểm tra (chạy tự động bằng GitHub Actions): check-data.py (dữ liệu), check-dict.py (phiên âm)
```

## Thêm một bài luyện tập mới

1. Upload file `<id>.js` vào thư mục **data/**. File có dạng `window.QUIZ={"id":"<id>", ...}`
   (xem mẫu `data/b1-unit1.js`). `<id>` chỉ gồm chữ thường, số và dấu `-`.
2. Ảnh dùng trong đề (nếu có) upload vào **img/**, trong file đề ghi `"img/ten-anh.jpg"`.
3. Mở `data/catalog.js`, thêm một dòng vào `list` (cú pháp JSON, xem chú thích đầu file): `g` là thư mục (`'b1'`, `'flyers'`…), `sec` là nhóm bài
   (`'Bài học'`, `'Review'`, `'Đề luyện'`). Thêm `hide:true` để ẩn bài khỏi trang chủ (vẫn mở được bằng link
   `quiz.html?id=<id>`, tiện để thử bài trước khi công bố). Muốn thêm thư mục mới thì thêm vào `groups`, học sinh mới thì thêm vào `students`.
4. Mở `config.js`, **tăng `version` lên 1** để máy học sinh tải bản mới.

Bài giảng làm tương tự với file `data/lesson-<id>.js` (dạng `window.LESSON={...}`) và thêm
`"lesson": 1` vào dòng tương ứng trong `data/catalog.js`.

## Phiên âm IPA và cấu tạo từ

- Mọi phiên âm nằm trong **một file**: `data/dict.js`. Mỗi từ chỉ viết một lần, mọi bài giảng và slide có từ đó tự hiện
  phiên âm (dưới từ) và cấu tạo từ (cột **Cấu tạo** trong bài giảng, thẻ 🧩 trên slide).
- Bài giảng của Nhã: nhóm từ trong khối `vocabset` có `"ipa": 1` sẽ hiện phiên âm cho từng từ (các từ tách bằng ` / `).
- Thêm bài mới: chạy `python3 tools/check-dict.py --mau` để xem từ nào chưa có phiên âm (kèm dòng mẫu để dán vào).
  Trên GitHub, workflow **Kiểm tra từ điển IPA** tự chạy khi `data/` thay đổi và báo ✗ đỏ kèm danh sách từ còn thiếu.
  Từ chưa có trong từ điển vẫn hiện bình thường, chỉ thiếu phiên âm.
- Dải từ vựng ở trang chủ (`data/words.js`) cũng tra từ điển này: cửa sổ nghĩa của từ hiện phiên âm và cấu tạo từ.

## Phát âm (nút 🔊)

- Nút 🔊 có ở trang chủ (dải từ vựng), trang bài giảng (cạnh mỗi từ) và slide. Trên slide: thẻ từ có 🔊 từ và câu ví dụ,
  lật thẻ / chọn hình / điền từ / chọn câu trả lời đúng thì tự đọc, slide so sánh từ có 🔊, slide gắn nhãn tranh bấm vào nhãn để nghe.
  Bảng mẫu câu, hội thoại, bài đọc, kể chuyện: nút 🔊 nhỏ sau mỗi câu tiếng Anh (slide `rule` thêm `"say": "b"` / `"none"` để chỉ đọc cột phải / không đọc). Cách phát dùng chung trong `speak.js`.
- Dùng **giọng đọc miễn phí của máy**, ưu tiên giọng Anh–Anh (không dùng dịch vụ trả phí).
  `speak.js` tự chọn giọng nghe rõ nhất (Natural của Edge, Google của Chrome, giọng Apple), tránh giọng cài sẵn đời cũ nghe rè.
  Trang **`voice.html`** (nút 🎙️ trên thanh công cụ slide và trang bài giảng) liệt kê các giọng của máy để nghe thử và chọn; lựa chọn lưu trên từng máy. Giọng nghe khác nhau tùy thiết bị: iPhone, iPad, Android và Chrome thường đọc tốt.
- Muốn dùng **file ghi âm thật** (ví dụ giọng cô/thầy) cho một từ: upload file vào thư mục `audio/` (ví dụ `audio/motorway.mp3`),
  rồi thêm `"audio": "audio/motorway.mp3"` vào dòng của từ đó trong `data/dict.js`. Từ có file thì nút 🔊 phát file, file lỗi thì tự quay về giọng đọc của máy.
  `tools/check-dict.py` báo lỗi nếu khai báo file mà trong repo không có file đó.

## Slide trình chiếu (cho buổi học online)

- Mở: `slides.html?id=<id>` → đọc `data/slides-<id>.js` (dạng `window.DECK={...}`, xem mẫu `data/slides-tan-w1b1.js`).
  Trang bài giảng tự hiện nút **🎬 Slide trình chiếu** khi file bài giảng có `"slides": 1`; bài giảng dùng cho nhiều buổi thì ghi danh sách `"slides": [["<id slide>", "Slide buổi 3/3"], …]`.
- Phím: → / Space / PageDown = tiếp (hiện từng bước rồi sang slide), ← = lùi, **F** toàn màn hình, **O** mục lục,
  **N** ghi chú giáo viên, **T** đồng hồ, **M** tắt/bật âm thanh. Thêm `#5` vào cuối link để mở thẳng slide 5.
- Hình minh hoạ là SVG tự vẽ trong `slides/art.js` (không cần tải ảnh ngoài). Thêm hình mới: viết thêm một hàm `A.ten_hinh`.
- Âm thanh (ding, pháo giấy) tạo bằng trình duyệt; phát âm từ dùng giọng đọc của máy. Khi chia sẻ màn hình Zoom,
  tick **Share sound** để học sinh nghe được.

## Mission (phần thưởng theo mốc)

- Mission của từng buổi: `data/missions-<id học sinh>.js` (mỗi buổi 3–5 mission; mốc tháng `goal`: tháng đầu `base`,
  mỗi tháng sau +`growth`, làm tròn lên = **Big Gift**; mốc **Small Gift** = `small` × mốc tháng, mặc định 75%).
- Tiến độ nằm trong repo: `data/missions-progress.json`, do Apps Script ghi (cần `GITHUB_TOKEN`, xem
  [apps-script/HUONG-DAN.md](apps-script/HUONG-DAN.md), mục *Mission*). Không sửa tay.
- Theo dõi: `missions.html?hs=tan` hoặc `missions.html?hs=nha` (tự cập nhật mỗi 15 giây). Trong slide: slide `missions`, và `"mission": "<mã>"` trên slide
  để hiện thẻ mission có nút ✓ Done.

## Giao bài về nhà và buổi học

Trong `list` của `data/catalog.js`:
- **Buổi học:** `sec:'Buổi học', lesson:1, date:'2026-12-03'`. Hiện ngày giờ học và ở ô *Buổi học tới*.
- **Bài về nhà:** `sec:'Bài về nhà', due:'2026-12-05', from:'2026-12-03'`. Bài chỉ hiện từ ngày `from`,
  có nhãn hạn nộp (đỏ khi quá hạn, xanh khi đã nộp) và được gợi ý trong ô *Tiến độ của em*.
- Câu điền từ có gợi ý chữ cái đầu: thêm `"hint": {"9": "t _ _ _"}` vào phần (section) của đề.

## Dải từ vựng chạy (trang chủ)

- Từ của từng lớp: `data/words.js` – mỗi từ có nghĩa, ví dụ và hình minh họa (emoji hoặc đường dẫn ảnh). Mỗi lớp một hàng, các lớp xen kẽ nhau.
- Bật/tắt, số hàng, tốc độ: `config.js` → `marquee: { show: true, rows: 4, speed: 45 }`.
- Trỏ chuột (hoặc chạm trên điện thoại) vào từ: cửa sổ nhỏ hiện hình, nghĩa, ví dụ và nút nghe phát âm. Bấm vào từ để ghim cửa sổ và nghe từ.

## Bảng tin và linh vật (cột hai bên trang chủ)

Sửa trong `config.js`:
- `news`: các tin hiện ở **Bảng tin** (lịch nghỉ, bài tập về nhà, lời nhắn). Tin mới để trên cùng.
- `cheers`: câu cổ vũ của linh vật. Để `[]` thì dùng câu mặc định.

**Buổi học tới** tự tính từ `data/b1-plan.js`. **Tiến độ của em** và **chuỗi tuần luyện tập** tự tính
từ các bài học sinh đã nộp trên máy của em đó.

## Phụ huynh

Trang chủ `index.html` có hai lựa chọn: **Phụ huynh** → `phuhuynh.html`, **Học sinh** → `hocsinh.html`.
Cuối trang chủ có link nhỏ **Góc giáo viên** → `giaovien.html` (đăng nhập bằng mật khẩu giáo viên, máy nhớ mật khẩu).

**Máy của học sinh nhớ học sinh:** lần đầu mở `hocsinh.html`, trang hỏi "Em là ai?" (hoặc mở link riêng `hocsinh.html#hs=<mã>`).
Từ đó máy đó chỉ hiện bài, lịch, dải từ, tiến độ của em đó, và trang chủ đưa thẳng vào trang học sinh.
Đổi người học: nút "Không phải …? Đổi người học" trên trang học sinh; máy dùng chung chọn "xem cả hai lớp".
Xem lại trang chọn Phụ huynh/Học sinh trên máy học sinh: `index.html?chon=1`. Giáo viên xem thử trang của một em: `hocsinh.html?xem=<mã>` (không lưu trên máy).
Link cũ `index.html#hs=<mã>` và `index.html#k=<mã>` vẫn dùng được (tự chuyển sang đúng trang).

`phuhuynh.html` có giao diện riêng, đơn giản (không dùng ảnh nền, màu của trang học sinh), gồm 4 mục: **Điểm số**
(bài về nhà, tất cả bài đã làm, nhận xét), **Nội dung bài học** (các buổi đã học/sắp học), **Lộ trình**, **Học phí**
(tóm tắt theo tháng, nút mở hóa đơn đầy đủ). Phụ huynh nhập mã phụ huynh một lần (hoặc mở link `phuhuynh.html#k=<mã>`),
máy đó nhớ mã cho lần sau; nút *Đăng xuất* để xoá mã khỏi máy.

Trang `phuhuynh.html` và email báo cáo Chủ nhật 20:00: xem mục *Trang phụ huynh* trong
[apps-script/HUONG-DAN.md](apps-script/HUONG-DAN.md).

## Hóa đơn học phí

Học phí = số buổi thực tế trong tháng (Google Calendar, đối chiếu Zoom) × 100.000 ₫. Cài đặt và cách dùng: mục
*Hóa đơn học phí hằng tháng* trong [apps-script/HUONG-DAN.md](apps-script/HUONG-DAN.md).

## Bảng điểm qua Google Sheet

Làm theo [apps-script/HUONG-DAN.md](apps-script/HUONG-DAN.md), rồi dán URL vào `sheet` trong `config.js`.
Học sinh nộp bài là điểm tự ghi vào Google Sheet; trang `teacher.html` tải lại được bằng mật khẩu.

## Cập nhật lộ trình

Sửa `data/b1-plan.js`: chuyển buổi đã học từ `sessions` sang `done`, điền `id` cho buổi đã có bài,
thêm ngày nghỉ vào `skip` (dạng `"2026-12-24"`).

## Ảnh

- Ảnh nền / banner: rộng tối đa khoảng 1920px, dưới 300 KB (nén ở https://squoosh.app).
  Ảnh lớn làm trang tải rất chậm trên điện thoại.
- Ảnh trong đề: rộng khoảng 800px là đủ.

## Sau khi sửa

GitHub Pages cập nhật sau khoảng 1–2 phút; trình duyệt có thể giữ bản cũ thêm tối đa 10 phút.
Nhấn **Ctrl+F5** để xem ngay bản mới.
