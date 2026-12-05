// Không cần sửa file này. Đọc lộ trình data/<mã lớp>-plan.js và tính ngày cho từng buổi học.
// Dùng chung cho trang học sinh (hocsinh.html), trang lộ trình (schedule.html) và trang phụ huynh (phuhuynh.html).
(function () {
  var pad = function (n) { return String(n).padStart(2, '0'); };
  var iso = function (d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };

  // Tải lộ trình của các lớp (bỏ qua lớp chưa có file lộ trình), xong thì gọi cb
  function load(ids, cb) {
    var n = ids.length;
    if (!n) return cb();
    ids.forEach(function (id) {
      var s = document.createElement('script');
      s.src = 'data/' + id + '-plan.js?v=' + ((window.SITE || {}).version || '');
      s.onload = s.onerror = function () { if (--n === 0) cb(); };
      document.head.appendChild(s);
    });
  }
  function get(id) { return window['PLAN_' + id] || null; }

  // Buổi học ngày t đã kết thúc chưa (dựa vào giờ kết thúc trong time của lớp, ví dụ '19:00–19:40')
  function over(g, t) {
    var today = iso(new Date());
    if (t !== today) return t < today;
    var m = String((g && g.time) || '').match(/(\d+):(\d+)\s*$/);
    if (!m) return false;
    var n = new Date();
    return n.getHours() * 60 + n.getMinutes() >= +m[1] * 60 + +m[2];
  }

  // Danh sách buổi học: các buổi đã học trước khi có lộ trình (done, có thể ghi "date") + các buổi có ngày tính từ start, days, skip, extra
  function sessions(id, g) {
    var P = get(id);
    if (!P || !P.sessions) return null;
    var out = (P.done || []).map(function (x) { return { date: x.date || '', k: x.k, type: x.type, title: x.title, link: x.link || '', done: true }; });
    var skip = P.skip || [], extra = P.extra || [], d = new Date(P.start + 'T00:00:00');
    P.sessions.forEach(function (x) {
      while ((P.days.indexOf(d.getDay()) < 0 && extra.indexOf(iso(d)) < 0) || skip.indexOf(iso(d)) >= 0) d.setDate(d.getDate() + 1);
      var t = iso(d);
      out.push({ date: t, k: x.k, type: x.type, title: x.title, id: x.id || '', link: x.id ? 'lesson.html?id=' + encodeURIComponent(x.id) : (x.link || ''), done: over(g, t) });
      d.setDate(d.getDate() + 1);
    });
    for (var i = 0; i < out.length; i++) if (!out[i].done) { out[i].next = true; break; }
    return out;
  }
  window.Plan = { load: load, get: get, sessions: sessions, over: over, iso: iso };
})();
