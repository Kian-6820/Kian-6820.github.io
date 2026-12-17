// ===== Lưu bài làm vào Google Sheet, gửi email cho giáo viên, trang và email báo cáo cho phụ huynh =====
// Cách cài và cập nhật: xem apps-script/HUONG-DAN.md
// File này được tự động đưa lên Apps Script từ GitHub (xem HUONG-DAN.md, mục "Tự động cập nhật Apps Script").

// ===================== THÔNG TIN RIÊNG: điền trong Thuộc tính tập lệnh, KHÔNG điền ở đây =====================
// Apps Script → ⚙️ Cài đặt dự án → Thuộc tính tập lệnh. Repo GitHub công khai nên mật khẩu, email, mã phụ huynh,
// tài khoản ngân hàng chỉ nằm trong Thuộc tính tập lệnh:
//   TEACHER_KEY    mật khẩu giáo viên (trang teacher.html)
//   TEACHER_EMAIL  email giáo viên: nhận email mỗi bài nộp, bản sao báo cáo tuần và hóa đơn
//   PARENTS        danh sách phụ huynh dạng JSON, ví dụ
//                  [{"key":"<mã 20 ký tự – chạy taoMaPhuHuynh>","name":"Bố","email":"bo@gmail.com","students":["tan","nha"]}]
//                  key = mã bí mật trong link trang phụ huynh; students = mã học sinh (giống data/catalog.js)
//   BANK           tài khoản nhận học phí dạng JSON (xem mục BANK bên dưới), ví dụ
//                  {"bin":"970441","account":"0123456789","holder":"NGUYEN VAN A","name":"VIB"}
//   CALENDAR_ID    (không bắt buộc) email của Google Calendar chứa buổi học, khi lịch thuộc tài khoản khác
//   ZOOM_ACCOUNT_ID, ZOOM_CLIENT_ID, ZOOM_CLIENT_SECRET   (không bắt buộc) kết nối Zoom
//   GITHUB_TOKEN   (cho Mission) fine-grained token của GitHub, chỉ repo website, quyền Contents: Read and write.
//                  Dùng để ghi tiến độ mission vào data/missions-progress.json trong repo.
// Chạy hàm xemCauHinh để kiểm tra đã điền đúng chưa.
const PROPS_ = PropertiesService.getScriptProperties().getProperties();
function propJson_(name, dflt) {
  try { return PROPS_[name] ? JSON.parse(PROPS_[name]) : dflt; } catch (e) { console.error('Thuộc tính ' + name + ' không đúng JSON: ' + e); return dflt; }
}
const TEACHER_KEY = String(PROPS_.TEACHER_KEY || '').trim();
const TEACHER_EMAIL = String(PROPS_.TEACHER_EMAIL || '').trim();
const PARENTS = propJson_('PARENTS', []).filter(function (P) { return P && typeof P.key === 'string' && P.key.length >= 16 && Array.isArray(P.students); });
// Mật khẩu giáo viên đúng? (chưa đặt TEACHER_KEY thì không ai đăng nhập được)
function isTeacher_(k) { return TEACHER_KEY.length >= 4 && String(k || '') === TEACHER_KEY; }

// ===================== CẤU HÌNH CHUNG – sửa trên GitHub =====================

// Học sinh: tên, và các cách học sinh từng tự gõ tên (để nhận cả những bài nộp trước khi có mã học sinh).
// cal = cách nhận ra buổi học của em trên Google Calendar: từ có trong tiêu đề sự kiện (ví dụ 'Tan'),
//   hoặc email của khách mời (ví dụ 'hocsinh@gmail.com'). Để [] = dùng tên và aliases ở trên.
// platform = nơi học trực tuyến để kiểm tra buổi học thực tế: 'zoom' (mặc định) hoặc 'classin' (dán lịch sử buổi học ở teacher.html).
const STUDENTS = {
  tan: { name: 'Tan', aliases: ['tan'], cal: [], platform: 'classin' },
  nha: { name: 'Nhã', aliases: ['nha'], cal: [] }
};

// Địa chỉ website
const SITE_URL = 'https://kian-6820.github.io/';

// ----- Học phí (xem mục "Hóa đơn học phí" trong HUONG-DAN.md) -----
// Học phí mỗi buổi (VND). Số buổi = số buổi thực tế trong tháng trên Google Calendar (đã kiểm tra với Zoom nếu có).
const FEE_PER_SESSION = 100000;
// Lịch chứa các buổi dạy: 'primary' = lịch chính của tài khoản Google sở hữu Apps Script. Để '' = đếm theo lịch học trên website.
// Lịch nằm ở tài khoản khác: chia sẻ lịch đó cho tài khoản sở hữu Apps Script (quyền "Xem tất cả chi tiết sự kiện")
// rồi đặt thuộc tính tập lệnh CALENDAR_ID = email của lịch đó.
const CALENDAR_ID = PROPS_.CALENDAR_ID != null ? String(PROPS_.CALENDAR_ID).trim() : 'primary';
// Buổi học chỉ được tính khi phòng Zoom mở trùng giờ buổi học ít nhất chừng này phút (chỉ áp dụng khi đã kết nối Zoom).
const ZOOM_MIN_MINUTES = 15;
// Hạn thanh toán: số ngày sau ngày cuối tháng.
const PAY_DAYS = 5;
// Tài khoản nhận học phí (Thuộc tính tập lệnh BANK), hiện trên hóa đơn kèm mã QR chuyển khoản (VietQR).
// bin = mã ngân hàng: VIB 970441, Vietcombank 970436, Techcombank 970407, MB 970422, ACB 970416, VietinBank 970415, BIDV 970418, TPBank 970423, VPBank 970432.
// holder = tên chủ tài khoản IN HOA không dấu. Không có BANK = không hiện phần chuyển khoản.
const BANK = Object.assign({ bin: '', account: '', holder: '', name: '' }, propJson_('BANK', {}));

// ============================================================================

const SHEET_NAME = 'Kết quả';
const HEAD = ['Nộp lúc', 'Học sinh', 'Mã bài', 'Tên bài', 'Điểm', 'Tối đa', 'Từng phần', 'Câu sai', 'Bài viết', 'ts', 'Bài làm', 'Xem bài làm', 'Email', 'Mã HS'];
const C = { n: 2, i: 3, wr: 9, ts: 10, a: 11, link: 12, mail: 13, sid: 14 }; // số cột (bắt đầu từ 1)
const CM_NAME = 'Nhận xét';
const CM_HEAD = ['Tuần (thứ 2)', 'Mã HS', 'Học sinh', 'Nhận xét', 'Cập nhật lúc'];
const SS_NAME = 'Buổi học';
const SS_HEAD = ['Ngày', 'Mã HS', 'Học sinh', 'Tính phí', 'Đánh giá (1–5)', 'Nhận xét buổi', 'Nội dung (sửa tay)', 'Cập nhật lúc'];
const CI_NAME = 'ClassIn';
const CI_HEAD = ['Ngày', 'Mã HS', 'Tên buổi', 'Bắt đầu', 'Số phút', 'Có mặt', 'Sĩ số', 'Cập nhật lúc'];
const HP_NAME = 'Học phí';
const HP_HEAD = ['Số hóa đơn', 'Tháng', 'Phụ huynh', 'Học sinh', 'Số buổi', 'Thành tiền', 'Trạng thái', 'Gửi lúc', 'Gửi tới', 'Biên nhận lúc', 'Đã nhận (₫)'];
const TT_NAME = 'Thanh toán';
const TT_HEAD = ['Nhận lúc', 'Nguồn', 'Nội dung', 'Số tiền', 'Hóa đơn', 'Kết quả'];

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

// Trang tính có cột A là ngày/tháng dạng chữ (yyyy-mm-dd hoặc yyyy-mm)
function namedSheet_(name, head) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let s = ss.getSheetByName(name);
  if (!s) {
    s = ss.insertSheet(name);
    s.getRange('A:B').setNumberFormat('@');
    s.appendRow(head);
    s.setFrozenRows(1);
    s.getRange(1, 1, 1, head.length).setFontWeight('bold');
  } else if (s.getLastColumn() < head.length) {
    s.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight('bold'); // thêm tiêu đề cột mới
  }
  return s;
}
function commentSheet_() { return namedSheet_(CM_NAME, CM_HEAD); }

// Chặn chữ bắt đầu bằng = + - @ để không bị Google Sheet hiểu thành công thức
function text_(v, max) {
  v = String(v == null ? '' : v).slice(0, max);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

function html_(v) {
  return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

// ---------- Ngày tháng (theo múi giờ của dự án Apps Script: nên đặt Asia/Ho_Chi_Minh) ----------
function day_(d) { return Utilities.formatDate(d, Session.getScriptTimeZone(), 'yyyy-MM-dd'); }
function addDays_(t, n) { const p = t.split('-'); const d = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2] + n)); return d.toISOString().slice(0, 10); }
function dow_(t) { const p = t.split('-'); return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])).getUTCDay(); }
function dm_(t) { const p = t.split('-'); return p[2] + '/' + p[1]; }
const WD = ['Chủ nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];
function monday_(t) { return addDays_(t, -((dow_(t) + 6) % 7)); }

// ---------- Học sinh ----------
function norm_(s) {
  return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/\s+/g, ' ').trim();
}
// Mã học sinh của một bài nộp: cột "Mã HS", hoặc đoán theo tên đã gõ (bài nộp cũ)
function sidOf_(sid, name) {
  if (sid && STUDENTS[sid]) return sid;
  const n = norm_(name);
  for (const id in STUDENTS) {
    if (STUDENTS[id].aliases.some(function (a) { a = norm_(a); return n === a || n.indexOf(a + ' ') === 0; })) return id;
  }
  return '';
}

// ---------- Bài làm ----------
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

function rows_() {
  const s = sheet_();
  if (s.getLastRow() < 2) return [];
  return s.getRange(2, 1, s.getLastRow() - 1, HEAD.length).getValues().map(function (r) {
    return {
      ts: Number(r[C.ts - 1]) || new Date(r[0]).getTime(), n: r[1], i: r[2], title: r[3], t: r[4], x: r[5], s: r[6], w: r[7], wr: r[8],
      a: r[C.a - 1] || '', sid: sidOf_(r[C.sid - 1], r[1])
    };
  });
}

function comments_() {
  const s = commentSheet_();
  if (s.getLastRow() < 2) return [];
  return s.getRange(2, 1, s.getLastRow() - 1, CM_HEAD.length).getValues().map(function (r) {
    const w = r[0] instanceof Date ? day_(r[0]) : String(r[0]);
    return { week: w, sid: String(r[1]), text: String(r[3]), at: r[4] instanceof Date ? r[4].getTime() : 0 };
  });
}

// ---------- Email cho giáo viên mỗi bài nộp ----------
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

// ---------- Nhận dữ liệu từ website ----------
function doPost(e) {
  let o;
  try { o = JSON.parse(e.postData.contents); } catch (err) { return json_({ ok: false, error: 'json' }); }
  const q = (e && e.parameter) || {};
  if (q.pay || (o && o.action === 'payment')) return json_(payment_(o || {}, q));
  if (o && o.action === 'comment') return json_(saveComment_(o));
  if (o && o.action === 'session') return json_(saveSession_(o));
  if (o && o.action === 'invoiceMail') return json_(mailInvoice_(o));
  if (o && o.action === 'paid') return json_(setPaid_(o));
  if (o && o.action === 'classin') return json_(saveClassin_(o));
  if (o && o.action === 'classinLink') return json_(classinLink_(o));
  if (o && o.action === 'mission') return json_(saveMission_(o));
  return submit_(o);
}

