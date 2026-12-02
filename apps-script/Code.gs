// ===== Lưu bài làm vào Google Sheet, gửi email cho giáo viên, trang và email báo cáo cho phụ huynh =====
// Cách cài và cập nhật: xem apps-script/HUONG-DAN.md
// Không đưa mật khẩu, mã phụ huynh hay email trong file này lên GitHub.

// ===================== CẤU HÌNH – chỉ cần sửa phần này =====================

// Mật khẩu giáo viên (dùng ở trang teacher.html)
const TEACHER_KEY = 'doi-mat-khau-nay';

// Email giáo viên: nhận email mỗi bài nộp và bản sao báo cáo hằng tuần. Để '' nếu không muốn nhận.
const TEACHER_EMAIL = '';

// Phụ huynh. key = mã bí mật trong link trang phụ huynh (chữ thường và số, 16 ký tự trở lên – chạy hàm taoMaPhuHuynh để tạo).
// email = nơi nhận báo cáo Chủ nhật 20:00. students = mã học sinh (giống data/catalog.js).
const PARENTS = [
  { key: 'doi-ma-phu-huynh', name: 'Bố', email: '', students: ['tan', 'nha'] }
];

// Học sinh: tên, và các cách học sinh từng tự gõ tên (để nhận cả những bài nộp trước khi có mã học sinh).
const STUDENTS = {
  tan: { name: 'Tan', aliases: ['tan'] },
  nha: { name: 'Nhã', aliases: ['nha'] }
};

// Địa chỉ website
const SITE_URL = 'https://kian-6820.github.io/';

// ============================================================================

const SHEET_NAME = 'Kết quả';
const HEAD = ['Nộp lúc', 'Học sinh', 'Mã bài', 'Tên bài', 'Điểm', 'Tối đa', 'Từng phần', 'Câu sai', 'Bài viết', 'ts', 'Bài làm', 'Xem bài làm', 'Email', 'Mã HS'];
const C = { n: 2, i: 3, wr: 9, ts: 10, a: 11, link: 12, mail: 13, sid: 14 }; // số cột (bắt đầu từ 1)
const CM_NAME = 'Nhận xét';
const CM_HEAD = ['Tuần (thứ 2)', 'Mã HS', 'Học sinh', 'Nhận xét', 'Cập nhật lúc'];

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

function commentSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let s = ss.getSheetByName(CM_NAME);
  if (!s) {
    s = ss.insertSheet(CM_NAME);
    s.appendRow(CM_HEAD);
    s.setFrozenRows(1);
    s.getRange(1, 1, 1, CM_HEAD.length).setFontWeight('bold');
    s.getRange('A:A').setNumberFormat('@'); // giữ tuần dạng chữ yyyy-mm-dd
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
  if (o && o.action === 'comment') return json_(saveComment_(o));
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
    // Hiện chữ "Xem bài" bấm được thay cho đường link dài
    try {
      s.getRange(row, C.link).setRichTextValue(SpreadsheetApp.newRichTextValue().setText('Xem bài').setLinkUrl(link).build());
    } catch (err) { console.error(err); }
  } finally {
    lock.releaseLock();
  }
  const mail = mail_(o, parts, wrong, link);
  try { sheet_().getRange(row, C.mail).setValue(mail); } catch (err) { console.error(err); }
  return json_({ ok: true, mail: mail });
}

// Giáo viên lưu nhận xét tuần (trang teacher.html) – ghi đè nếu tuần đó đã có nhận xét
function saveComment_(o) {
  if ((o.key || '') !== TEACHER_KEY) return { ok: false, error: 'key' };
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
  if (p.parent) return json_(parentData_(p.parent));
  if ((p.key || '') !== TEACHER_KEY) return json_({ ok: false, error: 'key' });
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

// ---------- Danh mục bài học (đọc từ website) ----------
function fetchJson_(path) {
  try {
    const res = UrlFetchApp.fetch(SITE_URL + path + '?t=' + Date.now(), { muteHttpExceptions: true });
    if (res.getResponseCode && res.getResponseCode() !== 200) return null;
    const t = res.getContentText();
    return JSON.parse(t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1));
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
    const skip = plan.skip || [];
    let d = plan.start;
    plan.sessions.forEach(function (x) {
      while (plan.days.indexOf(dow_(d)) < 0 || skip.indexOf(d) >= 0) d = addDays_(d, 1);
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
  const view = function (r) {
    const data = JSON.stringify({ n: r.n, ts: r.ts, a: (function () { try { return JSON.parse(r.a || '{}'); } catch (e) { return {}; } })(), wr: r.wr || '' });
    return SITE_URL + 'quiz.html?id=' + encodeURIComponent(r.i) + '#xem=' + Utilities.base64EncodeWebSafe(data, Utilities.Charset.UTF_8);
  };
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
        const first = subs[0], best = subs.slice().sort(function (a, b) { return pc(b) - pc(a); })[0], late = day_(new Date(first.ts)) > x.due;
        return '<li>' + html_(x.title) + ': <b style="color:' + (late ? '#b45309' : '#15803d') + '">' + (late ? 'nộp trễ' : 'đã nộp') + '</b> ' + dm_(day_(new Date(first.ts))) +
          ' · ' + best.t + '/' + best.x + ' (' + pc(best) + '%) · <a href="' + html_(view(best)) + '">xem bài</a></li>';
      }).join('') + '</ul>';
    }
    const others = inWeek.filter(function (r) { return !hws.some(function (x) { return x.id === r.i; }); });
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
  if (!TEACHER_EMAIL) throw new Error('Hãy điền email của bạn vào dòng TEACHER_EMAIL ở đầu file rồi bấm Lưu.');
  const r = mail_({ n: 'Học sinh thử', i: 'test', title: 'Email thử nghiệm', t: 8, x: 10, ts: Date.now(), wr: '' }, 'A:5 B:3', '2, 7', SITE_URL);
  console.log('Kết quả gửi email tới ' + TEACHER_EMAIL + ': ' + r + '. Còn gửi được khoảng ' + MailApp.getRemainingDailyQuota() + ' email hôm nay.');
}

// ===== TIỆN ÍCH: tạo mã phụ huynh ngẫu nhiên (xem kết quả ở Nhật ký thực thi, rồi chép vào PARENTS) =====
function taoMaPhuHuynh() {
  const c = 'abcdefghijkmnpqrstuvwxyz23456789';
  let k = '';
  for (let i = 0; i < 20; i++) k += c[Math.floor(Math.random() * c.length)];
  console.log('Mã phụ huynh mới: ' + k + '\nLink: ' + SITE_URL + 'phuhuynh.html#k=' + k);
}
