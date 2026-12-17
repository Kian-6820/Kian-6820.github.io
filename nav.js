// ===== ĐIỀU HƯỚNG CHO MÁY GIÁO VIÊN (dùng chung, không cần sửa) =====
// Máy đã nhập mật khẩu giáo viên (localStorage 'tkey', lưu khi đăng nhập Góc giáo viên / Bảng điểm / lưu mission trên slide):
// nút "← Trang chủ" ở bài giảng, bài làm, lộ trình, mission, chọn giọng đưa về Góc giáo viên thay vì trang học sinh.
// Máy học sinh không có 'tkey' nên không đổi gì. Link xem thử hocsinh.html?xem=… không bị đổi.
(function () {
  var t = '';
  try { t = localStorage.getItem('tkey') || ''; } catch (e) { }
  if (!t) return;
  function fix() {
    var as = document.querySelectorAll('a[href="hocsinh.html"]');
    for (var i = 0; i < as.length; i++) {
      as[i].setAttribute('href', 'giaovien.html');
      if (/Trang chủ/.test(as[i].textContent)) as[i].textContent = as[i].textContent.replace('Trang chủ', 'Góc giáo viên');
    }
  }
  function start() {
    fix();
    // Các trang vẽ nội dung bằng JavaScript (bài giảng, bài làm…): sửa cả link được thêm sau
    new MutationObserver(fix).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