// Học sinh nộp bài → thêm một dòng
function submit_(o) {
  if (typeof o.i !== 'string' || typeof o.n !== 'string' || typeof o.t !== 'number' || typeof o.x !== 'number' || typeof o.ts !== 'number')
    return json_({ ok: false, error: 'data' });
  const parts = Object.keys(o.s || {}).slice(0, 30).map(function (k) { return k + ':' + o.s[k]; }).join(' ');
  const wrong = Array.isArray(o.w) ? o.w.slice(0, 100).join(', ') : '';
  const a = answers_(o.a);
  const link = viewUrl_(o, a);
  const sid = typeof o.sid === 'string' && STUDENTS[o.sid] ? o.sid : '';
  let row = 0;
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const s = sheet_();
    // Bỏ qua nếu bài này đã được gửi (học sinh bấm "Gửi lại" khi mạng chập chờn)
    const last = Math.max(1, s.getLastRow() - 50);
    const recent = s.getRange(last, 1, s.getLastRow() - last + 1, HEAD.length).getValues();
    if (recent.some(function (r) { return r[C.ts - 1] === o.ts && r[C.i - 1] === text_(o.i, 60); }))
      return json_({ ok: true, dup: true });
    s.appendRow([new Date(o.ts), text_(o.n, 80), text_(o.i, 60), text_(o.title, 120), o.t, o.x, text_(parts, 300), text_(wrong, 1000), text_(o.wr, 1500), o.ts, JSON.stringify(a), link, '', sid]);
    row = s.getLastRow();
    CacheService.getScriptCache().remove('done');
    // Hiện chữ "Xem bài" bấm được thay cho đường link dài
    try {
      s.getRange(row, C.link).setRichTextValue(SpreadsheetApp.newRichTextValue().setText('Xem bài').setLinkUrl(link).build());
    } catch (err) { console.error(err); }
  } finally {
    lock.releaseLock();
  }
  const mail = mail_(o, parts, wrong, link);
  try { sheet_().getRange(row, C.mail).setValue(mail); } catch (err) { console.error(err); }
  // Bài nộp đạt yêu cầu → tự hoàn thành mission (xem data/missions-<mã HS>.js)
  let done = [];
  // Bài nộp chưa có mã HS (em mở web không qua link riêng) → nhận ra học sinh theo tên đã gõ
  const msid = sid || sidOf_('', o.n);
  if (msid && GITHUB_TOKEN) { try { done = missionAuto_(msid); } catch (err) { console.error('Mission: ' + err); } }
  return json_({ ok: true, mail: mail, missions: done });
}

// Giáo viên lưu nhận xét tuần (trang teacher.html) – ghi đè nếu tuần đó đã có nhận xét
function saveComment_(o) {
  if (!isTeacher_(o.key)) return { ok: false, error: 'key' };
  if (!STUDENTS[o.sid] || !/^\d{4}-\d{2}-\d{2}$/.test(o.week || '')) return { ok: false, error: 'data' };
  const week = monday_(o.week), text = text_(o.text, 3000);
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const s = commentSheet_();
    const n = s.getLastRow();
    const vals = n > 1 ? s.getRange(2, 1, n - 1, 2).getValues() : [];
    let at = 0;
    vals.forEach(function (r, k) { if ((r[0] instanceof Date ? day_(r[0]) : String(r[0])) === week && String(r[1]) === o.sid) at = k + 2; });
    const row = [week, o.sid, STUDENTS[o.sid].name, text, new Date()];
    if (at) s.getRange(at, 1, 1, CM_HEAD.length).setValues([row]); else s.appendRow(row);
  } finally {
    lock.releaseLock();
  }
  return { ok: true, week: week };
}

// ---------- Gửi dữ liệu cho website ----------
function doGet(e) {
  const p = e.parameter || {};
  if (p.invoice) {
    try {
      if (p.parent) return json_(parentInvoice_(p.parent, p.invoice));
      if (isTeacher_(p.key)) return json_(teacherInvoices_(p.invoice));
    } catch (err) { console.error(err); return json_({ ok: false, error: 'server', message: String(err && err.message || err).slice(0, 300) }); }
    return json_({ ok: false, error: 'key' });
  }
  if (p.parent) return json_(parentData_(p.parent));
  if (p.missions) return json_(missionsGet_());
  if (p.done) return json_(doneGet_());
  if (!isTeacher_(p.key)) return json_({ ok: false, error: 'key' });
  return json_({ ok: true, rows: rows_(), comments: comments_() });
}

// Trang phụ huynh: chỉ trả dữ liệu của các học sinh thuộc phụ huynh có mã này
function parentData_(key) {
  const P = PARENTS.find(function (x) { return x.key && x.key.length >= 8 && x.key === key; });
  if (!P) return { ok: false, error: 'key' };
  const rows = rows_(), cms = comments_();
  return {
    ok: true, parent: P.name,
    students: P.students.filter(function (id) { return STUDENTS[id]; }).map(function (id) {
      return {
        id: id, name: STUDENTS[id].name,
        rows: rows.filter(function (r) { return r.sid === id; }),
        comments: cms.filter(function (c) { return c.sid === id && c.text; }).sort(function (a, b) { return a.week < b.week ? 1 : -1; })
      };
    })
  };
}

// Trang học sinh: danh sách mã bài mỗi học sinh đã nộp (chỉ mã bài, không có điểm), để máy nào cũng thấy bài đã làm
function doneGet_() {
  const cache = CacheService.getScriptCache(), hit = cache.get('done');
  if (hit) return { ok: true, data: JSON.parse(hit) };
  const out = {};
  rows_().forEach(function (r) {
    if (!r.sid || !r.i) return;
    const m = out[r.sid] = out[r.sid] || [];
    if (m.indexOf(r.i) < 0) m.push(String(r.i));
  });
  cache.put('done', JSON.stringify(out), 60);
  return { ok: true, data: out };
}

// ===================== MISSION: tiến độ lưu trong repo (data/missions-progress.json) =====================
// Định nghĩa mission: data/missions-<mã HS>.js trên website. Tiến độ: {"tan": {"<mã mission>": {"at": "...", "by": "giáo viên|slide|tự chấm"}}}
const GH_REPO = 'Kian-6820/Kian-6820.github.io', GH_BRANCH = 'main', GH_PROGRESS = 'data/missions-progress.json';
const GITHUB_TOKEN = String(PROPS_.GITHUB_TOKEN || '').trim();

function gh_(method, payload) {
  const o = { method: method, muteHttpExceptions: true, headers: { Authorization: 'Bearer ' + GITHUB_TOKEN, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' } };
  if (payload) { o.contentType = 'application/json'; o.payload = JSON.stringify(payload); }
  return UrlFetchApp.fetch('https://api.github.com/repos/' + GH_REPO + '/contents/' + GH_PROGRESS + (method === 'get' ? '?ref=' + GH_BRANCH : ''), o);
}

// Đọc file tiến độ mới nhất trên GitHub (không qua bộ nhớ đệm của GitHub Pages) → { data, sha }
function progressRead_() {
  if (!GITHUB_TOKEN) throw new Error('Chưa đặt thuộc tính GITHUB_TOKEN');
  const r = gh_('get'), code = r.getResponseCode();
  if (code === 404) return { data: {}, sha: null };
  if (code !== 200) throw new Error('GitHub ' + code + ': ' + r.getContentText().slice(0, 200));
  const j = JSON.parse(r.getContentText());
  let data = {};
  try { data = JSON.parse(Utilities.newBlob(Utilities.base64Decode(String(j.content).replace(/\s/g, ''))).getDataAsString('UTF-8')) || {}; } catch (err) { console.error(err); }
  return { data: data, sha: j.sha };
}

// Sửa file tiến độ: change(data) sửa trực tiếp data, trả về lời nhắn commit, hoặc '' nếu không có gì thay đổi
function progressEdit_(change) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    for (let k = 0; k < 3; k++) {
      const cur = progressRead_(), msg = change(cur.data);
      if (!msg) return { changed: false, data: cur.data };
      const body = { message: msg, branch: GH_BRANCH, content: Utilities.base64Encode(JSON.stringify(cur.data, null, 1) + '\n', Utilities.Charset.UTF_8) };
      if (cur.sha) body.sha = cur.sha;
      const r = gh_('put', body), code = r.getResponseCode();
      if (code === 200 || code === 201) { CacheService.getScriptCache().remove('missions'); return { changed: true, data: cur.data }; }
      if (code !== 409 && code !== 422) throw new Error('GitHub ' + code + ': ' + r.getContentText().slice(0, 200));
      Utilities.sleep(800); // file vừa bị sửa ở chỗ khác → đọc lại rồi thử lại
    }
    throw new Error('GitHub: không ghi được sau 3 lần thử');
  } finally {
    lock.releaseLock();
  }
}

function nowIso_() { return Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "yyyy-MM-dd'T'HH:mm:ssXXX"); }

// Trang missions.html và slide đọc tiến độ (công khai, giống file trong repo; giữ trong bộ nhớ đệm 10 giây)
function missionsGet_() {
  if (!GITHUB_TOKEN) return { ok: false, error: 'token' };
  const cache = CacheService.getScriptCache(), hit = cache.get('missions');
  if (hit) return { ok: true, data: JSON.parse(hit) };
  try {
    const data = progressRead_().data;
    cache.put('missions', JSON.stringify(data), 10);
    return { ok: true, data: data };
  } catch (err) { console.error(err); return { ok: false, error: 'github', message: String(err.message || err).slice(0, 200) }; }
}

// Giáo viên đánh dấu / bỏ đánh dấu mission (từ slide hoặc missions.html)
function saveMission_(o) {
  if (!isTeacher_(o.key)) return { ok: false, error: 'key' };
  if (!GITHUB_TOKEN) return { ok: false, error: 'token' };
  if (!STUDENTS[o.sid] || !/^[a-z0-9-]{1,60}$/.test(String(o.id || ''))) return { ok: false, error: 'data' };
  const done = o.done !== false, by = o.by === 'slide' ? 'slide' : 'giáo viên', name = STUDENTS[o.sid].name;
  try {
    const r = progressEdit_(function (data) {
      const m = data[o.sid] = data[o.sid] || {};
      if (done && !m[o.id]) { m[o.id] = { at: nowIso_(), by: by }; return 'Mission ✓ ' + name + ': ' + o.id; }
      if (!done && m[o.id]) { delete m[o.id]; return 'Mission ✗ ' + name + ': bỏ ' + o.id; }
      return '';
    });
    return { ok: true, data: r.data };
  } catch (err) { console.error(err); return { ok: false, error: 'github', message: String(err.message || err).slice(0, 200) }; }
}

// Kiểm tra các mission tự chấm của một học sinh theo bài đã nộp; trả về mã các mission vừa hoàn thành
function missionAuto_(sid) {
  const def = fetchJson_('data/missions-' + sid + '.js');
  if (!def || !def.sessions) return [];
  const mine = rows_().filter(function (r) { return r.sid === sid && Number(r.x) > 0; });
  // Đạt khi điểm gộp (mỗi phần lấy lần nộp cao nhất) của các lần nộp đến hạn "by" đạt tỉ lệ yêu cầu
  const pass = function (c) {
    const m = merge_(mine.filter(function (r) { return r.i === c.quiz && (!c.by || day_(new Date(r.ts)) <= c.by); }));
    return !!m && m.x > 0 && m.t / m.x >= Number(c.pct || 0) - 1e-9;
  };
  const ok = [];
  def.sessions.forEach(function (s) {
    (s.missions || []).forEach(function (m) { if (Array.isArray(m.auto) && m.auto.length && m.auto.every(pass)) ok.push(m.id); });
  });
  if (!ok.length) return [];
  let added = [];
  progressEdit_(function (data) {
    const m = data[sid] = data[sid] || {};
    added = ok.filter(function (id) { return !m[id]; });
    added.forEach(function (id) { m[id] = { at: nowIso_(), by: 'tự chấm' }; });
    return added.length ? 'Mission ✓ ' + (STUDENTS[sid] || {}).name + ' (tự chấm): ' + added.join(', ') : '';
  });
  return added;
}

// Chạy tay: kiểm tra lại mission tự chấm của mọi học sinh (ví dụ sau khi thêm mission mới cho bài đã nộp)
function capNhatMission() {
  Object.keys(STUDENTS).forEach(function (sid) {
    try { console.log(sid + ': ' + (missionAuto_(sid).join(', ') || 'không có mission mới')); } catch (err) { console.error(sid + ': ' + err); }
  });
}

// ---------- Danh mục bài học (đọc từ website) ----------
function fetchJson_(path) {
  try {
    const res = UrlFetchApp.fetch(SITE_URL + path + '?t=' + Date.now(), { muteHttpExceptions: true });
    if (res.getResponseCode && res.getResponseCode() !== 200) return null;
    const t = res.getContentText();
    // Bỏ qua phần chú thích đầu file (có thể chứa dấu {): đọc từ dấu { ngay sau "window.X ="
    const k = t.search(/window\.[A-Za-z_$][\w$]*\s*=/);
    return JSON.parse(t.slice(t.indexOf('{', k < 0 ? 0 : k), t.lastIndexOf('}') + 1));
  } catch (err) { console.error('Không đọc được ' + path + ': ' + err); return null; }
}

// Lộ trình của các lớp: data/<mã thư mục>-plan.js
function plans_(cat) {
  const p = {};
  (cat.groups || []).forEach(function (g) { p[g.id] = fetchJson_('data/' + g.id + '-plan.js'); });
  return p;
}

// Các buổi học của học sinh trong khoảng ngày [from, to]
function sessions_(cat, plans, sid, from, to) {
  const st = (cat.students || []).find(function (x) { return x.id === sid; });
  if (!st) return [];
  const out = [], plan = plans[st.g];
  if (plan && plan.sessions) {
    const skip = plan.skip || [], extra = plan.extra || []; // extra: buổi học bù ngoài lịch thường
    let d = plan.start;
    plan.sessions.forEach(function (x) {
      while ((plan.days.indexOf(dow_(d)) < 0 && extra.indexOf(d) < 0) || skip.indexOf(d) >= 0) d = addDays_(d, 1);
      if (d >= from && d <= to) out.push({ date: d, title: x.k + ' – ' + x.title });
      d = addDays_(d, 1);
    });
  } else {
    (cat.list || []).forEach(function (x) { if (x.g === st.g && x.date && x.date >= from && x.date <= to) out.push({ date: x.date, title: x.title }); });
  }
  return out.sort(function (a, b) { return a.date < b.date ? -1 : 1; });
}

