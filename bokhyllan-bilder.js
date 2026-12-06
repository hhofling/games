/* Bokhyllan: egna bilder som SVG. ritaBild({bg, saker}) ger en hel bild (400 x 240).
   Varje sak ritas runt (0,0) = mitten av nederkanten och flyttas/skalas sedan. */
(function () {
var K = '#12324a'; // konturfärg
var S = ' stroke="' + K + '" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"';
function f(c) { return ' fill="' + c + '"' + S; }
function ogon(x1, x2, y, r) { r = r || 2.6; return '<circle cx="' + x1 + '" cy="' + y + '" r="' + r + '" fill="' + K + '"/><circle cx="' + x2 + '" cy="' + y + '" r="' + r + '" fill="' + K + '"/>'; }
function gran(x, y, s, sno) {
  var g = '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')"><rect x="-4" y="-14" width="8" height="14" fill="#6b4a2b"/>';
  var lager = [[-28, 0, -38], [-22, -26, -60], [-16, -50, -82]];
  for (var i = 0; i < 3; i++) {
    var l = lager[i];
    g += '<path d="M' + l[0] + ',' + (l[1] - 8) + ' L0,' + l[2] + ' L' + (-l[0]) + ',' + (l[1] - 8) + 'Z" fill="#2f7d4f"/>';
    if (sno) g += '<path d="M' + (l[0] * 0.55) + ',' + (l[2] + (l[1] - 8 - l[2]) * 0.55) + ' L0,' + l[2] + ' L' + (-l[0] * 0.55) + ',' + (l[2] + (l[1] - 8 - l[2]) * 0.55) + ' Q0,' + (l[2] + 18) + ' ' + (l[0] * 0.55) + ',' + (l[2] + (l[1] - 8 - l[2]) * 0.55) + 'Z" fill="#fff"/>';
  }
  return g + '</g>';
}
function lovtrad(x, y, s, c) {
  return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')"><rect x="-5" y="-40" width="10" height="40" fill="#7a5532"/><circle cx="0" cy="-58" r="26" fill="' + (c || '#4caf50') + '"/><circle cx="-18" cy="-44" r="16" fill="' + (c || '#4caf50') + '"/><circle cx="18" cy="-46" r="17" fill="' + (c || '#4caf50') + '"/></g>';
}
var nr = 0;
function himmel(a, b) {
  var id = 'bh' + (++nr);
  return '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient></defs><rect width="400" height="240" fill="url(#' + id + ')"/>';
}
function vagor(y, c) {
  var p = '';
  for (var x = 10; x < 400; x += 46) p += '<path d="M' + x + ',' + y + ' q8,-6 16,0 t16,0" fill="none" stroke="' + c + '" stroke-width="2.5" stroke-linecap="round"/>';
  return p;
}
function moln(x, y, s, c) {
  return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')" fill="' + (c || '#fff') + '"><ellipse cx="0" cy="0" rx="30" ry="12"/><circle cx="-12" cy="-8" r="12"/><circle cx="8" cy="-12" r="15"/></g>';
}

var BG = {
  vinter: function () {
    return himmel('#c9e2f5', '#f1f8ff') +
      gran(40, 190, 1, 1) + gran(345, 185, 1.2, 1) + gran(300, 190, 0.8, 1) + gran(385, 195, 0.7, 1) +
      '<path d="M0,185 Q100,172 200,186 T400,182 V240 H0Z" fill="#fff"/><path d="M0,215 Q120,205 240,218 T400,214" fill="none" stroke="#d3e6f5" stroke-width="5"/>';
  },
  vinterkulle: function () {
    return himmel('#c9e2f5', '#f1f8ff') + gran(30, 185, 0.9, 1) + gran(385, 120, 0.8, 1) +
      '<path d="M150,190 Q230,95 400,115 V240 H150Z" fill="#f4f9ff" stroke="#c7ddef" stroke-width="3"/>' +
      '<path d="M0,188 Q120,178 220,196 T400,200 V240 H0Z" fill="#fff"/>';
  },
  verkstad: function () {
    var s = '<rect width="400" height="240" fill="#f1e1c2"/><rect y="200" width="400" height="40" fill="#b98c5a"/>' +
      '<rect x="150" y="22" width="100" height="70" rx="4"' + f('#bfe3ff') + '/><path d="M200,22 V92 M150,57 H250" stroke="' + K + '" stroke-width="2.5"/>' +
      '<rect x="10" y="40" width="110" height="8"' + f('#8a5a2b') + '/><rect x="280" y="50" width="110" height="8"' + f('#8a5a2b') + '/>' +
      '<circle cx="35" cy="30" r="10"' + f('#c9ced3') + '/><circle cx="35" cy="30" r="4" fill="#f1e1c2"/>' +
      '<rect x="60" y="18" width="22" height="22" rx="3"' + f('#ff7a3d') + '/><rect x="95" y="24" width="16" height="16"' + f('#ffc21a') + '/>' +
      '<path d="M300,48 l10,-22 l10,22Z"' + f('#9fb4c4') + '/><rect x="335" y="30" width="40" height="18" rx="3"' + f('#5aa9e6') + '/>' +
      '<rect x="125" y="196" width="150" height="10"' + f('#8a5a2b') + '/>';
    return s;
  },
  stad: function () {
    var s = himmel('#a9d8ff', '#e3f3ff');
    var hus = [[0, 70, 90, '#f6c177'], [70, 110, 60, '#9ad0c2'], [140, 60, 100, '#f28c8c'], [205, 90, 70, '#c3b1e1'], [295, 105, 85, '#ffd36e'], [330, 80, 70, '#8fc1e3']];
    for (var i = 0; i < hus.length; i++) {
      var h = hus[i];
      s += '<rect x="' + h[0] + '" y="' + h[1] + '" width="' + h[2] + '" height="' + (200 - h[1]) + '"' + f(h[3]) + '/>';
      for (var yy = h[1] + 14; yy < 185; yy += 28) for (var xx = h[0] + 10; xx < h[0] + h[2] - 14; xx += 22)
        s += '<rect x="' + xx + '" y="' + yy + '" width="12" height="14" fill="#fffbe6" stroke="' + K + '" stroke-width="1.5"/>';
    }
    return s + '<rect y="196" width="400" height="44" fill="#b9c3cc"/><path d="M0,218 H400" stroke="#fff" stroke-width="3" stroke-dasharray="18 14"/>';
  },
  park: function () {
    return himmel('#a9d8ff', '#e3f3ff') + lovtrad(40, 150, 1) + lovtrad(370, 145, 1.1, '#3f9b57') +
      '<path d="M0,140 Q200,128 400,142 V240 H0Z" fill="#8fd16a"/>' +
      '<ellipse cx="110" cy="172" rx="95" ry="26"' + f('#5fb4f0') + '/>' + '<path d="M20,165 v-20 M28,168 v-26 M190,168 v-22 M198,166 v-16" stroke="#3a7d2c" stroke-width="3"/>';
  },
  strand: function () {
    return himmel('#9fd6f5', '#e7f6ff') + '<circle cx="345" cy="45" r="22" fill="#ffd84d"/>' +
      '<rect y="110" width="400" height="70" fill="#3f9fd8"/>' + vagor(130, '#cdeeff') + vagor(155, '#cdeeff') +
      '<path d="M0,170 Q100,160 200,172 T400,168 V240 H0Z" fill="#f3dca2"/><path d="M0,172 Q100,162 200,174 T400,170" fill="none" stroke="#fff" stroke-width="4"/>';
  },
  hav: function () {
    return himmel('#9fd6f5', '#e7f6ff') + moln(70, 50, 1) + '<rect y="100" width="400" height="140" fill="#2f8fcf"/>' +
      '<path d="M300,102 Q330,82 360,102Z" fill="#8c8f8a"/>' + vagor(125, '#bfe6ff') + vagor(160, '#bfe6ff') + vagor(205, '#bfe6ff');
  },
  on: function () {
    return himmel('#9fd6f5', '#e7f6ff') + moln(330, 40, 0.9) + '<rect y="120" width="400" height="120" fill="#2f8fcf"/>' + vagor(200, '#bfe6ff') + vagor(226, '#bfe6ff') +
      '<path d="M40,170 Q90,120 160,112 Q230,95 300,118 Q350,130 370,172Z"' + f('#9a9d96') + '/>' +
      '<path d="M90,150 q10,-12 20,0Z M290,140 q12,-14 24,0Z M150,128 q8,-10 16,0Z" fill="#4e7a43"/>' +
      '<path d="M40,170 Q200,185 370,172" fill="none" stroke="#bfe6ff" stroke-width="4"/>';
  },
  stuga: function () {
    var s = '<rect width="400" height="240" fill="#e7b98a"/>';
    for (var y = 20; y < 200; y += 24) s += '<path d="M0,' + y + ' H400" stroke="#c99868" stroke-width="2"/>';
    return s + '<rect x="40" y="35" width="120" height="80" rx="4"' + f('#9fd6f5') + '/><rect x="42" y="85" width="116" height="28" fill="#3f9fd8"/><path d="M100,35 V115 M40,75 H160" stroke="' + K + '" stroke-width="2.5"/>' +
      '<rect y="205" width="400" height="35" fill="#a8744a"/><rect x="180" y="175" width="120" height="10"' + f('#8a5a2b') + '/><path d="M195,185 v28 M285,185 v28" stroke="' + K + '" stroke-width="4"/>' +
      '<rect x="300" y="30" width="60" height="44" rx="3"' + f('#fff7e0') + '/><circle cx="318" cy="48" r="7" fill="#ffc21a"/><path d="M304,70 l18,-14 l12,10 l10,-6 l12,10Z" fill="#4e7a43"/>';
  },
  sjo: function () {
    var s = himmel('#9fd6f5', '#eaf7ff');
    for (var x = -10; x < 420; x += 26) s += gran(x, 140, 0.55 + ((x * 7) % 5) / 20, 0);
    return s + '<rect y="136" width="400" height="104" fill="#3f9fd8"/>' + vagor(170, '#cdeeff') + vagor(210, '#cdeeff') +
      '<path d="M0,240 V215 Q60,205 120,240Z" fill="#8fd16a"/>';
  },
  himmel: function () {
    return himmel('#7fbff0', '#d7efff') + moln(60, 60, 0.8) + moln(330, 200, 1.1) + moln(110, 215, 0.7) +
      '<path d="M300,80 q6,-6 12,0 q6,-6 12,0" fill="none" stroke="' + K + '" stroke-width="2"/>';
  },
  falt: function () {
    var s = himmel('#aebccb', '#e4ebf1') + '<path d="M0,150 Q200,140 400,152 V240 H0Z" fill="#9b6b43"/>';
    for (var y = 165; y < 240; y += 16) s += '<path d="M0,' + y + ' Q200,' + (y - 8) + ' 400,' + (y + 2) + '" stroke="#7a5232" stroke-width="3" fill="none"/>';
    return s + '<rect x="330" y="112" width="40" height="34"' + f('#d9534f') + '/><path d="M326,114 l24,-20 l24,20Z"' + f('#8a2f2a') + '/>';
  },
  kust: function () {
    return himmel('#9fd6f5', '#eaf7ff') + '<path d="M0,120 Q120,110 200,125 V240 H0Z" fill="#8fd16a"/>' + lovtrad(40, 130, 0.8) +
      '<path d="M0,160 Q80,150 120,175 T210,210 L210,240 H150 Q120,205 70,190 T0,180Z" fill="#5fb4f0"/>' +
      '<path d="M180,240 Q190,150 230,118 H400 V240Z" fill="#2f8fcf"/>' + vagor(150, '#bfe6ff') + vagor(185, '#bfe6ff') + vagor(222, '#bfe6ff');
  }
};

function person(o) {
  // o: hud, har, troja, byxor, stil ('kort','hast','flator','lockar','gra','knut'), barn, skagg, glas, hatt, forkl
  var h = o.liten ? 0.62 : o.barn ? 0.8 : 1;
  var s = '<g transform="scale(' + h + ')">';
  if (o.kappa) s += '<path d="M-16,-78 Q-50,-58 -54,-8 Q-40,-14 -30,-6 L-18,-60Z M16,-78 Q50,-58 54,-8 Q40,-14 30,-6 L18,-60Z"' + f(o.kappa) + '/>';
  s += '<rect x="-12" y="-38" width="10" height="38" rx="3"' + f(o.byxor) + '/><rect x="2" y="-38" width="10" height="38" rx="3"' + f(o.byxor) + '/>';
  if (o.klanning) s += '<path d="M-14,-70 L-28,-14 Q0,-6 28,-14 L14,-70Z"' + f(o.klanning) + '/>';
  s += '<path d="M-20,-36 Q-22,-80 0,-80 Q22,-80 20,-36Z"' + f(o.troja) + '/>';
  if (o.tryck) s += '<text x="0" y="-48"' + (o.spegel ? ' transform="scale(-1,1)"' : '') + ' text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="16" fill="#fff">' + o.tryck + '</text>';
  if (o.forkl) s += '<path d="M-12,-34 V-66 H12 V-34Z"' + f('#fff') + '/>';
  s += '<path d="M-20,-72 L-28,-44 M20,-72 L28,-44" stroke="' + o.troja + '" stroke-width="9" stroke-linecap="round"/><circle cx="-28" cy="-43" r="5"' + f(o.hud) + '/><circle cx="28" cy="-43" r="5"' + f(o.hud) + '/>';
  var st = o.stil;
  if (st === 'hast') s += '<path d="M14,-104 Q34,-100 28,-76" stroke="' + o.har + '" stroke-width="9" fill="none" stroke-linecap="round"/>';
  if (st === 'flator') s += '<path d="M-15,-96 Q-22,-80 -18,-66 M15,-96 Q22,-80 18,-66" stroke="' + o.har + '" stroke-width="7" fill="none" stroke-linecap="round"/>';
  if (st === 'knut') s += '<circle cx="0" cy="-118" r="9"' + f(o.har) + '/>';
  s += '<circle cx="0" cy="-96" r="17"' + f(o.hud) + '/>';
  if (st === 'lockar') s += '<path d="M-17,-98 q-2,-14 8,-16 q4,-8 12,-2 q8,-6 12,4 q8,4 2,14 q-6,-8 -14,-6 q-10,-4 -20,6Z" fill="' + o.har + '"/>';
  else if (st === 'gra') s += '<path d="M-17,-94 Q-18,-114 0,-114 Q18,-114 17,-94 Q12,-106 0,-104 Q-12,-106 -17,-94Z" fill="' + o.har + '"/>';
  else s += '<path d="M-17,-94 Q-18,-115 0,-115 Q18,-115 17,-94 Q8,-106 -4,-104 Q-12,-104 -17,-94Z" fill="' + o.har + '"/>';
  if (o.skagg) s += '<path d="M-14,-92 Q0,-70 14,-92 Q8,-84 0,-86 Q-8,-84 -14,-92Z" fill="' + o.har + '"/>';
  s += ogon(-6, 6, -97, 2.3);
  if (o.glas) s += '<circle cx="-6" cy="-97" r="5.5" fill="none" stroke="' + K + '" stroke-width="1.8"/><circle cx="6" cy="-97" r="5.5" fill="none" stroke="' + K + '" stroke-width="1.8"/><path d="M-0.5,-97 h1" stroke="' + K + '" stroke-width="1.8"/>';
  if (!o.skagg) s += '<path d="M-5,-88 Q0,-84 5,-88" fill="none" stroke="' + K + '" stroke-width="2" stroke-linecap="round"/>';
  if (o.hatt) s += '<path d="M-15,-110 Q-20,-132 -6,-128 Q0,-140 8,-128 Q22,-132 15,-110Z"' + f(o.hatt === 1 ? '#fff' : o.hatt) + '/>';
  if (o.mask) s += '<path d="M-17,-101 Q0,-106 17,-101 L17,-93 Q0,-97 -17,-93Z" fill="' + o.mask + '"/><circle cx="-6" cy="-97" r="2.8" fill="#fff"/><circle cx="6" cy="-97" r="2.8" fill="#fff"/>' + ogon(-6, 6, -97, 1.8);
  if (o.krona) s += '<path d="M-13,-110 L-13,-124 L-6,-116 L0,-128 L6,-116 L13,-124 L13,-110Z"' + f(o.krona) + '/>';
  if (o.hjalm) s += '<circle cx="0" cy="-96" r="24" fill="rgba(200,230,255,.35)" stroke="' + K + '" stroke-width="2.5"/><path d="M-12,-110 q6,-6 14,-6" stroke="#fff" stroke-width="3" fill="none"/>';
  if (o.boll) s += '<g transform="translate(22,-8)"><circle r="9" fill="#fff" stroke="' + K + '" stroke-width="2"/><path d="M0,-4 l4,3 l-1.5,4.5 h-5 l-1.5,-4.5Z" fill="' + K + '"/></g>';
  return s + '</g>';
}

var SAK = {
  rav: function () {
    return '<path d="M14,-8 C46,-6 56,-36 34,-50 C42,-34 34,-20 16,-22Z"' + f('#f07a2a') + '/><path d="M34,-50 C40,-44 42,-38 40,-32 C36,-38 32,-44 34,-50Z" fill="#fff"/>' +
      '<rect x="-12" y="-10" width="8" height="10" rx="3"' + f('#3a2a20') + '/><rect x="4" y="-10" width="8" height="10" rx="3"' + f('#3a2a20') + '/>' +
      '<ellipse cx="0" cy="-26" rx="19" ry="22"' + f('#f07a2a') + '/><ellipse cx="0" cy="-20" rx="9" ry="13" fill="#fff"/>' +
      '<path d="M-17,-52 L-15,-74 L-4,-60 L4,-60 L15,-74 L17,-52 Q16,-40 0,-34 Q-16,-40 -17,-52Z"' + f('#f07a2a') + '/>' +
      '<path d="M-11,-46 Q0,-41 11,-46 Q7,-36 0,-34 Q-7,-36 -11,-46Z" fill="#fff"/><circle cx="0" cy="-36" r="3" fill="' + K + '"/>' + ogon(-7, 7, -52);
  },
  ekorre: function () {
    return '<path d="M10,-6 C40,-4 44,-50 26,-62 C14,-70 6,-56 16,-50 C28,-44 24,-22 8,-16Z"' + f('#c4561f') + '/>' +
      '<ellipse cx="-2" cy="-18" rx="12" ry="17"' + f('#d9692c') + '/><ellipse cx="-4" cy="-14" rx="6" ry="9" fill="#fbe3c9"/>' +
      '<circle cx="-6" cy="-40" r="11"' + f('#d9692c') + '/><path d="M-12,-48 l-2,-10 l6,6Z M-2,-50 l2,-10 l4,8Z"' + f('#d9692c') + '/>' +
      '<circle cx="-9" cy="-42" r="2.3" fill="' + K + '"/><circle cx="-16" cy="-37" r="2" fill="' + K + '"/>';
  },
  igelkott: function () {
    var s = '<path d="M-26,0 Q-30,-34 4,-36 Q32,-34 30,0Z"' + f('#7a5532') + '/>';
    for (var i = 0; i < 8; i++) { var a = Math.PI * (0.15 + i * 0.1); s += '<path d="M' + (2 + Math.cos(a) * 24) + ',' + (-Math.sin(a) * 26) + ' l' + (Math.cos(a) * 9) + ',' + (-Math.sin(a) * 9) + '" stroke="' + K + '" stroke-width="2.5"/>'; }
    return s + '<path d="M-24,-2 Q-40,-8 -42,-12 Q-38,-20 -22,-18Z"' + f('#e7c9a0') + '/><circle cx="-42" cy="-12" r="2.6" fill="' + K + '"/><path d="M-32,-15 q3,-2 5,0" stroke="' + K + '" stroke-width="2" fill="none"/>';
  },
  hare: function (v) {
    var c = v === 'brun' ? '#b08a62' : '#fff';
    return '<ellipse cx="4" cy="-20" rx="24" ry="19"' + f(c) + '/><circle cx="26" cy="-24" r="7"' + f('#fff') + '/>' +
      '<circle cx="-16" cy="-38" r="13"' + f(c) + '/><path d="M-18,-48 Q-26,-80 -16,-82 Q-8,-78 -12,-48Z"' + f(c) + '/><path d="M-10,-48 Q-6,-82 4,-78 Q8,-70 -4,-46Z"' + f(c) + '/>' +
      '<path d="M-17,-58 Q-19,-74 -16,-76 M-4,-56 Q0,-72 2,-73" stroke="#f3a5b8" stroke-width="3" fill="none"/><circle cx="-22" cy="-40" r="2.4" fill="' + K + '"/><circle cx="-29" cy="-34" r="2" fill="#f3a5b8"/>';
  },
  notter: function () {
    return '<ellipse cx="-10" cy="-5" rx="7" ry="6"' + f('#b5793f') + '/><ellipse cx="4" cy="-6" rx="7" ry="6"' + f('#a86a33') + '/><ellipse cx="-3" cy="-14" rx="7" ry="6"' + f('#c2884e') + '/>';
  },
  lya: function () {
    return '<path d="M-50,0 Q-44,-50 0,-52 Q44,-50 50,0Z" fill="#e9f3fb" stroke="#c7ddef" stroke-width="3"/><path d="M-22,0 Q-22,-28 0,-28 Q22,-28 22,0Z" fill="#3a2a20"/>';
  },
  lovhog: function () {
    return '<ellipse cx="0" cy="-6" rx="34" ry="12" fill="#b5652a"/><ellipse cx="-14" cy="-12" rx="10" ry="5" fill="#e08a2c"/><ellipse cx="10" cy="-14" rx="11" ry="5" fill="#c94f2a"/><ellipse cx="0" cy="-4" rx="12" ry="5" fill="#f0b13a"/>';
  },
  stubbe: function () {
    return '<path d="M-24,0 V-30 H24 V0Z"' + f('#8a5a2b') + '/><ellipse cx="0" cy="-30" rx="24" ry="8"' + f('#d8b27a') + '/><ellipse cx="0" cy="-30" rx="12" ry="4" fill="none" stroke="#a8743f" stroke-width="2"/><path d="M-24,-30 Q-26,-38 0,-40 Q26,-38 24,-30" fill="#fff" opacity=".9"/>';
  },
  spar: function () {
    var s = '';
    for (var i = 0; i < 4; i++) { var x = -120 + i * 70; s += '<g fill="#a9c6dd"><ellipse cx="' + x + '" cy="-4" rx="4" ry="3"/><ellipse cx="' + (x + 8) + '" cy="-4" rx="4" ry="3"/><ellipse cx="' + (x + 24) + '" cy="-8" rx="9" ry="3.5"/><ellipse cx="' + (x + 24) + '" cy="0" rx="9" ry="3.5"/></g>'; }
    return s;
  },
  buske: function () {
    return '<ellipse cx="0" cy="-22" rx="40" ry="24"' + f('#2f7d4f') + '/><circle cx="-22" cy="-34" r="14" fill="#2f7d4f"/><circle cx="16" cy="-38" r="16" fill="#2f7d4f"/><path d="M-30,-42 Q0,-60 30,-46 Q10,-50 -4,-46 Q-18,-44 -30,-42Z" fill="#fff"/>';
  },
  snofall: function () {
    var s = '';
    for (var i = 0; i < 46; i++) { var x = (i * 89) % 400, y = (i * 53) % 200 + 6; s += '<circle cx="' + x + '" cy="' + y + '" r="' + (1.5 + (i % 3)) + '" fill="#fff" opacity=".9"/>'; }
    return s;
  },
  flicka: function () { return person({ hud: '#f1c7a3', har: '#5a3825', troja: '#ffc21a', byxor: '#3e6fb0', stil: 'hast', barn: 1 }); },
  morfar: function () { return person({ hud: '#f1c7a3', har: '#d9dde2', troja: '#3e6fb0', byxor: '#2b4a6e', stil: 'gra', skagg: 1, glas: 1 }); },
  bagare: function () { return person({ hud: '#e2a77d', har: '#3a2a20', troja: '#f2f2f2', byxor: '#555', stil: 'kort', hatt: 1, forkl: 1 }); },
  farmor: function () { return person({ hud: '#f6d3b3', har: '#d9dde2', troja: '#8e5bb5', byxor: '#4a3a66', stil: 'knut', glas: 1 }); },
  barn: function (v) {
    if (v === 'ali') return person({ hud: '#8d5a3b', har: '#1f1712', troja: '#3fb36a', byxor: '#2b4a6e', stil: 'lockar', barn: 1 });
    return person({ hud: '#c98d5e', har: '#1f1712', troja: '#e74c3c', byxor: '#3e6fb0', stil: 'flator', barn: 1 });
  },
  robothund: function (v) {
    var oga = v === 'av' ? '#7d8a96' : v === 'trott' ? '#fff6c4' : '#ffe066';
    var s = '<path d="M32,-36 Q50,-48 46,-66" fill="none" stroke="' + K + '" stroke-width="3"/><circle cx="46" cy="-67" r="4" fill="#ff7a3d"/>' +
      '<rect x="-30" y="-22" width="7" height="22"' + f('#c97b44') + '/><rect x="-12" y="-22" width="7" height="22"' + f('#c97b44') + '/><rect x="10" y="-22" width="7" height="22"' + f('#c97b44') + '/><rect x="24" y="-22" width="7" height="22"' + f('#c97b44') + '/>' +
      '<rect x="-36" y="-50" width="72" height="32" rx="10"' + f('#9fb4c4') + '/><path d="M-36,-40 H36" stroke="#7d93a5" stroke-width="2"/>';
    if (v === 'solcell') s += '<rect x="-20" y="-60" width="40" height="12"' + f('#2b4a8e') + '/><path d="M-10,-60 v12 M0,-60 v12 M10,-60 v12" stroke="#8fb3ff" stroke-width="1.5"/>';
    return s + '<rect x="-62" y="-76" width="38" height="32" rx="8"' + f('#b8c9d6') + '/><path d="M-58,-76 l-4,-12 l10,8Z M-30,-76 l4,-12 l-10,8Z"' + f('#9fb4c4') + '/>' +
      '<circle cx="-52" cy="-62" r="6"' + f(oga) + '/><circle cx="-36" cy="-62" r="6"' + f(oga) + '/><rect x="-50" y="-52" width="14" height="4" rx="2" fill="' + K + '"/>';
  },
  batteri: function () {
    return '<rect x="-10" y="-40" width="20" height="40" rx="3"' + f('#3fb36a') + '/><rect x="-4" y="-45" width="8" height="5" fill="' + K + '"/><path d="M0,-30 v10 M-5,-25 h10" stroke="#fff" stroke-width="3"/>' +
      '<path d="M16,-34 l8,-6 M18,-22 l10,0 M16,-10 l8,6" stroke="#ffc21a" stroke-width="3" stroke-linecap="round"/>';
  },
  duva: function () {
    return '<ellipse cx="0" cy="-14" rx="18" ry="11"' + f('#a7b1bb') + '/><path d="M-4,-20 Q14,-44 28,-30 Q16,-24 8,-14Z"' + f('#c9d1d8') + '/><circle cx="-18" cy="-24" r="8"' + f('#8b97a3') + '/><path d="M-26,-24 l-6,2 l6,2Z" fill="#ff9a4d"/><circle cx="-20" cy="-26" r="1.8" fill="' + K + '"/><path d="M16,-12 l12,4 l-12,2Z"' + f('#8b97a3') + '/>';
  },
  buss: function () {
    var s = '<rect x="-70" y="-56" width="140" height="48" rx="8"' + f('#e74c3c') + '/>';
    for (var x = -60; x < 50; x += 26) s += '<rect x="' + x + '" y="-48" width="20" height="16" rx="2" fill="#dff1ff" stroke="' + K + '" stroke-width="1.8"/>';
    return s + '<circle cx="-40" cy="-8" r="9"' + f('#333') + '/><circle cx="40" cy="-8" r="9"' + f('#333') + '/>';
  },
  karta: function () {
    return '<path d="M-40,-60 L-14,-54 L14,-60 L40,-54 V0 L14,-6 L-14,0 L-40,-6Z"' + f('#fff3d1') + '/><path d="M-14,-54 V0 M14,-60 V-6" stroke="#d8c08a" stroke-width="2"/>' +
      '<path d="M-32,-14 q12,-10 20,-16 t26,-14" fill="none" stroke="#c4561f" stroke-width="2" stroke-dasharray="4 4"/><path d="M20,-50 l10,10 M30,-50 l-10,10" stroke="#e74c3c" stroke-width="3"/><path d="M-30,-44 q6,-4 10,0 q-4,6 -10,0Z" fill="#8fd16a"/>';
  },
  sol: function () {
    var s = '';
    for (var i = 0; i < 12; i++) { var a = i * Math.PI / 6; s += '<path d="M' + (Math.cos(a) * 30) + ',' + (Math.sin(a) * 30 - 0) + ' L' + (Math.cos(a) * 40) + ',' + (Math.sin(a) * 40) + '" stroke="#ffb300" stroke-width="4" stroke-linecap="round"/>'; }
    return s + '<circle r="22" fill="#ffd84d" stroke="#ffb300" stroke-width="3"/>';
  },
  anka: function () {
    return '<path d="M-24,-10 Q-24,-26 0,-24 Q20,-24 26,-30 Q26,-6 4,0 Q-20,2 -24,-10Z"' + f('#c9a26a') + '/><circle cx="-18" cy="-34" r="9"' + f('#3f8f5a') + '/><path d="M-27,-33 l-9,2 l9,3Z" fill="#ffb300"/><circle cx="-20" cy="-36" r="1.8" fill="' + K + '"/>';
  },
  flaska: function () {
    return '<path d="M-36,-6 Q-38,-22 -20,-22 H16 L26,-18 H36 V-10 H26 L16,-6Z"' + f('#7ccf9e') + '/><rect x="36" y="-19" width="8" height="10" rx="2"' + f('#b5793f') + '/>' +
      '<rect x="-24" y="-18" width="30" height="8" rx="4" fill="#fff3d1" stroke="#d8c08a" stroke-width="1.5"/><path d="M-30,-17 q4,-3 8,0" stroke="#fff" stroke-width="2" fill="none"/>';
  },
  snacka: function () {
    return '<path d="M-14,0 Q-16,-22 0,-24 Q16,-22 14,0Z"' + f('#ffd0c2') + '/><path d="M-8,0 L-4,-20 M0,0 V-22 M8,0 L4,-20" stroke="#e8a08f" stroke-width="2"/>';
  },
  bat: function (v) {
    var s = '';
    if (v === 'tre') {
      s += '<g transform="translate(-40,-28) scale(.55)">' + SAK.barn('siri') + '</g><g transform="translate(5,-28) scale(.6)">' + SAK.farmor() + '</g><g transform="translate(45,-28) scale(.55)">' + SAK.barn('ali') + '</g>';
      s += '<path d="M-10,-40 L-70,-6 M20,-40 L80,-6" stroke="#8a5a2b" stroke-width="5" stroke-linecap="round"/>';
    }
    return s + '<path d="M-70,-30 H70 Q62,0 40,0 H-40 Q-62,0 -70,-30Z"' + f('#c97b44') + '/><path d="M-66,-22 H66" stroke="#8a5a2b" stroke-width="2.5"/>';
  },
  kompass: function () {
    return '<circle r="28"' + f('#d4a94a') + '/><circle r="21" fill="#fffbe6" stroke="' + K + '" stroke-width="2"/><path d="M0,-17 L5,0 H-5Z" fill="#e74c3c"/><path d="M0,17 L5,0 H-5Z" fill="#fff" stroke="' + K + '" stroke-width="1.5"/>' +
      '<text x="0" y="-31" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="13" fill="' + K + '">N</text><text x="38" y="5" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="13" fill="' + K + '">Ö</text>';
  },
  tall: function () {
    return '<path d="M-4,0 Q-8,-30 6,-50 Q18,-70 10,-90" fill="none" stroke="#8a4f2b" stroke-width="9" stroke-linecap="round"/>' +
      '<ellipse cx="-14" cy="-60" rx="22" ry="8" fill="#2f6d45"/><ellipse cx="18" cy="-80" rx="26" ry="9" fill="#2f6d45"/><ellipse cx="2" cy="-98" rx="18" ry="7" fill="#2f6d45"/>';
  },
  mas: function () {
    return '<path d="M-26,-6 Q-14,-20 0,-6 Q14,-20 26,-6" fill="none" stroke="' + K + '" stroke-width="3"/><path d="M-24,-7 Q-14,-17 -2,-7Z M2,-7 Q14,-17 24,-7Z" fill="#fff"/><ellipse cx="0" cy="-6" rx="5" ry="3" fill="#fff" stroke="' + K + '" stroke-width="1.5"/>';
  },
  plat: function (v) {
    var s = '<rect x="-24" y="-20" width="48" height="20" rx="3"' + f('#b06a3b') + '/><path d="M-18,-12 h6 M6,-8 h10" stroke="#7a3f1f" stroke-width="3"/>';
    if (v === 'oppen') return s + '<path d="M-24,-20 L-30,-44 H18 L24,-20" fill="#c97b44" stroke="' + K + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<circle cx="-12" cy="-24" r="5" fill="#5aa9e6" stroke="' + K + '" stroke-width="1.5"/><circle cx="-2" cy="-25" r="5" fill="#e74c3c" stroke="' + K + '" stroke-width="1.5"/><rect x="6" y="-32" width="14" height="12"' + f('#fff7e0') + '/>';
    return s + '<rect x="-26" y="-26" width="52" height="8" rx="2"' + f('#c97b44') + '/>';
  },
  droppe: function (v) {
    var fyll = v === 'anga' ? 'rgba(255,255,255,.55)' : '#4f9cff';
    var kant = v === 'anga' ? ' stroke="' + K + '" stroke-width="2.5" stroke-dasharray="6 5"' : S;
    var s = '<path d="M0,-60 Q-24,-24 -22,-16 Q-20,0 0,0 Q20,0 22,-16 Q24,-24 0,-60Z" fill="' + fyll + '"' + kant + '/>';
    if (v !== 'anga') s += '<path d="M-10,-26 Q-12,-36 -6,-42" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>';
    return s + ogon(-7, 7, -20) + '<path d="M-6,-12 Q0,-6 6,-12" fill="none" stroke="' + K + '" stroke-width="2.2" stroke-linecap="round"/>';
  },
  anga: function () {
    return '<path d="M0,0 q-8,-10 0,-20 t0,-20 t0,-20" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".85"/>';
  },
  moln: function (v) {
    var c = v === 'gra' ? '#8c99a6' : '#fff';
    var s = '<g' + S + ' fill="' + c + '"><path d="M-50,0 Q-62,-2 -60,-16 Q-58,-30 -40,-28 Q-36,-50 -12,-46 Q0,-64 22,-50 Q44,-54 46,-32 Q64,-30 60,-12 Q58,0 46,0Z"/></g>';
    if (v === 'ansikte' || v === 'gra') s += ogon(-10, 10, -22, 3) + '<path d="M-7,-12 Q0,' + (v === 'gra' ? '-16' : '-6') + ' 7,-12" fill="none" stroke="' + K + '" stroke-width="2.5" stroke-linecap="round"/>';
    return s;
  },
  regn: function () {
    var s = '';
    for (var i = 0; i < 18; i++) { var x = -90 + (i * 37) % 180, y = (i * 23) % 90; s += '<path d="M' + x + ',' + y + ' l-4,12" stroke="#4f9cff" stroke-width="3" stroke-linecap="round"/>'; }
    return s;
  },
  planta: function () {
    return '<path d="M0,0 V-50" stroke="#3a7d2c" stroke-width="4"/><path d="M0,-20 Q-20,-30 -24,-44 Q-6,-38 0,-24Z M0,-30 Q18,-38 22,-54 Q4,-48 0,-34Z" fill="#5cb85c" stroke="#3a7d2c" stroke-width="2"/>' +
      '<ellipse cx="0" cy="-56" rx="4" ry="7" fill="#e6c86b" stroke="#a8893a" stroke-width="1.5"/><ellipse cx="-6" cy="-48" rx="3" ry="6" fill="#e6c86b"/><ellipse cx="6" cy="-50" rx="3" ry="6" fill="#e6c86b"/>' +
      '<path d="M0,0 q-6,8 -12,10 M0,0 q4,10 10,12 M0,0 v14" stroke="#c8a477" stroke-width="2" fill="none"/>';
  },
  fisk: function () {
    return '<path d="M-24,-12 Q0,-30 20,-12 Q0,6 -24,-12Z"' + f('#ffb347') + '/><path d="M18,-12 L32,-22 V-2Z"' + f('#ff9a4d') + '/><circle cx="-14" cy="-14" r="2.4" fill="' + K + '"/>';
  }
};

/* ---------- fler miljöer ---------- */
function golv(c) { return '<rect y="200" width="400" height="40" fill="' + (c || '#c49a6c') + '"/>'; }
function vagg(c) { return '<rect width="400" height="240" fill="' + c + '"/>'; }
function fonster(x, y, w, h, natt) {
  return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4"' + f(natt ? '#1d2b55' : '#bfe3ff') + '/>' +
    (natt ? '<circle cx="' + (x + w * 0.7) + '" cy="' + (y + h * 0.35) + '" r="10" fill="#fff6c4"/><circle cx="' + (x + w * 0.25) + '" cy="' + (y + h * 0.6) + '" r="1.5" fill="#fff"/><circle cx="' + (x + w * 0.4) + '" cy="' + (y + h * 0.25) + '" r="1.5" fill="#fff"/>' : '') +
    '<path d="M' + (x + w / 2) + ',' + y + ' V' + (y + h) + ' M' + x + ',' + (y + h / 2) + ' H' + (x + w) + '" stroke="' + K + '" stroke-width="2.5"/>';
}
function stjarnor(n) {
  var s = '';
  for (var i = 0; i < n; i++) s += '<circle cx="' + ((i * 97) % 400) + '" cy="' + ((i * 61) % 240) + '" r="' + (0.8 + (i % 3) * 0.7) + '" fill="#fff" opacity="' + (0.5 + (i % 2) * 0.5) + '"/>';
  return s;
}
function hus(x, y, s, c, tak) {
  return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')"><rect x="-30" y="-44" width="60" height="44"' + f(c) + '/><path d="M-36,-42 L0,-72 L36,-42Z"' + f(tak || '#8a2f2a') + '/><rect x="-8" y="-24" width="16" height="24"' + f('#7a5532') + '/><rect x="-24" y="-36" width="12" height="12" fill="#fffbe6" stroke="' + K + '" stroke-width="1.5"/><rect x="12" y="-36" width="12" height="12" fill="#fffbe6" stroke="' + K + '" stroke-width="1.5"/></g>';
}
function berg(x, y, w, h, c, sno) {
  return '<path d="M' + (x - w / 2) + ',' + y + ' L' + x + ',' + (y - h) + ' L' + (x + w / 2) + ',' + y + 'Z" fill="' + c + '"/>' + (sno ? '<path d="M' + (x - w * 0.12) + ',' + (y - h * 0.76) + ' L' + x + ',' + (y - h) + ' L' + (x + w * 0.12) + ',' + (y - h * 0.76) + ' L' + (x + w * 0.05) + ',' + (y - h * 0.7) + ' L' + (x - w * 0.03) + ',' + (y - h * 0.78) + 'Z" fill="#fff"/>' : '');
}
function blommor(y, n) {
  var s = '', c = ['#ff6b8b', '#ffd84d', '#ffffff', '#b28dff', '#ff9a4d'];
  for (var i = 0; i < n; i++) { var x = (i * 53) % 400 + 6, yy = y + (i * 17) % 34; s += '<path d="M' + x + ',' + (yy + 8) + ' v-8" stroke="#3a7d2c" stroke-width="2"/><circle cx="' + x + '" cy="' + yy + '" r="4.5" fill="' + c[i % 5] + '" stroke="' + K + '" stroke-width="1.2"/>'; }
  return s;
}
var BG2 = {
  varskog: function () {
    return himmel('#a9d8ff', '#e8f6ff') + gran(40, 180, 1) + gran(360, 178, 1.1) + lovtrad(300, 182, 0.9, '#9bd66a') +
      '<path d="M0,182 Q100,172 200,184 T400,180 V240 H0Z" fill="#8fd16a"/><ellipse cx="90" cy="214" rx="40" ry="7" fill="#fff"/><ellipse cx="330" cy="226" rx="30" ry="5" fill="#fff"/>' +
      '<path d="M160,225 q20,-6 40,2 t40,0" stroke="#5fb4f0" stroke-width="4" fill="none"/>';
  },
  rum: function (v) {
    var natt = v === 'natt';
    return vagg(natt ? '#8e9ac9' : '#cfe0f5') + fonster(250, 28, 110, 80, natt) + golv(natt ? '#7d6650' : '#c49a6c') +
      '<rect x="20" y="150" width="130" height="40" rx="6"' + f('#fff') + '/><rect x="20" y="166" width="130" height="24"' + f(natt ? '#6c5ce7' : '#8c7ae6') + '/><rect x="14" y="128" width="10" height="72"' + f('#a8744a') + '/><rect x="146" y="150" width="10" height="50"' + f('#a8744a') + '/><ellipse cx="44" cy="156" rx="16" ry="7"' + f('#fff') + '/>' +
      '<circle cx="90" cy="70" r="16"' + f('#ff9a4d') + '/><circle cx="130" cy="56" r="10"' + f('#b9c3cc') + '/>';
  },
  vardagsrum: function () {
    return vagg('#f6e0c4') + fonster(40, 30, 90, 70) + golv('#b98c5a') + '<ellipse cx="220" cy="222" rx="140" ry="12" fill="#e57373" opacity=".7"/>' +
      '<rect x="180" y="140" width="190" height="50" rx="12"' + f('#5aa9e6') + '/><rect x="170" y="130" width="22" height="64" rx="8"' + f('#4b8fc4') + '/><rect x="358" y="130" width="22" height="64" rx="8"' + f('#4b8fc4') + '/><rect x="190" y="112" width="170" height="36" rx="10"' + f('#5aa9e6') + '/>' +
      '<path d="M120,200 V120" stroke="' + K + '" stroke-width="3"/><path d="M104,120 L136,120 L128,96 L112,96Z"' + f('#ffd36e') + '/>';
  },
  kok: function () {
    var s = vagg('#fff4d6') + fonster(160, 25, 90, 65) + golv('#d9c3a5');
    for (var x = 0; x < 400; x += 30) s += '<rect x="' + x + '" y="100" width="30" height="20" fill="none" stroke="#e8d9b0" stroke-width="1.5"/>';
    return s + '<rect x="0" y="120" width="140" height="80"' + f('#9ad0c2') + '/><rect x="0" y="116" width="140" height="8"' + f('#e0e0e0') + '/><circle cx="110" cy="160" r="4" fill="' + K + '"/>' +
      '<rect x="190" y="160" width="190" height="10"' + f('#c97b44') + '/><path d="M205,170 v30 M365,170 v30" stroke="' + K + '" stroke-width="5"/>';
  },
  badrum: function () {
    var s = vagg('#dff6f3');
    for (var x = 0; x < 400; x += 24) for (var y = 0; y < 200; y += 24) s += '<rect x="' + x + '" y="' + y + '" width="24" height="24" fill="none" stroke="#bfe6e0" stroke-width="1.5"/>';
    return s + golv('#9fb4c4') + '<path d="M60,140 H340 V170 Q340,200 300,200 H100 Q60,200 60,170Z"' + f('#fff') + '/><path d="M310,140 V100 q0,-12 12,-12 h10" fill="none" stroke="' + K + '" stroke-width="5"/>';
  },
  pyssel: function () {
    return vagg('#fdebd3') + fonster(270, 25, 100, 70) + golv('#c49a6c') + '<rect x="20" y="40" width="200" height="8"' + f('#8a5a2b') + '/>' +
      '<rect x="30" y="16" width="14" height="24"' + f('#e74c3c') + '/><rect x="48" y="12" width="14" height="28"' + f('#3fb36a') + '/><rect x="66" y="18" width="14" height="22"' + f('#5aa9e6') + '/><circle cx="110" cy="30" r="10"' + f('#ffd36e') + '/><rect x="140" y="20" width="40" height="20" rx="3"' + f('#fff') + '/>' +
      '<rect x="60" y="165" width="280" height="10"' + f('#c97b44') + '/><path d="M75,175 v25 M325,175 v25" stroke="' + K + '" stroke-width="5"/>';
  },
  rymd: function () {
    return '<rect width="400" height="240" fill="#0d1433"/>' + stjarnor(80) + '<circle cx="330" cy="50" r="18" fill="#d97b4a" stroke="' + K + '" stroke-width="2"/><ellipse cx="330" cy="50" rx="30" ry="6" fill="none" stroke="#e8c27a" stroke-width="2"/>';
  },
  mane: function () {
    return '<rect width="400" height="240" fill="#0d1433"/>' + stjarnor(60) + '<circle cx="320" cy="55" r="26" fill="#3f8fd8" stroke="' + K + '" stroke-width="2"/><path d="M306,44 q10,-8 18,2 q-4,12 -16,8Z M326,62 q10,-4 12,6 q-8,6 -12,-6Z" fill="#5cb85c"/>' +
      '<path d="M0,170 Q100,155 200,168 T400,160 V240 H0Z" fill="#b8bcc2"/><ellipse cx="80" cy="200" rx="34" ry="9" fill="#9aa0a7"/><ellipse cx="290" cy="215" rx="44" ry="10" fill="#9aa0a7"/><ellipse cx="200" cy="185" rx="16" ry="5" fill="#9aa0a7"/>';
  },
  raketinne: function () {
    return vagg('#d5dde6') + '<path d="M0,40 H400 M0,200 H400" stroke="#aab6c2" stroke-width="3"/><circle cx="300" cy="105" r="62" fill="#0d1433" stroke="' + K + '" stroke-width="5"/>' +
      '<g transform="translate(300,105)"><circle cx="10" cy="-6" r="30" fill="#c9ccd1"/><circle cx="0" cy="-14" r="7" fill="#aab0b8"/><circle cx="20" cy="6" r="9" fill="#aab0b8"/></g>' +
      '<rect x="40" y="150" width="120" height="50" rx="6"' + f('#8b97a3') + '/><circle cx="70" cy="170" r="6" fill="#e74c3c"/><circle cx="95" cy="170" r="6" fill="#ffc21a"/><circle cx="120" cy="170" r="6" fill="#3fb36a"/>';
  },
  vintersjo: function () {
    return himmel('#c9e2f5', '#f1f8ff') + gran(30, 140, 0.8, 1) + gran(370, 140, 0.9, 1) + gran(330, 142, 0.6, 1) +
      '<path d="M0,140 Q200,130 400,142 V240 H0Z" fill="#fff"/><ellipse cx="200" cy="195" rx="190" ry="36" fill="#bfe3f5" stroke="#9fcbe3" stroke-width="3"/>' +
      '<path d="M90,190 q40,-14 80,0 t80,0" fill="none" stroke="#fff" stroke-width="2"/>';
  },
  villa: function () {
    return himmel('#a9d8ff', '#e8f6ff') + '<path d="M0,180 H400 V240 H0Z" fill="#8fd16a"/>' + hus(150, 182, 1.9, '#ffd36e', '#c0392b') + lovtrad(330, 185, 1.3, '#3f9b57') +
      '<path d="M0,195 H70 M250,195 H400" stroke="#fff" stroke-width="4"/><path d="M10,180 v20 M30,180 v20 M50,180 v20 M270,180 v20 M290,180 v20" stroke="#fff" stroke-width="4"/>';
  },
  ovader: function () {
    var s = himmel('#7d8b99', '#b8c4cf') + hus(60, 175, 1.2, '#c3b1e1') + hus(330, 172, 1.3, '#f6c177') +
      '<rect x="160" y="120" width="90" height="56"' + f('#e0e6ea') + '/><text x="205" y="152" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="11" font-weight="700" fill="' + K + '">BIBLIOTEK</text>' +
      '<rect y="175" width="400" height="65" fill="#6f8fa8"/>' + vagor(195, '#a9c6dd') + vagor(222, '#a9c6dd');
    for (var i = 0; i < 40; i++) s += '<path d="M' + ((i * 47) % 400) + ',' + ((i * 29) % 170) + ' l-4,12" stroke="#dbe9f5" stroke-width="2"/>';
    return s;
  },
  tivoli: function () {
    var s = himmel('#3a2f6b', '#f08a5d') + '<rect y="190" width="400" height="50" fill="#5a6b52"/>';
    s += '<g transform="translate(250,110)" fill="none" stroke="' + K + '" stroke-width="3"><circle r="70"/><circle r="8" fill="#ffd36e"/>';
    for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4, x = Math.cos(a) * 70, y = Math.sin(a) * 70; s += '<path d="M0,0 L' + x + ',' + y + '"/><rect x="' + (x - 9) + '" y="' + (y - 4) + '" width="18" height="14" rx="3" fill="' + ['#e74c3c', '#ffc21a', '#5aa9e6', '#3fb36a'][i % 4] + '"/>'; }
    s += '<path d="M-30,80 L0,0 L30,80"/></g>';
    for (var x = 10; x < 400; x += 30) s += '<circle cx="' + x + '" cy="' + (30 + (x % 60) / 6) + '" r="3" fill="#ffe066"/>';
    return s + '<path d="M0,28 Q200,50 400,28" fill="none" stroke="' + K + '" stroke-width="1.5"/>';
  },
  ang: function () {
    return himmel('#a9d8ff', '#effaff') + lovtrad(370, 160, 1) + '<path d="M0,150 Q200,138 400,152 V240 H0Z" fill="#9bd66a"/>' + blommor(165, 28) + blommor(200, 22);
  },
  gard: function () {
    return himmel('#a9d8ff', '#effaff') + '<path d="M0,170 H400 V240 H0Z" fill="#9bd66a"/>' +
      '<rect x="230" y="90" width="130" height="85"' + f('#c0392b') + '/><path d="M222,94 L295,45 L368,94Z"' + f('#7a2420') + '/><rect x="275" y="125" width="40" height="50"' + f('#fff') + '/><path d="M275,125 l40,50 M315,125 l-40,50" stroke="#c0392b" stroke-width="3"/>' +
      '<path d="M0,200 H200" stroke="#fff" stroke-width="4"/><path d="M10,184 v24 M40,184 v24 M70,184 v24 M100,184 v24 M130,184 v24 M160,184 v24 M190,184 v24" stroke="#fff" stroke-width="4"/>';
  },
  undervatten: function () {
    var s = '<defs><linearGradient id="uv' + (++nr) + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4fb3e8"/><stop offset="1" stop-color="#14507a"/></linearGradient></defs><rect width="400" height="240" fill="url(#uv' + nr + ')"/>';
    s += '<path d="M0,215 Q100,205 200,218 T400,212 V240 H0Z" fill="#d8c08a"/>';
    for (var x = 20; x < 400; x += 70) s += '<path d="M' + x + ',220 q-10,-30 4,-50 q12,-20 -2,-46" fill="none" stroke="#3a9d5c" stroke-width="6" stroke-linecap="round"/>';
    for (var i = 0; i < 10; i++) s += '<circle cx="' + ((i * 83) % 400) + '" cy="' + ((i * 37) % 180) + '" r="' + (2 + i % 3) + '" fill="none" stroke="#dff6ff" stroke-width="1.5"/>';
    return s;
  },
  nattskog: function () {
    return '<rect width="400" height="240" fill="#1d2b55"/>' + stjarnor(40) + '<circle cx="80" cy="50" r="22" fill="#fff6c4"/>' +
      gran(30, 210, 1.2) + gran(370, 210, 1.3) + gran(320, 215, 0.9) + '<path d="M0,205 Q200,195 400,206 V240 H0Z" fill="#26473a"/>' +
      '<path d="M150,200 V90 M150,120 Q190,110 240,116" stroke="#4a3426" stroke-width="10" fill="none" stroke-linecap="round"/>';
  },
  slott: function () {
    return himmel('#a9d8ff', '#effaff') + moln(70, 60, 0.9) + berg(110, 240, 360, 180, '#8c9a8a') + berg(320, 240, 300, 130, '#a1ad9c', 1) +
      '<g transform="translate(110,62)"><rect x="-34" y="-34" width="68" height="40"' + f('#e8e3f5') + '/><rect x="-48" y="-56" width="20" height="62"' + f('#d8d0ef') + '/><rect x="28" y="-56" width="20" height="62"' + f('#d8d0ef') + '/>' +
      '<path d="M-52,-56 L-38,-78 L-24,-56Z M24,-56 L38,-78 L52,-56Z"' + f('#8e5bb5') + '/><path d="M-38,-78 v-10 l10,4 l-10,3" fill="#ff6b8b" stroke="' + K + '" stroke-width="1.5"/><rect x="-8" y="-14" width="16" height="20" rx="8"' + f('#7a5532') + '/></g>' +
      '<path d="M110,70 Q150,110 120,140 T150,200 T120,240" fill="none" stroke="#e8d9b0" stroke-width="5" stroke-dasharray="2 6"/>';
  },
  slottsrum: function () {
    var s = vagg('#d8d3c4');
    for (var y = 0; y < 200; y += 20) for (var x = (y / 20 % 2) * 20; x < 400; x += 40) s += '<rect x="' + x + '" y="' + y + '" width="40" height="20" fill="none" stroke="#bdb6a3" stroke-width="1.5"/>';
    return s + '<path d="M230,30 h120 v110 h-120Z" fill="#bfe3ff" stroke="' + K + '" stroke-width="3"/><path d="M230,90 Q260,60 290,85 T350,80 V140 H230Z" fill="#8fd16a"/>' + hus(260, 128, 0.35, '#ffd36e') + hus(300, 130, 0.35, '#f28c8c') + hus(330, 127, 0.3, '#9ad0c2') +
      golv('#a39a86') + '<rect x="30" y="40" width="50" height="80"' + f('#8e5bb5') + '/><path d="M30,120 l25,-14 l25,14" fill="#ffc21a"/>';
  },
  by: function () {
    return himmel('#a9d8ff', '#effaff') + berg(330, 140, 200, 120, '#8c9a8a') + '<path d="M0,150 H400 V240 H0Z" fill="#9bd66a"/>' + hus(50, 160, 1.1, '#ffd36e') + hus(130, 155, 0.9, '#f28c8c') + hus(370, 160, 1, '#9ad0c2') +
      '<path d="M0,240 Q200,170 400,240" fill="#e8d9b0"/>' +
      '<rect x="220" y="150" width="70" height="40"' + f('#fff7e0') + '/><path d="M214,150 h82 l-8,-18 h-66Z"' + f('#e74c3c') + '/><circle cx="240" cy="148" r="6" fill="#ff9a4d"/><circle cx="256" cy="148" r="6" fill="#ffd84d"/><circle cx="272" cy="148" r="6" fill="#3fb36a"/>';
  },
  ravin: function (v) {
    var s = himmel('#a9d8ff', '#effaff') + '<path d="M0,120 H150 L170,240 H0Z" fill="#8c9a8a" stroke="' + K + '" stroke-width="2.5"/><path d="M400,120 H250 L230,240 H400Z" fill="#8c9a8a" stroke="' + K + '" stroke-width="2.5"/>' +
      '<path d="M0,120 H150 M250,120 H400" stroke="#5cb85c" stroke-width="8"/><path d="M170,240 Q200,225 230,240" fill="#5fb4f0"/>';
    if (v === 'trasig') s += '<path d="M150,120 L178,140 M250,120 L224,142" stroke="#8a5a2b" stroke-width="8" stroke-linecap="round"/>';
    else if (v === 'ny') s += '<path d="M150,120 Q200,140 250,120" fill="none" stroke="#c97b44" stroke-width="10"/><path d="M150,100 Q200,124 250,100" fill="none" stroke="#8a5a2b" stroke-width="3"/><path d="M165,104 v20 M185,112 v20 M215,112 v20 M235,104 v20" stroke="#8a5a2b" stroke-width="3"/><circle cx="200" cy="112" r="6" fill="#ff6b8b"/>';
    return s;
  },
  tradgard: function () {
    return himmel('#a9d8ff', '#effaff') + '<path d="M0,165 H400 V240 H0Z" fill="#8fd16a"/>' + hus(330, 168, 1.4, '#f6c177') + lovtrad(80, 170, 1.2) +
      '<path d="M0,180 H230" stroke="#fff" stroke-width="4"/><path d="M10,166 v24 M40,166 v24 M70,166 v24 M100,166 v24 M130,166 v24 M160,166 v24 M190,166 v24 M220,166 v24" stroke="#fff" stroke-width="4"/>' + blommor(205, 8);
  },
  fotboll: function () {
    var s = himmel('#a9d8ff', '#effaff') + '<rect y="120" width="400" height="120" fill="#5cb85c"/>';
    for (var x = 0; x < 400; x += 50) s += '<rect x="' + x + '" y="120" width="25" height="120" fill="#4caf50"/>';
    return s + '<path d="M0,180 H400 M200,120 V240" stroke="#fff" stroke-width="3"/><ellipse cx="200" cy="180" rx="40" ry="14" fill="none" stroke="#fff" stroke-width="3"/>' +
      '<path d="M330,170 V110 H395 V170" fill="none" stroke="#fff" stroke-width="5"/><path d="M332,112 l60,56 M392,112 l-60,56" stroke="#fff" stroke-width="1" opacity=".6"/>' +
      '<path d="M0,120 H400" stroke="' + K + '" stroke-width="2"/>' + lovtrad(40, 120, 0.7) + lovtrad(250, 120, 0.6);
  }
};
for (var k2 in BG2) BG[k2] = BG2[k2];

