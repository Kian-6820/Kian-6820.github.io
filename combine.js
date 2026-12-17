// ===== GỘP ĐIỂM NHIỀU LẦN NỘP CỦA CÙNG MỘT BÀI (dùng chung, không cần sửa) =====
// Một bài có thể nộp nhiều lần: làm một phần trên lớp, phần còn lại ở nhà, hoặc làm lại.
// Điểm tổng = điểm cao nhất của TỪNG PHẦN qua mọi lần nộp. Apps Script (apps-script/Code.gs, hàm merge_) tính giống hệt.
// Link "Xem bài" của bài đã gộp gửi kèm câu trả lời của mọi lần nộp; quiz.html chọn cho mỗi phần lần nộp có điểm cao nhất.
(function () {
  // "A:7 B:6" (Google Sheet) hoặc {A:7, B:6} → {A:7, B:6}
  function parts(s) {
    if (s && typeof s === 'object') { var o = {}; Object.keys(s).forEach(function (k) { o[k] = Number(s[k]) || 0; }); return o; }
    var out = {};
    String(s || '').split(' ').forEach(function (p) { var k = p.lastIndexOf(':'); if (k > 0) out[p.slice(0, k)] = Number(p.slice(k + 1)) || 0; });
    return out;
  }
  function answers(a) { if (typeof a === 'string') { try { a = JSON.parse(a || '{}'); } catch (e) { a = {}; } } return a && typeof a === 'object' && !Array.isArray(a) ? a : {}; }

  // subs: các lần nộp cùng một bài của cùng một học sinh ({i, n, ts, t, x, s, a, wr}). Trả về null nếu không có lần nộp nào.
  function merge(subs) {
    subs = (subs || []).filter(Boolean).slice().sort(function (a, b) { return (+a.ts || 0) - (+b.ts || 0); });
    if (!subs.length) return null;
    var best = {}, any = false, x = 0, top = 0, wr = '';
    subs.forEach(function (r) {
      x = Math.max(x, +r.x || 0); top = Math.max(top, +r.t || 0); if (r.wr) wr = r.wr;
      var p = parts(r.s); Object.keys(p).forEach(function (k) { any = true; best[k] = Math.max(best[k] || 0, p[k]); });
    });
    var sum = Object.keys(best).reduce(function (a, k) { return a + best[k]; }, 0);
    var t = Math.min(x || Infinity, any ? Math.max(sum, top) : top), last = subs[subs.length - 1];
    return { i: last.i, n: last.n, sid: last.sid, ts: +last.ts || 0, first: +subs[0].ts || 0, t: t, x: x, s: best, count: subs.length, subs: subs, wr: wr };
  }

  // Link xem bài: một lần nộp → như cũ; nhiều lần → gửi kèm câu trả lời của từng lần (parts)
  function enc(o) { return btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_'); }
  function viewUrl(m) {
    var base = 'quiz.html?id=' + encodeURIComponent(m.i) + '#xem=';
    if (!m.subs || m.count === 1) { var r = m.subs ? m.subs[0] : m; return base + enc({ n: r.n, ts: +r.ts || 0, a: answers(r.a), wr: r.wr || '' }); }
    return base + enc({ n: m.n, ts: m.ts, parts: m.subs.map(function (r) { return answers(r.a); }), wr: m.wr || '' });
  }

  // Gộp theo bài: rows của MỘT học sinh → {mã bài: kết quả gộp}
  function byQuiz(rows) {
    var g = {};
    (rows || []).forEach(function (r) { (g[r.i] = g[r.i] || []).push(r); });
    var out = {}; Object.keys(g).forEach(function (k) { out[k] = merge(g[k]); });
    return out;
  }
  window.Combine = { parts: parts, merge: merge, viewUrl: viewUrl, byQuiz: byQuiz,
    pc: function (m) { return m && m.x ? Math.round(m.t / m.x * 100) : 0; } };
})();