// ---------- Báo cáo hằng tuần cho phụ huynh ----------
function reportHtml_(P, from, to, cat, plans, rows, cms) {
  const pc = function (r) { return r.x ? Math.round(r.t / r.x * 100) : 0; };
  const view = rowView_;
  const title = function (id) { const x = (cat.list || []).find(function (y) { return y.id === id || y.qid === id; }); return x ? x.title : id; };
  const box = 'style="background:#f6f4ff;border-radius:12px;padding:14px 16px;margin:12px 0"';
  const h4 = function (t) { return '<div style="font-weight:bold;margin:12px 0 4px">' + t + '</div>'; };
  let html = '<div style="font-family:Arial,sans-serif;font-size:15px;color:#1d2742;max-width:640px">' +
    '<p>Kính gửi ' + html_(P.name) + ',</p><p>Dưới đây là tình hình học tập tuần <b>' + dm_(from) + ' – ' + dm_(to) + '</b>.</p>';
  P.students.filter(function (id) { return STUDENTS[id]; }).forEach(function (id) {
    const st = (cat.students || []).find(function (x) { return x.id === id; }) || {};
    const g = (cat.groups || []).find(function (x) { return x.id === st.g; }) || {};
    const mine = rows.filter(function (r) { return r.sid === id; });
    const inWeek = mine.filter(function (r) { const d = day_(new Date(r.ts)); return d >= from && d <= to; });
    const ses = sessions_(cat, plans, id, from, to);
    // Bài về nhà có hạn nộp trong tuần, hoặc được giao trong tuần (hạn sang tuần sau)
    const hws = (cat.list || []).filter(function (x) { return x.g === st.g && x.due && ((x.due >= from && x.due <= to) || (x.from && x.from >= from && x.from <= to)); });
    const today = day_(new Date());
    const cm = cms.find(function (c) { return c.sid === id && c.week === from && c.text; });
    html += '<div ' + box + '><div style="font-size:20px;font-weight:bold;color:' + html_(g.c1 || '#7c3aed') + '">' + html_(STUDENTS[id].name) +
      ' <span style="font-size:13px;color:#667195;font-weight:normal">' + html_(g.name || '') + '</span></div>';
    html += h4('📅 Buổi học trong tuần') + (ses.length ? '<ul style="margin:0;padding-left:20px">' + ses.map(function (s) { return '<li>' + WD[dow_(s.date)] + ', ' + dm_(s.date) + ': ' + html_(s.title) + '</li>'; }).join('') + '</ul>' : '<div style="color:#667195">Không có buổi học.</div>');
    if (hws.length) {
      html += h4('🏠 Bài về nhà') + '<ul style="margin:0;padding-left:20px">' + hws.map(function (x) {
        const subs = mine.filter(function (r) { return r.i === x.id; }).sort(function (a, b) { return a.ts - b.ts; });
        if (!subs.length) return '<li>' + html_(x.title) + ' (hạn ' + WD[dow_(x.due)] + ', ' + dm_(x.due) + '): ' +
          (x.due < today ? '<b style="color:#c62828">chưa nộp</b>' : '<span style="color:#667195">chưa đến hạn</span>') + '</li>';
        const first = subs[0], best = merge_(subs), late = day_(new Date(first.ts)) > x.due; // điểm gộp
        return '<li>' + html_(x.title) + ': <b style="color:' + (late ? '#b45309' : '#15803d') + '">' + (late ? 'nộp trễ' : 'đã nộp') + '</b> ' + dm_(day_(new Date(first.ts))) +
          ' · ' + best.t + '/' + best.x + ' (' + pc(best) + '%)' + (best.count > 1 ? ' – gộp ' + best.count + ' lần nộp' : '') + ' · <a href="' + html_(view(best)) + '">xem bài</a></li>';
      }).join('') + '</ul>';
    }
    // Bài khác làm trong tuần: mỗi bài một dòng, điểm gộp mọi lần nộp của bài đó
    const others = [];
    inWeek.forEach(function (r) { if (!hws.some(function (x) { return x.id === r.i; }) && others.indexOf(r.i) < 0) others.push(r.i); });
    for (let k = 0; k < others.length; k++) others[k] = merge_(mine.filter(function (r) { return r.i === others[k]; }));
    if (others.length) html += h4('✏️ Bài đã làm khác') + '<ul style="margin:0;padding-left:20px">' + others.map(function (r) {
      return '<li>' + html_(title(r.i)) + ': ' + r.t + '/' + r.x + ' (' + pc(r) + '%) · <a href="' + html_(view(r)) + '">xem bài</a></li>';
    }).join('') + '</ul>';
    html += h4('💬 Nhận xét của giáo viên') + '<div style="white-space:pre-wrap">' + (cm ? html_(cm.text) : '<span style="color:#667195">(Chưa có nhận xét tuần này.)</span>') + '</div></div>';
  });
  html += '<p style="margin:20px 0"><a href="' + html_(SITE_URL + 'phuhuynh.html#k=' + P.key) + '" style="background:#7c3aed;color:#fff;padding:10px 18px;border-radius:10px;text-decoration:none;font-weight:bold">Xem trang theo dõi chi tiết</a></p>' +
    '<p style="color:#667195;font-size:13px">Email tự động từ website Cùng học Tiếng Anh với Kian.</p></div>';
  return html;
}

function sendReports_(preview) {
  const to = day_(new Date());
  const from = monday_(to), end = addDays_(from, 6);
  const cat = fetchJson_('data/catalog.js') || {}, plans = plans_(cat);
  const rows = rows_(), cms = comments_();
  const out = [];
  PARENTS.forEach(function (P) {
    if (!preview && !P.email) { out.push(P.name + ': chưa có email'); return; }
    const names = P.students.filter(function (id) { return STUDENTS[id]; }).map(function (id) { return STUDENTS[id].name; }).join(' & ');
    const msg = {
      to: preview ? TEACHER_EMAIL : P.email,
      subject: (preview ? '[XEM THỬ] ' : '') + '[Báo cáo tuần ' + dm_(from) + '–' + dm_(end) + '] ' + names,
      htmlBody: reportHtml_(P, from, end, cat, plans, rows, cms), name: 'Cùng học Tiếng Anh với Kian'
    };
    if (!preview && TEACHER_EMAIL) msg.cc = TEACHER_EMAIL;
    if (!msg.to) { out.push('Chưa điền TEACHER_EMAIL để nhận bản xem thử'); return; }
    MailApp.sendEmail(msg);
    out.push(P.name + ': đã gửi tới ' + msg.to + (msg.cc ? ' (cc ' + msg.cc + ')' : ''));
  });
  console.log(out.join('\n'));
  return out;
}

// Chạy tự động mỗi Chủ nhật 20:00 (sau khi chạy installWeeklyTrigger một lần)
function weeklyReport() { sendReports_(false); }

// ===== CHẠY THỬ: gửi báo cáo tuần này chỉ cho giáo viên (TEACHER_EMAIL) để xem trước =====
function testWeeklyReport() { sendReports_(true); }

// ===== CHẠY MỘT LẦN: cài lịch gửi báo cáo mỗi Chủ nhật 20:00 =====
function installWeeklyTrigger() {
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'weeklyReport') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('weeklyReport').timeBased().onWeekDay(ScriptApp.WeekDay.SUNDAY).atHour(20).nearMinute(0).create();
  console.log('Đã cài lịch: Chủ nhật 20:00–21:00 (múi giờ ' + Session.getScriptTimeZone() + '). Múi giờ phải là Asia/Ho_Chi_Minh – xem Cài đặt dự án.');
}

// ===== CHẠY THỬ: gửi một email bài nộp mẫu cho giáo viên (cấp quyền gửi email) =====
function testEmail() {
  if (!TEACHER_EMAIL) throw new Error('Hãy thêm thuộc tính TEACHER_EMAIL (email của bạn) trong Cài đặt dự án → Thuộc tính tập lệnh.');
  const r = mail_({ n: 'Học sinh thử', i: 'test', title: 'Email thử nghiệm', t: 8, x: 10, ts: Date.now(), wr: '' }, 'A:5 B:3', '2, 7', SITE_URL);
  console.log('Kết quả gửi email tới ' + TEACHER_EMAIL + ': ' + r + '. Còn gửi được khoảng ' + MailApp.getRemainingDailyQuota() + ' email hôm nay.');
}

// ===== TIỆN ÍCH: tạo mã phụ huynh ngẫu nhiên (xem kết quả ở Nhật ký thực thi, rồi chép vào thuộc tính PARENTS) =====
function taoMaPhuHuynh() {
  const c = 'abcdefghijkmnpqrstuvwxyz23456789';
  let k = '';
  for (let i = 0; i < 20; i++) k += c[Math.floor(Math.random() * c.length)];
  console.log('Mã phụ huynh mới: ' + k + '\nLink: ' + SITE_URL + 'phuhuynh.html#k=' + k + '\nChép mã vào "key" trong thuộc tính PARENTS.');
}

// =====================================================================================
// ============ HÓA ĐƠN HỌC PHÍ: buổi học thực tế (Calendar + Zoom), điểm, đánh giá ============
// =====================================================================================

const RATE = ['', 'Cần cố gắng', 'Trung bình', 'Khá', 'Tốt', 'Xuất sắc'];
const SKIP_WORDS = ['nghi', 'huy', 'cancel', 'cancelled', 'off']; // sự kiện có từ này trong tiêu đề = buổi nghỉ, không tính

function sessionSheet_() { return namedSheet_(SS_NAME, SS_HEAD); }
function feeSheet_() { return namedSheet_(HP_NAME, HP_HEAD); }
function str_(v) { return v instanceof Date ? day_(v) : String(v == null ? '' : v); }
function vnd_(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' ₫'; }
function hm_(ms) { return Utilities.formatDate(new Date(ms), Session.getScriptTimeZone(), 'HH:mm'); }
function monthOf_(m) {
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(m || '')) return null;
  const p = m.split('-'), next = (+p[1] === 12 ? (+p[0] + 1) + '-01' : p[0] + '-' + ('0' + (+p[1] + 1)).slice(-2)) + '-01';
  return { m: m, from: m + '-01', to: addDays_(next, -1), label: p[1] + '/' + p[0] };
}
function rowView_(r) {
  if (r && r.subs) return mergedView_(r);
  let a = {};
  try { a = JSON.parse(r.a || '{}'); } catch (e) { }
  const data = JSON.stringify({ n: r.n, ts: r.ts, a: a, wr: r.wr || '' });
  return SITE_URL + 'quiz.html?id=' + encodeURIComponent(r.i) + '#xem=' + Utilities.base64EncodeWebSafe(data, Utilities.Charset.UTF_8);
}

// ---------- Gộp điểm nhiều lần nộp của cùng một bài (giống combine.js trên website) ----------
// Một bài có thể nộp nhiều lần: một phần trên lớp, phần còn lại ở nhà, hoặc làm lại.
// Điểm tổng = điểm cao nhất của TỪNG PHẦN qua mọi lần nộp.
function partsOf_(s) {
  const o = {};
  String(s || '').split(' ').forEach(function (p) { const k = p.lastIndexOf(':'); if (k > 0) o[p.slice(0, k)] = Number(p.slice(k + 1)) || 0; });
  return o;
}
function merge_(subs) {
  subs = (subs || []).filter(Boolean).slice().sort(function (a, b) { return (Number(a.ts) || 0) - (Number(b.ts) || 0); });
  if (!subs.length) return null;
  const best = {};
  let any = false, x = 0, top = 0, wr = '';
  subs.forEach(function (r) {
    x = Math.max(x, Number(r.x) || 0); top = Math.max(top, Number(r.t) || 0); if (r.wr) wr = r.wr;
    const p = partsOf_(r.s); Object.keys(p).forEach(function (k) { any = true; best[k] = Math.max(best[k] || 0, p[k]); });
  });
  const sum = Object.keys(best).reduce(function (a, k) { return a + best[k]; }, 0);
  const last = subs[subs.length - 1];
  return { i: last.i, n: last.n, sid: last.sid, ts: Number(last.ts) || 0, first: Number(subs[0].ts) || 0,
    t: Math.min(x || Infinity, any ? Math.max(sum, top) : top), x: x, count: subs.length, subs: subs, wr: wr };
}
// Link xem bài đã gộp: gửi kèm câu trả lời của mọi lần nộp, quiz.html chọn cho mỗi phần lần nộp tốt nhất
function mergedView_(m) {
  if (m.count === 1) return rowView_(m.subs[0]);
  const parts = m.subs.map(function (r) { try { return JSON.parse(r.a || '{}'); } catch (e) { return {}; } });
  const data = JSON.stringify({ n: m.n, ts: m.ts, parts: parts, wr: m.wr || '' });
  return SITE_URL + 'quiz.html?id=' + encodeURIComponent(m.i) + '#xem=' + Utilities.base64EncodeWebSafe(data, Utilities.Charset.UTF_8);
}

