# CLAUDE.md

Website học tiếng Anh tĩnh trên GitHub Pages (https://kian-6820.github.io) cho hai học sinh: Nhã (lớp B1) và Tan (A2 Flyers).
Cấu trúc thư mục và cách thêm bài: xem README.md.

## Quy trình làm việc

- Làm xong một thay đổi thì **tự mở PR và merge vào `main`**, không cần hỏi lại.
  Báo trước cho chủ repo khi thay đổi:
  - sửa `apps-script/`: merge sẽ tự cập nhật Apps Script đang chạy qua workflow Deploy Apps Script;
  - sửa tay `data/missions-progress.json`: file này do Apps Script ghi.
- Sau khi merge, chờ workflow "pages build and deployment" (và "Deploy Apps Script" nếu có) báo thành công rồi mới báo xong.
- Commit, PR, ghi chú trong code và trả lời đều viết bằng tiếng Việt.

## Quy ước

- **Điểm tổng của một bài = gộp từng phần**: một bài có thể nộp nhiều lần (một phần trên lớp, phần còn lại ở nhà, hoặc làm lại);
  mỗi phần lấy điểm cao nhất qua mọi lần nộp. Web dùng `combine.js` (`Combine.merge`, `Combine.viewUrl`), Apps Script dùng `merge_`/`mergedView_` –
  sửa cách gộp thì sửa **cả hai** cho giống nhau. Link xem bài đã gộp gửi `parts` (câu trả lời từng lần), `quiz.html` tự chọn lần tốt nhất cho mỗi phần.

- Sửa hay thêm file trong `data/` thì **tăng `version` trong `config.js`**.
- File `data/*.js` viết đúng cú pháp JSON bên trong `window.X = {...}`. Trước khi đẩy, chạy `python3 tools/check-data.py`
  (cú pháp JSON, liên kết tới bài/slide/mission có file, đề đủ đáp án); workflow "Kiểm tra dữ liệu" báo đỏ nếu còn lỗi.
  Workflow "Theo dõi web app" gọi thử website và Apps Script mỗi ngày 17:17 (giờ VN), lỗi thì GitHub gửi email.
- Giữ nguyên mã bài (`tan-w1b1`, `tan-hw1`…) và mã mission: bài đã nộp trong Google Sheet và tiến độ mission gắn với các mã này.
  Muốn đổi tên hiển thị thì chỉ sửa `title`.
- Các buổi của Tan được đánh số theo ngày học: Buổi 1 là buổi kiểm tra đầu vào ngày 01/12/2026.
- Không ghi mật khẩu, email, mã phụ huynh, tài khoản ngân hàng hay token vào repo (repo công khai).
  Những thông tin này chỉ nằm trong Thuộc tính tập lệnh của Apps Script.

## Phiên âm IPA và cấu tạo từ

- Từ điển chung `data/dict.js` (`window.DICT`): mỗi từ một dòng `"từ": {"ipa": "/…/", "form": "…"}`, IPA Anh–Anh.
  Bài giảng (khối `vocab`, nhóm `vocabset` có `"ipa": 1`) và slide `word` tự tra từ đây, không ghi IPA trong file bài.
- `form` (cấu tạo từ): Tan (A2) tách từ ghép/hậu tố kèm nghĩa tiếng Việt từng phần (`tooth (răng) + ache (đau)`);
  Nhã (B1) ghi họ từ (`distant (adj) → distance (n)`). Từ đơn không tách được thì bỏ `form`.
- Thêm bài mới: chạy `python3 tools/check-dict.py --mau`, bổ sung mọi từ còn thiếu vào `data/dict.js` trong cùng PR.
  Workflow "Kiểm tra từ điển IPA" báo lỗi nếu còn thiếu.
- Từ điển dùng cho cả bài giảng, slide và `data/words.js` (trang chủ).
- Phát âm: `speak.js` (`speak(câu, file)`). Dùng file ghi âm khi từ có `"audio": "audio/<từ>.mp3"` trong `data/dict.js`, không có thì dùng giọng đọc của máy (en-GB).
- Chọn giọng: `speak.js` chấm điểm giọng (ưu tiên Natural/Online, Google, Anh–Anh; tránh `Desktop`, eSpeak). Trang `voice.html` cho chọn giọng trên từng máy (localStorage `kian-voice`).
- **Âm thanh chỉ dùng giọng đọc miễn phí của trình duyệt** (chủ repo đã chọn, giữ cho đến khi chủ repo báo đổi):
  không dùng dịch vụ đọc văn bản trả phí hay cần API key, không tự tạo file mp3. Trường `"audio"` chỉ để chủ repo tự gắn file ghi âm của mình.
- Slide mới có từ hoặc câu tiếng Anh phải nghe được: `word` có 🔊 từ và câu, `flip` đọc khi lật thẻ, `pick` đọc từ đúng,
  `gap`/`reply` đọc cả câu khi chọn đúng, `cols` có 🔊, `hot` bấm nhãn để nghe; `rule`, `chat`, `read`, `story` tự có 🔊 nhỏ
  sau mỗi câu tiếng Anh (bỏ qua ô có tiếng Việt, `+`, `→`, `___`). Slide `rule` có câu sai hoặc chỉ là mẹo làm bài thì thêm
  `"say": "b"` (chỉ đọc cột phải) hoặc `"say": "none"`. Slide `rule` cho học sinh tự tìm lỗi thì thêm `"ask": 1`
  (bấm ▶ lần 1 hiện câu sai, chưa tô chỗ sai; lần 2 mới hiện câu đúng). Slide `read`: chữ `[[…]]` trong bài đọc chỉ được tô khi đã hiện đáp án câu hỏi chứa chữ đó (không lộ đáp án trước). Slide `flip` của Nhã (từ trừu tượng, cụm động từ, câu) thêm `"front": "w"`
  để mặt trước hiện từ tiếng Anh, lật ra là nghĩa; mặc định (Tan) mặt trước chỉ có hình. Loại slide mới thì thêm `data-say` hoặc `say()` tương tự.

## Bảng từ vựng bài giảng của Nhã (khối `vocabset`)

Áp dụng cho mọi Unit từ vựng (đã làm: Unit 2, 4, 6) và các Unit sau.
- Mọi nhóm đều có **cột Nghĩa tiếng Việt riêng**, không ghi nghĩa sau dấu gạch nối trong cột cấu trúc.
  - Phần 1 (Topic vocabulary), 2 (Phrasal verbs): `["Từ", "Nghĩa", "Ví dụ"]`.
  - Phần 3 (Phrases and collocations), 4 (Word patterns): `["Từ", "Cụm thường gặp"/"Cấu trúc", "Nghĩa", "Ví dụ"]`.
  - Phần 5 (Word formation): `["Từ gốc", "Từ phái sinh", "Nghĩa", "Ví dụ"]`.
- Các cột phải **thẳng hàng theo từng phần** (`lesson.html` chia thành hàng con):
  - Cột cấu trúc tách bằng `; ` (Word formation tách bằng ` / `), cột Nghĩa tách bằng `; ` với **đúng số phần**.
    Trong một nghĩa không dùng `;` hay ` / ` (dùng dấu phẩy).
  - Cột Ví dụ chia nhóm bằng ` || `, mỗi nhóm ứng với một cấu trúc; nhiều câu trong một nhóm tách bằng ` / `.
  - Hàng gộp nhiều từ ở phần 1 (`bat / stick / rod / racket`): nghĩa tách `; `, ví dụ tách ` / `, đúng bằng số từ.
- Word formation ghi **từ loại** `(n)`, `(v)`, `(adj)`, `(adv)` (nhiều dạng: `(adj/adv)`) sau từ gốc và sau từng từ phái sinh.
  Nếu có câu ví dụ dùng chính từ gốc thì thêm từ gốc làm dòng đầu của cột Từ phái sinh.
- **Không dịch** câu ví dụ tiếng Anh.

## Bài về nhà Flashcard (tự chọn)

- Phần `"type": "flash"` trong `quiz.html`: `"dir": "ev"` (Anh → Việt, lật thẻ rồi tự đánh dấu Biết/Chưa biết, đáp án `"1"`) và `"dir": "ve"` (Việt → Anh, gõ từ, đáp án là danh sách cách viết đúng).
  `items`: `[số câu, "từ", "nghĩa", "hình emoji", "loại"]`. Mỗi bài có hai phần A (ev) và B (ve) cùng một bộ thẻ.
- Khi làm bài chỉ hiện **một thẻ mỗi lần** (nút trước/sau, chấm tròn đánh số); trang kết quả mới hiện cả bộ.
  Nút 💡 Gợi ý hiện nghĩa (ev) hoặc từ tiếng Anh (ve) và đọc từ; thẻ đã xem gợi ý (`h<số câu>`) tính là chưa biết.
- Tan: chỉ từ vựng, hình emoji màu. Nhã: từ vựng, phrasal verb, collocation (ghi `"loại"`), bài có `"flat": 1` để hình hiện phẳng một màu (phong cách người lớn hơn).

## Slide và mission

- Slide trình chiếu: `slides.html?id=<id>` đọc `data/slides-<id>.js`. Giáo án: `giaoan.html?id=<id>` đọc khối `"plan"` trong cùng file slide (`time`, `goals`, `prep`, `steps` = `[thời gian, hoạt động, cách làm, slide]`, `hw`, `tips`); slide mới nên có `plan`. Hình minh hoạ là SVG tự vẽ trong `slides/art.js`.
  Trang bài giảng có nút mở slide khi file bài giảng có `"slides": 1` (hoặc danh sách `[["<id slide>", "nhãn"], …]` khi một bài giảng dùng cho nhiều buổi).
  Buổi chưa có bài giảng: gắn slide vào lộ trình bằng `"link": "slides.html?id=<id>"`.
- Lộ trình 2027: Tan học Flyers Listening & Speaking đến hết tháng 3, từ tháng 4 chuyển sang A2 Key (`Key 1`, `Key 2`…); Nhã học hết Destination B1 (Progress Test 2 tháng 10) rồi luyện đề B1 Preliminary (`PET 1`…). Không có kỳ nghỉ dài.
- Bài nghe trong bài làm: phần có `"listen": ["câu", …]` hiện nút 🔊 Nghe bài (giọng đọc của máy); lời bài nghe chỉ hiện ở trang kết quả.
- Mission: định nghĩa trong `data/missions-<mã HS>.js`. Mỗi tháng có hai mốc quà:
  **Big Gift** = mốc tháng = số mission tối thiểu mỗi buổi × số buổi tháng đầu, mỗi tháng sau +10%, làm tròn lên;
  tháng có ít buổi hơn thì đặt tay mốc tháng trong `goal.targets` (khoảng 80% tổng số mission của tháng);
  **Small Gift** = 75% mốc tháng (`goal.small`).
  - Tan: mỗi buổi 3–5 mission, tháng 12/2026 Big Gift 30, Small Gift 23; tháng 1/2027 (9 buổi gồm Super test 01/01, 39 mission) Big Gift 32, Small Gift 24; tháng 2/2027 (8 buổi, 39 mission) Big Gift 31, Small Gift 24; tháng 3/2027 (9 buổi gồm Review 5, Thi thử 2, 40 mission) Big Gift 32, Small Gift 24; tháng 4/2027 (9 buổi A2 Key gồm Key Review 1, 45 mission) Big Gift 36, Small Gift 27; tháng 5/2027 (8 buổi gồm Key Review 2, 40 mission) Big Gift 32, Small Gift 24; tháng 6/2027 (9 buổi gồm Key Review 3, Key Mock 1, 41 mission) Big Gift 33, Small Gift 25.
    Bài về nhà của Tan có 15 câu chấm điểm (từ Bài 8), cần đạt 70% (11/15).
  - Nhã: lớn hơn nhưng tiếp thu chậm hơn → mỗi buổi 2–3 mission, bài luyện tập chỉ cần 60%; tháng 12/2026 có 10 buổi (học bù 05/12, nghỉ 29/12) nên Big Gift 20, Small Gift 15; Super test làm ngày 31/12/2026 (không học 01/01), các buổi từ Unit 6 (2/3) lùi một buổi; tháng 1/2027 (8 buổi, 23 mission) Big Gift 19, Small Gift 15; tháng 2/2027 (8 buổi, 24 mission) Big Gift 20, Small Gift 15; tháng 3/2027 (9 buổi, 27 mission) Big Gift 22, Small Gift 17; tháng 4/2027 (9 buổi gồm Progress Test 1, 27 mission) Big Gift 22, Small Gift 17; tháng 5/2027 (8 buổi gồm Review 8, 24 mission) Big Gift 20, Small Gift 15; tháng 6/2027 (9 buổi gồm Review 9, 27 mission) Big Gift 22, Small Gift 17; Unit 20 (3/3) sang 01/07.
    Mỗi Unit của Nhã thường học 3 buổi (Unit 3 xong trong 1 buổi) (lộ trình `data/b1-plan.js`), Review và Progress Test mỗi bài 1 buổi.
- Slide của Nhã (mã bắt đầu bằng `b1-`) tự dùng giao diện **clean**: font Be Vietnam Pro, không chuyển động, emoji hiện phẳng một màu (Noto Emoji), không pháo giấy.
  Deck có `"style": "clean"` hoặc `"fun"` để chọn riêng. Slide của Nhã nên dùng emoji đơn giản, tránh hình nhân vật hoạt hình trong `slides/art.js`.
- Khi làm slide cho một buổi mới, thêm luôn mission của buổi đó và gắn `"mission": "<mã>"` vào các slide liên quan.
- Kiểm tra trang bằng Playwright với server tĩnh (`python3 -m http.server`). Apps Script không gọi được từ môi trường cloud,
  nên giả lập bằng `page.route('**/macros/**', …)`.
