// ===== Nhận kết quả bài làm từ website và lưu vào Google Sheet =====
// Cách cài: xem apps-script/HUONG-DAN.md
//
// Đổi mật khẩu dưới đây. Giáo viên nhập mật khẩu này ở trang teacher.html để xem bảng điểm.
// (Không ghi mật khẩu này vào bất kỳ file nào trên GitHub.)
const TEACHER_KEY = 'doi-mat-khau-nay';

// Email nhận bản sao mỗi bài nộp (điểm, câu sai, bài viết và nút "Xem bài làm").
// Để trống '' nếu không muốn nhận email. Gmail cá nhân gửi được khoảng 100 email/ngày.
const TEACHER_EMAIL = '';

// Địa chỉ website (dùng để tạo link xem bài làm)
const SITE_URL = 'https://kian-6820.github.io/';

const SHEET_NAME = 'Kết quả';
const HEAD = ['Nộp lúc', 'Học sinh', 'Mã bài', 'Tên bài', 'Điểm', 'Tối đa', 'Từng phần', 'Câu sai', 'Bài viết', 'ts', 'Bài làm', 'Xem bài làm', 'Email'];

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let s = ss.getSheetByName(SHEET_NAME);
  if (!s) {
    s = ss.insertSheet(SHEET_NAME);
    s.appendRow(HEAD);
    s.setFrozenRows(1);
    s.getRange(1, 1, 1, HEAD.length).setFontWeight('bold');
  } else if (s.getLastColumn() < HEAD.length) {
    // Sheet tạo từ phiên bản cũ: thêm tiêu đề các cột mới
    s.getRange(1, 1, 1, HEAD.length).setValues([HEAD]).setFontWeight('bold');
  }
  return s;
}