// ---------- Đánh giá từng buổi (trang tính "Buổi học") ----------
function sessionNotes_() {
  const s = sessionSheet_(), out = {};
  if (s.getLastRow() < 2) return out;
  s.getRange(2, 1, s.getLastRow() - 1, SS_HEAD.length).getValues().forEach(function (r) {
    const d = str_(r[0]), sid = String(r[1]);
    if (!d || !sid) return;
    out[d + '|' + sid] = { date: d, sid: sid, bill: String(r[3]), rating: Number(r[4]) || 0, note: String(r[5]), content: String(r[6]) };
  });
  return out;
}

// Giáo viên lưu đánh giá / nội dung / tính phí của một buổi (trang teacher.html)
function saveSession_(o) {
  if (!isTeacher_(o.key)) return { ok: false, error: 'key' };
  if (!STUDENTS[o.sid] || !/^\d{4}-\d{2}-\d{2}$/.test(o.date || '')) return { ok: false, error: 'data' };
  const bill = ['Có', 'Không'].indexOf(o.bill) >= 0 ? o.bill : '';
  const rating = Math.max(0, Math.min(5, Math.round(Number(o.rating) || 0)));
  const row = [o.date, o.sid, STUDENTS[o.sid].name, bill, rating || '', text_(o.note, 2000), text_(o.content, 500), new Date()];
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const s = sessionSheet_(), n = s.getLastRow();
    const vals = n > 1 ? s.getRange(2, 1, n - 1, 2).getValues() : [];
    let at = 0;
    vals.forEach(function (r, k) { if (str_(r[0]) === o.date && String(r[1]) === o.sid) at = k + 2; });
    if (at) s.getRange(at, 1, 1, SS_HEAD.length).setValues([row]); else s.appendRow(row);
  } finally {
    lock.releaseLock();
  }
  return { ok: true };
}

// ---------- Google Calendar ----------
function calEvents_(from, to) {
  const cal = CALENDAR_ID === 'primary' ? CalendarApp.getDefaultCalendar() : CalendarApp.getCalendarById(CALENDAR_ID);
  if (!cal) throw new Error('Không tìm thấy Google Calendar "' + CALENDAR_ID + '"');
  const p = from.split('-'), q = to.split('-');
  return cal.getEvents(new Date(+p[0], +p[1] - 1, +p[2]), new Date(+q[0], +q[1] - 1, +q[2] + 1)).filter(function (e) {
    return !e.isAllDayEvent();
  }).map(function (e) {
    return {
      title: e.getTitle() || '', desc: e.getDescription() || '', loc: e.getLocation() || '',
      guests: e.getGuestList().map(function (g) { return g.getEmail().toLowerCase(); }),
      start: e.getStartTime().getTime(), end: e.getEndTime().getTime()
    };
  });
}
function word_(text, w) {
  w = norm_(w).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return !!w && new RegExp('(^|[^a-z0-9])' + w + '([^a-z0-9]|$)').test(norm_(text));
}
// Sự kiện này có phải buổi học của học sinh sid không
function isStudentEvent_(ev, sid) {
  const st = STUDENTS[sid];
  const keys = st.cal && st.cal.length ? st.cal : [st.name].concat(st.aliases || []);
  if (SKIP_WORDS.some(function (w) { return word_(ev.title, w); })) return false;
  return keys.some(function (k) {
    k = String(k).trim();
    return k.indexOf('@') > 0 ? ev.guests.indexOf(k.toLowerCase()) >= 0 : word_(ev.title, k);
  });
}

// ---------- Zoom (Server-to-Server OAuth, khóa lưu trong Thuộc tính tập lệnh) ----------
function zoomConf_() {
  const p = PropertiesService.getScriptProperties();
  const a = p.getProperty('ZOOM_ACCOUNT_ID'), c = p.getProperty('ZOOM_CLIENT_ID'), s = p.getProperty('ZOOM_CLIENT_SECRET');
  return a && c && s ? { a: a.trim(), c: c.trim(), s: s.trim(), user: (p.getProperty('ZOOM_USER') || 'me').trim() } : null;
}
function zoomToken_(z) {
  const cache = CacheService.getScriptCache();
  const t = cache.get('zoom_token');
  if (t) return t;
  const r = UrlFetchApp.fetch('https://zoom.us/oauth/token?grant_type=account_credentials&account_id=' + encodeURIComponent(z.a), {
    method: 'post', headers: { Authorization: 'Basic ' + Utilities.base64Encode(z.c + ':' + z.s) }, muteHttpExceptions: true
  });
  let j = {};
  try { j = JSON.parse(r.getContentText()); } catch (e) { }
  if (!j.access_token) throw new Error('Zoom từ chối đăng nhập: ' + (j.reason || j.error || r.getResponseCode()));
  cache.put('zoom_token', j.access_token, Math.max(60, Math.min(3000, (j.expires_in || 3600) - 300)));
  return j.access_token;
}
function zoomGet_(z, path) {
  const r = UrlFetchApp.fetch('https://api.zoom.us/v2' + path, { headers: { Authorization: 'Bearer ' + zoomToken_(z) }, muteHttpExceptions: true });
  let j = {};
  try { j = JSON.parse(r.getContentText() || '{}'); } catch (e) { }
  if (r.getResponseCode() >= 300) throw new Error('Zoom ' + r.getResponseCode() + ': ' + (j.message || ''));
  return j;
}
// Mã phòng Zoom ghi trong sự kiện (link .../j/123... hoặc "ID cuộc họp: 822 5129 4704")
function zoomId_(ev) {
  const t = ev.loc + '\n' + ev.desc;
  const m = t.match(/zoom\.us\/(?:j|w|s)\/(\d{9,12})/) || t.match(/(?:ID cuộc họp|Meeting ID)\s*:?\s*(\d[\d ]{7,14}\d)/i);
  return m ? m[1].replace(/\s/g, '') : '';
}
// Các lần phòng Zoom thực sự mở trong khoảng [from, to]: [{s, e}] (mili giây)
function zoomRuns_(z, id, from, to, memo) {
  const k = id + '|' + from;
  if (memo[k]) return memo[k];
  const lo = new Date(addDays_(from, -1) + 'T00:00:00Z').getTime(), hi = new Date(addDays_(to, 2) + 'T00:00:00Z').getTime();
  const cache = CacheService.getScriptCache(), out = [];
  if (id === '*') {
    // Phòng không ghi mã trong lịch: dùng báo cáo cuộc họp (cần tài khoản Zoom Pro trở lên)
    let tok = '';
    do {
      const j = zoomGet_(z, '/report/users/' + encodeURIComponent(z.user) + '/meetings?type=past&page_size=300&from=' + addDays_(from, -1) + '&to=' + addDays_(to, 1) + (tok ? '&next_page_token=' + tok : ''));
      (j.meetings || []).forEach(function (m) { const s = Date.parse(m.start_time); out.push({ s: s, e: Date.parse(m.end_time) || s + (m.duration || 0) * 60000 }); });
      tok = j.next_page_token || '';
    } while (tok);
  } else {
    (zoomGet_(z, '/past_meetings/' + id + '/instances').meetings || []).forEach(function (m) {
      const st = Date.parse(m.start_time);
      if (!(st >= lo && st <= hi)) return;
      const ck = 'zm_' + m.uuid;
      let v = cache.get(ck);
      if (v) { out.push(JSON.parse(v)); return; }
      const u = m.uuid.charAt(0) === '/' || m.uuid.indexOf('//') >= 0 ? encodeURIComponent(encodeURIComponent(m.uuid)) : encodeURIComponent(m.uuid);
      const d = zoomGet_(z, '/past_meetings/' + u);
      const s = Date.parse(d.start_time) || st, e = Date.parse(d.end_time) || s + (d.duration || 0) * 60000;
      out.push({ s: s, e: e });
      if (d.end_time) cache.put(ck, JSON.stringify({ s: s, e: e }), 21600);
    });
  }
  memo[k] = out;
  return out;
}

// ---------- ClassIn: lịch sử buổi học giáo viên dán từ ClassIn (trang tính "ClassIn") ----------
function classinSheet_() { const s = namedSheet_(CI_NAME, CI_HEAD); s.getRange('D:D').setNumberFormat('@'); return s; }
function classinRecords_(ctx) {
  if (ctx.ci) return ctx.ci;
  const s = classinSheet_(), out = [];
  if (s.getLastRow() >= 2) s.getRange(2, 1, s.getLastRow() - 1, CI_HEAD.length).getValues().forEach(function (r, i) {
    const d = str_(r[0]), t = r[3] instanceof Date ? hm_(r[3].getTime()) : String(r[3]), p = d.split('-'), h = t.split(':');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(d) || h.length < 2) return;
    out.push({ k: i, date: d, sid: String(r[1]), name: String(r[2]), s: new Date(+p[0], +p[1] - 1, +p[2], +h[0], +h[1]).getTime(), min: Number(r[4]) || 0,
      present: r[5] === '' ? null : Number(r[5]), total: r[6] === '' ? null : Number(r[6]) });
  });
  ctx.ci = out;
  return out;
}
// teacher.html: lưu danh sách buổi đã đọc từ ClassIn (ghi đè buổi trùng ngày + giờ)
function saveClassin_(o) {
  if (!isTeacher_(o.key)) return { ok: false, error: 'key' };
  if (!STUDENTS[o.sid] || !Array.isArray(o.items)) return { ok: false, error: 'data' };
  return saveClassinItems_(o.sid, o.items);
}
function saveClassinItems_(sid, list) {
  const o = { sid: sid };
  const items = list.slice(0, 300).filter(function (x) { return x && /^\d{4}-\d{2}-\d{2}$/.test(x.date) && /^\d{1,2}:\d{2}$/.test(x.time); });
  const num = function (v, max) { v = Math.round(Number(v)); return isFinite(v) && v >= 0 ? Math.min(v, max) : ''; };
  let added = 0, updated = 0;
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const s = classinSheet_(), n = s.getLastRow();
    const vals = n > 1 ? s.getRange(2, 1, n - 1, 4).getValues() : [];
    const idx = {};
    vals.forEach(function (r, k) { idx[str_(r[0]) + '|' + r[1] + '|' + (r[3] instanceof Date ? hm_(r[3].getTime()) : String(r[3]))] = k + 2; });
    items.forEach(function (x) {
      const t = ('0' + x.time).slice(-5);
      const row = [x.date, o.sid, text_(x.name, 120), t, num(x.min, 600), x.present == null ? '' : num(x.present, 999), x.total == null ? '' : num(x.total, 999), new Date()];
      const at = idx[x.date + '|' + o.sid + '|' + t];
      if (at) { s.getRange(at, 1, 1, CI_HEAD.length).setValues([row]); updated++; }
      else { s.appendRow(row); idx[x.date + '|' + o.sid + '|' + t] = s.getLastRow(); added++; }
    });
  } finally {
    lock.releaseLock();
  }
  return { ok: true, added: added, updated: updated };
}

