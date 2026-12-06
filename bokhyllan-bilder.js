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
  var h = o.barn ? 0.8 : 1;
  var s = '<g transform="scale(' + h + ')">';
  s += '<rect x="-12" y="-38" width="10" height="38" rx="3"' + f(o.byxor) + '/><rect x="2" y="-38" width="10" height="38" rx="3"' + f(o.byxor) + '/>';
  s += '<path d="M-20,-36 Q-22,-80 0,-80 Q22,-80 20,-36Z"' + f(o.troja) + '/>';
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
  if (o.hatt) s += '<path d="M-15,-110 Q-20,-132 -6,-128 Q0,-140 8,-128 Q22,-132 15,-110Z"' + f('#fff') + '/>';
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
  hare: function () {
    return '<ellipse cx="4" cy="-20" rx="24" ry="19"' + f('#fff') + '/><circle cx="26" cy="-24" r="7"' + f('#fff') + '/>' +
      '<circle cx="-16" cy="-38" r="13"' + f('#fff') + '/><path d="M-18,-48 Q-26,-80 -16,-82 Q-8,-78 -12,-48Z"' + f('#fff') + '/><path d="M-10,-48 Q-6,-82 4,-78 Q8,-70 -4,-46Z"' + f('#fff') + '/>' +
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
    var s = '<path d="M32,-36 Q50,-48 46,-66" fill="none" stroke="' + K + '" stroke-width="3"/><circle cx="46" cy="-67" r="4" fill="#ff7a3d"/>' +
      '<rect x="-30" y="-22" width="7" height="22"' + f('#c97b44') + '/><rect x="-12" y="-22" width="7" height="22"' + f('#c97b44') + '/><rect x="10" y="-22" width="7" height="22"' + f('#c97b44') + '/><rect x="24" y="-22" width="7" height="22"' + f('#c97b44') + '/>' +
      '<rect x="-36" y="-50" width="72" height="32" rx="10"' + f('#9fb4c4') + '/><path d="M-36,-40 H36" stroke="#7d93a5" stroke-width="2"/>';
    if (v === 'solcell') s += '<rect x="-20" y="-60" width="40" height="12"' + f('#2b4a8e') + '/><path d="M-10,-60 v12 M0,-60 v12 M10,-60 v12" stroke="#8fb3ff" stroke-width="1.5"/>';
    return s + '<rect x="-62" y="-76" width="38" height="32" rx="8"' + f('#b8c9d6') + '/><path d="M-58,-76 l-4,-12 l10,8Z M-30,-76 l4,-12 l-10,8Z"' + f('#9fb4c4') + '/>' +
      '<circle cx="-52" cy="-62" r="6"' + f('#ffe066') + '/><circle cx="-36" cy="-62" r="6"' + f('#ffe066') + '/><rect x="-50" y="-52" width="14" height="4" rx="2" fill="' + K + '"/>';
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

window.ritaBild = function (b) {
  var s = '<svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">';
  s += (BG[b.bg] || BG.vinter)();
  for (var i = 0; i < (b.saker || []).length; i++) {
    var t = b.saker[i], fn = SAK[t[0]];
    if (!fn) continue;
    if (t.length === 1) { s += fn(); continue; }
    var sk = t[3] || 1;
    s += '<g transform="translate(' + t[1] + ',' + t[2] + ') scale(' + (t[4] ? -sk : sk) + ',' + sk + ')">' + fn(t[5]) + '</g>';
  }
  return s + '</svg>';
};
window.BILDSAKER = Object.keys(SAK);
window.BILDBG = Object.keys(BG);
})();