// Chặn chữ bắt đầu bằng = + - @ để không bị Google Sheet hiểu thành công thức
function text_(v, max) {
  v = String(v == null ? '' : v).slice(0, max);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

function html_(v) {
  return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
}

// Bài làm chi tiết: { số câu: đáp án học sinh chọn }
function answers_(a) {
  const o = {};
  if (a && typeof a === 'object' && !Array.isArray(a))
    Object.keys(a).slice(0, 400).forEach(function (k) { o[String(k).slice(0, 10)] = String(a[k]).slice(0, 200); });
  return o;
}

// Link mở lại đúng bài làm của học sinh trên website (đáp án đúng/sai hiện đầy đủ)
function viewUrl_(o, a) {
  const data = JSON.stringify({ n: String(o.n).slice(0, 80), ts: o.ts, a: a, wr: String(o.wr || '').slice(0, 1500) });
  return SITE_URL + 'quiz.html?id=' + encodeURIComponent(o.i) + '#xem=' + Utilities.base64EncodeWebSafe(data, Utilities.Charset.UTF_8);
}

// Gửi email cho giáo viên. Trả về trạng thái để ghi vào cột "Email" của Sheet.
function mail_(o, parts, wrong, link) {
  if (!TEACHER_EMAIL) return 'Chưa điền TEACHER_EMAIL';
  const pc = o.x ? Math.round(o.t / o.x * 100) : 0;
  const title = String(o.title || o.i).slice(0, 120);
  const row = function (k, v) { return '<tr><td style="padding:6px 12px 6px 0;color:#667195;vertical-align:top">' + k + '</td><td style="padding:6px 0">' + v + '</td></tr>'; };
  const body = '<div style="font-family:Arial,sans-serif;font-size:15px;color:#1d2742;max-width:600px">' +
    '<h2 style="margin:0 0 4px">' + html_(o.n) + '</h2><div style="color:#667195">' + html_(title) + ' · ' +
    Utilities.formatDate(new Date(o.ts), Session.getScriptTimeZone(), 'HH:mm dd/MM/yyyy') + '</div>' +
    '<div style="font-size:32px;font-weight:bold;color:#7c3aed;margin:12px 0">' + o.t + ' / ' + o.x + ' <span style="font-size:18px;color:#667195">(' + pc + '%)</span></div>' +
    '<table style="border-collapse:collapse">' + row('Từng phần', html_(parts)) + row('Câu sai', html_(wrong) || 'Không có 🎉') +
    (o.wr ? row('Bài viết', '<div style="white-space:pre-wrap">' + html_(String(o.wr).slice(0, 1500)) + '</div>') : '') + '</table>' +
    '<p style="margin:20px 0"><a href="' + html_(link) + '" style="background:#7c3aed;color:#fff;padding:10px 18px;border-radius:10px;text-decoration:none;font-weight:bold">Xem bài làm chi tiết</a></p></div>';
  try {
    MailApp.sendEmail({ to: TEACHER_EMAIL, subject: '[Bài nộp] ' + String(o.n).slice(0, 80) + ' – ' + title + ': ' + o.t + '/' + o.x + ' (' + pc + '%)', htmlBody: body, name: 'Cùng học Tiếng Anh với Kian' });
    return 'Đã gửi';
  } catch (err) {
    // Lỗi gửi mail (chưa cấp quyền, hết hạn mức...) không làm mất bài nộp, nhưng được ghi lại để giáo viên biết
    console.error(err);
    return 'Lỗi: ' + String(err && err.message || err).slice(0, 300);
  }
}

// ===== CHẠY THỬ: chọn hàm "testEmail" ở thanh trên cùng rồi bấm ▶ Chạy =====
// Lần đầu chạy, Google sẽ hỏi cấp quyền gửi email → bấm Cho phép. Sau đó kiểm tra hộp thư.
function testEmail() {
  if (!TEACHER_EMAIL) throw new Error('Hãy điền email của bạn vào dòng TEACHER_EMAIL ở đầu file rồi bấm Lưu.');
  const r = mail_({ n: 'Học sinh thử', i: 'test', title: 'Email thử nghiệm', t: 8, x: 10, ts: Date.now(), wr: '' },
    'A:5 B:3', '2, 7', SITE_URL);
  console.log('Kết quả gửi email tới ' + TEACHER_EMAIL + ': ' + r + '. Còn gửi được khoảng ' + MailApp.getRemainingDailyQuota() + ' email hôm nay.');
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
  const a = answers_(o.a);
  const link = viewUrl_(o, a);
  let row = 0;
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const s = sheet_();
    // Bỏ qua nếu bài này đã được gửi (học sinh bấm "Gửi lại" khi mạng chập chờn)
    const last = Math.max(1, s.getLastRow() - 50);
    const recent = s.getRange(last, 1, s.getLastRow() - last + 1, HEAD.length).getValues();
    if (recent.some(function (r) { return r[9] === o.ts && r[1] === text_(o.n, 80) && r[2] === text_(o.i, 60); }))
      return json_({ ok: true, dup: true });
    s.appendRow([new Date(o.ts), text_(o.n, 80), text_(o.i, 60), text_(o.title, 120), o.t, o.x, text_(parts, 300), text_(wrong, 1000), text_(o.wr, 1500), o.ts, JSON.stringify(a), link]);
    // Hiện chữ "Xem bài" bấm được thay cho đường link dài
    try {
      s.getRange(s.getLastRow(), HEAD.length - 1).setRichTextValue(SpreadsheetApp.newRichTextValue().setText('Xem bài').setLinkUrl(link).build());
    } catch (err) { console.error(err); }
    row = s.getLastRow();
  } finally {
    lock.releaseLock();
  }
  const mail = mail_(o, parts, wrong, link);
  try { sheet_().getRange(row, HEAD.length).setValue(mail); } catch (err) { console.error(err); }
  return json_({ ok: true, mail: mail });
}

// Trang teacher.html đọc bảng điểm (cần mật khẩu)
function doGet(e) {
  if ((e.parameter.key || '') !== TEACHER_KEY) return json_({ ok: false, error: 'key' });
  const s = sheet_();
  const rows = s.getLastRow() > 1 ? s.getRange(2, 1, s.getLastRow() - 1, HEAD.length).getValues() : [];
  return json_({
    ok: true,
    rows: rows.map(function (r) {
      return { ts: Number(r[9]) || new Date(r[0]).getTime(), n: r[1], i: r[2], title: r[3], t: r[4], x: r[5], s: r[6], w: r[7], wr: r[8], a: r[10] || '' };
    })
  });
}