// ---------- ClassIn: đọc tự động từ link "learning report" (https://t.classin.com/...) ----------
// Link chia sẻ báo cáo không cần đăng nhập: lấy mã shareParam rồi gọi API công khai của trang báo cáo.
const CI_API = 'https://dynamic.classin.com/lms/app/share/report/unit/';
function classinShareParam_(url) {
  url = String(url || '').trim();
  if (!/^https:\/\/([a-z0-9-]+\.)*(classin\.com|eeo\.cn|eeo\.im)\//i.test(url)) throw new Error('Không phải link ClassIn');
  for (let i = 0; i < 3 && !/shareParam=/.test(url); i++) {
    const r = UrlFetchApp.fetch(url, { followRedirects: false, muteHttpExceptions: true });
    const h = r.getHeaders(), loc = h.Location || h.location;
    if (!loc) throw new Error('Link ClassIn không chuyển tới báo cáo (mã ' + r.getResponseCode() + ')');
    url = loc;
  }
  const m = url.match(/[?&]shareParam=([^&#]+)/);
  if (!m) throw new Error('Không tìm thấy mã báo cáo trong link ClassIn');
  return decodeURIComponent(m[1].replace(/\+/g, '%2B'));
}
function classinPost_(path, payload) {
  const r = UrlFetchApp.fetch(CI_API + path, { method: 'post', payload: payload, muteHttpExceptions: true });
  let j = {};
  try { j = JSON.parse(r.getContentText()); } catch (e) { }
  if (!j.error_info || j.error_info.errno !== 1) throw new Error('ClassIn ' + r.getResponseCode() + ': ' + ((j.error_info && j.error_info.error) || 'không đọc được báo cáo'));
  return j.data || {};
}
// Đọc các buổi học trực tiếp (class) trong báo cáo: [{date, time, min, present, total, name}]
function classinFetch_(url) {
  const sp = classinShareParam_(url);
  let info = {};
  try { info = classinPost_('summaryInfo', { shareParam: sp }); } catch (e) { }
  const items = [];
  let page = 1, total = 0;
  do {
    const d = classinPost_('stuActivityList', { shareParam: sp, activityType: JSON.stringify(['class']), page: String(page), pageSize: '50' });
    (d.list || []).forEach(function (a) {
      if (!a.startTime) return;
      const st = Number(a.startTime) * 1000, en = Number(a.endTime) * 1000 || st;
      if (Number(a.processFlag) !== 2 && en > Date.now()) return; // chưa học xong
      items.push({ date: day_(new Date(st)), time: hm_(st), min: Math.floor((en - st) / 60000), present: a.status && a.status.onClass ? 1 : 0, total: 1, name: String(a.name || '') });
    });
    total = Number(d.total) || 0;
    page++;
  } while ((page - 1) * 50 < total && page <= 10);
  return { nickname: info.nickname || '', course: info.courseName || '', items: items };
}
function classinLinks_() {
  try { return JSON.parse(PropertiesService.getScriptProperties().getProperty('CLASSIN_LINKS') || '{}'); } catch (e) { return {}; }
}
// teacher.html: nhập buổi học từ link báo cáo ClassIn và lưu link để tự cập nhật lại
function classinLink_(o) {
  if (!isTeacher_(o.key)) return { ok: false, error: 'key' };
  if (!STUDENTS[o.sid] || STUDENTS[o.sid].platform !== 'classin') return { ok: false, error: 'data' };
  try {
    const r = classinFetch_(o.url);
    const saved = saveClassinItems_(o.sid, r.items);
    const links = classinLinks_(), list = (links[o.sid] || []).filter(function (u) { return u !== o.url; });
    list.unshift(String(o.url).trim());
    links[o.sid] = list.slice(0, 12);
    PropertiesService.getScriptProperties().setProperty('CLASSIN_LINKS', JSON.stringify(links));
    CacheService.getScriptCache().put('ci_' + Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, String(o.url).trim())), '1', 1800);
    return { ok: true, nickname: r.nickname, course: r.course, count: r.items.length, absent: r.items.filter(function (x) { return !x.present; }).length, added: saved.added, updated: saved.updated };
  } catch (err) { console.error(err); return { ok: false, error: String(err.message || err).slice(0, 300) }; }
}
// Trước khi tính hóa đơn: đọc lại các link đã lưu (mỗi link tối đa 30 phút/lần)
function refreshClassin_() {
  const links = classinLinks_(), cache = CacheService.getScriptCache();
  Object.keys(links).forEach(function (sid) {
    if (!STUDENTS[sid]) return;
    (links[sid] || []).slice(0, 3).forEach(function (u) {
      const k = 'ci_' + Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, u));
      if (cache.get(k)) return;
      try { saveClassinItems_(sid, classinFetch_(u).items); } catch (err) { console.error('ClassIn ' + u + ': ' + err); }
      cache.put(k, '1', 1800);
    });
  });
}

// ---------- Buổi học thực tế của một học sinh trong khoảng [from, to] ----------
// Trả về [{date, start, end, title, src, zoomMin, counted, status, flag}]
function actualSessions_(sid, from, to, ctx) {
  const now = Date.now(), notes = ctx.notes, out = [];
  if (CALENDAR_ID) {
    ctx.events = ctx.events || {};
    const ek = from + '|' + to;
    if (!ctx.events[ek]) ctx.events[ek] = calEvents_(from, to);
    ctx.events[ek].filter(function (ev) { return isStudentEvent_(ev, sid); }).forEach(function (ev) {
      out.push({ date: day_(new Date(ev.start)), start: ev.start, end: ev.end, title: ev.title, src: 'Google Calendar', zoomId: zoomId_(ev), desc: ev.desc });
    });
  } else {
    lessonsOf_(sid, ctx).forEach(function (l) { if (l.date && l.date >= from && l.date <= to) out.push({ date: l.date, start: 0, end: 0, title: l.title, src: 'Lịch trên website' }); });
  }
  // ClassIn: ghép mỗi buổi trên lịch với buổi ClassIn cùng ngày (gần giờ nhất); buổi ClassIn không có trên lịch thì thêm vào
  const classin = STUDENTS[sid].platform === 'classin';
  let ci = [];
  if (classin) {
    ci = classinRecords_(ctx).filter(function (r) { return r.sid === sid && r.date >= from && r.date <= to; });
    const used = {};
    out.forEach(function (x) {
      const r = ci.filter(function (r) { return r.date === x.date && !used[r.k]; }).sort(function (a, b) { return Math.abs(a.s - x.start) - Math.abs(b.s - x.start); })[0];
      if (r) { used[r.k] = 1; x.ci = r; }
    });
    ci.forEach(function (r) { if (!used[r.k]) out.push({ date: r.date, start: r.s, end: r.s + r.min * 60000, title: r.name || 'Buổi học ClassIn', src: 'ClassIn', ci: r }); });
  }
  // Buổi học bù giáo viên tự thêm (Tính phí = Có ở ngày không có trên lịch)
  Object.keys(notes).forEach(function (k) {
    const n = notes[k];
    if (n.sid === sid && n.bill === 'Có' && n.date >= from && n.date <= to && !out.some(function (x) { return x.date === n.date; }))
      out.push({ date: n.date, start: 0, end: 0, title: 'Buổi học thêm', src: 'Giáo viên thêm' });
  });
  out.sort(function (a, b) { return (a.date + a.start) < (b.date + b.start) ? -1 : 1; });
  const z = ctx.zoom;
  out.forEach(function (x) {
    const n = notes[x.date + '|' + sid] || {};
    const over = x.end ? x.end <= now : x.date < day_(new Date()) || (x.date === day_(new Date()) && x.src === 'Giáo viên thêm');
    x.status = 'ok'; x.flag = ''; x.zoomMin = null; x.via = ''; x.present = '';
    if (!over) x.status = 'future';
    else if (classin) {
      x.via = 'ClassIn';
      if (x.ci) {
        x.zoomMin = x.ci.min;
        if (x.ci.present != null) x.present = x.ci.present + '/' + (x.ci.total == null ? '?' : x.ci.total);
        if (x.ci.present === 0) { x.status = 'absent'; x.flag = 'Vắng mặt (ClassIn ' + x.present + ')'; }
        else if (x.ci.min < ZOOM_MIN_MINUTES) { x.status = 'nozoom'; x.flag = 'Buổi ClassIn chỉ ' + x.ci.min + ' phút'; }
      } else if (x.src !== 'Giáo viên thêm') {
        if (ci.length) { x.status = 'nozoom'; x.flag = 'Không thấy buổi này trên ClassIn'; }
        else x.flag = 'Chưa nhập lịch sử ClassIn tháng này';
      }
    } else if (z && x.start) {
      x.via = 'Zoom';
      try {
        if (ctx.zfail) throw new Error(ctx.zfail); // Zoom đã từ chối ở buổi trước: không gọi lại
        const runs = zoomRuns_(z, x.zoomId || '*', ctx.from, ctx.to, ctx.zmemo);
        // Zoom không có lần họp nào trong cả tháng = không có dữ liệu (tài khoản miễn phí không lưu lịch sử), KHÔNG phải nghỉ học
        if (!runs.some(function (r) { const d = day_(new Date(r.s)); return d >= ctx.from && d <= ctx.to; })) throw new Error('Zoom không có dữ liệu cuộc họp tháng này');
        let best = 0;
        runs.forEach(function (r) { best = Math.max(best, (Math.min(r.e, x.end) - Math.max(r.s, x.start)) / 60000); });
        x.zoomMin = Math.round(best);
        if (best < ZOOM_MIN_MINUTES) { x.status = 'nozoom'; x.flag = best > 0 ? 'Zoom chỉ mở ' + Math.round(best) + ' phút' : 'Không thấy cuộc họp Zoom'; }
      } catch (err) {
        if (!ctx.zfail) console.error(err);
        ctx.zfail = String(err.message || err);
        x.flag = 'Chưa kiểm tra được Zoom (' + String(err.message || err).slice(0, 120) + ')';
      }
    }
    // Giáo viên quyết định cuối cùng
    if (n.bill === 'Có') { x.counted = true; if (x.status !== 'ok') x.flag = (x.flag ? x.flag + ' · ' : '') + 'giáo viên xác nhận tính phí'; x.status = 'ok'; }
    else if (n.bill === 'Không') { x.counted = false; x.status = 'off'; x.flag = 'Không tính phí'; }
    else x.counted = x.status === 'ok';
  });
  return out;
}

// ---------- Slide deck của buổi học (data/slides-<id>.js, mở bằng slides.html) ----------
// Nội dung buổi trên hóa đơn lấy từ deck: tên buổi, các chương và hoạt động chính, link trình chiếu.
const DECK_ACTIVITIES = ['section', 'cols', 'hot', 'rule', 'chat', 'story', 'write', 'link'];
function deck_(id, ctx) {
  if (!id) return null;
  ctx.decks = ctx.decks || {};
  if (id in ctx.decks) return ctx.decks[id];
  const cache = CacheService.getScriptCache(), ck = 'deck_' + id;
  let d = null;
  const hit = cache.get(ck);
  if (hit) d = hit === '-' ? null : JSON.parse(hit);
  else {
    try {
      const r = UrlFetchApp.fetch(SITE_URL + 'data/slides-' + encodeURIComponent(id) + '.js?t=' + Date.now(), { muteHttpExceptions: true });
      if (r.getResponseCode() === 200) {
        const t = r.getContentText(), j = JSON.parse(t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1));
        if (j && Array.isArray(j.slides)) d = { title: String(j.title || ''), slides: j.slides.map(function (x) { return { type: x.type, title: x.title || '', sub: x.sub || '', kicker: x.kicker || '' }; }) };
      }
    } catch (err) { console.error('Deck ' + id + ': ' + err); }
    try { cache.put(ck, d ? JSON.stringify(d) : '-', 600); } catch (err) { }
  }
  ctx.decks[id] = d;
  return d;
}
function plain_(t) {
  return String(t || '').replace(/\*\*|==|\[\[|\]\]|~~/g, '').replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu, '').replace(/\s+/g, ' ').trim();
}
// Các ý chính của buổi: chương (section) kèm mô tả, rồi các hoạt động có tiêu đề (không trùng), tối đa 7 ý
function deckPoints_(d) {
  const out = [], seen = {};
  d.slides.forEach(function (x) {
    if (DECK_ACTIVITIES.indexOf(x.type) < 0 || !x.title) return;
    const t = plain_(x.title), sub = plain_(x.sub);
    const line = x.type === 'section' && sub ? t + ' – ' + sub : t;
    if (!t || seen[t]) return;
    seen[t] = 1;
    out.push(line);
  });
  return out.slice(0, 7);
}
// Gắn nội dung deck vào một bài (nếu repo có deck cho mã bài đó)
function withDeck_(L, id, ctx) {
  const d = deck_(id, ctx);
  if (!d) return L;
  const first = d.slides.find(function (x) { return x.type === 'title'; }) || {};
  const pts = deckPoints_(d);
  return Object.assign({}, L, {
    title: (L.k ? plain_(d.title).replace(/^(Buổi|Lesson|Unit)\s*\d+\s*[:·–-]\s*/i, '') : plain_(d.title)) || L.title,
    desc: [plain_(first.title), plain_(first.sub).replace(/\s*·\s*(Thứ|Chủ nhật).*$/, '')].filter(String).join(' – ') || L.desc,
    pts: pts.length ? pts : L.pts,
    link: SITE_URL + 'slides.html?id=' + encodeURIComponent(id)
  });
}

