// ===== CẤU HÌNH GIAO DIỆN – chỉ cần sửa file này =====
// Sau khi sửa: bấm Commit trên GitHub, chờ 1–2 phút, rồi nhấn Ctrl+F5 để xem.
window.SITE = {
  // Số phiên bản: mỗi lần sửa/thêm bài trong thư mục data/, tăng số này lên 1 (ví dụ '2', '3'…)
  // để máy học sinh tải bản mới thay vì dùng bản cũ đã lưu.
  version: '45',

  // Link Google Sheet để lưu bảng điểm tự động (xem apps-script/HUONG-DAN.md).
  // Dán URL ứng dụng web dạng 'https://script.google.com/macros/s/.../exec'. Để trống '' = học sinh gửi mã kết quả như cũ.
  sheet: 'https://script.google.com/macros/s/AKfycbxyqMsJtAfFuEhgC9Yd8rqYAilqojmoWLmrgK55i9ADd3Xu_tawRV_8Pw8NgpkXpU24/exec',

  // Tên và dòng mô tả ở banner trang chủ (để trống '' nếu muốn giữ mặc định)
  title: 'Cùng học Tiếng Anh với Kian nhé',
  subtitle: 'Chọn một đề bài phù hợp và bắt đầu ngay.',

  // Giao diện mặc định khi học sinh mở trang lần đầu: 'kem' (tông kem giống trang chủ và trang phụ huynh),
  // 'auto' (theo thiết bị, máy bật chế độ tối sẽ ra nền tối), 'pastel' hoặc 'neon'.
  // Học sinh có thể tự đổi bằng nút 🎨 ở góc phải dưới, và lựa chọn được nhớ trên thiết bị của em đó.
  mode: 'kem',

  // Bảng tin ở cột trái trang chủ. Mỗi tin một dòng { date: 'ngày', text: 'nội dung' } (date có thể bỏ trống).
  // Tin mới nhất nên để trên cùng. Để news: [] nếu không muốn hiện bảng tin.
  news: [
    { date: '01/12', text: 'Lớp B1+ Upper-Intermediate và A2 Flyers học Thứ 3 và Thứ 5 hằng tuần. Các em nhớ làm bài luyện tập sau mỗi buổi nhé!' },
    { date: '', text: 'Làm xong bài, bấm Nộp bài là điểm tự gửi cho cô/thầy.' }
  ],

  // Dải từ vựng chạy dưới banner trang chủ. Từ của từng lớp sửa trong data/catalog.js (mục words của mỗi thư mục).
  // show: true/false = bật/tắt. rows: số hàng (1–6, các lớp xen kẽ nhau). speed: tốc độ chạy (số càng lớn chạy càng nhanh, gợi ý 30–60).
  marquee: { show: true, rows: 2, speed: 40 },

  // Câu cổ vũ của linh vật (bấm vào linh vật để đổi câu). Để cheers: [] = dùng các câu mặc định.
  cheers: [],

  // Hiện nút đổi giao diện cho học sinh: true hoặc false
  toggle: true,

  // Màu chủ đạo riêng cho chế độ 'Theo thiết bị', dạng #rrggbb (ví dụ xanh dương '#2f6bff'). Để trống '' = dùng màu xanh mặc định. Pastel và Neon luôn dùng màu riêng của chúng.
  color: '',

  // Ảnh nền toàn trang
  background: {
    image: 'img/bg-hachiware.jpg',    // tên file trong thư mục img/ (ví dụ 'img/bg.jpg', nên rộng ≤1920px, dưới 300 KB) hoặc link ảnh (https://...). Để trống '' = không dùng ảnh
    overlay: 0.92 // độ phủ màu nền lên ảnh, từ 0 đến 1. Số càng lớn ảnh càng mờ, chữ càng dễ đọc. Gợi ý 0.8–0.92
  },

  // Ảnh trong banner ở đầu trang chủ (không bắt buộc)
  hero: {
    image: 'img/hero-momonga.jpg',    // tên file hoặc link ảnh. Để trống '' = dùng màu xanh chuyển sắc
    layout: 'split', // 'split' = tiêu đề bên trái, mô tả bên phải, chừa giữa cho ảnh. 'left' = cả hai dòng xếp bên trái như cũ
    height: 120,     // chiều cao banner (px), từ 100 đến 400
    position: 'center', // phần ảnh nào hiện ở giữa banner, ví dụ 'center', 'top', 'center 30%'
    fill: '#b285d9'  // màu nền của ảnh banner – trên điện thoại ảnh thu nhỏ sang phải, phần trống bên trái tô màu này. Đổi ảnh thì đổi màu cho khớp
  }
};
