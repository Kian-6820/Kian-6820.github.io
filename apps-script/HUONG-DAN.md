# Lưu bảng điểm vào Google Sheet

Khi cài xong, học sinh bấm **Nộp bài** là điểm tự động ghi vào Google Sheet của bạn.
Không cần gửi mã qua Zalo nữa. Cài một lần, mất khoảng 5 phút.

## Bước 1. Tạo Google Sheet

1. Vào https://sheets.new (đăng nhập tài khoản Google của bạn).
2. Đặt tên, ví dụ **Bảng điểm Kian**.

## Bước 2. Dán đoạn mã

1. Trong Google Sheet vừa tạo: menu **Tiện ích mở rộng → Apps Script**
   (tiếng Anh: *Extensions → Apps Script*).
2. Xóa hết nội dung có sẵn trong ô soạn thảo, dán toàn bộ nội dung file `apps-script/Code.gs`.
3. Ở dòng `const TEACHER_KEY = 'doi-mat-khau-nay';` đổi `doi-mat-khau-nay` thành mật khẩu của bạn.
4. (Nên làm) Ở dòng `const TEACHER_EMAIL = '';` điền email của bạn, ví dụ `'tenban@gmail.com'`,
   để nhận một email cho mỗi bài học sinh nộp, có nút **Xem bài làm chi tiết**.
5. Bấm biểu tượng 💾 **Lưu**.

## Bước 3. Triển khai thành ứng dụng web

1. Bấm nút xanh **Triển khai → Tùy chọn triển khai mới** (*Deploy → New deployment*).
2. Bấm biểu tượng ⚙️ cạnh "Chọn loại", chọn **Ứng dụng web** (*Web app*).
3. Điền:
   - **Thực thi với tư cách**: *Tôi* (*Me*)
   - **Người có quyền truy cập**: *Bất kỳ ai* (*Anyone*)
4. Bấm **Triển khai**. Google sẽ hỏi cấp quyền: chọn tài khoản → *Nâng cao* (*Advanced*) →
   *Đi tới … (không an toàn)* → *Cho phép*. (Cảnh báo này xuất hiện vì đây là mã do chính bạn viết,
   chưa qua Google kiểm duyệt.)
5. Sao chép **URL ứng dụng web**, có dạng `https://script.google.com/macros/s/AKfy…/exec`.

## Bước 4. Gắn vào website

Mở `config.js` trên GitHub, dán URL vào dòng:

```js
sheet: 'https://script.google.com/macros/s/AKfy…/exec',
```

Bấm Commit. Xong!

## Kiểm tra

1. Mở một bài trên website, làm thử và nộp. Màn hình kết quả hiện **✅ Đã gửi kết quả cho giáo viên**.
2. Mở Google Sheet: có trang tính **Kết quả** với một dòng mới.
3. Mở `teacher.html`, nhập mật khẩu ở Bước 2, bấm **Tải từ Google Sheet**.

## Cập nhật Apps Script lên phiên bản mới

Khi file `apps-script/Code.gs` trên GitHub có bản mới (ví dụ thêm tính năng xem bài làm, gửi email):

1. Mở Google Sheet → **Tiện ích mở rộng → Apps Script**.
2. **Trước khi xóa**, chép lại mật khẩu ở dòng `TEACHER_KEY` (và email ở `TEACHER_EMAIL` nếu có).
3. Xóa hết mã cũ, dán toàn bộ nội dung `Code.gs` mới, điền lại mật khẩu và email. Bấm 💾 **Lưu**.
4. **Triển khai → Quản lý triển khai** → ✏️ (bút chì) → ô *Phiên bản* chọn **Phiên bản mới** → **Triển khai**.
   Nếu Google hỏi cấp quyền (ví dụ quyền gửi email), làm như Bước 3 ở trên.
5. URL giữ nguyên, **không cần** sửa `config.js`.

## Không nhận được email?

1. Mở Google Sheet, xem cột **Email** (cột cuối) ở dòng bài vừa nộp:
   - **Đã gửi** → email đã đi. Tìm trong Gmail mục *Thư rác*, *Tất cả thư*, hoặc tìm `Bài nộp`.
   - **Chưa điền TEACHER_EMAIL** → điền email vào dòng `TEACHER_EMAIL`, lưu, rồi tạo **Phiên bản mới** như trên.
   - **Lỗi: … permission … / quyền …** → Apps Script chưa được cấp quyền gửi email. Làm bước 2 dưới đây.
   - **Ô trống / không có cột Email** → Google vẫn đang chạy mã cũ: chưa tạo **Phiên bản mới** khi triển khai.