// ---------- Nội dung bài học trên website ----------
// Danh sách bài theo thứ tự: [{date, k, title, desc, pts, qids, link}]
function lessonsOf_(sid, ctx) {
  ctx.lessons = ctx.lessons || {};
  if (ctx.lessons[sid]) return ctx.lessons[sid];
  const cat = ctx.cat;
  const st = (cat.students || []).find(function (x) { return x.id === sid; }) || {};
  const plan = (ctx.plans || {})[st.g] || (st.g === 'b1' ? ctx.plan : null);
  const item = function (id) { return (cat.list || []).find(function (y) { return y.id === id; }); };
  const dated = function (x) {
    const ln = x.link ? SITE_URL + String(x.link).replace(/^\//, '') : x.lesson ? SITE_URL + 'lesson.html?id=' + x.id : '';
    return withDeck_({ date: x.date, k: x.k || '', title: x.title, desc: x.desc || '', pts: x.pts || [], qids: x.qid ? [x.qid] : [], link: ln }, x.hide ? '' : x.id, ctx); // buổi ẩn (ghi tay) không có deck
  };
  let out = [];
  if (plan && plan.sessions && plan.start) {
    const skip = plan.skip || [], extra = plan.extra || []; // extra: buổi học bù ngoài lịch thường
    let d = plan.start;
    out = plan.sessions.map(function (x) {
      while ((plan.days.indexOf(dow_(d)) < 0 && extra.indexOf(d) < 0) || skip.indexOf(d) >= 0) d = addDays_(d, 1);
      const it = x.id ? item(x.id) : null, date = d;
      d = addDays_(d, 1);
      const qids = it ? [it.qid || it.id] : [];
      return withDeck_({ date: date, k: x.k, title: x.title, desc: it ? it.desc : x.type || '', pts: it && it.pts || [], qids: qids, link: x.id ? SITE_URL + 'lesson.html?id=' + x.id : '' }, x.id, ctx);
    });
    out.seq = plan.start; // lớp theo lộ trình: buổi thứ n từ ngày bắt đầu = bài thứ n (đúng cả khi dời lịch)
  } else {
    out = (cat.list || []).filter(function (x) { return x.g === st.g && x.date; }).sort(function (a, b) { return a.date < b.date ? -1 : 1; }).map(dated);
  }
  // Buổi có ngày cụ thể trong data/catalog.js (sec "Buổi học", date) – ưu tiên hơn lộ trình, dùng cả cho buổi đã học trước lộ trình
  out.dated = (cat.list || []).filter(function (x) { return x.g === st.g && x.date && x.sec === 'Buổi học'; }).map(dated);
  ctx.lessons[sid] = out;
  return out;
}

// ---------- Dữ liệu hóa đơn ----------
function ctx_(m) {
  const M = monthOf_(m);
  if (!M) throw new Error('Tháng không đúng dạng yyyy-mm');
  const cat = fetchJson_('data/catalog.js') || {}, plan = fetchJson_('data/b1-plan.js');
  // Lộ trình từng lớp: data/<mã lớp>-plan.js (b1-plan.js, flyers-plan.js…)
  const plans = {};
  (cat.groups || []).forEach(function (g) { plans[g.id] = g.id === 'b1' ? plan : fetchPlan_(g.id); });
  try { refreshClassin_(); } catch (err) { console.error(err); }
  return { M: M, from: M.from, to: M.to, cat: cat, plan: plan, plans: plans, rows: rows_(), cms: comments_(), notes: sessionNotes_(), zoom: zoomConf_(), zmemo: {} };
}

function fetchPlan_(g) {
  try {
    const r = UrlFetchApp.fetch(SITE_URL + 'data/' + encodeURIComponent(g) + '-plan.js?t=' + Date.now(), { muteHttpExceptions: true });
    if (r.getResponseCode() !== 200) return null;
    const t = r.getContentText();
    return JSON.parse(t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1));
  } catch (err) { console.error('Lộ trình ' + g + ': ' + err); return null; }
}

function studentInvoice_(sid, ctx) {
  const M = ctx.M, today = day_(new Date());
  const st = (ctx.cat.students || []).find(function (x) { return x.id === sid; }) || {};
  const g = (ctx.cat.groups || []).find(function (x) { return x.id === st.g; }) || {};
  const lessons = lessonsOf_(sid, ctx);
  const mine = ctx.rows.filter(function (r) { return r.sid === sid; });
  const pc = function (r) { return r.x ? Math.round(r.t / r.x * 100) : 0; };
  const score = function (r) { return r ? { t: r.t, x: r.x, pc: pc(r), date: day_(new Date(r.ts)), link: rowView_(r) } : null; };

  let ses = actualSessions_(sid, M.from, M.to, ctx);
  // Lớp theo lộ trình: đếm các buổi đã học từ ngày bắt đầu lộ trình để biết buổi trong tháng ứng với bài nào
  let seqBase = 0;
  if (lessons.seq && M.from > lessons.seq) {
    seqBase = actualSessions_(sid, lessons.seq, addDays_(M.from, -1), { notes: ctx.notes, zoom: null, cat: ctx.cat, plan: ctx.plan, plans: ctx.plans, lessons: ctx.lessons, events: ctx.events, ci: ctx.ci, decks: ctx.decks })
      .filter(function (x) { return x.counted; }).length;
  }
  let seq = seqBase;
  ses = ses.map(function (x) {
    const n = ctx.notes[x.date + '|' + sid] || {};
    let L = lessons.dated.find(function (l) { return l.date === x.date; }) || null;
    if (L) { }
    else if (lessons.seq) { if (x.date >= lessons.seq && (x.counted || x.status === 'future')) L = lessons[seq++] || null; }
    else L = lessons.find(function (l) { return l.date === x.date; }) || null;
    // Điểm bài kiểm tra trong buổi: lần nộp đầu tiên từ ngày học trở đi
    let sc = null;
    if (L && L.qids.length) {
      const subs = mine.filter(function (r) { return L.qids.indexOf(r.i) >= 0; }).sort(function (a, b) { return a.ts - b.ts; });
      const after = subs.filter(function (r) { return day_(new Date(r.ts)) >= x.date; });
      sc = score(merge_(after.length ? after : subs)); // điểm gộp các lần nộp từ ngày học
    }
    // Bài về nhà giao trong buổi
    const hw = (ctx.cat.list || []).filter(function (h) { return h.g === st.g && h.due && h.from === x.date; }).map(function (h) {
      const subs = mine.filter(function (r) { return r.i === h.id; }).sort(function (a, b) { return a.ts - b.ts; });
      const best = merge_(subs); // điểm gộp: mỗi phần lấy lần nộp cao nhất
      return { title: h.title, due: h.due, st: !subs.length ? (h.due < today ? 'miss' : 'todo') : day_(new Date(subs[0].ts)) > h.due ? 'late' : 'ok', score: score(best) };
    });
    return {
      date: x.date, time: x.start ? hm_(x.start) + '–' + hm_(x.end) : '', src: x.src, via: x.via, zoomMin: x.zoomMin, present: x.present, status: x.status, counted: !!x.counted, flag: x.flag,
      lesson: n.content ? { k: '', title: n.content, desc: '', pts: [], link: '' } : L ? { k: L.k, title: L.title, desc: L.desc, pts: L.pts, link: L.link } : { k: '', title: x.title, desc: '', pts: [], link: '' },
      score: sc, hw: hw, rating: n.rating || 0, ratingText: RATE[n.rating || 0] || '', note: n.note || '', custom: n.content || '', bill: n.bill || ''
    };
  });

  // Bài về nhà có hạn trong tháng
  const hws = (ctx.cat.list || []).filter(function (h) { return h.g === st.g && h.due && h.due >= M.from && h.due <= M.to; });
  const hwDone = hws.filter(function (h) { return mine.some(function (r) { return r.i === h.id; }); }).length;
  const counted = ses.filter(function (x) { return x.counted; });
  const scs = counted.filter(function (x) { return x.score; }).map(function (x) { return x.score.pc; });
  const rts = counted.filter(function (x) { return x.rating; }).map(function (x) { return x.rating; });
  const avg = function (a) { return a.length ? Math.round(a.reduce(function (s, v) { return s + v; }, 0) / a.length * 10) / 10 : null; };
  return {
    id: sid, name: STUDENTS[sid].name, platform: STUDENTS[sid].platform || 'zoom', group: { name: g.name || '', icon: g.icon || '', c1: g.c1 || '#7c3aed', c2: g.c2 || g.c1 || '#7c3aed', time: g.time || '' },
    sessions: ses, count: counted.length, amount: counted.length * FEE_PER_SESSION,
    summary: {
      upcoming: ses.filter(function (x) { return x.status === 'future'; }).length,
      flagged: ses.filter(function (x) { return !x.counted && x.status !== 'future'; }).length,
      avgScore: avg(scs) == null ? null : Math.round(avg(scs)), avgRating: avg(rts),
      hwDone: hwDone, hwTotal: hws.length, subs: mine.filter(function (r) { const d = day_(new Date(r.ts)); return d >= M.from && d <= M.to; }).length
    },
    comments: ctx.cms.filter(function (c) { return c.sid === sid && c.text && c.week >= monday_(M.from) && c.week <= M.to; }).sort(function (a, b) { return a.week < b.week ? -1 : 1; })
  };
}

function invoiceNo_(P, M) { return 'HP' + M.m.replace('-', '') + '-' + ('0' + (PARENTS.indexOf(P) + 1)).slice(-2); }

function feeStatus_(no) {
  const s = feeSheet_();
  if (s.getLastRow() < 2) return { status: '', sent: '' };
  const r = s.getRange(2, 1, s.getLastRow() - 1, HP_HEAD.length).getValues().find(function (r) { return String(r[0]) === no; });
  return r ? { status: String(r[6]), sent: r[7] instanceof Date ? r[7].getTime() : 0, receipt: r[9] instanceof Date ? r[9].getTime() : 0, received: Number(r[10]) || 0 } : { status: '', sent: '' };
}

function invoice_(P, ctx) {
  const M = ctx.M, no = invoiceNo_(P, M);
  const students = P.students.filter(function (id) { return STUDENTS[id]; }).map(function (id) { return studentInvoice_(id, ctx); });
  const total = students.reduce(function (s, x) { return s + x.amount; }, 0), count = students.reduce(function (s, x) { return s + x.count; }, 0);
  const memo = (no + ' ' + students.map(function (x) { return norm_(x.name); }).join(' ')).toUpperCase().slice(0, 50);
  const bank = BANK.account ? {
    name: BANK.name, account: BANK.account, holder: BANK.holder, memo: memo,
    qr: BANK.bin ? 'https://img.vietqr.io/image/' + BANK.bin + '-' + BANK.account + '-compact2.png?amount=' + total + '&addInfo=' + encodeURIComponent(memo) + '&accountName=' + encodeURIComponent(BANK.holder) : ''
  } : null;
  const fs = feeStatus_(no);
  return {
    ok: true, no: no, month: M.m, monthLabel: M.label, from: M.from, to: M.to, parent: P.name,
    issued: day_(new Date()), due: addDays_(M.to, PAY_DAYS), provisional: day_(new Date()) <= M.to,
    fee: FEE_PER_SESSION, count: count, total: total, students: students, bank: bank,
    paid: fs.status === 'Đã thanh toán', sent: fs.sent || 0, receipt: fs.receipt || 0, received: fs.received || 0,
    calendar: CALENDAR_ID ? 'Google Calendar' : 'Lịch trên website', zoom: !!ctx.zoom,
    link: SITE_URL + 'invoice.html#k=' + P.key + '&m=' + M.m
  };
}

// Phụ huynh xem hóa đơn (chỉ tháng hiện tại và trước đó)
function parentInvoice_(key, m) {
  const P = PARENTS.find(function (x) { return x.key && x.key.length >= 8 && x.key === key; });
  if (!P) return { ok: false, error: 'key' };
  if (!monthOf_(m) || m > day_(new Date()).slice(0, 7)) return { ok: false, error: 'month' };
  const inv = invoice_(P, ctx_(m));
  // Phụ huynh không cần thấy chi tiết kỹ thuật về Zoom
  inv.students.forEach(function (s) { s.sessions.forEach(function (x) { if (x.status === 'absent') x.flag = 'Vắng mặt – không tính phí'; else if (!x.counted && x.status !== 'future') x.flag = 'Không tính phí'; else x.flag = ''; }); });
  return inv;
}

// Giáo viên: hóa đơn của mọi phụ huynh trong tháng (kèm mã link)
function teacherInvoices_(m) {
  const ctx = ctx_(m);
  return {
    ok: true, month: m, fee: FEE_PER_SESSION, zoom: !!ctx.zoom, calendar: CALENDAR_ID || '', classinLinks: classinLinks_(),
    invoices: PARENTS.map(function (P) { const v = invoice_(P, ctx); v.key = P.key; v.email = P.email; return v; })
  };
}

