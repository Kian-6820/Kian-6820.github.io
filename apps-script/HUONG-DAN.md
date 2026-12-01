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
4. Bấm biểu tượng 💾 **Lưu**.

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

## Lưu ý

- **Sửa mã Apps Script sau này** (ví dụ đổi mật khẩu): phải vào *Triển khai → Quản lý triển khai →*
  ✏️ *Chỉnh sửa → Phiên bản: Phiên bản mới → Triển khai* thì thay đổi mới có hiệu lực. URL giữ nguyên.
- Nếu mạng của học sinh lỗi, màn hình kết quả có nút **Gửi lại** và vẫn hiện mã kết quả để gửi tay như cũ.
- Điểm vẫn được chấm trên máy học sinh, nên một học sinh rành kỹ thuật vẫn có thể gửi điểm giả.
  Với lớp học thông thường thì đủ dùng; nếu cần chặt chẽ hơn có thể chuyển phần chấm điểm vào Apps Script.
