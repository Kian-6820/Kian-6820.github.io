// Không cần sửa file này. Đọc cấu hình từ config.js và áp dụng cho mọi trang.
(function () {
  var S = window.SITE || {}, B = S.background || {}, H = S.hero || {}, d = document, r = d.documentElement;
  var url = function (u) { return 'url("' + String(u).replace(/["\\\n\r]/g, '') + '")'; };
  var hex = /^#[0-9a-f]{6}$/i, KEY = 'site-mode-v2', DEFOV = 'rgba(20,60,170,.78),rgba(47,107,255,.3)';
  var PAL = {
    // Kem: cùng tông với trang chủ và trang phụ huynh (nền kem, xanh rêu, điểm nhấn cam)
    kem: { bg: '#ece3d5', card: '#f8f3eb', tx: '#2b2a33', mut: '#5c5767', pri: '#2f6b5e', pri2: '#2f6b5e', pt: '#fbf6ef', ok: '#2f7d4f', okb: '#e2f1e6', bad: '#c0392b', badb: '#fbe3de', bd: '#e6dccd', soft: '#ede4d7', sh: '0 1px 2px rgba(60,40,20,.05),0 10px 26px -14px rgba(60,40,20,.25)', hero: 'linear-gradient(135deg,#2f6b5e,#4f9483 55%,#e8a56b)', ov: 'rgba(47,107,94,.82),rgba(224,106,27,.4)', bar: 'linear-gradient(90deg,#2f6b5e,#e06a1b)' },
    pastel: { bg: '#fbf7ff', card: '#ffffff', tx: '#3a3256', mut: '#7a7296', pri: '#a78bfa', pri2: '#7c3aed', pt: '#ffffff', ok: '#238a5c', okb: '#e2f7ec', bad: '#d0436a', badb: '#ffe7ee', bd: '#e7defa', soft: '#f1eaff', sh: '0 6px 20px rgba(167,139,250,.18)', hero: 'linear-gradient(135deg,#a78bfa,#f9a8d4 65%,#fcd34d)', ov: 'rgba(139,92,246,.6),rgba(249,168,212,.15)', bar: 'linear-gradient(90deg,#a78bfa,#f9a8d4)' },
    neon: { bg: '#f6fbff', card: '#ffffff', tx: '#1f2340', mut: '#6a7090', pri: '#ff2fa3', pri2: '#7a3cff', pt: '#ffffff', ok: '#00916e', okb: '#dcfff4', bad: '#e11d48', badb: '#ffe4ec', bd: '#d7e9ff', soft: '#e9f6ff', sh: '0 6px 22px rgba(122,60,255,.18)', hero: 'linear-gradient(135deg,#7a3cff,#ff2fa3 60%,#18d6ff)', ov: 'rgba(90,30,200,.6),rgba(255,47,163,.2)', bar: 'linear-gradient(90deg,#ff2fa3,#18d6ff)' }
  };
  var MODES = [['kem', '☕', 'Kem'], ['auto', '💻', 'Theo thiết bị'], ['pastel', '🌸', 'Pastel'], ['neon', '⚡', 'Neon']];
  var valid = function (m) { return MODES.some(function (x) { return x[0] === m; }); };
  var saved = null; try { saved = localStorage.getItem(KEY); } catch (e) {}
  var mode = valid(saved) ? saved : (valid(S.mode) ? S.mode : 'kem');
  var pos = /^[a-z0-9% .-]{1,30}$/i.test(H.position || '') ? H.position : 'center';

  // Phần cố định: ảnh nền, bố cục banner, nút đổi giao diện
  var css = '';
  if (B.image) {
    var o = Math.min(1, Math.max(0, B.overlay == null ? 0.85 : +B.overlay || 0)) * 100;
    var c = 'color-mix(in srgb,var(--bg) ' + o + '%,transparent)';
    css += 'body{background:transparent!important}body::before{content:"";position:fixed;inset:0;z-index:-1;background:linear-gradient(' + c + ',' + c + '),' + url(B.image) + ' center/cover no-repeat}';
  }
  if ((H.layout || 'split') === 'split') {
    var h = Math.min(400, Math.max(100, +H.height || 170)), sh = 'text-shadow:0 2px 8px rgba(0,0,0,.4);';
    css += '.hero{display:flex;justify-content:space-between;align-items:center;gap:16px;min-height:' + h + 'px}' +
      '.hero h1{flex:0 1 34%;text-align:left;margin:0;position:relative;' + sh + '}' +
      '.hero p{flex:0 1 30%;text-align:right;margin:0;position:relative;' + sh + '}' +
      '@media(max-width:600px){.hero{flex-direction:column;align-items:stretch;justify-content:space-between;min-height:' + Math.max(80, Math.round(h * 0.75)) + 'px}.hero h1,.hero p{flex:none;max-width:75%}.hero p{align-self:flex-end}}';
  }
  css += '.tm-wrap{position:fixed;right:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:50;font-family:inherit}' +
    '.tm-wrap .tm-btn{width:48px;height:48px;border-radius:50%;padding:0;font-size:1.35rem;line-height:1;background:var(--card);border:1.5px solid var(--bd);box-shadow:var(--sh)}' +
    '.tm-menu{position:absolute;right:0;bottom:58px;min-width:190px;background:var(--card);border:1px solid var(--bd);border-radius:16px;box-shadow:var(--sh);padding:6px}' +
    '.tm-menu[hidden]{display:none}.tm-menu button{display:flex;gap:10px;align-items:center;width:100%;text-align:left;border:0;background:transparent;border-radius:10px;padding:9px 12px;box-shadow:none}' +
    '.tm-menu button:hover{background:var(--soft)}.tm-menu button.on{background:var(--soft);color:var(--pri2);font-weight:800}.tm-menu button.on:after{content:"✓";margin-left:auto}';
  var st = d.createElement('style'); st.textContent = css; d.head.appendChild(st);
  // Font của chế độ Kem (giống trang chủ): Bricolage Grotesque cho tiêu đề, Lexend cho chữ
  var fl = d.createElement('link'); fl.rel = 'stylesheet';
  fl.href = 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700;12..96,800&family=Lexend:wght@400;500;600;700&display=swap';
  d.head.appendChild(fl);

  // Chế độ Kem: font, thẻ bo tròn bóng mềm, nút xanh rêu (giống trang phụ huynh)
  var HEAD = '"Bricolage Grotesque","Avenir Next",system-ui,sans-serif', BODY = 'Lexend,"Avenir Next",system-ui,sans-serif';
  var KEM = 'html,body{font-family:' + BODY + '}h1,h2,h3,.hero h1{font-family:' + HEAD + ';letter-spacing:-.02em}' +
    '.card{border-color:transparent;border-radius:22px}button{border-radius:999px}button.pri{background:var(--pri);color:var(--pt)}' +
    '.tabs button.on{background:var(--pri);border-color:var(--pri)}' +
    // Nền kem trơn thay cho ảnh nền nhân vật; màu phần trống của banner theo tông kem
    'body::before{background:var(--bg)!important}:root{--hero-fill:#3f7d6c!important}';

  // Chế độ Kem: màu từng lớp lấy từ k1/k2 trong data/catalog.js (thay cho c1/c2) ngay khi danh mục được nạp
  var cat;
  function recolor(c) { if (mode !== 'kem' || !c || !c.groups) return; c.groups.forEach(function (g) { if (hex.test(g.k1 || '')) { g.c1 = g.k1; g.c2 = hex.test(g.k2 || '') ? g.k2 : g.k1; } }); }
  try { Object.defineProperty(window, 'CATALOG', { configurable: true, get: function () { return cat; }, set: function (v) { cat = v; recolor(v); } }); } catch (e) {}

  // Phần đổi theo chế độ màu
  var dyn = d.createElement('style'); d.head.appendChild(dyn);
  function apply(m) {
    mode = m;
    var P = PAL[m] || null;
    if (P) r.setAttribute('data-theme', 'light'); else r.removeAttribute('data-theme');
    if (!P && hex.test(S.color || '')) {
      r.style.setProperty('--pri', S.color);
      r.style.setProperty('--pri2', hex.test(S.color2 || '') ? S.color2 : S.color);
      r.style.setProperty('--soft', 'color-mix(in srgb,' + S.color + ' 14%,transparent)');
    } else ['--pri', '--pri2', '--soft'].forEach(function (k) { r.style.removeProperty(k); });
    var x = '';
    if (P) {
      var v = '';
      for (var k in P) if (!/^(hero|ov|bar)$/.test(k)) v += '--' + k + ':' + P[k] + ';';
      x += ':root{' + v + '}.bar i{background:' + P.bar + '}.hero h1,.hero p{text-shadow:0 2px 8px rgba(0,0,0,.25)}';
      if (m === 'kem') x += KEM;
    }
    if (H.image) x += '.hero{background:linear-gradient(135deg,' + (P ? P.ov : DEFOV) + '),' + url(H.image) + ' ' + pos + '/cover!important}';
    else if (P) x += '.hero{background:' + P.hero + '}';
    dyn.textContent = x;
    d.querySelectorAll('.tm-menu button').forEach(function (b) { b.classList.toggle('on', b.dataset.m === m); });
    try { localStorage.setItem(KEY, m); } catch (e) {}
  }
  apply(mode);

  d.addEventListener('DOMContentLoaded', function () {
    var t = d.querySelector('[data-site=title]'), s = d.querySelector('[data-site=subtitle]');
    if (t && S.title) { t.textContent = S.title; d.title = S.title; }
    if (s && S.subtitle) s.textContent = S.subtitle;
    if (S.toggle === false) return;
    var w = d.createElement('div'); w.className = 'tm-wrap';
    w.innerHTML = '<div class="tm-menu" hidden>' + MODES.map(function (m) { return '<button type="button" data-m="' + m[0] + '"><span>' + m[1] + '</span> ' + m[2] + '</button>'; }).join('') + '</div><button type="button" class="tm-btn" aria-label="Đổi giao diện" title="Đổi giao diện">🎨</button>';
    d.body.appendChild(w);
    var menu = w.querySelector('.tm-menu');
    w.querySelector('.tm-btn').onclick = function (e) { e.stopPropagation(); menu.hidden = !menu.hidden; };
    menu.querySelectorAll('button').forEach(function (b) { b.onclick = function () { var was = mode; apply(b.dataset.m); menu.hidden = true; if ((was === 'kem') !== (b.dataset.m === 'kem') && cat) location.reload(); }; });
    d.addEventListener('click', function (e) { if (!w.contains(e.target)) menu.hidden = true; });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape') menu.hidden = true; });
    apply(mode);
  });
})();

// ===== Hộp thư đi: bài nộp chưa gửi được lên Google Sheet (mất mạng, máy chủ lỗi…) được lưu trên máy học sinh
// và tự gửi lại mỗi khi mở website. Máy chủ bỏ qua bài đã nhận (trùng mã bài + thời điểm nộp).
(function () {
  var SHEET_URL = (window.SITE || {}).sheet || '', KEY = 'outbox';
  function get() { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; } }
  function set(a) { try { localStorage.setItem(KEY, JSON.stringify(a.slice(-50))); } catch (e) { } }
  function same(a, b) { return a && b && a.i === b.i && a.ts === b.ts; }
  var O = window.OUTBOX = {
    add: function (p) { var a = get().filter(function (x) { return !same(x, p); }); a.push(p); set(a); },
    remove: function (p) { set(get().filter(function (x) { return !same(x, p); })); },
    count: function () { return get().length; },
    flush: function () {
      var a = get();
      if (!SHEET_URL || O.busy || !window.fetch || !a.length) return Promise.resolve(0);
      O.busy = true;
      var sent = 0;
      return a.reduce(function (pr, p) {
        return pr.then(function () {
          return fetch(SHEET_URL, { method: 'POST', body: JSON.stringify(p) }).then(function (r) { return r.json(); }).then(function (j) {
            // ok = đã ghi (hoặc đã có từ trước); error 'data' = bài hỏng, gửi lại cũng vô ích
            if (j && (j.ok || j.error === 'data')) { O.remove(p); if (j.ok) sent++; }
          }).catch(function () { });
        });
      }, Promise.resolve()).then(function () { O.busy = false; return sent; });
    }
  };
  if (SHEET_URL) window.addEventListener('load', function () { setTimeout(O.flush, 1500); });
})();