// ---------- Email hóa đơn ----------
function invoiceHtml_(v) {
  const td = 'style="padding:8px 6px;border-bottom:1px solid #e6e3f5;vertical-align:top"';
  const th = 'style="padding:8px 6px;border-bottom:2px solid #d9d3f5;text-align:left;color:#667195;font-size:13px"';
  let h = '<div style="font-family:Arial,sans-serif;font-size:15px;color:#1d2742;max-width:680px">' +
    '<h2 style="margin:0">Hóa đơn học phí tháng ' + v.monthLabel + '</h2>' +
    '<div style="color:#667195">Số ' + v.no + ' · Ngày lập ' + dm_(v.issued) + '/' + v.issued.slice(0, 4) + (v.provisional ? ' · <b style="color:#b45309">Tạm tính (tháng chưa kết thúc)</b>' : '') + '</div>' +
    '<p>Kính gửi ' + html_(v.parent) + ',</p><p>Giáo viên xin gửi tổng kết buổi học và học phí tháng ' + v.monthLabel + ' của các con. Học phí: <b>' + vnd_(v.fee) + '/buổi</b>, tính theo số buổi học thực tế.</p>';
  v.students.forEach(function (s) {
    h += '<div style="background:#f6f4ff;border-radius:12px;padding:14px 16px;margin:14px 0">' +
      '<div style="font-size:19px;font-weight:bold;color:' + html_(s.group.c1) + '">' + html_(s.group.icon + ' ' + s.name) + ' <span style="font-size:13px;color:#667195;font-weight:normal">' + html_(s.group.name) + '</span></div>' +
      '<div style="color:#667195;font-size:14px;margin:4px 0 8px">' + s.count + ' buổi đã học' +
      (s.summary.avgScore != null ? ' · Điểm TB bài kiểm tra trên lớp ' + s.summary.avgScore + '%' : '') +
      (s.summary.hwTotal ? ' · Bài về nhà ' + s.summary.hwDone + '/' + s.summary.hwTotal : '') +
      (s.summary.avgRating ? ' · Đánh giá TB ' + s.summary.avgRating + '/5' : '') + '</div>' +
      '<table style="border-collapse:collapse;width:100%;font-size:14px"><tr><th ' + th + '>Ngày</th><th ' + th + '>Nội dung</th><th ' + th + '>Điểm</th><th ' + th + '>Đánh giá</th><th ' + th + ' align="right">Học phí</th></tr>';
    s.sessions.filter(function (x) { return x.status !== 'future'; }).forEach(function (x) {
      h += '<tr' + (x.counted ? '' : ' style="color:#9aa0b5"') + '><td ' + td + ' nowrap>' + WD[dow_(x.date)].replace('Thứ ', 'T').replace('Chủ nhật', 'CN') + ', ' + dm_(x.date) + '</td>' +
        '<td ' + td + '>' + (x.lesson.k ? '<b>' + html_(x.lesson.k) + '</b> · ' : '') + html_(x.lesson.title) + (x.counted ? '' : '<br><i>' + html_(x.flag || 'Không tính phí') + '</i>') + '</td>' +
        '<td ' + td + '>' + (x.score ? '<a href="' + html_(x.score.link) + '">' + x.score.t + '/' + x.score.x + '</a>' : '—') + '</td>' +
        '<td ' + td + '>' + (x.rating ? '★'.repeat(x.rating) + '<br><span style="color:#667195">' + RATE[x.rating] + '</span>' : '') + (x.note ? '<div style="font-size:13px">' + html_(x.note) + '</div>' : '') + '</td>' +
        '<td ' + td + ' align="right" nowrap>' + (x.counted ? vnd_(v.fee) : '0 ₫') + '</td></tr>';
    });
    h += '<tr><td colspan="4" style="padding:8px 6px;font-weight:bold">Cộng ' + html_(s.name) + ' (' + s.count + ' buổi)</td><td align="right" nowrap style="padding:8px 6px;font-weight:bold">' + vnd_(s.amount) + '</td></tr></table>';
    if (s.summary.upcoming) h += '<div style="color:#667195;font-size:13px;margin-top:6px">Còn ' + s.summary.upcoming + ' buổi trong tháng chưa học (chưa tính phí).</div>';
    if (s.comments.length) h += '<div style="margin-top:10px"><b>💬 Nhận xét của giáo viên</b>' + s.comments.map(function (c) { return '<div style="margin:6px 0;white-space:pre-wrap"><span style="color:#667195">Tuần ' + dm_(c.week) + ':</span> ' + html_(c.text) + '</div>'; }).join('') + '</div>';
    h += '</div>';
  });
  h += '<div style="border:2px solid #7c3aed;border-radius:12px;padding:14px 16px;margin:14px 0"><div style="font-size:14px;color:#667195">Tổng cộng ' + v.count + ' buổi × ' + vnd_(v.fee) + '</div>' +
    '<div style="font-size:28px;font-weight:bold;color:#7c3aed">' + vnd_(v.total) + '</div>' +
    (v.paid ? '<div style="color:#15803d;font-weight:bold">✓ Đã thanh toán – cảm ơn quý phụ huynh!</div>' : '<div>Hạn thanh toán: <b>' + dm_(v.due) + '/' + v.due.slice(0, 4) + '</b></div>') + '</div>';
  if (v.bank && !v.paid && v.total > 0) {
    h += '<table style="margin:10px 0"><tr>' + (v.bank.qr ? '<td style="padding-right:16px"><img src="' + html_(v.bank.qr) + '" width="180" alt="QR chuyển khoản"></td>' : '') +
      '<td style="vertical-align:top;font-size:14px;line-height:1.8">Ngân hàng: <b>' + html_(v.bank.name) + '</b><br>Số tài khoản: <b>' + html_(v.bank.account) + '</b><br>Chủ tài khoản: <b>' + html_(v.bank.holder) + '</b><br>Số tiền: <b>' + vnd_(v.total) + '</b><br>Nội dung: <b>' + html_(v.bank.memo) + '</b></td></tr></table>';
  }
  h += '<p style="margin:20px 0"><a href="' + html_(v.link) + '" style="background:#7c3aed;color:#fff;padding:10px 18px;border-radius:10px;text-decoration:none;font-weight:bold">Xem chi tiết / In hóa đơn</a></p>' +
    '<p style="color:#667195;font-size:13px">Email tự động từ website Cùng học Tiếng Anh với Kian. Nếu có sai sót về số buổi, quý phụ huynh vui lòng phản hồi email này.</p></div>';
  return h;
}

// Gửi hóa đơn tháng m cho một phụ huynh (preview = chỉ gửi cho giáo viên)
function sendInvoice_(P, ctx, preview) {
  const v = invoice_(P, ctx);
  const to = preview ? TEACHER_EMAIL : P.email;
  if (!to) return { ok: false, error: preview ? 'Chưa điền TEACHER_EMAIL' : 'Phụ huynh ' + P.name + ' chưa có email' };
  const names = v.students.map(function (s) { return s.name; }).join(' & ');
  const msg = { to: to, subject: (preview ? '[XEM THỬ] ' : '') + '[Học phí tháng ' + v.monthLabel + '] ' + names + ' – ' + vnd_(v.total), htmlBody: invoiceHtml_(v), name: 'Cùng học Tiếng Anh với Kian' };
  if (!preview && TEACHER_EMAIL) msg.cc = TEACHER_EMAIL;
  MailApp.sendEmail(msg);
  if (!preview) upsertFee_(v, { 7: new Date(), 8: to });
  return { ok: true, to: to, total: v.total, count: v.count };
}

// Ghi/cập nhật dòng hóa đơn trong trang tính "Học phí". set = {chỉ số cột (0-based): giá trị}
function upsertFee_(v, set) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const s = feeSheet_(), n = s.getLastRow();
    const vals = n > 1 ? s.getRange(2, 1, n - 1, HP_HEAD.length).getValues() : [];
    const k = vals.findIndex(function (r) { return String(r[0]) === v.no; });
    const row = k >= 0 ? vals[k] : [v.no, v.month, v.parent, '', '', '', 'Chưa thanh toán', '', ''];
    row[3] = v.students.map(function (x) { return x.name + ' (' + x.count + ')'; }).join(', ');
    row[4] = v.count; row[5] = v.total;
    Object.keys(set).forEach(function (i) { row[+i] = set[i]; });
    if (k >= 0) s.getRange(k + 2, 1, 1, HP_HEAD.length).setValues([row]); else s.appendRow(row);
  } finally {
    lock.releaseLock();
  }
}

function parentByKey_(k) { return PARENTS.find(function (x) { return x.key === k; }); }

// teacher.html: gửi hóa đơn cho một phụ huynh
function mailInvoice_(o) {
  if (!isTeacher_(o.key)) return { ok: false, error: 'key' };
  const P = parentByKey_(o.pkey);
  if (!P || !monthOf_(o.month)) return { ok: false, error: 'data' };
  try { return sendInvoice_(P, ctx_(o.month), !!o.preview); } catch (err) { console.error(err); return { ok: false, error: String(err.message || err).slice(0, 300) }; }
}

// teacher.html: đánh dấu đã/chưa thanh toán
function setPaid_(o) {
  if (!isTeacher_(o.key)) return { ok: false, error: 'key' };
  const P = parentByKey_(o.pkey);
  if (!P || !monthOf_(o.month)) return { ok: false, error: 'data' };
  const v = invoice_(P, ctx_(o.month));
  if (!o.paid) { upsertFee_(v, { 6: 'Chưa thanh toán' }); return { ok: true }; }
  return markPaid_(P, v, v.total, o.receipt === false ? 'no-receipt' : 'Giáo viên xác nhận');
}

// Đánh dấu đã thanh toán và gửi email biên nhận cho phụ huynh (một lần cho mỗi hóa đơn)
function markPaid_(P, v, amount, via) {
  const before = feeStatus_(v.no);
  upsertFee_(v, { 6: 'Đã thanh toán', 10: amount || v.total });
  if (before.receipt || via === 'no-receipt') return { ok: true, receipt: before.receipt ? 'đã gửi trước đó' : 'không gửi' };
  const r = sendReceipt_(P, v, amount || v.total);
  if (r.ok) upsertFee_(v, { 9: new Date() });
  return { ok: true, receipt: r.ok ? 'đã gửi tới ' + r.to : r.error };
}

function sendReceipt_(P, v, amount) {
  if (!P.email) return { ok: false, error: 'phụ huynh chưa có email' };
  const names = v.students.map(function (s) { return s.name; }).join(' & ');
  const now = new Date();
  const body = '<div style="font-family:Arial,sans-serif;font-size:15px;color:#1d2742;max-width:600px">' +
    '<h2 style="margin:0 0 4px;color:#15803d">✓ Đã nhận học phí</h2><div style="color:#667195">Biên nhận cho hóa đơn ' + v.no + '</div>' +
    '<p>Kính gửi ' + html_(P.name) + ',</p><p>Giáo viên xác nhận đã nhận học phí tháng <b>' + v.monthLabel + '</b> của ' + html_(names) + '. Cảm ơn quý phụ huynh!</p>' +
    '<table style="border-collapse:collapse;font-size:15px">' +
    [['Số hóa đơn', v.no], ['Kỳ học phí', dm_(v.from) + ' – ' + dm_(v.to) + '/' + v.to.slice(0, 4)], ['Số buổi', v.count + ' buổi × ' + vnd_(v.fee)],
     ['Số tiền đã nhận', '<b style="font-size:18px;color:#15803d">' + vnd_(amount) + '</b>'], ['Ngày xác nhận', Utilities.formatDate(now, Session.getScriptTimeZone(), 'HH:mm dd/MM/yyyy')]]
      .map(function (r) { return '<tr><td style="padding:5px 16px 5px 0;color:#667195">' + r[0] + '</td><td style="padding:5px 0">' + r[1] + '</td></tr>'; }).join('') + '</table>' +
    '<p style="margin:20px 0"><a href="' + html_(v.link) + '" style="background:#15803d;color:#fff;padding:10px 18px;border-radius:10px;text-decoration:none;font-weight:bold">Xem hóa đơn</a></p>' +
    '<p style="color:#667195;font-size:13px">Email tự động từ website Cùng học Tiếng Anh với Kian.</p></div>';
  const msg = { to: P.email, subject: '[Biên nhận] Học phí tháng ' + v.monthLabel + ' – ' + names + ' – ' + vnd_(amount), htmlBody: body, name: 'Cùng học Tiếng Anh với Kian' };
  if (TEACHER_EMAIL) msg.cc = TEACHER_EMAIL;
  try { MailApp.sendEmail(msg); return { ok: true, to: P.email }; } catch (err) { console.error(err); return { ok: false, error: String(err.message || err).slice(0, 200) }; }
}