2. **Cấp quyền gửi email:** trong Apps Script, ở thanh trên cùng chọn hàm **testEmail** → bấm **▶ Chạy**.
   Google hỏi cấp quyền → chọn tài khoản → *Nâng cao* → *Đi tới …* → **Cho phép**.
   Kiểm tra hộp thư: có email *[Bài nộp] Học sinh thử*. Nếu lỗi, xem dòng báo lỗi ở *Nhật ký thực thi* bên dưới.
3. Sau khi cấp quyền, tạo **Phiên bản mới** một lần nữa (Triển khai → Quản lý triển khai → ✏️ → Phiên bản mới).

## Trang phụ huynh và báo cáo hằng tuần

Phụ huynh có **một link riêng** để xem tiến độ dạy, bài về nhà, điểm, bài làm chi tiết và nhận xét của các con,
và nhận **email báo cáo mỗi Chủ nhật 20:00** (giáo viên nhận bản sao).

### Cài đặt (một lần, khoảng 10 phút)

1. **Cập nhật mã:** mở Apps Script, chép lại `TEACHER_KEY` và `TEACHER_EMAIL` cũ, dán toàn bộ `Code.gs` mới, điền lại hai dòng đó.
2. **Tạo mã phụ huynh:** ở thanh trên cùng chọn hàm **taoMaPhuHuynh** → ▶ **Chạy**. *Nhật ký thực thi* hiện một mã ngẫu nhiên
   và link trang phụ huynh. Chép mã vào `PARENTS` (thay `doi-ma-phu-huynh`), điền **email của bố** vào `email`. Bấm 💾 **Lưu**.
3. **Múi giờ:** bấm ⚙️ **Cài đặt dự án** (thanh bên trái) → *Múi giờ* chọn **(GMT+07:00) … Ho Chi Minh** (hoặc Bangkok/Hanoi).
4. **Cài lịch gửi:** chọn hàm **installWeeklyTrigger** → ▶ **Chạy**. Google hỏi thêm quyền (*chạy theo lịch*, *kết nối dịch vụ bên ngoài*
   để đọc danh sách bài trên website) → **Cho phép**.
5. **Xem thử:** chọn hàm **testWeeklyReport** → ▶ **Chạy**. Bạn nhận email **[XEM THỬ] Báo cáo tuần…** (chỉ gửi cho bạn).
6. **Triển khai → Quản lý triển khai → ✏️ → Phiên bản mới → Triển khai.**
7. **Gửi link:**
   - Phụ huynh: `https://kian-6820.github.io/phuhuynh.html#k=<mã phụ huynh>` (link ở bước 2).
   - Học sinh (mở một lần trên máy của em): Tan `https://kian-6820.github.io/index.html#hs=tan`,
     Nhã `https://kian-6820.github.io/index.html#hs=nha`.

### Hằng tuần

- Trước **Chủ nhật 20:00**, vào `teacher.html` → nhập mật khẩu → **Tải từ Google Sheet** → ô **💬 Nhận xét tuần**:
  chọn học sinh, viết nhận xét, bấm **Lưu**. Nhận xét lưu ở trang tính **Nhận xét** trong Google Sheet.
- Email tự gửi lúc 20:00–21:00 Chủ nhật (Google chạy trong khung một giờ).

### Lưu ý

- Ai có link phụ huynh đều xem được kết quả của các con. Nếu link bị lộ: tạo mã mới (bước 2), lưu, tạo **Phiên bản mới**,
  gửi link mới cho phụ huynh – link cũ ngừng hoạt động.
- Mã học sinh (`tan`, `nha`) phải giống trong `data/catalog.js` (mục `students`).

## Xem bài làm của học sinh

Mỗi bài nộp có link mở lại đúng bài làm: câu nào đúng (xanh), sai (đỏ), đáp án đúng, bài viết,
điểm, phần trăm và danh sách câu sai. Có 3 chỗ để mở:

- **Email** (nếu đã điền `TEACHER_EMAIL`): nút *Xem bài làm chi tiết*.
- **Google Sheet**: cột *Xem bài làm*.
- **teacher.html**: nút *Xem bài* ở từng dòng.

Trang xem bài có nút **In / Lưu PDF** để gửi lại bản đã chữa cho học sinh.

## Lưu ý

- **Sửa mã Apps Script sau này** (ví dụ đổi mật khẩu): phải vào *Triển khai → Quản lý triển khai →*
  ✏️ *Chỉnh sửa → Phiên bản: Phiên bản mới → Triển khai* thì thay đổi mới có hiệu lực. URL giữ nguyên.
- Nếu mạng của học sinh lỗi, màn hình kết quả có nút **Gửi lại** và vẫn hiện mã kết quả để gửi tay như cũ.
- Điểm vẫn được chấm trên máy học sinh, nên một học sinh rành kỹ thuật vẫn có thể gửi điểm giả.
  Với lớp học thông thường thì đủ dùng; nếu cần chặt chẽ hơn có thể chuyển phần chấm điểm vào Apps Script.
