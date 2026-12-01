# Cùng học Tiếng Anh với Kian

Trang luyện tập tiếng Anh tĩnh, chạy trên GitHub Pages: https://kian-6820.github.io

## Cấu trúc thư mục

```
index.html      Trang chủ – danh sách bài (biến LIST)
quiz.html       Làm bài:   quiz.html?id=<id>    → đọc data/<id>.js
lesson.html     Bài giảng: lesson.html?id=<id>  → đọc data/lesson-<id>.js
schedule.html   Lộ trình lớp B1                  → đọc data/b1-plan.js
teacher.html    Bảng điểm (dán mã kết quả của học sinh)

config.js       Cấu hình giao diện: tiêu đề, ảnh nền, màu, số phiên bản  ← thường chỉ sửa file này
theme.js        Áp dụng cấu hình (không cần sửa)
style.css       CSS dùng chung cho mọi trang

data/           Nội dung bài: đề luyện tập, bài giảng, lộ trình
img/            Ảnh (ảnh nền, ảnh minh họa trong đề)
```

## Thêm một bài luyện tập mới

1. Upload file `<id>.js` vào thư mục **data/**. File có dạng `window.QUIZ={"id":"<id>", ...}`
   (xem mẫu `data/b1-unit1.js`). `<id>` chỉ gồm chữ thường, số và dấu `-`.
2. Ảnh dùng trong đề (nếu có) upload vào **img/**, trong file đề ghi `"img/ten-anh.jpg"`.
3. Mở `index.html`, thêm một dòng vào `LIST`.
4. Mở `config.js`, **tăng `version` lên 1** để máy học sinh tải bản mới.

Bài giảng làm tương tự với file `data/lesson-<id>.js` (dạng `window.LESSON={...}`) và thêm
`lesson:1` vào dòng tương ứng trong `LIST`.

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