// ---------- Nhận thông báo tiền về (MacroDroid trên Android, SePay/Casso webhook…) ----------
// Gửi POST tới URL web app kèm ?pay=<PAYMENT_SECRET>, nội dung JSON có một trong các trường:
//   {"text": "<nội dung thông báo của app ngân hàng>"}                          (MacroDroid)
//   {"content": "...", "transferAmount": 1400000, "transferType": "in"}          (SePay)
// Hệ thống tìm mã hóa đơn (HP202611-01, ngân hàng có thể bỏ dấu "-") và số tiền, rồi đánh dấu đã thanh toán.
function amountOf_(t) {
  t = String(t || '');
  const m = t.match(/\+\s*([\d][\d.,]*)/) || t.match(/([\d]{1,3}(?:[.,]\d{3})+|\d{4,})\s*(?:VND|VNĐ|đ|₫|dong)/i);
  return m ? Number(m[1].replace(/[.,](?=\d{3}(\D|$))/g, '').replace(/[.,]\d{1,2}$/, '')) || 0 : 0;
}
function payment_(o, q) {
  const secret = String(PROPS_.PAYMENT_SECRET || '');
  if (secret.length < 12 || String(q.pay || o.secret || '') !== secret) return { ok: false, error: 'key' };
  if (o.transferType && String(o.transferType).toLowerCase() !== 'in') return { ok: true, ignored: 'tiền ra' };
  const text = String(o.content || o.text || o.description || o.message || '').slice(0, 1000);
  const amount = Number(o.transferAmount || o.amount) || amountOf_(text);
  const src = o.gateway ? String(o.gateway).slice(0, 40) : (o.source ? String(o.source).slice(0, 40) : 'Thông báo app');
  const m = text.replace(/[\s.]/g, '').match(/HP(\d{4})(\d{2})-?(\d{2})/i);
  let result = '', no = '', amountMatch = false;
  try {
    if (!m) {
      // Thông báo không có nội dung chuyển khoản (vd VIB): khớp theo số tiền với hóa đơn ĐÃ GỬI mà chưa thanh toán
      const c = amount ? unpaidByAmount_(amount) : [];
      if (c.length === 1) {
        const P = PARENTS.find(function (x) { return x.name === c[0].parent; }) || PARENTS[+c[0].no.slice(-2) - 1];
        no = c[0].no;
        if (!P) result = 'Không tìm thấy phụ huynh của ' + no;
        else {
          const r = markPaid_(P, invoice_(P, ctx_(c[0].month)), amount, src);
          result = 'ĐÃ THANH TOÁN (khớp theo số tiền) · biên nhận ' + r.receipt;
          amountMatch = true;
        }
      } else if (c.length > 1) { no = c.map(function (x) { return x.no; }).join(', '); result = 'Nhiều hóa đơn cùng số tiền – cần xác nhận tay'; }
      else result = 'Không có mã hóa đơn, không khớp số tiền hóa đơn nào';
    } else {
      const month = m[1] + '-' + m[2], P = PARENTS[+m[3] - 1];
      no = 'HP' + m[1] + m[2] + '-' + m[3];
      if (!P || !monthOf_(month)) result = 'Mã hóa đơn không đúng';
      else {
        const v = invoice_(P, ctx_(month));
        if (feeStatus_(v.no).status === 'Đã thanh toán') result = 'Hóa đơn đã thanh toán trước đó';
        else if (amount && amount >= v.total) { const r = markPaid_(P, v, amount, src); result = 'ĐÃ THANH TOÁN · biên nhận ' + r.receipt; }
        else result = 'Số tiền ' + vnd_(amount) + ' chưa đủ (hóa đơn ' + vnd_(v.total) + ') – cần kiểm tra tay';
      }
    }
  } catch (err) { console.error(err); result = 'Lỗi: ' + String(err.message || err).slice(0, 200); }
  namedSheet_(TT_NAME, TT_HEAD).appendRow([new Date(), text_(src, 40), text_(text, 1000), amount || '', no, result]);
  if (TEACHER_EMAIL && no && (amountMatch || !/^ĐÃ THANH TOÁN|đã thanh toán trước/i.test(result))) { // tiền về không có mã hóa đơn: chỉ ghi sổ
    try { MailApp.sendEmail({ to: TEACHER_EMAIL, subject: (amountMatch ? '[Đã thanh toán – khớp theo số tiền] ' : '[Thanh toán cần kiểm tra] ') + (no || 'không rõ hóa đơn') + ' – ' + (amount ? vnd_(amount) : '?'), body: result + '\n\nNội dung: ' + text, name: 'Cùng học Tiếng Anh với Kian' }); } catch (err) { console.error(err); }
  }
  return { ok: true, invoice: no, amount: amount, result: result };
}

// Hóa đơn đã gửi cho phụ huynh, chưa thanh toán, có thành tiền đúng bằng amount (trong 4 tháng gần nhất)
function unpaidByAmount_(amount) {
  const s = feeSheet_();
  if (s.getLastRow() < 2) return [];
  const minMonth = addDays_(day_(new Date()).slice(0, 7) + '-01', -100).slice(0, 7);
  return s.getRange(2, 1, s.getLastRow() - 1, HP_HEAD.length).getValues().filter(function (r) {
    return r[0] && r[7] && String(r[6]) !== 'Đã thanh toán' && Number(r[5]) === amount && str_(r[1]) >= minMonth;
  }).map(function (r) { return { no: String(r[0]), month: str_(r[1]).slice(0, 7), parent: String(r[2]) }; });
}

// Địa chỉ web app chính thức (…/exec) – lấy từ config.js của website. ScriptApp.getService().getUrl() trả về
// địa chỉ chạy thử …/dev khi chạy hàm từ trình soạn thảo, chỉ chủ dự án dùng được.
function webAppUrl_() {
  try {
    const t = UrlFetchApp.fetch(SITE_URL + 'config.js?t=' + Date.now(), { muteHttpExceptions: true }).getContentText();
    const m = t.match(/sheet:\s*'(https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec)'/);
    if (m) return m[1];
  } catch (err) { console.error(err); }
  return ScriptApp.getService().getUrl().replace(/\/dev$/, '/exec');
}

// ===== TIỆN ÍCH: tạo mã bí mật cho địa chỉ nhận thông báo thanh toán (chép vào thuộc tính PAYMENT_SECRET) =====
function taoMaThanhToan() {
  const c = 'abcdefghijkmnpqrstuvwxyz23456789';
  let k = '';
  for (let i = 0; i < 24; i++) k += c[Math.floor(Math.random() * c.length)];
  console.log('Mã mới: ' + k + '\n1) Thêm thuộc tính tập lệnh PAYMENT_SECRET = ' + k +
    '\n2) Địa chỉ nhận thông báo (dán vào FinTrack / MacroDroid / SePay): ' + webAppUrl_() + '?pay=' + k);
}

function lastMonth_() { const t = day_(new Date()); return addDays_(t.slice(0, 7) + '-01', -1).slice(0, 7); }

// ===== CHẠY THỬ: gửi hóa đơn THÁNG NÀY (tạm tính) chỉ cho giáo viên – cũng dùng để cấp quyền Calendar =====
function testInvoice() {
  const ctx = ctx_(day_(new Date()).slice(0, 7));
  PARENTS.forEach(function (P) { console.log(P.name + ': ' + JSON.stringify(sendInvoice_(P, ctx, true))); });
}

// ===== KIỂM TRA: liệt kê buổi học tìm thấy trong tháng này (xem ở Nhật ký thực thi, không gửi email) =====
function kiemTraBuoiHoc(m) {
  const ctx = ctx_(typeof m === 'string' ? m : day_(new Date()).slice(0, 7));
  console.log('Tháng ' + ctx.M.label);
  console.log('Calendar: ' + (CALENDAR_ID || '(không dùng)') + ' · Zoom: ' + (ctx.zoom ? 'đã kết nối' : 'chưa kết nối'));
  Object.keys(STUDENTS).forEach(function (sid) {
    const v = studentInvoice_(sid, ctx);
    console.log('\n' + v.name + ': ' + v.count + ' buổi tính phí = ' + vnd_(v.amount));
    v.sessions.forEach(function (x) {
      console.log('  ' + x.date + ' ' + x.time + ' [' + (x.counted ? 'TÍNH' : x.status === 'future' ? 'chưa học' : 'không tính') + ']' +
        (x.zoomMin != null ? ' ' + x.via + ' ' + x.zoomMin + ' phút' + (x.present ? ' có mặt ' + x.present : '') : '') + ' · ' + (x.lesson.k ? x.lesson.k + ': ' : '') + x.lesson.title + (x.flag ? ' (' + x.flag + ')' : ''));
    });
  });
  if (CALENDAR_ID) {
    const ev = calEvents_(ctx.from, ctx.to).filter(function (e) { return !SKIP_WORDS.some(function (w) { return word_(e.title, w); }) && !Object.keys(STUDENTS).some(function (sid) { return isStudentEvent_(e, sid); }); });
    if (ev.length) console.log('\nSự kiện KHÔNG gắn với học sinh nào (thêm tên học sinh vào tiêu đề, hoặc điền cal trong STUDENTS):\n' +
      ev.map(function (e) { return '  ' + day_(new Date(e.start)) + ' ' + hm_(e.start) + ' ' + e.title + (e.guests.length ? ' · khách: ' + e.guests.join(', ') : ''); }).join('\n'));
  }
}

// ===== KIỂM TRA: như kiemTraBuoiHoc nhưng cho THÁNG TRƯỚC =====
function kiemTraThangTruoc() { kiemTraBuoiHoc(lastMonth_()); }

// ===== GỬI THẬT: gửi hóa đơn THÁNG TRƯỚC cho tất cả phụ huynh (cc giáo viên) =====
function guiHoaDonThangTruoc() {
  const ctx = ctx_(lastMonth_());
  PARENTS.forEach(function (P) { try { console.log(P.name + ': ' + JSON.stringify(sendInvoice_(P, ctx, false))); } catch (err) { console.error(P.name + ': ' + err); } });
}

// Chạy tự động ngày 1 hằng tháng: gửi BẢN XEM THỬ hóa đơn tháng trước cho giáo viên để kiểm tra trước khi gửi phụ huynh
function monthlyInvoicePreview() {
  const ctx = ctx_(lastMonth_());
  PARENTS.forEach(function (P) { try { sendInvoice_(P, ctx, true); } catch (err) { console.error(err); } });
}

// ===== CHẠY MỘT LẦN: cài lịch gửi bản xem thử hóa đơn tháng trước vào 8:00 ngày 1 hằng tháng =====
function installMonthlyInvoiceTrigger() {
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'monthlyInvoicePreview') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('monthlyInvoicePreview').timeBased().onMonthDay(1).atHour(8).create();
  console.log('Đã cài lịch: 8:00–9:00 ngày 1 hằng tháng gửi bản xem thử hóa đơn tháng trước tới ' + (TEACHER_EMAIL || '(chưa điền TEACHER_EMAIL)'));
}

// ===== KIỂM TRA: xem cấu hình đã điền trong Thuộc tính tập lệnh (mật khẩu chỉ hiện độ dài) =====
function xemCauHinh() {
  const out = [];
  out.push('TEACHER_KEY: ' + (TEACHER_KEY ? 'đã đặt (' + TEACHER_KEY.length + ' ký tự)' : 'CHƯA ĐẶT – trang giáo viên sẽ không đăng nhập được'));
  out.push('TEACHER_EMAIL: ' + (TEACHER_EMAIL || 'CHƯA ĐẶT'));
  if (PROPS_.PARENTS && !PARENTS.length) out.push('PARENTS: có nhưng không đọc được (sai JSON, hoặc key ngắn hơn 16 ký tự)');
  out.push('PARENTS: ' + (PARENTS.length ? PARENTS.map(function (P) { return P.name + ' <' + (P.email || 'chưa có email') + '> học sinh ' + P.students.join(', ') + ' · link ' + SITE_URL + 'phuhuynh.html#k=' + P.key; }).join('\n  ') : 'CHƯA ĐẶT'));
  out.push('BANK: ' + (BANK.account ? BANK.name + ' ' + BANK.account + ' ' + BANK.holder + (BANK.bin ? ' (mã ' + BANK.bin + ')' : ' – thiếu bin, không có QR') : 'chưa đặt (hóa đơn không hiện chuyển khoản)'));
  out.push('Zoom: ' + (zoomConf_() ? 'đã điền khóa' : 'chưa kết nối'));
  if (!GITHUB_TOKEN) out.push('GITHUB_TOKEN: chưa đặt – mission không ghi được vào repo');
  else { try { progressRead_(); out.push('GITHUB_TOKEN: đọc được ' + GH_PROGRESS); } catch (err) { out.push('GITHUB_TOKEN: LỖI – ' + err.message); } }
  out.push('Tài khoản chạy Apps Script: ' + Session.getEffectiveUser().getEmail());
  try {
    const cal = CALENDAR_ID === 'primary' ? CalendarApp.getDefaultCalendar() : CalendarApp.getCalendarById(CALENDAR_ID);
    out.push('Lịch buổi học: ' + (CALENDAR_ID || '(không dùng)') + (CALENDAR_ID ? (cal ? ' – đọc được (' + cal.getName() + ')' : ' – KHÔNG đọc được: chia sẻ lịch cho tài khoản trên') : ''));
  } catch (err) { out.push('Lịch buổi học: ' + CALENDAR_ID + ' – lỗi: ' + err); }
  out.push('Múi giờ dự án: ' + Session.getScriptTimeZone());
  console.log(out.join('\n'));
}