/* ---------- fler figurer och saker ---------- */
var BARN = {
  marta: { hud: '#f1c7a3', har: '#c0392b', troja: '#ff9a4d', byxor: '#3e6fb0', stil: 'flator', barn: 1, glas: 1 },
  signe: { hud: '#f6d3b3', har: '#f2c84b', troja: '#ff6b8b', byxor: '#5a4a8e', stil: 'flator', barn: 1 },
  ebbe: { hud: '#e2a77d', har: '#6b4226', troja: '#3fb36a', byxor: '#2b4a6e', stil: 'kort', barn: 1 },
  noor: { hud: '#a86b45', har: '#1f1712', troja: '#5aa9e6', byxor: '#333', stil: 'hast', barn: 1 },
  elin: { hud: '#f1c7a3', har: '#7a5532', troja: '#3fb36a', byxor: '#7a5532', stil: 'flator', barn: 1, klanning: '#3fb36a' },
  teo: { hud: '#e2a77d', har: '#3a2a20', troja: '#2b4a6e', byxor: '#555', stil: 'kort' },
  lo: { hud: '#e2a77d', har: '#3a2a20', troja: '#ffd36e', byxor: '#e74c3c', stil: 'lockar', liten: 1 },
  astrid: { hud: '#e2a77d', har: '#3a2a20', troja: '#e74c3c', byxor: '#2b4a6e', stil: 'hast', barn: 1 },
  hjalte: { hud: '#e2a77d', har: '#3a2a20', troja: '#e74c3c', byxor: '#2b4a6e', stil: 'hast', barn: 1, kappa: '#ffc21a', mask: '#2b4a6e' },
  matilda: { hud: '#c98d5e', har: '#1f1712', troja: '#3fb36a', byxor: '#2b4a6e', stil: 'lockar', barn: 1, kappa: '#8e5bb5' },
  alice: { hud: '#f6d3b3', har: '#f2c84b', troja: '#ff6b8b', byxor: '#ff6b8b', stil: 'hast', barn: 1, klanning: '#ff6b8b', krona: '#ffc21a' },
  melvin: { hud: '#8d5a3b', har: '#1f1712', troja: '#2f6fd6', byxor: '#fff', stil: 'lockar', barn: 1, tryck: '10' },
  melvinboll: { hud: '#8d5a3b', har: '#1f1712', troja: '#2f6fd6', byxor: '#fff', stil: 'lockar', barn: 1, tryck: '10', boll: 1 },
  yasmin: { hud: '#c98d5e', har: '#1f1712', troja: '#ffc21a', byxor: '#333', stil: 'flator', barn: 1 },
  lagkompis: { hud: '#f1c7a3', har: '#d9a54a', troja: '#2f6fd6', byxor: '#fff', stil: 'kort', barn: 1, tryck: '7' },
  motstandare: { hud: '#e2a77d', har: '#3a2a20', troja: '#e74c3c', byxor: '#333', stil: 'kort', barn: 1, tryck: '4' },
  nova: { hud: '#f6d3b3', har: '#c0392b', troja: '#6c5ce7', byxor: '#6c5ce7', stil: 'hast', barn: 1 }
};
var VUXNA = {
  pappa: { hud: '#f1c7a3', har: '#6b4226', troja: '#3fb36a', byxor: '#2b4a6e', stil: 'kort', skagg: 1 },
  mamma: { hud: '#e2a77d', har: '#3a2a20', troja: '#e74c3c', byxor: '#2b4a6e', stil: 'knut' },
  mormor: { hud: '#f6d3b3', har: '#d9dde2', troja: '#3fb3a0', byxor: '#555', stil: 'knut', glas: 1 },
  biodlare: { hud: '#f1c7a3', har: '#7a5532', troja: '#fff7e0', byxor: '#e8d9b0', stil: 'kort', hatt: '#e8d9b0' },
  bonde: { hud: '#f1c7a3', har: '#d9a54a', troja: '#3e6fb0', byxor: '#2b4a6e', stil: 'kort', skagg: 1, hatt: '#d9a54a' },
  kung: { hud: '#f6d3b3', har: '#d9dde2', troja: '#8e5bb5', byxor: '#4a3a66', stil: 'gra', skagg: 1, krona: '#ffc21a' },
  drottning: { hud: '#f6d3b3', har: '#a86a33', troja: '#3fb3a0', byxor: '#3fb3a0', stil: 'knut', klanning: '#3fb3a0', krona: '#ffc21a' },
  tranare: { hud: '#c98d5e', har: '#1f1712', troja: '#555', byxor: '#555', stil: 'kort' },
  bibliotekarie: { hud: '#f6d3b3', har: '#d9dde2', troja: '#c3b1e1', byxor: '#555', stil: 'gra', glas: 1 }
};
var SAK2 = {
  fig: function (v, spegel) { var o = BARN[v] || VUXNA[v] || BARN.astrid; if (spegel) { o = Object.assign({}, o, { spegel: 1 }); } return person(o); },
  blomma: function () {
    return '<path d="M0,0 V-24" stroke="#3a7d2c" stroke-width="3"/><g fill="#fff" stroke="' + K + '" stroke-width="1.5"><ellipse cx="0" cy="-34" rx="4" ry="8"/><ellipse cx="8" cy="-28" rx="8" ry="4"/><ellipse cx="-8" cy="-28" rx="8" ry="4"/><ellipse cx="5" cy="-20" rx="6" ry="3.5" transform="rotate(30 5 -20)"/><ellipse cx="-5" cy="-20" rx="6" ry="3.5" transform="rotate(-30 -5 -20)"/></g><circle cx="0" cy="-27" r="4" fill="#ffd84d"/>';
  },
  magnet: function () {
    return '<path d="M-16,0 V-24 A16,16 0 0 1 16,-24 V0 H6 V-24 A6,6 0 0 0 -6,-24 V0Z"' + f('#e74c3c') + '/><rect x="-16" y="-8" width="10" height="8" fill="#ccc" stroke="' + K + '" stroke-width="2"/><rect x="6" y="-8" width="10" height="8" fill="#ccc" stroke="' + K + '" stroke-width="2"/>';
  },
  nyckel: function () {
    return '<circle cx="-14" cy="-8" r="8" fill="none" stroke="#b5793f" stroke-width="4"/><path d="M-6,-8 H18 M10,-8 v6 M16,-8 v5" stroke="#b5793f" stroke-width="4"/>';
  },
  cykel: function () {
    return '<circle cx="-26" cy="-16" r="16" fill="none" stroke="' + K + '" stroke-width="3"/><circle cx="26" cy="-16" r="16" fill="none" stroke="' + K + '" stroke-width="3"/><path d="M-26,-16 L-6,-40 L18,-40 L26,-16 M-6,-40 L0,-16 L18,-40 M0,-16 L-26,-16 M-10,-46 h10 M18,-40 l-4,-10 h8" fill="none" stroke="#e74c3c" stroke-width="3.5" stroke-linejoin="round"/>';
  },
  brev: function () {
    return '<rect x="-24" y="-34" width="48" height="32" rx="2"' + f('#fff') + '/><path d="M-24,-34 L0,-16 L24,-34" fill="none" stroke="' + K + '" stroke-width="2"/><rect x="10" y="-30" width="10" height="10" fill="#e74c3c"/>';
  },
  snoflinga: function () {
    var s = '<g stroke="#fff" stroke-width="3" stroke-linecap="round">';
    for (var i = 0; i < 6; i++) { var a = i * Math.PI / 3, x = Math.cos(a) * 22, y = Math.sin(a) * 22; s += '<path d="M0,-24 L' + x + ',' + (y - 24) + '"/><path d="M' + x * 0.6 + ',' + (y * 0.6 - 24) + ' l' + (Math.cos(a + 0.8) * 7) + ',' + (Math.sin(a + 0.8) * 7) + ' M' + x * 0.6 + ',' + (y * 0.6 - 24) + ' l' + (Math.cos(a - 0.8) * 7) + ',' + (Math.sin(a - 0.8) * 7) + '"/>'; }
    return s + '</g><circle cy="-24" r="7" fill="#dff1ff" stroke="' + K + '" stroke-width="1.5"/>' + ogon(-2.5, 2.5, -25, 1.3);
  },
  raket: function (v) {
    var s = '';
    if (v === 'flyger') s += '<path d="M-14,0 Q0,40 14,0 Q6,22 0,30 Q-6,22 -14,0Z" fill="#ff9a4d" stroke="#e74c3c" stroke-width="2"/>';
    var c = v === 'kartong' || v === 'lyser' ? '#c9a26a' : '#e0e6ea';
    s += '<path d="M-22,0 L-36,14 L-22,-30Z M22,0 L36,14 L22,-30Z"' + f('#e74c3c') + '/><path d="M-22,0 V-80 Q0,-120 22,-80 V0Z"' + f(c) + '/>';
    s += '<circle cy="-62" r="10"' + f(v === 'lyser' ? '#ffe066' : '#9fd6f5') + '/>';
    if (v === 'kartong' || v === 'lyser') s += '<path d="M-22,-40 H22" stroke="#a8844f" stroke-width="2"/><circle cx="-8" cy="-26" r="3" fill="#e74c3c"/><circle cx="2" cy="-26" r="3" fill="#3fb36a"/><circle cx="12" cy="-26" r="3" fill="#5aa9e6"/>';
    if (v === 'lyser') s += '<circle cy="-50" r="58" fill="#ffe066" opacity=".18"/>';
    return s;
  },
  teleskop: function () {
    return '<path d="M0,0 L-14,-30 M0,0 L14,-30 M0,0 V-30" stroke="' + K + '" stroke-width="3"/><g transform="translate(0,-34) rotate(-30)"><rect x="-30" y="-8" width="60" height="16" rx="4"' + f('#5aa9e6') + '/><rect x="26" y="-11" width="10" height="22" rx="3"' + f('#2b4a6e') + '/></g>';
  },
  katt: function (v) {
    var c = '#f0a04b';
    return '<path d="M16,-8 Q40,-10 34,-36" fill="none" stroke="' + K + '" stroke-width="9" stroke-linecap="round"/><path d="M16,-8 Q40,-10 34,-36" fill="none" stroke="' + c + '" stroke-width="5" stroke-linecap="round"/>' +
      '<ellipse cx="0" cy="-16" rx="20" ry="16"' + f(c) + '/><circle cx="-10" cy="-36" r="13"' + f(c) + '/><path d="M-21,-42 l2,-14 l8,8Z M1,-42 l-2,-14 l-8,8Z"' + f(c) + '/>' +
      ogon(-15, -5, -38, 2) + '<path d="M-10,-32 l-2,2 h4Z" fill="#e57373"/>' + (v === 'svavar' ? '<path d="M-24,-10 l-10,6 M24,-10 l10,6 M-14,0 l-6,10 M14,0 l6,10" stroke="' + K + '" stroke-width="3" stroke-linecap="round"/>' : '');
  },
  saftbollar: function () {
    return '<circle cx="-30" cy="-20" r="8" fill="#ff6b8b" stroke="' + K + '" stroke-width="2"/><circle cx="0" cy="-40" r="11" fill="#ff6b8b" stroke="' + K + '" stroke-width="2"/><circle cx="30" cy="-14" r="6" fill="#ff6b8b" stroke="' + K + '" stroke-width="2"/><circle cx="16" cy="-60" r="5" fill="#ff6b8b" stroke="' + K + '" stroke-width="2"/>';
  },
  jorden: function () {
    return '<circle cy="-40" r="40" fill="#3f8fd8" stroke="' + K + '" stroke-width="2.5"/><path d="M-26,-58 q16,-14 30,0 q-6,18 -26,12Z M8,-26 q18,-8 22,8 q-12,14 -24,2Z" fill="#5cb85c"/><path d="M-30,-20 q20,6 40,-4" stroke="#fff" stroke-width="5" fill="none" opacity=".8"/>';
  },
  sko: function () {
    return '<path d="M-30,0 V-20 Q-30,-30 -18,-30 H0 Q10,-14 30,-12 Q38,-10 38,0Z"' + f('#5aa9e6') + '/><path d="M-30,-2 H38" stroke="#fff" stroke-width="4"/><g fill="#c9ccd1"><circle cx="-20" cy="-4" r="3"/><circle cx="-6" cy="-6" r="2.5"/><circle cx="10" cy="-4" r="3"/><circle cx="24" cy="-5" r="2"/></g>';
  },
  ek: function () {
    return '<path d="M-14,0 Q-10,-50 -16,-80 H16 Q10,-50 14,0Z"' + f('#7a5532') + '/><path d="M-10,-70 L-40,-96 M10,-74 L36,-100" stroke="#7a5532" stroke-width="8" stroke-linecap="round"/>' +
      '<g fill="#3f9b57"><circle cx="0" cy="-130" r="44"/><circle cx="-40" cy="-108" r="30"/><circle cx="40" cy="-110" r="32"/></g>';
  },
  sandsack: function () {
    return '<g fill="#d8c08a" stroke="' + K + '" stroke-width="2"><rect x="-48" y="-14" width="32" height="14" rx="6"/><rect x="-14" y="-14" width="32" height="14" rx="6"/><rect x="20" y="-14" width="32" height="14" rx="6"/><rect x="-32" y="-28" width="32" height="14" rx="6"/><rect x="2" y="-28" width="32" height="14" rx="6"/></g>';
  },
  bubbla: function () {
    var s = '';
    for (var i = 0; i < 26; i++) { var x = (i * 37) % 260 - 130, y = -((i * 23) % 70); s += '<circle cx="' + x + '" cy="' + y + '" r="' + (9 + i % 4 * 4) + '" fill="#fff" stroke="#9fcbe3" stroke-width="2"/>'; }
    return s;
  },
  spoke: function () {
    return '<path d="M-26,0 Q-30,-60 0,-74 Q30,-60 26,0 L16,-8 L8,0 L0,-8 L-8,0 L-16,-8Z"' + f('#fff') + '/><ellipse cx="-8" cy="-50" rx="4" ry="6" fill="' + K + '"/><ellipse cx="8" cy="-50" rx="4" ry="6" fill="' + K + '"/><ellipse cx="0" cy="-34" rx="6" ry="7" fill="' + K + '"/>';
  },
  snogubbe: function (v) {
    var c = v === 'rosa' ? '#ffc3d3' : '#fff';
    return '<circle cy="-24" r="26"' + f(c) + '/><circle cy="-66" r="20"' + f(c) + '/><circle cy="-98" r="14"' + f(c) + '/>' + ogon(-5, 5, -100, 2) + '<path d="M0,-96 l14,3 l-14,3Z" fill="#ff9a4d"/><path d="M-12,-112 h24 v-4 h-6 v-12 h-12 v12 h-6Z" fill="' + K + '"/>';
  },
  kuddar: function () {
    return '<g stroke="' + K + '" stroke-width="2"><rect x="-90" y="-30" width="60" height="30" rx="10" fill="#5aa9e6"/><rect x="-30" y="-34" width="60" height="34" rx="10" fill="#ffc21a"/><rect x="30" y="-30" width="60" height="30" rx="10" fill="#e74c3c"/>' +
      '<path d="M-90,-30 Q0,-110 90,-30" fill="#c3b1e1"/><rect x="-60" y="-62" width="44" height="24" rx="8" fill="#3fb36a"/><rect x="18" y="-60" width="44" height="22" rx="8" fill="#ff6b8b"/></g><path d="M-20,0 Q0,-36 20,0Z" fill="#3a2a20"/>';
  },
  frukost: function () {
    return '<rect x="-44" y="-8" width="88" height="8" rx="3"' + f('#c97b44') + '/><circle cx="-24" cy="-16" r="10"' + f('#fff') + '/><circle cx="-24" cy="-16" r="5" fill="#ffc21a"/><rect x="0" y="-26" width="14" height="18" rx="2"' + f('#e74c3c') + '/><path d="M24,-8 v-14 q8,-10 16,0 v14Z"' + f('#ffd36e') + '/><path d="M-6,-40 l4,8 l8,1 l-6,6 l2,8 l-8,-4 l-8,4 l2,-8 l-6,-6 l8,-1Z" fill="#ffc21a" stroke="' + K + '" stroke-width="1.5"/>';
  },
  fagelholk: function () {
    return '<path d="M0,0 V-20" stroke="#7a5532" stroke-width="5"/><rect x="-18" y="-60" width="36" height="42"' + f('#fff') + '/><rect x="-18" y="-46" width="36" height="12" fill="#5aa9e6"/><path d="M-24,-58 L0,-78 L24,-58Z"' + f('#e74c3c') + '/><circle cy="-40" r="6" fill="' + K + '"/><circle cx="0" cy="-28" r="2" fill="' + K + '"/>';
  },
  fagel: function (v) {
    var c = v === 'bla' ? '#5aa9e6' : '#b5793f';
    return '<ellipse cx="0" cy="-10" rx="12" ry="9"' + f(c) + '/><circle cx="-10" cy="-18" r="7"' + f(c) + '/><path d="M-17,-18 l-6,2 l6,2Z" fill="#ffb300"/><circle cx="-11" cy="-20" r="1.6" fill="' + K + '"/><path d="M8,-10 l10,-4 l-2,8Z"' + f(c) + '/><path d="M-2,-14 q8,-10 14,-4" fill="none" stroke="' + K + '" stroke-width="2"/>';
  },
  bi: function () {
    return '<ellipse cx="-4" cy="-22" rx="8" ry="10" fill="#dff6ff" stroke="' + K + '" stroke-width="1.5" opacity=".9"/><ellipse cx="6" cy="-22" rx="8" ry="10" fill="#dff6ff" stroke="' + K + '" stroke-width="1.5" opacity=".9"/>' +
      '<ellipse cx="0" cy="-10" rx="14" ry="9"' + f('#ffc21a') + '/><path d="M-4,-18 v16 M4,-18 v16" stroke="' + K + '" stroke-width="3"/>' + ogon(-10, -6, -12, 1.5);
  },
  bikupa: function () {
    return '<g stroke="' + K + '" stroke-width="2.5"><rect x="-26" y="-20" width="52" height="20" fill="#ffd36e"/><rect x="-26" y="-40" width="52" height="20" fill="#ffc21a"/><rect x="-26" y="-60" width="52" height="20" fill="#ffd36e"/><rect x="-30" y="-66" width="60" height="8" fill="#c97b44"/></g><rect x="-8" y="-6" width="16" height="4" fill="' + K + '"/>';
  },
  hona: function () {
    return '<path d="M-20,-14 Q-20,-36 2,-34 Q18,-34 22,-48 Q30,-30 20,-14 Q4,0 -20,-14Z"' + f('#fff') + '/><circle cx="-18" cy="-34" r="9"' + f('#fff') + '/><path d="M-20,-44 q2,-6 6,0 q2,-6 6,0" fill="#e74c3c"/><path d="M-27,-34 l-6,2 l6,2Z" fill="#ffb300"/><circle cx="-20" cy="-36" r="1.8" fill="' + K + '"/><path d="M-6,-14 v14 M4,-14 v14" stroke="#ffb300" stroke-width="2.5"/>';
  },
  sal: function () {
    return '<path d="M-36,-10 Q-30,-34 0,-30 Q26,-28 34,-12 L46,-20 L44,0 Q20,4 -10,2 Q-34,2 -36,-10Z"' + f('#8b97a3') + '/>' + ogon(-26, -18, -22, 2.5) + '<circle cx="-34" cy="-16" r="2.5" fill="' + K + '"/><path d="M-40,-14 h-8 M-40,-12 l-7,4" stroke="' + K + '" stroke-width="1.2"/>';
  },
  nat: function () {
    var s = '<g stroke="#e74c3c" stroke-width="1.8" fill="none">';
    for (var i = -40; i <= 40; i += 10) s += '<path d="M' + i + ',-60 L' + (i + 14) + ',0"/><path d="M' + (i + 14) + ',-60 L' + i + ',0"/>';
    return s + '</g>';
  },
  uggla: function () {
    return '<path d="M-18,0 Q-24,-34 0,-40 Q24,-34 18,0Z"' + f('#9b7a55') + '/><path d="M-16,-36 l-4,-12 l10,6 M16,-36 l4,-12 l-10,6" fill="#9b7a55" stroke="' + K + '" stroke-width="2"/>' +
      '<circle cx="-8" cy="-28" r="7" fill="#fff6c4" stroke="' + K + '" stroke-width="2"/><circle cx="8" cy="-28" r="7" fill="#fff6c4" stroke="' + K + '" stroke-width="2"/>' + ogon(-8, 8, -28, 3) + '<path d="M0,-24 l-3,4 h6Z" fill="#ffb300"/>';
  },
  get: function () {
    return '<ellipse cx="4" cy="-28" rx="26" ry="16"' + f('#f2efe6') + '/><path d="M-14,-16 v16 M-4,-16 v16 M14,-16 v16 M22,-18 v18" stroke="' + K + '" stroke-width="4"/>' +
      '<path d="M-24,-34 Q-36,-46 -30,-56 Q-18,-58 -16,-40Z"' + f('#f2efe6') + '/><path d="M-30,-56 Q-34,-70 -22,-72 M-24,-56 Q-22,-68 -12,-66" fill="none" stroke="#8a5a2b" stroke-width="3"/><path d="M-34,-42 q-2,8 2,12" stroke="' + K + '" stroke-width="2" fill="none"/><circle cx="-28" cy="-50" r="2" fill="' + K + '"/>';
  },
  krona: function () {
    return '<path d="M-20,0 V-20 L-10,-10 L0,-26 L10,-10 L20,-20 V0Z"' + f('#ffc21a') + '/><circle cx="0" cy="-8" r="3" fill="#e74c3c"/>';
  },
  pappersdrake: function () {
    return '<path d="M0,-60 L22,-30 L0,0 L-22,-30Z"' + f('#ff6b8b') + '/><path d="M0,-60 V0 M-22,-30 H22" stroke="' + K + '" stroke-width="2"/><path d="M0,0 q10,14 0,24 q-10,10 0,24" fill="none" stroke="' + K + '" stroke-width="2"/><path d="M-4,14 l8,4 M-4,38 l8,4" stroke="#ffc21a" stroke-width="4"/>';
  },
  snore: function () { return '<path d="M0,0 Q-60,-40 -120,-100" fill="none" stroke="' + K + '" stroke-width="1.5"/>'; },
  leksaksbil: function (v) {
    return '<rect x="-26" y="-22" width="52" height="14" rx="4"' + f('#3fb36a') + '/><path d="M-14,-22 L-8,-34 H10 L16,-22Z"' + f('#3fb36a') + '/><circle cx="-14" cy="-6" r="6"' + f('#333') + '/>' + (v === 'trasig' ? '<circle cx="30" cy="-4" r="6"' + f('#333') + '/>' : '<circle cx="14" cy="-6" r="6"' + f('#333') + '/>');
  },
  tejp: function () { return '<circle cy="-12" r="12"' + f('#c9ccd1') + '/><circle cy="-12" r="5" fill="#fff"/><path d="M10,-6 l20,4" stroke="#c9ccd1" stroke-width="6"/>'; },
  sax: function () { return '<circle cx="-12" cy="-6" r="6" fill="none" stroke="#e74c3c" stroke-width="3"/><circle cx="-12" cy="-22" r="6" fill="none" stroke="#e74c3c" stroke-width="3"/><path d="M-7,-9 L22,-20 M-7,-19 L22,-8" stroke="' + K + '" stroke-width="3"/>'; },
  kudde: function () { return '<rect x="-24" y="-26" width="48" height="26" rx="8"' + f('#ff6b8b') + '/><path d="M-6,-16 q6,-8 12,0 q-6,10 -6,10 q0,0 -6,-10Z" fill="#fff"/>'; },
  kort: function () { return '<rect x="-22" y="-44" width="44" height="44" rx="3"' + f('#fff7e0') + '/><path d="M-10,-28 q5,-8 10,0 q5,-8 10,0 q0,8 -10,14 q-10,-6 -10,-14Z" fill="#e74c3c"/>'; },
  fotboll: function () { return '<circle cy="-10" r="10" fill="#fff" stroke="' + K + '" stroke-width="2"/><path d="M0,-14 l4,3 l-1.5,4.5 h-5 l-1.5,-4.5Z" fill="' + K + '"/>'; },
  pokal: function () { return '<path d="M-14,-50 H14 V-36 Q14,-22 0,-20 Q-14,-22 -14,-36Z"' + f('#ffc21a') + '/><path d="M-14,-44 q-10,0 -8,8 q2,6 8,4 M14,-44 q10,0 8,8 q-2,6 -8,4" fill="none" stroke="' + K + '" stroke-width="2"/><rect x="-3" y="-20" width="6" height="10" fill="#ffc21a"/><rect x="-12" y="-10" width="24" height="10"' + f('#8a5a2b') + '/>'; },
  bank: function () { return '<rect x="-60" y="-24" width="120" height="8"' + f('#c97b44') + '/><path d="M-50,-16 v16 M50,-16 v16" stroke="' + K + '" stroke-width="4"/>'; },
  hjarta: function () { return '<path d="M0,0 C-30,-20 -24,-44 -10,-44 C-4,-44 0,-38 0,-34 C0,-38 4,-44 10,-44 C24,-44 30,-20 0,0Z" fill="#ff6b8b" stroke="' + K + '" stroke-width="2"/>'; },
  stjarna: function () { return '<path d="M0,-40 l9,18 l20,3 l-14,14 l3,20 l-18,-9 l-18,9 l3,-20 l-14,-14 l20,-3Z" fill="#ffd84d" stroke="' + K + '" stroke-width="2"/>'; },
  lampa: function () { return '<path d="M0,-90 V-60" stroke="' + K + '" stroke-width="2"/><path d="M-14,-60 h28 l-6,-10 h-16Z"' + f('#555') + '/><circle cy="-56" r="6" fill="#ffe066"/>'; }
};
for (var k3 in SAK2) SAK[k3] = SAK2[k3];

window.ritaBild = function (b) {
  var s = '<svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">';
  var bgd = String(b.bg).split(':');
  s += (BG[bgd[0]] || BG.vinter)(bgd[1]);
  for (var i = 0; i < (b.saker || []).length; i++) {
    var t = b.saker[i], fn = SAK[t[0]];
    if (!fn) continue;
    if (t.length === 1) { s += fn(); continue; }
    var sk = t[3] || 1;
    s += '<g transform="translate(' + t[1] + ',' + t[2] + ') scale(' + (t[4] ? -sk : sk) + ',' + sk + ')">' + fn(t[5], t[4]) + '</g>';
  }
  return s + '</svg>';
};
window.BILDSAKER = Object.keys(SAK);
window.BILDBG = Object.keys(BG);
})();
