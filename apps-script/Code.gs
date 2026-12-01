// ===== Nhận kết quả bài làm từ website và lưu vào Google Sheet =====
// Cách cài: xem apps-script/HUONG-DAN.md
//
// Đổi mật khẩu dưới đây. Giáo viên nhập mật khẩu này ở trang teacher.html để xem bảng điểm.
// (Không ghi mật khẩu này vào bất kỳ file nào trên GitHub.)
const TEACHER_KEY = 'doi-mat-khau-nay';
const SHEET_NAME = 'Kết quả';
const HEAD = ['Nộp lúc', 'Học sinh', 'Mã bài', 'Tên bài', 'Điểm', 'Tối đa', 'Từng phần', 'Câu sai', 'Bài viết', 'ts'];

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let s = ss.getSheetByName(SHEET_NAME);
  if (!s) {
    s = ss.insertSheet(SHEET_NAME);
    s.appendRow(HEAD);
    s.setFrozenRows(1);
    s.getRange(1, 1, 1, HEAD.length).setFontWeight('bold');
  }
  return s;
}

// Chặn chữ bắt đầu bằng = + - @ để không bị Google Sheet hiểu thành công thức
function text_(v, max) {
  v = String(v == null ? '' : v).slice(0, max);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

// Học sinh nộp bài → thêm một dòng
function doPost(e) {
  let o;
  try { o = JSON.parse(e.postData.contents); } catch (err) { return json_({ ok: false, error: 'json' }); }
  if (typeof o.i !== 'string' || typeof o.n !== 'string' || typeof o.t !== 'number' || typeof o.x !== 'number' || typeof o.ts !== 'number')
    return json_({ ok: false, error: 'data' });
  const parts = Object.keys(o.s || {}).slice(0, 30).map(function (k) { return k + ':' + o.s[k]; }).join(' ');
  const wrong = Array.isArray(o.w) ? o.w.slice(0, 100).join(', ') : '';
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const s = sheet_();
    // Bỏ qua nếu bài này đã được gửi (học sinh bấm "Gửi lại" khi mạng chập chờn)
    const last = Math.max(1, s.getLastRow() - 50);
    const recent = s.getRange(last, 1, s.getLastRow() - last + 1, HEAD.length).getValues();
    if (recent.some(function (r) { return r[9] === o.ts && r[1] === text_(o.n, 80) && r[2] === text_(o.i, 60); }))
      return json_({ ok: true, dup: true });
    s.appendRow([new Date(o.ts), text_(o.n, 80), text_(o.i, 60), text_(o.title, 120), o.t, o.x, text_(parts, 300), text_(wrong, 1000), text_(o.wr, 1500), o.ts]);
  } finally {
    lock.releaseLock();
  }
  return json_({ ok: true });
}

// Trang teacher.html đọc bảng điểm (cần mật khẩu)
function doGet(e) {
  if ((e.parameter.key || '') !== TEACHER_KEY) return json_({ ok: false, error: 'key' });
  const s = sheet_();
  const rows = s.getLastRow() > 1 ? s.getRange(2, 1, s.getLastRow() - 1, HEAD.length).getValues() : [];
  return json_({
    ok: true,
    rows: rows.map(function (r) {
      return { ts: Number(r[9]) || new Date(r[0]).getTime(), n: r[1], i: r[2], title: r[3], t: r[4], x: r[5], s: r[6], w: r[7], wr: r[8] };
    })
  });
}
