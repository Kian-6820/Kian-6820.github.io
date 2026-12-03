// Thư viện hình minh hoạ SVG cho slide (tự vẽ, không cần tải ảnh ngoài, không lo bản quyền).
// Mỗi hình là một hàm trả về chuỗi <svg>. Dùng trong data/slides-<id>.js bằng tên, ví dụ "art": "tyre".
// Các lớp chuyển động (spin, bob, blink, pulse, drive, ...) được định nghĩa trong slides.html.
(function () {
  var A = {};
  var svg = function (vb, body, cls) { return '<svg viewBox="' + vb + '" xmlns="http://www.w3.org/2000/svg" class="art' + (cls ? ' ' + cls : '') + '">' + body + '</svg>'; };

  // Người: gốc toạ độ ở giữa hai bàn chân. o = {x,y,s,skin,hair,shirt,pants,shoes,mouth,arms,top,front,flip,hairStyle}
  function person(o) {
    var sk = o.skin || '#f6c7a0', hr = o.hair || '#3b2416', sh = o.shirt || '#3b82f6', pa = o.pants || '#1e3a8a', so = o.shoes || '#333';
    var mouth = o.mouth === 'open' ? '<path d="M-7,-88 q7,10 14,0 z" fill="#7a1f1f"/>' : o.mouth === 'o' ? '<circle cx="0" cy="-86" r="3" fill="#7a1f1f"/>' : '<path d="M-6,-88 q6,6 12,0" stroke="#222" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
    var arms = o.arms != null ? o.arms : '<rect x="-30" y="-70" width="10" height="34" rx="5" fill="' + sh + '"/><circle cx="-25" cy="-35" r="5.5" fill="' + sk + '"/><rect x="20" y="-70" width="10" height="34" rx="5" fill="' + sh + '"/><circle cx="25" cy="-35" r="5.5" fill="' + sk + '"/>';
    var hair = o.hairStyle === 'pony' ? '<path d="M-23,-98 a23,23 0 0 1 46,0 q-12,-9 -23,-7 q-11,-2 -23,7z" fill="' + hr + '"/><path d="M20,-106 q18,4 14,26 q-6,-10 -16,-14z" fill="' + hr + '"/><circle cx="20" cy="-104" r="4" fill="#ec4899"/>'
      : o.hairStyle === 'bald' ? '<path d="M-22,-98 q-2,-10 4,-14 M22,-98 q2,-10 -4,-14" stroke="' + hr + '" stroke-width="5" fill="none"/>'
      : '<path d="M-23,-96 a23,23 0 0 1 46,0 q-6,-10 -16,-9 q-4,6 -14,4 q-8,-2 -16,5z" fill="' + hr + '"/>';
    return '<g transform="translate(' + o.x + ',' + o.y + ') scale(' + (o.flip ? -(o.s || 1) : (o.s || 1)) + ',' + (o.s || 1) + ')">' +
      '<rect x="-13" y="-34" width="11" height="32" rx="5" fill="' + pa + '"/><rect x="2" y="-34" width="11" height="32" rx="5" fill="' + pa + '"/>' +
      '<ellipse cx="-9" cy="-1" rx="9" ry="4.5" fill="' + so + '"/><ellipse cx="9" cy="-1" rx="9" ry="4.5" fill="' + so + '"/>' +
      '<rect x="-21" y="-76" width="42" height="48" rx="15" fill="' + sh + '"/>' + (o.front || '') + arms +
      '<rect x="-5" y="-80" width="10" height="8" fill="' + sk + '"/>' +
      '<circle cx="0" cy="-97" r="23" fill="' + sk + '"/>' + hair +
      '<g class="blink"><circle cx="-8" cy="-97" r="2.8" fill="#222"/><circle cx="8" cy="-97" r="2.8" fill="#222"/></g>' +
      '<circle cx="-14" cy="-89" r="3.5" fill="#f9a8a8" opacity=".7"/><circle cx="14" cy="-89" r="3.5" fill="#f9a8a8" opacity=".7"/>' + mouth + (o.top || '') + '</g>';
  }
  A.person = person;

  var sparkle = function (x, y, s, c, d) { return '<g transform="translate(' + x + ',' + y + ') scale(' + (s || 1) + ')"><path class="twinkle" style="animation-delay:' + (d || 0) + 's" d="M0,-10 L2.5,-2.5 L10,0 L2.5,2.5 L0,10 L-2.5,2.5 L-10,0 L-2.5,-2.5z" fill="' + (c || '#facc15') + '"/></g>'; };
  var wheel = function (x, y, r) { return '<g transform="translate(' + x + ',' + y + ')"><g class="spin"><circle r="' + r + '" fill="#222"/><circle r="' + r * .55 + '" fill="#9ca3af"/><circle r="' + r * .2 + '" fill="#e5e7eb"/><rect x="-1.5" y="' + -r * .55 + '" width="3" height="' + r * 1.1 + '" fill="#e5e7eb"/></g></g>'; };
  var cloud = function (x, y, s) { return '<g transform="translate(' + x + ',' + y + ') scale(' + (s || 1) + ')"><g class="drift" fill="#fff"><circle cx="0" cy="0" r="12"/><circle cx="14" cy="-6" r="15"/><circle cx="30" cy="0" r="12"/><rect x="0" y="0" width="30" height="12"/></g></g>'; };

  // ===== Đường xá, xe cộ =====
  A.motorway = function () {
    return svg('0 0 240 200',
      '<rect width="240" height="90" fill="#bae6fd"/>' + cloud(30, 30, .8) + cloud(170, 22, .7) + '<circle cx="205" cy="34" r="14" fill="#fde047" class="pulse"/>' +
      '<rect y="88" width="240" height="112" fill="#86efac"/>' +
      '<path d="M100,88 L140,88 L240,200 L0,200z" fill="#6b7280"/>' +
      '<path d="M110,88 L130,88 L200,200 L40,200z" fill="#4b5563" opacity=".25"/>' +
      '<line x1="113" y1="88" x2="70" y2="200" stroke="#fff" stroke-width="3" stroke-dasharray="10 10" class="dash"/>' +
      '<line x1="127" y1="88" x2="170" y2="200" stroke="#fff" stroke-width="3" stroke-dasharray="10 10" class="dash"/>' +
      '<line x1="100" y1="88" x2="2" y2="200" stroke="#facc15" stroke-width="3"/><line x1="140" y1="88" x2="238" y2="200" stroke="#facc15" stroke-width="3"/>' +
      '<g class="zoom-road"><rect x="105" y="150" width="34" height="22" rx="6" fill="#ef4444"/><rect x="110" y="140" width="24" height="14" rx="4" fill="#fca5a5"/><rect x="104" y="170" width="8" height="6" rx="2" fill="#222"/><rect x="132" y="170" width="8" height="6" rx="2" fill="#222"/></g>' +
      '<g><rect x="186" y="60" width="4" height="60" fill="#475569"/><rect x="160" y="42" width="56" height="30" rx="4" fill="#1d4ed8" stroke="#fff" stroke-width="2"/><text x="188" y="62" text-anchor="middle" font-size="14" font-weight="800" fill="#fff" font-family="Nunito,sans-serif">M1 ↑</text></g>' +
      '<g fill="#16a34a"><circle cx="22" cy="104" r="10"/><circle cx="46" cy="98" r="7"/><circle cx="214" cy="108" r="10"/></g>');
  };
  A.tyre = function () {
    var t = ''; for (var i = 0; i < 16; i++) t += '<rect x="-5" y="-78" width="10" height="12" rx="2" fill="#111" transform="rotate(' + i * 22.5 + ')"/>';
    return svg('0 0 240 200', '<ellipse cx="120" cy="186" rx="70" ry="8" fill="#000" opacity=".12"/><g transform="translate(120,100)"><g class="spin slow">' + t +
      '<circle r="70" fill="#27272a"/><circle r="62" fill="none" stroke="#3f3f46" stroke-width="4" stroke-dasharray="6 6"/><circle r="40" fill="#d4d4d8"/><circle r="34" fill="#a1a1aa"/>' +
      '<g fill="#e4e4e7"><circle cx="0" cy="-20" r="4"/><circle cx="19" cy="-6" r="4"/><circle cx="12" cy="16" r="4"/><circle cx="-12" cy="16" r="4"/><circle cx="-19" cy="-6" r="4"/></g><circle r="9" fill="#52525b"/></g></g>' +
      '<g class="bob"><path d="M200,40 q14,0 14,14" stroke="#0ea5e9" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M200,26 q28,0 28,28" stroke="#0ea5e9" stroke-width="4" fill="none" stroke-linecap="round" opacity=".6"/></g>');
  };
  A.engine = function () {
    var p = function (x, d) { return '<g class="piston" style="animation-delay:' + d + 's"><rect x="' + x + '" y="40" width="26" height="36" rx="4" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/><rect x="' + (x + 10) + '" y="76" width="6" height="16" fill="#64748b"/></g>'; };
    var g = ''; for (var i = 0; i < 8; i++) g += '<rect x="-5" y="-30" width="10" height="12" rx="2" fill="#f59e0b" transform="rotate(' + i * 45 + ')"/>';
    return svg('0 0 240 200', '<ellipse cx="120" cy="188" rx="90" ry="8" fill="#000" opacity=".12"/>' +
      p(58, 0) + p(92, .25) + p(126, .5) +
      '<rect x="40" y="86" width="140" height="92" rx="12" fill="#475569"/><rect x="50" y="96" width="120" height="16" rx="4" fill="#334155"/>' +
      '<g fill="#94a3b8"><rect x="54" y="122" width="10" height="44" rx="3"/><rect x="72" y="122" width="10" height="44" rx="3"/><rect x="90" y="122" width="10" height="44" rx="3"/><rect x="108" y="122" width="10" height="44" rx="3"/></g>' +
      '<g transform="translate(160,140)"><g class="spin">' + g + '<circle r="22" fill="#f59e0b"/><circle r="8" fill="#92400e"/></g></g>' +
      '<g class="puff"><circle cx="186" cy="60" r="10" fill="#e2e8f0"/><circle cx="200" cy="48" r="7" fill="#e2e8f0"/></g>' +
      '<g class="puff" style="animation-delay:.8s"><circle cx="40" cy="60" r="8" fill="#e2e8f0"/><circle cx="30" cy="48" r="6" fill="#e2e8f0"/></g>');
  };
  A.ambulance = function () {
    return svg('0 0 240 200', '<rect y="160" width="240" height="40" fill="#9ca3af"/><line x1="0" y1="180" x2="240" y2="180" stroke="#fff" stroke-width="3" stroke-dasharray="16 12" class="dash fast"/>' +
      '<g class="bob fast"><path d="M30,70 h120 v-6 h10 v6 h10 l34,36 v50 h-174z" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>' +
      '<rect x="30" y="120" width="174" height="12" fill="#ef4444"/>' +
      '<path d="M172,80 h12 l20,24 h-32z" fill="#7dd3fc"/>' +
      '<g transform="translate(92,96)"><rect x="-8" y="-22" width="16" height="44" fill="#ef4444"/><rect x="-22" y="-8" width="44" height="16" fill="#ef4444"/></g>' +
      '<rect x="138" y="54" width="24" height="12" rx="4" fill="#3b82f6" class="siren"/><rect x="138" y="54" width="24" height="12" rx="4" fill="#ef4444" class="siren b"/>' +
      '<g class="siren"><path d="M150,48 l-10,-14 M150,48 v-18 M150,48 l10,-14" stroke="#3b82f6" stroke-width="3" stroke-linecap="round"/></g></g>' +
      wheel(66, 158, 18) + wheel(170, 158, 18) +
      '<text x="117" y="130" text-anchor="middle" font-size="10" font-weight="800" fill="#fff" font-family="Nunito,sans-serif" letter-spacing="1">AMBULANCE</text>');
  };
  A.car = function () { // xe nhìn ngang, mở nắp capo để thấy động cơ
    return svg('0 0 320 200', '<rect y="168" width="320" height="32" fill="#9ca3af"/>' +
      '<path d="M40,150 v-40 q0,-10 10,-12 l40,-6 l34,-34 q6,-6 16,-6 h80 q10,0 16,8 l26,34 l36,6 q12,2 12,14 v36z" fill="#ef4444"/>' +
      '<path d="M128,62 h46 v34 h-76z" fill="#bae6fd"/><path d="M182,62 h20 q6,0 10,6 l22,28 h-52z" fill="#bae6fd"/>' +
      '<rect x="240" y="110" width="20" height="8" rx="3" fill="#fde047"/>' +
      '<g class="hood"><path d="M224,96 l46,6 l6,-30 z" fill="#dc2626"/></g>' +
      '<g transform="translate(232,98) scale(.28)" class="engine-mini"><rect x="0" y="0" width="120" height="40" rx="8" fill="#475569"/><rect x="10" y="-20" width="24" height="24" fill="#94a3b8" class="piston"/><rect x="46" y="-20" width="24" height="24" fill="#94a3b8" class="piston" style="animation-delay:.2s"/><rect x="82" y="-20" width="24" height="24" fill="#94a3b8" class="piston" style="animation-delay:.4s"/></g>' +
      wheel(92, 152, 24) + wheel(238, 152, 24));
  };

  // ===== Nghề nghiệp =====
  A.waiter = function () {
    var arms = '<rect x="-30" y="-70" width="10" height="34" rx="5" fill="#fff" stroke="#e5e7eb"/><circle cx="-25" cy="-35" r="5.5" fill="#f6c7a0"/>' +
      '<rect x="20" y="-92" width="10" height="26" rx="5" fill="#fff" stroke="#e5e7eb" transform="rotate(-20 25 -70)"/><circle cx="34" cy="-96" r="5.5" fill="#f6c7a0"/>';
    var bow = '<path d="M0,-74 l-10,-6 v12z M0,-74 l10,-6 v12z" fill="#111"/><circle cx="0" cy="-74" r="3" fill="#111"/><rect x="-21" y="-60" width="42" height="6" fill="#111" opacity=".9"/>';
    return svg('0 0 240 220', '<ellipse cx="110" cy="212" rx="50" ry="6" fill="#000" opacity=".1"/>' +
      person({ x: 100, y: 210, s: 1.55, shirt: '#ffffff', pants: '#111827', front: bow, arms: arms, hair: '#1f2937' }) +
      '<g class="bob"><ellipse cx="160" cy="58" rx="46" ry="7" fill="#9ca3af"/><ellipse cx="160" cy="55" rx="46" ry="6" fill="#d1d5db"/>' +
      '<path d="M128,52 a16,14 0 0 0 32,0z" fill="#f97316"/><path d="M162,52 a16,14 0 0 0 32,0z" fill="#38bdf8"/>' +
      '<g class="steam"><path d="M138,44 q-5,-8 0,-16 q5,-8 0,-16" stroke="#cbd5e1" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M176,44 q-5,-8 0,-16 q5,-8 0,-16" stroke="#cbd5e1" stroke-width="3" fill="none" stroke-linecap="round"/></g></g>');
  };
  A.dentist = function () {
    var coat = '<path d="M-21,-60 h42 v30 h-42z" fill="#fff"/><path d="M-6,-76 l6,14 l6,-14" fill="#7dd3fc"/><rect x="-21" y="-46" width="42" height="3" fill="#bae6fd"/>';
    var arms = '<rect x="-30" y="-70" width="10" height="34" rx="5" fill="#fff" stroke="#e5e7eb"/><circle cx="-25" cy="-35" r="5.5" fill="#f6c7a0"/>' +
      '<g class="wave-arm"><rect x="20" y="-70" width="10" height="30" rx="5" fill="#fff" stroke="#e5e7eb" transform="rotate(-60 25 -68)"/><circle cx="50" cy="-80" r="5.5" fill="#f6c7a0"/><rect x="52" y="-110" width="5" height="32" rx="2" fill="#94a3b8" transform="rotate(20 54 -80)"/><circle cx="62" cy="-112" r="6" fill="#e0f2fe" stroke="#94a3b8" stroke-width="2"/></g>';
    var mirror = '<circle cx="0" cy="-118" r="7" fill="#e0f2fe" stroke="#94a3b8" stroke-width="2"/><path d="M-23,-114 q23,-10 46,0" stroke="#94a3b8" stroke-width="2" fill="none"/>';
    return svg('0 0 240 220', '<ellipse cx="80" cy="212" rx="40" ry="6" fill="#000" opacity=".1"/>' +
      person({ x: 80, y: 210, s: 1.5, shirt: '#e0f2fe', pants: '#64748b', front: coat, arms: arms, top: mirror, hair: '#7c2d12', hairStyle: 'pony' }) +
      '<g transform="translate(178,118)"><g class="bob"><path d="M-30,-30 q0,-26 30,-18 q30,-8 30,18 q0,22 -8,44 q-6,14 -12,0 q-4,-14 -10,-14 q-6,0 -10,14 q-6,14 -12,0 q-8,-22 -8,-44z" fill="#fff" stroke="#cbd5e1" stroke-width="3"/>' +
      '<circle cx="-10" cy="-14" r="3.5" fill="#222"/><circle cx="10" cy="-14" r="3.5" fill="#222"/><path d="M-8,-2 q8,8 16,0" stroke="#222" stroke-width="2.5" fill="none" stroke-linecap="round"/></g></g>' +
      sparkle(212, 72, 1.1, '#facc15', 0) + sparkle(150, 70, .8, '#38bdf8', .5) + sparkle(220, 150, .7, '#facc15', 1));
  };
  A.businessman = function () {
    var front = '<path d="M-8,-76 l8,10 l8,-10" fill="#fff"/><path d="M-3,-68 h6 l2,26 l-5,6 l-5,-6z" fill="#dc2626"/>';
    var arms = '<rect x="-30" y="-70" width="10" height="34" rx="5" fill="#1e3a8a"/><circle cx="-25" cy="-35" r="5.5" fill="#f6c7a0"/><rect x="20" y="-70" width="10" height="34" rx="5" fill="#1e3a8a"/><circle cx="25" cy="-35" r="5.5" fill="#f6c7a0"/>' +
      '<g class="swing"><rect x="14" y="-34" width="34" height="26" rx="4" fill="#92400e"/><rect x="24" y="-40" width="14" height="8" rx="3" fill="none" stroke="#78350f" stroke-width="3"/><rect x="14" y="-24" width="34" height="3" fill="#78350f"/></g>';
    return svg('0 0 240 220', '<rect width="240" height="220" fill="#e0f2fe" rx="12"/>' + cloud(20, 40, .7) +
      '<g class="fly"><path d="M0,0 l40,-4 q10,0 10,4 q0,4 -10,4 l-40,-4z M18,-2 l-8,-14 h6 l14,14z M18,2 l-8,14 h6 l14,-14z M2,-1 l-6,-8 h4 l6,8z" fill="#fff" stroke="#64748b" stroke-width="1.5" transform="translate(0,40)"/></g>' +
      '<g fill="#94a3b8" opacity=".55"><rect x="150" y="80" width="26" height="110"/><rect x="180" y="60" width="30" height="130"/><rect x="212" y="100" width="24" height="90"/></g>' +
      '<rect y="190" width="240" height="30" fill="#cbd5e1"/>' +
      person({ x: 100, y: 205, s: 1.5, shirt: '#1e3a8a', pants: '#1e3a8a', front: front, arms: arms, hair: '#111827' }));
  };

  // ===== Đồ để đọc / viết =====
  A.calendar = function () {
    var c = '', n = 1;
    for (var r = 0; r < 4; r++) for (var k = 0; k < 6; k++) { var x = 54 + k * 23, y = 96 + r * 22; c += '<rect x="' + x + '" y="' + y + '" width="19" height="18" rx="3" fill="' + (n === 3 ? '#fde68a' : '#f1f5f9') + '"/><text x="' + (x + 9.5) + '" y="' + (y + 13) + '" text-anchor="middle" font-size="10" font-weight="700" fill="#334155" font-family="Nunito,sans-serif">' + n + '</text>'; n++; }
    return svg('0 0 240 200', '<rect x="40" y="40" width="160" height="150" rx="10" fill="#fff" stroke="#cbd5e1" stroke-width="3"/>' +
      '<rect x="40" y="40" width="160" height="44" rx="10" fill="#ef4444"/><rect x="40" y="70" width="160" height="14" fill="#ef4444"/>' +
      '<text x="120" y="72" text-anchor="middle" font-size="18" font-weight="800" fill="#fff" font-family="Nunito,sans-serif">DECEMBER</text>' +
      '<g fill="#64748b"><rect x="76" y="28" width="8" height="22" rx="4"/><rect x="156" y="28" width="8" height="22" rx="4"/></g>' + c +
      '<circle cx="109.5" cy="105" r="15" fill="none" stroke="#dc2626" stroke-width="3" class="pulse"/>' + sparkle(206, 44, .9, '#facc15', 0));
  };
  A.diary = function () {
    return svg('0 0 240 200', '<ellipse cx="120" cy="186" rx="96" ry="7" fill="#000" opacity=".1"/>' +
      '<path d="M20,50 q50,-14 100,4 v126 q-50,-16 -100,-4z" fill="#fdf4ff" stroke="#c084fc" stroke-width="3"/>' +
      '<path d="M220,50 q-50,-14 -100,4 v126 q50,-16 100,-4z" fill="#fdf4ff" stroke="#c084fc" stroke-width="3"/>' +
      '<text x="70" y="78" text-anchor="middle" font-size="12" font-weight="800" fill="#7c3aed" font-family="Nunito,sans-serif">Dear Diary,</text>' +
      '<g stroke="#a78bfa" stroke-width="2.5" stroke-linecap="round" fill="none"><path class="write" d="M34,96 q8,-6 16,0 t16,0 t16,0 t16,0"/><path class="write d2" d="M34,116 q8,-6 16,0 t16,0 t16,0 t16,0"/><path class="write d3" d="M34,136 q8,-6 16,0 t16,0 t16,0"/></g>' +
      '<path d="M170,92 c-10,-14 -30,-4 -20,12 l20,18 l20,-18 c10,-16 -10,-26 -20,-12z" fill="#f472b6" class="pulse"/>' +
      '<g class="pencil"><g transform="translate(150,124) rotate(35)"><rect x="0" y="-5" width="60" height="10" fill="#facc15"/><rect x="52" y="-5" width="10" height="10" fill="#f472b6"/><path d="M0,-5 l-12,5 l12,5z" fill="#fde68a"/><path d="M-8,-2 l-4,2 l4,2z" fill="#222"/></g></g>');
  };
  A.dictionary = function () {
    return svg('0 0 240 200', '<ellipse cx="110" cy="186" rx="80" ry="7" fill="#000" opacity=".1"/>' +
      '<rect x="46" y="30" width="120" height="150" rx="8" fill="#1d4ed8"/><rect x="56" y="30" width="110" height="150" rx="6" fill="#2563eb"/>' +
      '<rect x="160" y="36" width="12" height="140" fill="#f8fafc"/><g stroke="#cbd5e1"><line x1="162" y1="50" x2="170" y2="50"/><line x1="162" y1="80" x2="170" y2="80"/><line x1="162" y1="110" x2="170" y2="110"/><line x1="162" y1="140" x2="170" y2="140"/></g>' +
      '<rect x="70" y="56" width="82" height="34" rx="6" fill="#facc15"/><text x="111" y="80" text-anchor="middle" font-size="20" font-weight="800" fill="#1e3a8a" font-family="Nunito,sans-serif">A–Z</text>' +
      '<text x="111" y="118" text-anchor="middle" font-size="13" font-weight="800" fill="#fff" font-family="Nunito,sans-serif">DICTIONARY</text>' +
      '<g class="search"><circle cx="186" cy="120" r="24" fill="#e0f2fe" fill-opacity=".6" stroke="#475569" stroke-width="6"/><rect x="200" y="138" width="10" height="34" rx="5" fill="#92400e" transform="rotate(-40 205 140)"/>' +
      '<text x="186" y="126" text-anchor="middle" font-size="16" font-weight="800" fill="#1e3a8a" font-family="Nunito,sans-serif">abc</text></g>');
  };
  A.postcard = function () {
    return svg('0 0 240 200', '<g class="float"><g transform="rotate(-6 120 100)"><rect x="24" y="44" width="192" height="122" rx="6" fill="#fff" stroke="#cbd5e1" stroke-width="3"/>' +
      '<rect x="32" y="52" width="90" height="106" rx="4" fill="#7dd3fc"/><rect x="32" y="120" width="90" height="38" fill="#38bdf8"/><rect x="32" y="138" width="90" height="20" fill="#fde68a"/>' +
      '<circle cx="100" cy="74" r="10" fill="#fde047"/><path d="M32,124 q11,-6 22,0 t22,0 t22,0 t24,0" stroke="#fff" stroke-width="2.5" fill="none"/>' +
      '<g transform="translate(56,138)"><rect x="-2" y="-34" width="4" height="34" fill="#92400e"/><path d="M0,-34 q-16,-4 -22,6 M0,-34 q16,-6 22,4 M0,-34 q-6,-12 -14,-14 M0,-34 q8,-12 16,-12" stroke="#16a34a" stroke-width="4" fill="none" stroke-linecap="round"/></g>' +
      '<line x1="128" y1="52" x2="128" y2="158" stroke="#e2e8f0" stroke-width="2"/>' +
      '<rect x="176" y="54" width="32" height="38" fill="#fecaca" stroke="#ef4444" stroke-width="2" stroke-dasharray="3 2"/><path d="M184,84 l8,-18 l8,18z" fill="#ef4444"/>' +
      '<g stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round"><line x1="138" y1="110" x2="206" y2="110"/><line x1="138" y1="126" x2="206" y2="126"/><line x1="138" y1="142" x2="190" y2="142"/></g>' +
      '<text x="138" y="102" font-size="10" font-weight="700" fill="#475569" font-family="Nunito,sans-serif">To Grandma</text></g></g>' +
      sparkle(30, 30, .8, '#facc15', 0) + sparkle(214, 178, .8, '#f472b6', .6));
  };

  // ===== Linh vật & nhân vật =====
  A.dino = function (o) {
    o = o || {};
    var c = o.color || '#22c55e', d = o.dark || '#15803d';
    return svg('0 0 220 220', '<ellipse cx="110" cy="206" rx="70" ry="8" fill="#000" opacity=".12"/><g class="hop">' +
      '<path d="M60,150 q-40,10 -56,-14 q24,10 52,-8z" fill="' + c + '"/>' +
      '<g fill="#facc15"><path d="M76,96 l10,-20 l10,18z"/><path d="M96,86 l12,-22 l10,20z"/><path d="M60,112 l6,-20 l12,14z"/></g>' +
      '<ellipse cx="100" cy="140" rx="52" ry="50" fill="' + c + '"/><ellipse cx="108" cy="152" rx="30" ry="32" fill="#bbf7d0"/>' +
      '<rect x="72" y="176" width="20" height="26" rx="9" fill="' + d + '"/><rect x="112" y="176" width="20" height="26" rx="9" fill="' + d + '"/>' +
      '<circle cx="148" cy="88" r="40" fill="' + c + '"/><ellipse cx="170" cy="100" rx="24" ry="18" fill="' + c + '"/>' +
      '<circle cx="182" cy="96" r="2.5" fill="' + d + '"/><path d="M150,108 q14,12 30,2" stroke="' + d + '" stroke-width="3.5" fill="none" stroke-linecap="round"/>' +
      '<g class="blink"><circle cx="152" cy="78" r="11" fill="#fff"/><circle cx="155" cy="78" r="6" fill="#1f2937"/><circle cx="157" cy="76" r="2" fill="#fff"/></g>' +
      '<circle cx="138" cy="100" r="6" fill="#f9a8d4" opacity=".7"/>' +
      '<g class="wave-arm"><path d="M126,134 q18,6 28,-6" stroke="' + d + '" stroke-width="10" fill="none" stroke-linecap="round"/></g>' +
      (o.hat ? '<path d="M128,54 l24,-34 l20,36z" fill="#f472b6"/><circle cx="152" cy="20" r="6" fill="#facc15"/>' : '') + '</g>');
  };
  A.anna = function () { return svg('12 34 96 96', person({ x: 60, y: 200, s: 1.2, shirt: '#ec4899', pants: '#ec4899', hairStyle: 'pony', hair: '#92400e' }), 'crop'); };
  A.boy = function () { return svg('12 34 96 96', person({ x: 60, y: 200, s: 1.2, shirt: '#0ea5e9', pants: '#0ea5e9', hair: '#111827' }), 'crop'); };
  A.trophy = function () {
    return svg('0 0 220 220', '<g class="hop"><path d="M60,40 h100 v30 q0,50 -50,60 q-50,-10 -50,-60z" fill="#facc15" stroke="#ca8a04" stroke-width="4"/>' +
      '<path d="M60,56 q-34,0 -26,30 q6,20 30,24" stroke="#ca8a04" stroke-width="8" fill="none"/><path d="M160,56 q34,0 26,30 q-6,20 -30,24" stroke="#ca8a04" stroke-width="8" fill="none"/>' +
      '<rect x="98" y="128" width="24" height="30" fill="#ca8a04"/><rect x="70" y="156" width="80" height="22" rx="6" fill="#a16207"/>' +
      '<path d="M110,62 l7,14 l15,2 l-11,10 l3,15 l-14,-7 l-14,7 l3,-15 l-11,-10 l15,-2z" fill="#fff"/></g>' +
      sparkle(36, 30, 1.2, '#38bdf8', 0) + sparkle(190, 40, 1, '#f472b6', .4) + sparkle(190, 150, .9, '#22c55e', .8) + sparkle(30, 150, .9, '#facc15', 1.2));
  };

  // ===== Truyện tranh Part 7: ở bãi biển =====
  var beachBg = '<rect width="240" height="180" fill="#bae6fd"/><rect y="96" width="240" height="30" fill="#38bdf8"/><path d="M0,98 q15,-6 30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0" stroke="#fff" stroke-width="2" fill="none" class="dash"/><rect y="122" width="240" height="58" fill="#fde68a"/>';
  var castle = function (x, y, broken) {
    return broken ? '<g transform="translate(' + x + ',' + y + ')"><path d="M-26,0 q4,-14 14,-12 q6,-10 14,-4 q10,-6 14,4 q10,0 10,12z" fill="#d97706"/><rect x="2" y="-28" width="3" height="16" fill="#92400e" transform="rotate(30 3 -12)"/></g>'
      : '<g transform="translate(' + x + ',' + y + ')"><rect x="-26" y="-22" width="52" height="22" fill="#f59e0b"/><rect x="-12" y="-42" width="24" height="22" fill="#f59e0b"/><g fill="#f59e0b"><rect x="-26" y="-28" width="8" height="6"/><rect x="-9" y="-28" width="8" height="6"/><rect x="9" y="-28" width="8" height="6"/><rect x="18" y="-28" width="8" height="6"/><rect x="-12" y="-48" width="7" height="6"/><rect x="5" y="-48" width="7" height="6"/></g><rect x="-5" y="-12" width="10" height="12" rx="5" fill="#92400e"/><rect x="-1" y="-64" width="2" height="18" fill="#78350f"/><path d="M1,-64 l14,5 l-14,5z" fill="#ef4444" class="flag"/></g>';
  };
  A.beach1 = function () {
    return svg('0 0 240 180', beachBg + '<circle cx="204" cy="30" r="16" fill="#fde047" class="pulse"/>' + cloud(30, 28, .6) +
      '<g class="walk">' + person({ x: 92, y: 170, s: .95, shirt: '#16a34a', pants: '#1e3a8a', hair: '#111827' }) + person({ x: 134, y: 170, s: .7, shirt: '#f97316', pants: '#0ea5e9', hair: '#111827' }) +
      '<rect x="108" y="128" width="16" height="5" rx="2" fill="#f6c7a0"/></g>');
  };
  A.beach2 = function () {
    var book = '<g transform="translate(0,-56)"><path d="M-22,-8 l22,4 l22,-4 v22 l-22,4 l-22,-4z" fill="#a855f7"/><path d="M0,-4 v22" stroke="#fff" stroke-width="2"/></g>';
    var armsDad = '<rect x="-24" y="-70" width="10" height="20" rx="5" fill="#16a34a"/><rect x="14" y="-70" width="10" height="20" rx="5" fill="#16a34a"/>';
    return svg('0 0 240 180', beachBg + '<circle cx="204" cy="30" r="16" fill="#fde047"/>' +
      '<rect x="20" y="150" width="70" height="20" rx="4" fill="#f472b6" transform="skewX(-20)"/>' +
      person({ x: 64, y: 170, s: .95, shirt: '#16a34a', pants: '#1e3a8a', hair: '#111827', arms: armsDad, front: book }) +
      castle(186, 166) + '<g class="dig">' + person({ x: 146, y: 170, s: .7, shirt: '#f97316', pants: '#0ea5e9', hair: '#111827' }) + '</g>' +
      '<path d="M218,150 l12,0 l-3,18 h-6z" fill="#3b82f6"/>');
  };
  A.beach3 = function () {
    return svg('0 0 240 180', beachBg + '<circle cx="204" cy="30" r="16" fill="#fde047"/>' + castle(160, 168, true) +
      '<g class="wave-in"><path d="M240,180 V80 q-40,-30 -70,10 q-10,16 6,22 q-16,6 -22,20 q-10,20 -20,48z" fill="#0ea5e9"/><path d="M176,96 q-10,16 6,18 M200,78 q-20,4 -24,16" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><g fill="#fff"><circle cx="152" cy="140" r="4"/><circle cx="146" cy="128" r="3"/><circle cx="160" cy="118" r="3"/></g></g>' +
      '<g class="laugh">' + person({ x: 74, y: 170, s: .7, shirt: '#f97316', pants: '#0ea5e9', hair: '#111827', mouth: 'open',
        arms: '<rect x="-34" y="-96" width="10" height="30" rx="5" fill="#f97316" transform="rotate(-30 -29 -70)"/><rect x="24" y="-96" width="10" height="30" rx="5" fill="#f97316" transform="rotate(30 29 -70)"/>' }) + '</g>' +
      '<text x="40" y="70" font-size="16" font-weight="800" fill="#f97316" font-family="Nunito,sans-serif" class="bob">Ha ha!</text>');
  };

  // ===== Truyện tranh "Your turn": dã ngoại trong công viên =====
  var parkBg = '<rect width="240" height="180" fill="#bae6fd"/><rect y="110" width="240" height="70" fill="#86efac"/><g fill="#16a34a"><circle cx="24" cy="92" r="22"/><circle cx="220" cy="96" r="18"/></g><g fill="#92400e"><rect x="21" y="108" width="6" height="14"/><rect x="217" y="108" width="6" height="12"/></g>';
  var dog = function (x, y, s, extra) {
    return '<g transform="translate(' + x + ',' + y + ') scale(' + (s || 1) + ')"><ellipse cx="0" cy="-16" rx="22" ry="12" fill="#b45309"/><circle cx="22" cy="-28" r="11" fill="#b45309"/><ellipse cx="20" cy="-36" rx="5" ry="9" fill="#78350f" transform="rotate(-20 20 -36)"/><circle cx="26" cy="-30" r="2" fill="#111"/><circle cx="33" cy="-26" r="2.5" fill="#111"/>' +
      '<g fill="#b45309"><rect x="-16" y="-8" width="6" height="12" rx="3"/><rect x="10" y="-8" width="6" height="12" rx="3"/></g><path d="M-22,-18 q-10,-10 -6,-18" stroke="#b45309" stroke-width="5" fill="none" stroke-linecap="round" class="wag"/>' + (extra || '') + '</g>';
  };
  var sandwich = function (x, y) { return '<g transform="translate(' + x + ',' + y + ')"><path d="M-8,4 l8,-12 l8,12z" fill="#fde68a"/><path d="M-8,4 h16 v2 h-16z" fill="#22c55e"/></g>'; };
  A.park1 = function () {
    var arms = '<rect x="20" y="-70" width="10" height="30" rx="5" fill="#a855f7"/><circle cx="25" cy="-38" r="5.5" fill="#f6c7a0"/><rect x="-30" y="-70" width="10" height="34" rx="5" fill="#a855f7"/><circle cx="-25" cy="-35" r="5.5" fill="#f6c7a0"/>';
    return svg('0 0 240 180', parkBg + '<circle cx="200" cy="30" r="15" fill="#fde047" class="pulse"/>' + cloud(40, 30, .6) +
      '<g class="walk">' + person({ x: 92, y: 172, s: .95, shirt: '#a855f7', pants: '#334155', hairStyle: 'pony', hair: '#7c2d12', arms: arms }) +
      person({ x: 140, y: 172, s: .7, shirt: '#ec4899', pants: '#f472b6', hairStyle: 'pony', hair: '#7c2d12' }) +
      '<g transform="translate(116,138)"><path d="M-14,0 h28 l-4,18 h-20z" fill="#d97706"/><path d="M-10,0 q10,-16 20,0" stroke="#92400e" stroke-width="3" fill="none"/></g></g>');
  };
  A.park2 = function () {
    return svg('0 0 240 180', parkBg + '<circle cx="200" cy="30" r="15" fill="#fde047"/>' +
      '<g transform="translate(40,150)"><path d="M0,0 h130 l20,26 h-170z" fill="#fca5a5"/><path d="M10,0 v26 M40,0 v26 M70,0 v26 M100,0 v26 M130,0 l12,26" stroke="#fff" stroke-width="4"/></g>' +
      person({ x: 70, y: 168, s: .9, shirt: '#a855f7', pants: '#334155', hairStyle: 'pony', hair: '#7c2d12' }) + sandwich(94, 128) +
      person({ x: 130, y: 168, s: .7, shirt: '#ec4899', pants: '#f472b6', hairStyle: 'pony', hair: '#7c2d12', mouth: 'o' }) + sandwich(150, 134) +
      '<g class="bob">' + dog(204, 166, .9) + '</g><text x="196" y="112" font-size="16" font-weight="800" fill="#b45309" font-family="Nunito,sans-serif">?</text>');
  };
  A.park3 = function () {
    return svg('0 0 240 180', parkBg + '<circle cx="200" cy="30" r="15" fill="#fde047"/>' +
      '<g class="run">' + dog(190, 166, .9, sandwich(36, -24)) + '</g>' +
      '<g class="laugh">' + person({ x: 60, y: 170, s: .9, shirt: '#a855f7', pants: '#334155', hairStyle: 'pony', hair: '#7c2d12', mouth: 'open' }) +
      person({ x: 110, y: 170, s: .7, shirt: '#ec4899', pants: '#f472b6', hairStyle: 'pony', hair: '#7c2d12', mouth: 'open' }) + '</g>' +
      '<text x="70" y="60" font-size="16" font-weight="800" fill="#a855f7" font-family="Nunito,sans-serif" class="bob">Ha ha!</text>');
  };

  // Ngôi sao / hành tinh trang trí cho slide tiêu đề
  A.space = function () {
    var s = ''; for (var i = 0; i < 26; i++) s += sparkle((i * 97) % 1600, (i * 53) % 900, .6 + (i % 4) * .25, ['#facc15', '#fff', '#7dd3fc', '#f9a8d4'][i % 4], (i % 7) * .3);
    return svg('0 0 1600 900', s + '<g class="drift"><circle cx="1400" cy="170" r="70" fill="#f472b6"/><ellipse cx="1400" cy="170" rx="120" ry="22" fill="none" stroke="#fde68a" stroke-width="10" transform="rotate(-18 1400 170)"/></g><circle cx="1480" cy="780" r="46" fill="#38bdf8" class="drift"/>');
  };

  window.ART = A;
})();
