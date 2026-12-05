/* Logikstegen: frågegeneratorer.
   Varje fråga byggs slumpmässigt så att samma typ ger många varianter.
   Alla frågor är logiska: allt man behöver veta står i frågan.

   LOGIK.fraga(niva)  -> { typ, q, bild, alt:[...], svar, forkl }
   niva = 90, 80, 70, 60, 50, 40, 30, 20 eller 10 (ungefär hur stor andel som klarar frågan).
   Testa med: node verktyg/logikstegen-test.mjs
*/
(function (G) {
  'use strict';
  var R = Math.random;
  function ri(a, b) { return a + Math.floor(R() * (b - a + 1)); }
  function pick(a) { return a[Math.floor(R() * a.length)]; }
  function blanda(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(R() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function perms(a) {
    if (a.length <= 1) return [a.slice()];
    var ut = [];
    a.forEach(function (x, i) { perms(a.slice(0, i).concat(a.slice(i + 1))).forEach(function (p) { ut.push([x].concat(p)); }); });
    return ut;
  }

  var FLICKOR = ['Ebba', 'Greta', 'Lova', 'Nora', 'Tyra', 'Ines', 'Maja', 'Alva', 'Saga', 'Wilma', 'Elsa', 'Stina'];
  var POJKAR = ['Hugo', 'Otto', 'Milo', 'Frans', 'Sixten', 'Ville', 'Leo', 'Oskar', 'Ali', 'Kalle', 'Nils', 'Arvid'];
  var ALLA = FLICKOR.concat(POJKAR);
  function namn(n, lista) {
    // Olika första bokstav gör frågorna lättare att läsa.
    var ut = [], sedda = {};
    blanda(lista || ALLA).forEach(function (x) { if (ut.length < n && !sedda[x[0]]) { sedda[x[0]] = 1; ut.push(x); } });
    return ut;
  }
  function hon(n) { return FLICKOR.indexOf(n) >= 0 ? 'hon' : 'han'; }
  function henne(n) { return FLICKOR.indexOf(n) >= 0 ? 'henne' : 'honom'; }
  var DAGAR = ['måndag', 'tisdag', 'onsdag', 'torsdag', 'fredag', 'lördag', 'söndag'];
  var JNK = ['Ja', 'Nej', 'Kan inte veta'];
  var ORDTAL = ['noll', 'ett', 'två', 'tre', 'fyra', 'fem', 'sex', 'sju', 'åtta', 'nio', 'tio', 'elva', 'tolv'];
  function plats(n) { return n + (n === 1 || n === 2 ? ':a' : ':e'); }
  function lista(a) { return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' och ' + a[a.length - 1]; }

  // Tre felsvar för ett taluppslag: först fällorna, sen tal i närheten.
  function nf(svar, fallor, min) {
    if (min == null) min = 0;
    var ut = [], ok = function (x) { return typeof x === 'number' && isFinite(x) && Math.round(x) === x && x >= min && x !== svar && ut.indexOf(x) < 0; };
    (fallor || []).forEach(function (x) { if (ut.length < 3 && ok(x)) ut.push(x); });
    var steg = Math.max(1, Math.round(Math.abs(svar) / 12));
    var nara = blanda([-3, -2, -1, 1, 2, 3, 4, -4]).map(function (d) { return svar + d * steg; });
    nara.forEach(function (x) { if (ut.length < 3 && ok(x)) ut.push(x); });
    for (var k = 5; ut.length < 3; k++) { if (ok(svar + k)) ut.push(svar + k); }
    return ut;
  }

  /* ---------------- talföljder ---------------- */
  function foljd(seq, nasta, forkl, fallor) {
    return { q: 'Vilket tal kommer sen?', bild: seq.join(', ') + ', ?', svar: nasta, fel: nf(nasta, fallor), forkl: forkl };
  }
  function aritm(s, d, n) {
    var seq = []; for (var i = 0; i < n; i++) seq.push(s + d * i);
    var sista = seq[n - 1];
    return foljd(seq, sista + d, d > 0 ? 'Talen ökar med ' + d + ' varje gång: ' + sista + ' + ' + d + ' = ' + (sista + d) + '.' : 'Talen minskar med ' + (-d) + ' varje gång: ' + sista + ' − ' + (-d) + ' = ' + (sista + d) + '.', [sista + 2 * d, sista - d, sista + d + 1]);
  }
  function geo(s, k, n) {
    var seq = [s]; for (var i = 1; i < n; i++) seq.push(seq[i - 1] * k);
    var sista = seq[n - 1];
    return foljd(seq, sista * k, 'Varje tal är ' + (k === 2 ? 'dubbelt så stort' : k + ' gånger så stort') + ' som talet före: ' + sista + ' · ' + k + ' = ' + sista * k + '.', [sista + (sista - seq[n - 2]), sista * k + k, sista * k - s]);
  }
  function rekursiv(start, f, n, forkl, fallor) {
    var seq = start.slice(); while (seq.length < n) seq.push(f(seq));
    var nasta = f(seq);
    return foljd(seq, nasta, forkl(seq, nasta), fallor ? fallor(seq, nasta) : null);
  }
  var FOLJDER = {
    90: [
      function () { var d = pick([1, 2, 5, 10]); return aritm(d === 10 ? 10 * ri(0, 5) : d === 5 ? 5 * ri(0, 4) : ri(0, 10), d, 4); },
      function () { return aritm(ri(1, 9), 2, 5); }
    ],
    80: [
      function () { var d = pick([2, 3, 5, 10]); return aritm(d * ri(6, 10) + ri(0, d - 1), -d, 4); },
      function () { return aritm(ri(1, 12), pick([3, 4]), 4); }
    ],
    70: [
      function () { return geo(ri(1, 5), 2, 4); },
      function () { var b = ri(1, 5), seq = [b * 32, b * 16, b * 8, b * 4]; return foljd(seq, b * 2, 'Varje tal är hälften av talet före: ' + b * 4 + ' / 2 = ' + b * 2 + '.', [b * 3, b * 4 - 4 * b + b, 0]); },
      function () { return aritm(ri(2, 20), ri(6, 12), 4); }
    ],
    60: [
      function () { var s = ri(1, 10); return rekursiv([s], function (q) { return q[q.length - 1] + q.length; }, 5, function (q, x) { return 'Talet ökar med 1, sen 2, sen 3 och så vidare. Nu ökar det med ' + q.length + ': ' + q[q.length - 1] + ' + ' + q.length + ' = ' + x + '.'; }, function (q, x) { return [x - 1, q[q.length - 1] + 4 + 1, x + 2]; }); },
      function () { var k = ri(1, 4), seq = [k * k, (k + 1) * (k + 1), (k + 2) * (k + 2), (k + 3) * (k + 3)], x = (k + 4) * (k + 4); return foljd(seq, x, 'Det är kvadrattal: ' + (k + 4) + ' · ' + (k + 4) + ' = ' + x + '.', [seq[3] + (seq[3] - seq[2]), x - 1, x + 2]); },
      function () { var a = ri(3, 6), b = ri(1, a - 1), s = ri(1, 10), seq = [s]; for (var i = 1; i < 6; i++) seq.push(seq[i - 1] + (i % 2 ? a : -b)); var x = seq[5] - b; return foljd(seq, x, 'Talen går upp ' + a + ' och ner ' + b + ' om vartannat. Nu är det dags att gå ner ' + b + ': ' + seq[5] + ' − ' + b + ' = ' + x + '.', [seq[5] + a, x - 1, x + 2]); }
    ],
    50: [
      function () { var a = ri(1, 3), b = ri(a, 4); return rekursiv([a, b], function (q) { return q[q.length - 1] + q[q.length - 2]; }, 6, function (q, x) { return 'Varje tal är summan av de två talen före: ' + q[q.length - 2] + ' + ' + q[q.length - 1] + ' = ' + x + '.'; }, function (q, x) { return [q[q.length - 1] + (q[q.length - 1] - q[q.length - 2]), x + 1, x - 2]; }); },
      function () { var a = ri(1, 5), d = pick([10, 5]), b = d * ri(1, 3), seq = [a, b, a + 1, b + d, a + 2, b + 2 * d]; return foljd(seq, a + 3, 'Det är två följder om vartannat: ' + a + ', ' + (a + 1) + ', ' + (a + 2) + ' och ' + b + ', ' + (b + d) + ', ' + (b + 2 * d) + '. Nu är det den första följdens tur: ' + (a + 3) + '.', [b + 3 * d, a + 2, b + 2 * d + 1]); },
      function () { return geo(ri(1, 3), 3, 4); }
    ],
    40: [
      function () { var k = ri(1, 3), seq = []; for (var n = k; n < k + 5; n++) seq.push(n * (n + 1)); var x = (k + 5) * (k + 6); return foljd(seq, x, 'Skillnaden ökar med 2 varje gång (' + (seq[1] - seq[0]) + ', ' + (seq[2] - seq[1]) + ', ' + (seq[3] - seq[2]) + ', ' + (seq[4] - seq[3]) + '). Nästa skillnad är ' + (x - seq[4]) + ': ' + seq[4] + ' + ' + (x - seq[4]) + ' = ' + x + '.', [seq[4] + (seq[4] - seq[3]), x + 2, x - 1]); },
      function () { var s = ri(1, 9); return rekursiv([s], function (q) { return q[q.length - 1] + Math.pow(2, q.length - 1); }, 5, function (q, x) { return 'Talet ökar med 1, 2, 4, 8 och så vidare (dubbelt så mycket varje gång). Nu ökar det med ' + (x - q[q.length - 1]) + ': ' + x + '.'; }, function (q, x) { return [q[q.length - 1] + 12, x + 1, x - 2]; }); },
      function () { var a = ri(2, 9), seq = [a, a * 2, a * 2 - 1, (a * 2 - 1) * 2, (a * 2 - 1) * 2 - 1]; return foljd(seq, seq[4] * 2, 'Talen dubblas och minskas med 1 om vartannat. Nu är det dags att dubbla: ' + seq[4] + ' · 2 = ' + seq[4] * 2 + '.', [seq[4] - 1, seq[4] * 2 - 1, seq[4] + 2]); }
    ],
    30: [
      function () { var s = ri(1, 3); return rekursiv([s], function (q) { return q[q.length - 1] * 2 + 1; }, 5, function (q, x) { return 'Varje tal dubblas och sen läggs 1 till: ' + q[q.length - 1] + ' · 2 + 1 = ' + x + '.'; }, function (q, x) { return [x - 1, x + 1, q[q.length - 1] * 2 - 1]; }); },
      function () { var a = ri(2, 4), b = ri(a + 1, 6); return rekursiv([a, b], function (q) { return q[q.length - 1] + q[q.length - 2]; }, 6, function (q, x) { return 'Varje tal är summan av de två talen före: ' + q[q.length - 2] + ' + ' + q[q.length - 1] + ' = ' + x + '.'; }, function (q, x) { return [q[q.length - 1] + (q[q.length - 1] - q[q.length - 2]), x + 1, x - 2]; }); },
      function () { var s = ri(2, 4); return rekursiv([s], function (q) { return q[q.length - 1] * 2 - 1; }, 5, function (q, x) { return 'Varje tal dubblas och sen dras 1 bort: ' + q[q.length - 1] + ' · 2 − 1 = ' + x + '.'; }, function (q, x) { return [x + 1, x - 2, q[q.length - 1] + (q[q.length - 1] - q[q.length - 2])]; }); }
    ],
    20: [
      function () { var c = pick([1, -1, 2, 3]), seq = []; for (var n = 1; n <= 5; n++) seq.push(n * n + c); var x = 36 + c; return foljd(seq, x, 'Det är kvadrattalen 1, 4, 9, 16, 25 ' + (c > 0 ? 'plus ' + c : 'minus ' + (-c)) + '. Nästa: 6 · 6 ' + (c > 0 ? '+ ' + c : '− ' + (-c)) + ' = ' + x + '.', [seq[4] + (seq[4] - seq[3]), x + 2, x - 1]); },
      function () { var s = ri(2, 4), seq = [s]; for (var i = 1; i < 5; i++) seq.push(i % 2 ? seq[i - 1] * 2 : seq[i - 1] + 1); var x = seq[4] * 2; return foljd(seq, x, 'Gånger 2 och plus 1 om vartannat. Nu är det gånger 2: ' + seq[4] + ' · 2 = ' + x + '.', [seq[4] + 1, x + 1, x - 2]); },
      function () { var seq = [1, 8, 27, 64]; return foljd(seq, 125, 'Det är 1·1·1, 2·2·2, 3·3·3, 4·4·4. Nästa är 5·5·5 = 125.', [100, 81, 128]); }
    ],
    10: [
      function () { var seq = [1, 2, 6, 24]; return foljd(seq, 120, 'Talet multipliceras med 2, 3, 4 och sen 5: 24 · 5 = 120.', [48, 96, 30]); },
      function () { var a = ri(1, 2); return rekursiv([a, a, a * 2], function (q) { return q[q.length - 1] + q[q.length - 2] + q[q.length - 3]; }, 6, function (q, x) { return 'Varje tal är summan av de tre talen före: ' + q.slice(-3).join(' + ') + ' = ' + x + '.'; }, function (q, x) { return [q[q.length - 1] + q[q.length - 2], x + 1, x - 2]; }); },
      function () { var s = ri(3, 5), seq = [s]; for (var i = 1; i < 5; i++) seq.push(i % 2 ? seq[i - 1] * 3 : seq[i - 1] - 2); var x = seq[4] * 3; return foljd(seq, x, 'Gånger 3 och minus 2 om vartannat. Nu är det gånger 3: ' + seq[4] + ' · 3 = ' + x + '.', [seq[4] - 2, x - 2, seq[4] * 2]); },
      function () { var s = ri(1, 4), seq = [s]; for (var i = 1; i < 5; i++) seq.push(seq[i - 1] + i * i); var x = seq[4] + 25; return foljd(seq, x, 'Talet ökar med 1, 4, 9, 16 (kvadrattal). Nu ökar det med 25: ' + seq[4] + ' + 25 = ' + x + '.', [seq[4] + 20, seq[4] + 16 + 9, x + 1]); }
    ]
  };

  /* ---------------- mönster med bilder ---------------- */
  var BILDSET = [['🔴', '🔵', '🟢', '🟡'], ['🐶', '🐱', '🐭', '🐰'], ['⭐', '🌙', '☀️', '☁️'], ['🍎', '🍌', '🍇', '🍓'], ['🔺', '🟦', '🟣', '🟧']];
  function monster(niva) {
    var set = blanda(pick(BILDSET));
    var mallar = niva >= 90 ? ['AB', 'ABC', 'AAB'] : ['ABB', 'AABB', 'ABBC', 'ABCB', 'AABC'];
    var m = pick(mallar), b = {};
    var symb = 'ABCD'.split(''); symb.forEach(function (s, i) { b[s] = set[i]; });
    var len = m.length * 2 + ri(0, m.length - 1);
    if (len < 5) len = 5;
    var rad = []; for (var i = 0; i < len; i++) rad.push(b[m[i % m.length]]);
    var svar = b[m[len % m.length]];
    var bitar = m.split('').map(function (s) { return b[s]; }).join('');
    return { q: 'Vad kommer sen i mönstret?', bild: rad.join(' ') + ' ❓', svar: svar, fel: set.filter(function (x) { return x !== svar; }), forkl: 'Mönstret ' + bitar + ' upprepas hela tiden. Nästa är ' + svar + '.' };
  }
  function rakna() {
    var set = blanda(pick(BILDSET)), a = set[0], b = set[1], n = ri(5, 9), rad = [];
    for (var i = 0; i < n; i++) rad.push(R() < 0.55 ? a : b);
    if (rad.indexOf(a) < 0) rad[0] = a; if (rad.indexOf(b) < 0) rad[1] = b;
    var antal = rad.filter(function (x) { return x === a; }).length;
    return { q: 'Hur många ' + a + ' finns det?', bild: rad.join(' '), svar: antal, fel: nf(antal, [rad.length, rad.length - antal], 1), forkl: 'Räkna bara ' + a + ': det är ' + antal + ' stycken. Resten är ' + b + '.' };
  }
  function storstTal() {
    var a = ri(1, 9), b = ri(1, 9); while (b === a) b = ri(1, 9);
    var tal = blanda([a * 10 + b, b * 10 + a, a * 10 + a, b * 10 + b]);
    var max = Math.max.apply(null, tal), fraga = R() < 0.5;
    var svar = fraga ? max : Math.min.apply(null, tal);
    return { q: 'Vilket tal är ' + (fraga ? 'störst' : 'minst') + '?', bild: tal.join('   '), svar: svar, fel: tal.filter(function (x) { return x !== svar; }), forkl: 'Titta först på tiotalssiffran (den första). ' + svar + ' är ' + (fraga ? 'störst' : 'minst') + '.', ordnad: true };
  }

  /* ---------------- jämförelser och ordning ---------------- */
  var REL = [
    ['längre än', 'längst', 'kortast', 'kortare än'],
    ['äldre än', 'äldst', 'yngst', 'yngre än'],
    ['snabbare än', 'snabbast', 'långsammast', 'långsammare än'],
    ['starkare än', 'starkast', 'svagast', 'svagare än']
  ];
  function ordning(n, fragaMitt) {
    var P = namn(n), r = pick(REL);
    // P[0] är störst. Kedjan beskrivs i blandad ordning och ibland baklänges.
    var pastaenden = [];
    for (var i = 0; i < n - 1; i++) pastaenden.push(R() < 0.5 || n === 2 ? P[i] + ' är ' + r[0] + ' ' + P[i + 1] + '.' : P[i + 1] + ' är ' + r[3] + ' ' + P[i] + '.');
    var fragor = [['Vem är ' + r[1] + '?', P[0]], ['Vem är ' + r[2] + '?', P[n - 1]]];
    if (fragaMitt && n >= 4) fragor = [['Vem är näst ' + r[1] + '?', P[1]], ['Vem är näst ' + r[2] + '?', P[n - 2]]];
    var f = pick(fragor);
    return { q: blanda(pastaenden).join(' ') + '\n' + f[0], svar: f[1], fel: P.filter(function (x) { return x !== f[1]; }), forkl: 'Ordningen från ' + r[1] + ' till ' + r[2] + ' blir: ' + P.join(', ') + '.' };
  }
  function tvaPersoner() {
    var P = namn(2), r = pick(REL), fr = R() < 0.5;
    return { q: P[0] + ' är ' + r[0] + ' ' + P[1] + '.\nVem är ' + (fr ? r[3].replace(' än', '') : r[0].replace(' än', '')) + '?', svar: fr ? P[1] : P[0], fel: [fr ? P[0] : P[1]], forkl: 'Om ' + P[0] + ' är ' + r[0] + ' ' + P[1] + ' så är ' + P[1] + ' ' + r[3] + ' ' + P[0] + '.', ordnad: true };
  }

  /* ---------------- vardagslogik ---------------- */
  var DAGORD = [[-2, 'i förrgår'], [-1, 'i går'], [1, 'i morgon'], [2, 'i övermorgon']];
  function dag(i) { return DAGAR[((i % 7) + 7) % 7]; }
  function veckodag(niva) {
    var idag = ri(0, 6), a, b, q, svar, forkl;
    if (niva >= 80) {
      a = pick(DAGORD); svar = dag(idag + a[0]);
      q = 'I dag är det ' + DAGAR[idag] + '. Vilken dag ' + (a[0] < 0 ? 'var' : 'är') + ' det ' + a[1] + '?';
      forkl = a[1].charAt(0).toUpperCase() + a[1].slice(1) + ' är ' + Math.abs(a[0]) + (Math.abs(a[0]) === 1 ? ' dag ' : ' dagar ') + (a[0] > 0 ? 'efter' : 'före') + ' i dag, alltså ' + svar + '.';
    } else if (niva >= 50) {
      a = pick(DAGORD); b = pick(DAGORD.filter(function (x) { return x[0] !== a[0] && x[0] !== -a[0]; }));
      q = 'Om ' + a[1] + ' var' + ' det ' + dag(idag + a[0]) + ', vilken dag är det ' + b[1] + '?';
      if (a[0] > 0) q = 'Om ' + a[1] + ' är det ' + dag(idag + a[0]) + ', vilken dag ' + (b[0] < 0 ? 'var' : 'är') + ' det ' + b[1] + '?';
      else q = 'Om det var ' + dag(idag + a[0]) + ' ' + a[1] + ', vilken dag ' + (b[0] < 0 ? 'var' : 'är') + ' det ' + b[1] + '?';
      svar = dag(idag + b[0]);
      forkl = 'Då är det ' + DAGAR[idag] + ' i dag. ' + b[1].charAt(0).toUpperCase() + b[1].slice(1) + ' är det ' + svar + '.';
    } else {
      var n = niva >= 30 ? ri(8, 20) : ri(20, 100); while (n % 7 === 0) n++;
      svar = dag(idag + n);
      q = 'I dag är det ' + DAGAR[idag] + '. Vilken veckodag är det om ' + n + ' dagar?';
      forkl = 'Var 7:e dag är det samma veckodag igen. ' + n + ' = ' + Math.floor(n / 7) + ' · 7 + ' + (n % 7) + ', så det blir ' + (n % 7) + (n % 7 === 1 ? ' dag' : ' dagar') + ' efter ' + DAGAR[idag] + ': ' + svar + '.';
    }
    var fel = [dag(DAGAR.indexOf(svar) + 1), dag(DAGAR.indexOf(svar) - 1), dag(DAGAR.indexOf(svar) + 2), dag(DAGAR.indexOf(svar) - 2)];
    return { q: q, svar: svar, fel: blanda(fel), forkl: forkl };
  }
  function ordProblem(niva) {
    var P = namn(3), saker = pick(['kulor', 'klistermärken', 'kort', 'pennor', 'stenar']);
    if (niva >= 90) {
      var djur = pick([['fåglar', 'sitter på en gren', 'flyger iväg', 'nya kommer'], ['barn', 'leker i parken', 'går hem', 'nya kommer dit'], ['ankor', 'simmar i dammen', 'går upp på land', 'nya simmar dit']]);
      var a = ri(3, 8), b = ri(1, a - 1), c = ri(1, 5), x = a - b + c;
      return { q: a + ' ' + djur[0] + ' ' + djur[1] + '. ' + b + ' ' + djur[2] + ' och ' + c + ' ' + djur[3] + '. Hur många ' + djur[0] + ' är det nu?', svar: x, fel: nf(x, [a + b + c, a - b, a + c]), forkl: a + ' − ' + b + ' + ' + c + ' = ' + x + '.' };
    }
    var o = ri(2, 6), d = ri(1, Math.min(4, 2 * o - 1)), s = 2 * o - d;
    return { q: P[0] + ' har ' + o + ' ' + saker + '. ' + P[1] + ' har dubbelt så många som ' + P[0] + '. ' + P[2] + ' har ' + d + ' färre än ' + P[1] + '. Hur många ' + saker + ' har ' + P[2] + '?', svar: s, fel: nf(s, [o - d, 2 * o, 2 * o + d]), forkl: P[1] + ' har ' + o + ' · 2 = ' + 2 * o + '. ' + P[2] + ' har ' + 2 * o + ' − ' + d + ' = ' + s + '.' };
  }
  function familj() {
    var mor = R() < 0.5, A = mor ? pick(FLICKOR) : pick(POJKAR);
    var typ = ri(0, 1), Bmor = R() < 0.5, B = (Bmor ? pick(FLICKOR) : pick(POJKAR));
    while (B === A) B = Bmor ? pick(FLICKOR) : pick(POJKAR);
    var C = pick(ALLA); while (C === A || C === B) C = pick(ALLA);
    var q, svar, fel, forkl;
    var foralder = Bmor ? 'mamma' : 'pappa';
    if (typ === 0) {
      q = A + ' är ' + B + 's ' + (mor ? 'mamma' : 'pappa') + '. ' + B + ' är ' + C + 's ' + foralder + '. Vad är ' + A + ' för ' + C + '?';
      svar = (Bmor ? 'mor' : 'far') + (mor ? 'mor' : 'far');
      fel = mor ? ['mormor', 'farmor', 'moster', 'faster'] : ['morfar', 'farfar', 'morbror', 'farbror'];
      forkl = A + ' är ' + foralder + 'ns ' + (mor ? 'mamma' : 'pappa') + '. ' + foralder.charAt(0).toUpperCase() + foralder.slice(1) + 'ns ' + (mor ? 'mamma' : 'pappa') + ' kallas ' + svar + '.';
    } else {
      q = A + ' är ' + B + 's ' + (mor ? 'syster' : 'bror') + '. ' + B + ' är ' + C + 's ' + foralder + '. Vad är ' + A + ' för ' + C + '?';
      svar = mor ? (Bmor ? 'moster' : 'faster') : (Bmor ? 'morbror' : 'farbror');
      fel = mor ? ['moster', 'faster', 'mormor', 'kusin'] : ['morbror', 'farbror', 'morfar', 'kusin'];
      forkl = A + ' är ' + foralder + 'ns ' + (mor ? 'syster' : 'bror') + '. ' + foralder.charAt(0).toUpperCase() + foralder.slice(1) + 'ns ' + (mor ? 'syster' : 'bror') + ' kallas ' + svar + '.';
    }
    return { q: q, svar: svar, fel: fel.filter(function (x) { return x !== svar; }), forkl: forkl };
  }
  function koPlats(niva) {
    var N = namn(1)[0];
    if (niva >= 70) {
      var n = ri(6, 12), p = ri(2, n - 2), x = n - p;
      return { q: 'I en kö står ' + n + ' barn. ' + N + ' står på plats ' + p + ' från början. Hur många står bakom ' + henne(N) + '?', svar: x, fel: nf(x, [x + 1, x - 1, p]), forkl: 'Det står ' + (p - 1) + ' framför ' + N + ' och ' + N + ' själv, alltså ' + p + '. Kvar bakom: ' + n + ' − ' + p + ' = ' + x + '.' };
    }
    var a = ri(3, 9), b = ri(3, 9), t = a + b - 1;
    return { q: N + ' står i en kö. ' + hon(N)[0].toUpperCase() + hon(N).slice(1) + ' är ' + plats(a) + ' från början och ' + plats(b) + ' från slutet. Hur många står i kön?', svar: t, fel: nf(t, [a + b, a + b + 1, a + b - 2]), forkl: a + ' + ' + b + ' = ' + (a + b) + ', men då har ' + N + ' räknats två gånger. Alltså ' + (a + b) + ' − 1 = ' + t + '.' };
  }
  function alder(niva) {
    var P = namn(2);
    if (niva >= 70) {
      var m = ri(4, 9), d = ri(1, 4), om = ri(2, 5), x = m + d + om;
      return { q: P[0] + ' är ' + d + ' år äldre än ' + P[1] + '. ' + P[1] + ' är ' + m + ' år. Hur gammal är ' + P[0] + ' om ' + om + ' år?', svar: x, fel: nf(x, [m + d, m + om, m - d + om]), forkl: P[0] + ' är ' + m + ' + ' + d + ' = ' + (m + d) + ' år nu. Om ' + om + ' år: ' + x + '.' };
    }
    if (niva >= 30) {
      // förälder P, barn C, om x år är P k gånger så gammal
      var k = pick([2, 3]), C = ri(3, 8), xx = ri(2, 8), Pp = k * (C + xx) - xx;
      if (Pp > 60) { k = 2; Pp = 2 * (C + xx) - xx; }
      return { q: 'En pappa är ' + Pp + ' år och hans dotter är ' + C + ' år. Om hur många år är pappan ' + (k === 2 ? 'dubbelt' : 'tre gånger') + ' så gammal som dottern?', svar: xx, fel: nf(xx, [Math.round(Pp / k) - C, xx + 2, xx - 1], 1), forkl: 'Om ' + xx + ' år är pappan ' + (Pp + xx) + ' och dottern ' + (C + xx) + '. ' + (C + xx) + ' · ' + k + ' = ' + (Pp + xx) + '.' };
    }
    if (niva >= 20) {
      var jag = ri(4, 8) * 2, h = jag / 2, nu = ri(jag + 5, jag + 30), s = nu - h;
      return { q: 'När jag var ' + jag + ' år var min syster hälften så gammal. Nu är jag ' + nu + ' år. Hur gammal är min syster?', svar: s, fel: nf(s, [nu / 2 === Math.round(nu / 2) ? nu / 2 : nu - jag, s - 1, s + h]), forkl: 'Systern är ' + h + ' år yngre än jag (' + jag + ' − ' + h + ' = ' + h + '). ' + nu + ' − ' + h + ' = ' + s + '.' };
    }
    var a = ri(2, 6), x3 = 3 * a;
    return { q: 'Om ' + a + ' år är ' + P[0] + ' dubbelt så gammal som ' + hon(P[0]) + ' var för ' + a + ' år sedan. Hur gammal är ' + P[0] + ' nu?', svar: x3, fel: nf(x3, [2 * a, 4 * a, x3 + 1]), forkl: 'Om ' + P[0] + ' är ' + x3 + ': om ' + a + ' år är ' + hon(P[0]) + ' ' + (x3 + a) + ', och för ' + a + ' år sedan var ' + hon(P[0]) + ' ' + (x3 - a) + '. ' + (x3 - a) + ' · 2 = ' + (x3 + a) + '.' };
  }
  function tankTal(niva) {
    var x = ri(2, 12), q, svar = x, forkl;
    if (niva >= 60) {
      var k = pick([2, 3]), a = ri(1, 9), r = k * x + a;
      q = 'Jag tänker på ett tal. Jag tar det gånger ' + k + ' och lägger till ' + a + '. Då får jag ' + r + '. Vilket tal tänker jag på?';
      forkl = 'Baklänges: ' + r + ' − ' + a + ' = ' + (r - a) + ', och ' + (r - a) + ' / ' + k + ' = ' + x + '.';
      return { q: q, svar: x, fel: nf(x, [r - a, Math.round(r / k), x + 1]), forkl: forkl };
    }
    x = 2 * ri(2, 12);
    var b = ri(2, 9), c = ri(1, 4), r2 = (x / 2 + b) * c;
    q = 'Jag tänker på ett tal. Jag delar det med 2, lägger till ' + b + ' och tar det gånger ' + c + '. Då får jag ' + r2 + '. Vilket tal tänker jag på?';
    if (c === 1) q = 'Jag tänker på ett tal. Jag delar det med 2 och lägger till ' + b + '. Då får jag ' + r2 + '. Vilket tal tänker jag på?';
    forkl = 'Baklänges: ' + (c > 1 ? r2 + ' / ' + c + ' = ' + r2 / c + ', ' : '') + r2 / c + ' − ' + b + ' = ' + (r2 / c - b) + ', och ' + (r2 / c - b) + ' · 2 = ' + x + '.';
    return { q: q, svar: x, fel: nf(x, [x / 2, r2 - b, x + 2]), forkl: forkl };
  }
  function vag(niva) {
    var e = blanda(['🍎', '🍌', '🍉', '🎃', '🍐', '🥕', '🍍']);
    var steg = niva >= 60 ? 2 : 3, k = [], rader = [];
    for (var i = 0; i < steg; i++) k.push(steg === 2 ? ri(2, 4) : ri(2, 3));
    for (i = 0; i < steg; i++) rader.push(new Array(k[i] + 1).join(e[i] + '') + ' = ' + e[i + 1]);
    var svar = k.reduce(function (a, b) { return a * b; }, 1);
    var summa = k.reduce(function (a, b) { return a + b; }, 0);
    return { q: 'Vågen väger lika på båda sidor. Hur många ' + e[0] + ' väger lika mycket som en ' + e[steg] + '?', bild: blanda(rader).join('\n'), svar: svar, fel: nf(svar, [summa, svar - k[0], svar + k[steg - 1]], 1), forkl: 'En ' + e[steg] + ' = ' + k[steg - 1] + ' ' + e[steg - 1] + (steg === 3 ? ' = ' + k[2] + ' · ' + k[1] + ' ' + e[1] : '') + '. Varje ' + e[1] + ' = ' + k[0] + ' ' + e[0] + '. Totalt ' + k.slice().reverse().join(' · ') + ' = ' + svar + ' ' + e[0] + '.' };
  }
  function klockan() {
    var h = ri(8, 19), m = 5 * ri(0, 11), dh = ri(0, 2), dm = 5 * ri(1, 11);
    if (dh === 0 && dm < 25) dm += 30;
    var slut = h * 60 + m + dh * 60 + dm, sh = Math.floor(slut / 60) % 24, sm = slut % 60;
    function t(H, M) { return H + ':' + (M < 10 ? '0' : '') + M; }
    var svar = t(sh, sm), aktivitet = pick(['Filmen', 'Matchen', 'Tågresan', 'Konserten', 'Kalaset']);
    var langd = (dh ? dh + (dh === 1 ? ' timme och ' : ' timmar och ') : '') + dm + ' minuter';
    var fel = [t(sh + 1, sm), t(sh, (sm + 50) % 60), t(Math.floor((h * 60 + m + dh * 100 + dm) / 60) % 24, (h * 60 + m + dh * 100 + dm) % 60), t((sh + 23) % 24, sm)].filter(function (x) { return x !== svar; });
    return { q: aktivitet + ' börjar ' + t(h, m) + ' och håller på i ' + langd + '. När är det slut?', svar: svar, fel: fel, forkl: t(h, m) + ' plus ' + langd + ' blir ' + svar + '.' };
  }

  /* ---------------- klassiska kluringar ---------------- */
  function handslag(niva) {
    var n = niva >= 50 ? ri(3, 5) : ri(5, 8), x = n * (n - 1) / 2;
    return { q: n + ' kompisar träffas. Alla skakar hand med alla andra, en gång var. Hur många handslag blir det?', svar: x, fel: nf(x, [n * (n - 1), n * n, n]), forkl: 'Den första skakar hand med ' + (n - 1) + ', nästa med ' + (n - 2) + ' nya och så vidare: ' + Array.apply(null, Array(n - 1)).map(function (_, i) { return n - 1 - i; }).join(' + ') + ' = ' + x + '.' };
  }
  function klipp() {
    var n = ri(3, 12), typ = pick([0, 1, 2]);
    if (typ === 0) return { q: 'Du ska såga en lång stock i ' + n + ' bitar. Hur många gånger måste du såga?', svar: n - 1, fel: nf(n - 1, [n, n + 1, n - 2], 1), forkl: 'Varje sågning gör en bit till. Från 1 bit till ' + n + ' bitar behövs ' + (n - 1) + ' sågningar.' };
    if (typ === 1) { var v = ri(3, 8), s = 5 * ri(2, 6); return { q: 'Det tar ' + s + ' sekunder att gå upp en trappa från en våning till nästa. Hur många sekunder tar det att gå från våning 1 till våning ' + v + '?', svar: (v - 1) * s, fel: nf((v - 1) * s, [v * s, (v - 2) * s, (v + 1) * s], 1), forkl: 'Från våning 1 till ' + v + ' är det ' + (v - 1) + ' trappor. ' + (v - 1) + ' · ' + s + ' = ' + (v - 1) * s + '.' }; }
    var d = pick([2, 3, 5]), l = d * ri(3, 8), st = l / d + 1;
    return { q: 'Ett staket är ' + l + ' meter långt. Det står en stolpe var ' + d + ':e meter, och en stolpe i varje ände. Hur många stolpar finns det?', svar: st, fel: nf(st, [l / d, l / d - 1, st + 1], 1), forkl: 'Det blir ' + l + ' / ' + d + ' = ' + l / d + ' mellanrum. Stolparna är en fler än mellanrummen: ' + st + '.' };
  }
  function strumpor(niva) {
    var farg = blanda(['röda', 'blå', 'gröna', 'gula', 'svarta']);
    var k = niva >= 40 ? 2 : pick([2, 3]), antal = [];
    for (var i = 0; i < k; i++) antal.push(ri(4, 10));
    var beskr = lista(antal.map(function (a, i) { return a + ' ' + farg[i]; }));
    var start = 'I en låda ligger ' + beskr + ' strumpor. Det är kolsvart. ';
    if (niva >= 40 || R() < 0.4) {
      var x = k + 1;
      return { q: start + 'Hur många strumpor måste du ta för att vara säker på att få två av samma färg?', svar: x, fel: nf(x, [Math.max.apply(null, antal) + 1, 2, x + 1], 2), forkl: 'Det finns bara ' + k + ' färger. Med ' + x + ' strumpor måste minst två ha samma färg.' };
    }
    var ovr = antal.slice(1).reduce(function (a, b) { return a + b; }, 0), y = ovr + 2;
    return { q: start + 'Hur många strumpor måste du ta för att vara säker på att få två ' + farg[0] + '?', svar: y, fel: nf(y, [k + 1, ovr + 1, 2 + 1], 2), forkl: 'Otur: du kan först få alla ' + ovr + ' som inte är ' + farg[0] + '. Sen behövs 2 till: ' + ovr + ' + 2 = ' + y + '.' };
  }
  function benHuvud() {
    var djur = pick([['höns', 'grisar'], ['ankor', 'kaniner'], ['fåglar', 'katter']]);
    var h = ri(4, 10), f = ri(1, h - 1), b = 2 * (h - f) + 4 * f;
    var fyra = djur[1];
    return { q: 'På en gård finns bara ' + djur[0] + ' och ' + djur[1] + '. Tillsammans har de ' + h + ' huvuden och ' + b + ' ben. Hur många ' + fyra + ' finns det?', svar: f, fel: nf(f, [h - f, b / 4 === Math.round(b / 4) ? b / 4 : f + 2, f - 1], 1), forkl: 'Om alla vore ' + djur[0] + ' skulle det vara ' + 2 * h + ' ben. Det är ' + (b - 2 * h) + ' ben för mycket, och varje ' + fyra.replace(/er$/, '').replace(/ar$/, '') + ' har 2 extra ben. ' + (b - 2 * h) + ' / 2 = ' + f + '.' };
  }
  function omkorning() {
    var p = ri(2, 6), typ = ri(0, 1);
    if (typ === 0) return { q: 'Du springer ett lopp. Precis innan mål springer du förbi den som ligger på plats ' + p + '. Vilken plats har du nu?', svar: plats(p), fel: [plats(p - 1), plats(p + 1), plats(p + 2)].filter(function (x) { return x !== plats(0); }).concat([plats(p + 3)]), forkl: 'Du tar över platsen från den du springer förbi. Du blir ' + plats(p) + ', inte ' + plats(p - 1) + '.' };
    var n = ri(2, 3), start = ri(2, 5), slut = start + n;
    return { q: 'Du ligger ' + plats(start) + ' i ett cykellopp. ' + (n === 2 ? 'Två' : 'Tre') + ' cyklister kör om dig, och sen kör du om en av dem igen. Vilken plats har du nu?', svar: plats(slut - 1), fel: [plats(start), plats(slut), plats(start - 1), plats(slut + 1)].filter(function (x) { return x !== plats(slut - 1) && x !== plats(0); }), forkl: 'Du åker ner ' + n + ' platser till ' + plats(slut) + ' och upp en till ' + plats(slut - 1) + '.' };
  }
  function syskon() {
    var flicka = R() < 0.5, N = flicka ? pick(FLICKOR) : pick(POJKAR);
    var br = ri(1, 4), sy = ri(1, 4);
    if (flicka) {
      // N har br bröder. Varje bror har sy systrar (inklusive N). sy >= 1.
      var t = br + sy;
      return { q: N + ' har ' + br + (br === 1 ? ' bror' : ' bröder') + '. Varje bror har ' + sy + (sy === 1 ? ' syster' : ' systrar') + '. Hur många barn finns det i familjen?', svar: t, fel: nf(t, [br + sy + 1, br + br * sy + 1, br * sy], 1), forkl: 'Det är ' + br + (br === 1 ? ' pojke' : ' pojkar') + '. Bröderna har ' + sy + (sy === 1 ? ' syster, och det är ' + N + ' själv' : ' systrar, och ' + N + ' är en av dem') + '. ' + br + ' + ' + sy + ' = ' + t + ' barn.' };
    }
    var t2 = sy + br + 1;
    return { q: N + ' har ' + sy + (sy === 1 ? ' syster' : ' systrar') + ' och ' + br + (br === 1 ? ' bror' : ' bröder') + '. Hur många pojkar finns det i familjen?', svar: br + 1, fel: nf(br + 1, [br, t2, sy], 1), forkl: 'Glöm inte ' + N + ' själv: ' + br + ' + 1 = ' + (br + 1) + ' pojkar.' };
  }
  function tag() {
    var v1 = pick([40, 50, 60, 70, 80]), v2 = pick([20, 30, 40, 50, 60]), t = ri(2, 4), d = (v1 + v2) * t;
    return { q: 'Två tåg är ' + d + ' km från varandra och kör mot varandra. Det ena kör ' + v1 + ' km/h och det andra ' + v2 + ' km/h. Hur många timmar tar det innan de möts?', svar: t, fel: nf(t, [t * 2, t + 1, t - 1], 1), forkl: 'Tillsammans kommer de ' + (v1 + v2) + ' km närmare varandra varje timme. ' + d + ' / ' + (v1 + v2) + ' = ' + t + '.' };
  }
  function bollOchKlubba() {
    var sak = pick([['En boll och ett slagträ', 'Slagträet', 'bollen'], ['En bok och en penna', 'Boken', 'pennan'], ['En glass och en klubba', 'Glassen', 'klubban'], ['Ett par skor och ett par skosnören', 'Skorna', 'skosnörena']]);
    var b = ri(1, 15) * 5, d = 10 * ri(3, 12), T = 2 * b + d;
    return { q: sak[0] + ' kostar ' + T + ' kr tillsammans. ' + sak[1] + ' kostar ' + d + ' kr mer än ' + sak[2] + '. Vad kostar ' + sak[2] + '?', svar: b + ' kr', fel: [(T - d) + ' kr', (b + 5) + ' kr', (b * 2) + ' kr', (T / 2) + ' kr'].filter(function (x) { return x !== b + ' kr'; }), forkl: 'Om ' + sak[2] + ' kostar ' + b + ' kr kostar ' + sak[1].toLowerCase() + ' ' + (b + d) + ' kr. ' + b + ' + ' + (b + d) + ' = ' + T + '. (' + (T - d) + ' kr är fällan: då blir det ' + (T - d + T) + ' kr.)' };
  }
  function maskiner(niva) {
    if (niva >= 20 || R() < 0.5) {
      var n = ri(3, 8), m = pick([50, 100, 20, 30]);
      var s = pick([['maskiner', 'gör', 'leksaker', 'minuter'], ['robotar', 'bygger', 'bilar', 'minuter'], ['bagare', 'bakar', 'tårtor', 'timmar']]);
      return { q: n + ' ' + s[0] + ' ' + s[1] + ' ' + n + ' ' + s[2] + ' på ' + n + ' ' + s[3] + '. Hur många ' + s[3] + ' tar det för ' + m + ' ' + s[0] + ' att göra ' + m + ' ' + s[2] + '?', svar: n, fel: nf(n, [m, 1, m / n === Math.round(m / n) ? m / n : n + 1], 1), forkl: 'Varje ' + s[0].replace(/(ar|er|e)$/, '') + ' gör en sak på ' + n + ' ' + s[3] + '. Med ' + m + ' som jobbar samtidigt blir ' + m + ' saker klara på ' + n + ' ' + s[3] + '.' };
    }
    var k = ri(2, 5), d = pick([2, 3]);
    return { q: k + ' katter fångar ' + k + ' möss på ' + k + ' minuter. Hur många katter behövs för att fånga ' + k * d * 10 + ' möss på ' + k * 10 + ' minuter?', svar: k * d, fel: nf(k * d, [k * d * 10, k, k * 10], 1), forkl: 'En katt fångar en mus på ' + k + ' minuter, alltså 10 möss på ' + k * 10 + ' minuter. För ' + k * d * 10 + ' möss behövs ' + k * d * 10 + ' / 10 = ' + k * d + ' katter.' };
  }
  function nackros() {
    var D = ri(10, 60), del = pick([['halva', 1], ['en fjärdedel av', 2]]);
    var sak = pick([['Näckrosorna i en sjö blir dubbelt så många varje dag.', 'täcka', 'sjön'], ['Ett mögel på en brödbit blir dubbelt så stort varje dag.', 'täcka', 'brödbiten'], ['Ett lager löv på en gräsmatta blir dubbelt så stort varje dag.', 'täcka', 'gräsmattan']]);
    var x = D - del[1];
    return { q: sak[0] + ' Efter ' + D + ' dagar täcker det hela ' + sak[2] + '. Efter hur många dagar täckte det ' + del[0] + ' ' + sak[2] + '?', svar: x, fel: nf(x, [D / 2 === Math.round(D / 2) ? D / 2 : D - 3, D / 4 === Math.round(D / 4) ? D / 4 : D + 1, x - 1], 1), forkl: 'Det dubblas varje dag. Dagen innan det var helt täckt var det halvt' + (del[1] === 2 ? ', och dagen innan dess en fjärdedel' : '') + ': dag ' + x + '.' };
  }
  function snigel(niva) {
    var upp = ri(3, 5), ner = ri(1, upp - 1), h = niva >= 20 ? ri(8, 14) : ri(15, 30);
    if (h <= upp) h = upp + 3;
    var dagar = Math.ceil((h - upp) / (upp - ner)) + 1;
    var nett = h / (upp - ner);
    return { q: 'En snigel ska upp ur en brunn som är ' + h + ' meter djup. Varje dag kryper den ' + upp + ' meter upp. Varje natt glider den ' + ner + ' meter ner. Vilken dag kommer den upp?', svar: dagar, fel: nf(dagar, [Math.ceil(nett), dagar + 1, dagar - 1], 1), forkl: 'Efter ' + (dagar - 1) + ' dagar och nätter har den kommit ' + (dagar - 1) * (upp - ner) + ' m. Dag ' + dagar + ' kryper den ' + upp + ' m till och når ' + ((dagar - 1) * (upp - ner) + upp) + ' m, då är den uppe innan den hinner glida ner.' };
  }
  function klockslag() {
    var k = pick([3, 4, 5, 6]), del = pick([1, 2, 3]), t = (k - 1) * del, m = pick([8, 10, 12]);
    var x = (m - 1) * del;
    return { q: 'En kyrkklocka slår ' + k + ' slag. Från första till sista slaget tar det ' + t + ' sekunder. Hur många sekunder tar det från första till sista slaget när den slår ' + m + '?', svar: x, fel: nf(x, [m * t / k === Math.round(m * t / k) ? m * t / k : x + 2, m * del, x - del], 1), forkl: k + ' slag har ' + (k - 1) + ' mellanrum, så varje mellanrum är ' + del + ' s. ' + m + ' slag har ' + (m - 1) + ' mellanrum: ' + (m - 1) + ' · ' + del + ' = ' + x + '.' };
  }
  function sidor(niva) {
    var N = niva >= 20 ? ri(20, 99) : ri(100, 199);
    var x = N < 100 ? 9 + 2 * (N - 9) : 9 + 180 + 3 * (N - 99);
    return { q: 'En bok har ' + N + ' sidor. Varje sida har ett sidnummer. Hur många siffror behövs för att skriva alla sidnummer från 1 till ' + N + '?', svar: x, fel: nf(x, [N < 100 ? 2 * N : 3 * N, N < 100 ? x - 9 : x + 9, x + 1], 1), forkl: N < 100 ? 'Sidorna 1–9 har en siffra var (9 siffror). Sidorna 10–' + N + ' är ' + (N - 9) + ' sidor med två siffror (' + 2 * (N - 9) + '). 9 + ' + 2 * (N - 9) + ' = ' + x + '.' : 'Sidorna 1–9: 9 siffror. 10–99: 90 · 2 = 180. 100–' + N + ': ' + (N - 99) + ' · 3 = ' + 3 * (N - 99) + '. Totalt ' + x + '.' };
  }
  function ring() {
    var n = 2 * ri(6, 15), a = ri(1, n / 2), b = a + n / 2;
    return { q: 'Några barn står i en ring med lika långt mellan sig och räknar 1, 2, 3 och så vidare. Barn nummer ' + a + ' står mitt emot barn nummer ' + b + '. Hur många barn är det?', svar: n, fel: nf(n, [b, b - a, n + 1], 2), forkl: 'Mellan ' + a + ' och ' + b + ' är det halva ringen: ' + (b - a) + ' steg. Hela ringen är dubbelt så stor: ' + n + '.' };
  }

  /* ---------------- slutledning (syllogismer och om-då) ---------------- */
  var KRYP = [['blip', 'blipar'], ['zork', 'zorkar'], ['flonk', 'flonkar'], ['trull', 'trullar'], ['snirr', 'snirrar'], ['plopp', 'ploppar'], ['vresk', 'vreskar'], ['mupp', 'muppar']];
  var EGENSKAP = [['kan simma', 'Kan {x} simma?', 'kan inte simma'], ['kan flyga', 'Kan {x} flyga?', 'kan inte flyga'], ['har tre ben', 'Har {x} tre ben?', 'har inte tre ben'], ['äter sten', 'Äter {x} sten?', 'äter inte sten'], ['sjunger på natten', 'Sjunger {x} på natten?', 'sjunger inte på natten'], ['har blå prickar', 'Har {x} blå prickar?', 'har inte blå prickar'], ['bor i träd', 'Bor {x} i träd?', 'bor inte i träd']];
  var SYLL = {
    ja: function (A, B, E, x) { return { q: 'Alla ' + A[1] + ' ' + E[0] + '. ' + x + ' är en ' + A[0] + '. ' + E[1].replace('{x}', x), svar: 'Ja', forkl: x + ' är en ' + A[0] + ', och alla ' + A[1] + ' ' + E[0] + '. Alltså ja.' }; },
    inga: function (A, B, E, x) { return { q: 'Inga ' + A[1] + ' ' + E[0] + '. ' + x + ' är en ' + A[0] + '. ' + E[1].replace('{x}', x), svar: 'Nej', forkl: 'Ingen ' + A[0] + ' ' + E[0] + ', och ' + x + ' är en ' + A[0] + '. Alltså nej.' }; },
    omvand: function (A, B, E, x) { return { q: 'Alla ' + A[1] + ' ' + E[0] + '. ' + x + ' ' + E[0] + '. Är ' + x + ' en ' + A[0] + '?', svar: 'Kan inte veta', forkl: 'Det står inte att bara ' + A[1] + ' ' + E[0] + '. Något annat kan också göra det, så vi kan inte veta.' }; },
    kedja: function (A, B, E, x) { return { q: 'Alla ' + A[1] + ' är ' + B[1] + '. Alla ' + B[1] + ' ' + E[0] + '. ' + x + ' är en ' + A[0] + '. ' + E[1].replace('{x}', x), svar: 'Ja', forkl: x + ' är en ' + A[0] + ', alltså också en ' + B[0] + '. Alla ' + B[1] + ' ' + E[0] + '. Alltså ja.' }; },
    kedjaInga: function (A, B, E, x) { return { q: 'Alla ' + A[1] + ' är ' + B[1] + '. Inga ' + B[1] + ' ' + E[0] + '. ' + x + ' är en ' + A[0] + '. ' + E[1].replace('{x}', x), svar: 'Nej', forkl: x + ' är en ' + A[0] + ', alltså också en ' + B[0] + '. Inga ' + B[1] + ' ' + E[0] + '. Alltså nej.' }; },
    inteMedlem: function (A, B, E, x) { return { q: 'Alla ' + A[1] + ' ' + E[0] + '. ' + x + ' ' + E[2] + '. Är ' + x + ' en ' + A[0] + '?', svar: 'Nej', forkl: 'Alla ' + A[1] + ' ' + E[0] + ', men ' + x + ' ' + E[2] + '. Alltså kan ' + x + ' inte vara en ' + A[0] + '.' }; },
    inteA: function (A, B, E, x) { return { q: 'Alla ' + A[1] + ' ' + E[0] + '. ' + x + ' är inte en ' + A[0] + '. ' + E[1].replace('{x}', x), svar: 'Kan inte veta', forkl: 'Det står bara något om ' + A[1] + '. Om djur som inte är ' + A[1] + ' vet vi ingenting, så vi kan inte veta.' }; },
    vissa: function (A, B, E, x) { return { q: 'Vissa ' + A[1] + ' ' + E[0] + '. ' + x + ' är en ' + A[0] + '. ' + E[1].replace('{x}', x), svar: 'Kan inte veta', forkl: 'Bara vissa ' + A[1] + ' ' + E[0] + ', inte alla. ' + x + ' kan vara en av dem eller inte.' }; },
    vissaKedja: function (A, B, E, x) { return { q: 'Alla ' + A[1] + ' är ' + B[1] + '. Vissa ' + B[1] + ' ' + E[0] + '. ' + x + ' är en ' + A[0] + '. ' + E[1].replace('{x}', x), svar: 'Kan inte veta', forkl: x + ' är en ' + B[0] + ', men bara vissa ' + B[1] + ' ' + E[0] + '. Det kan vara andra ' + B[1] + ' än ' + A[1] + '. Vi kan inte veta.' }; },
    ingaOmvand: function (A, B, E, x) { return { q: 'Inga ' + A[1] + ' ' + E[0] + '. ' + x + ' ' + E[0] + '. Är ' + x + ' en ' + A[0] + '?', svar: 'Nej', forkl: 'Ingen ' + A[0] + ' ' + E[0] + '. Eftersom ' + x + ' gör det kan ' + x + ' inte vara en ' + A[0] + '.' }; }
  };
  var SYLL_NIVA = { 70: ['ja', 'ja', 'inga'], 60: ['ja', 'inga', 'ingaOmvand'], 50: ['omvand', 'ja', 'inga', 'kedja'], 40: ['kedja', 'omvand', 'inteMedlem'], 30: ['kedjaInga', 'inteMedlem', 'inteA', 'omvand'], 20: ['vissa', 'inteA', 'vissaKedja', 'kedjaInga'], 10: ['vissaKedja', 'inteA', 'ingaOmvand', 'kedjaInga'] };
  function syllogism(niva) {
    var k = blanda(KRYP), E = pick(EGENSKAP), x = pick(['Pip', 'Tuss', 'Bobbo', 'Fnurr', 'Lirr', 'Kvitt']);
    var r = SYLL[pick(SYLL_NIVA[niva])](k[0], k[1], E, x);
    r.q = 'Fantasidjur! ' + r.q; r.fel = JNK.filter(function (s) { return s !== r.svar; }); r.ordnad = true;
    return r;
  }
  var OMDA = [
    { om: 'det regnar', da: 'tar Ola med sig paraply', qOm: 'Regnar det?', qDa: 'Har Ola paraply med sig?', ejOm: 'Det regnar inte.', ejDa: 'Ola har inget paraply med sig.', jaOm: 'Det regnar.', jaDa: 'Ola har paraply med sig.' },
    { om: 'det är lördag', da: 'äter Lisa glass', qOm: 'Är det lördag?', qDa: 'Äter Lisa glass?', ejOm: 'Det är inte lördag.', ejDa: 'Lisa äter ingen glass i dag.', jaOm: 'Det är lördag.', jaDa: 'Lisa äter glass i dag.' },
    { om: 'lampan är tänd', da: 'är Max hemma', qOm: 'Är lampan tänd?', qDa: 'Är Max hemma?', ejOm: 'Lampan är släckt.', ejDa: 'Max är inte hemma.', jaOm: 'Lampan är tänd.', jaDa: 'Max är hemma.' },
    { om: 'hunden skäller', da: 'står någon vid dörren', qOm: 'Skäller hunden?', qDa: 'Står någon vid dörren?', ejOm: 'Hunden skäller inte.', ejDa: 'Ingen står vid dörren.', jaOm: 'Hunden skäller.', jaDa: 'Någon står vid dörren.' },
    { om: 'det har snöat', da: 'åker Sara pulka', qOm: 'Har det snöat?', qDa: 'Åker Sara pulka?', ejOm: 'Det har inte snöat.', ejDa: 'Sara åker inte pulka.', jaOm: 'Det har snöat.', jaDa: 'Sara åker pulka.' }
  ];
  function omDa(niva) {
    var s = pick(OMDA), typer = niva >= 40 ? ['mp', 'mt'] : ['mt', 'ac', 'da'];
    var t = pick(typer), regel = 'Regel: Om ' + s.om + ', så ' + s.da + '. Alltid!\n', q, svar, forkl;
    if (t === 'mp') { q = regel + s.jaOm + ' ' + s.qDa; svar = 'Ja'; forkl = 'Regeln säger att det alltid händer när ' + s.om + '. Alltså ja.'; }
    if (t === 'mt') { q = regel + s.ejDa + ' ' + s.qOm; svar = 'Nej'; forkl = 'Om ' + s.om + ' skulle det ha hänt. Det hände inte, alltså nej.'; }
    if (t === 'ac') { q = regel + s.jaDa + ' ' + s.qOm; svar = 'Kan inte veta'; forkl = 'Regeln säger inte att det BARA händer när ' + s.om + '. Det kan ha andra orsaker.'; }
    if (t === 'da') { q = regel + s.ejOm + ' ' + s.qDa; svar = 'Kan inte veta'; forkl = 'Regeln säger bara vad som händer när ' + s.om + '. Annars kan det bli hur som helst.'; }
    return { q: q, svar: svar, fel: JNK.filter(function (x) { return x !== svar; }), forkl: forkl, ordnad: true };
  }

  /* ---------------- pussel med ledtrådar (löses med datorn för att vara säker) ---------------- */
  // Väljer ledtrådar tills bara en lösning ger svaret, och tar sen bort onödiga ledtrådar.
  function valjLedtradar(pool, losningar, svarAv, maxAntal) {
    function svarsMangd(ledtr) {
      var s = {}; losningar.forEach(function (L) { if (ledtr.every(function (c) { return c.f(L); })) s[svarAv(L)] = 1; });
      return Object.keys(s);
    }
    var valda = [], kvar = blanda(pool);
    while (svarsMangd(valda).length > 1 && kvar.length) {
      var c = kvar.shift(), fore = losningar.filter(function (L) { return valda.every(function (v) { return v.f(L); }); }).length;
      var efter = losningar.filter(function (L) { return valda.every(function (v) { return v.f(L); }) && c.f(L); }).length;
      if (efter < fore) valda.push(c);
    }
    if (svarsMangd(valda).length !== 1) return null;
    for (var i = valda.length - 1; i >= 0; i--) {
      var utan = valda.slice(0, i).concat(valda.slice(i + 1));
      if (svarsMangd(utan).length === 1) valda = utan;
    }
    return valda.length <= maxAntal ? valda : null;
  }
  function koPussel(n) {
    var maxL = n === 3 ? 3 : n === 4 ? 4 : 5;
    for (var forsok = 0; forsok < 300; forsok++) {
      var P = namn(n), ko = blanda(P), pos = {};
      ko.forEach(function (p, i) { pos[p] = i; });
      var fragor = [['Vem står först i kön?', function (L) { return L[0]; }, 'forst'], ['Vem står sist i kön?', function (L) { return L[n - 1]; }, 'sist']];
      if (n % 2) fragor.push(['Vem står i mitten av kön?', function (L) { return L[(n - 1) / 2]; }, 'mitt']);
      var x = ko[ri(0, n - 2)];
      if (n >= 4) fragor.push(['Vem står direkt bakom ' + x + '?', function (L) { return L[L.indexOf(x) + 1] || '-'; }, 'bakom' + x]);
      var F = pick(fragor), pool = [];
      P.forEach(function (p) {
        var i = pos[p];
        if (i === 0 && F[2] !== 'forst') pool.push({ t: p + ' står först.', f: function (L) { return L[0] === p; } });
        if (i === n - 1 && F[2] !== 'sist') pool.push({ t: p + ' står sist.', f: function (L) { return L[n - 1] === p; } });
        if (i !== 0) pool.push({ t: p + ' står inte först.', f: function (L) { return L[0] !== p; } });
        if (i !== n - 1) pool.push({ t: p + ' står inte sist.', f: function (L) { return L[n - 1] !== p; } });
        if (n % 2 && i === (n - 1) / 2 && F[2] !== 'mitt') pool.push({ t: p + ' står i mitten.', f: function (L) { return L.indexOf(p) === (n - 1) / 2; } });
      });
      P.forEach(function (a) {
        P.forEach(function (b) {
          if (a === b) return;
          var d = pos[b] - pos[a];
          if (d === 1 && F[2] !== 'bakom' + a) pool.push({ t: b + ' står direkt bakom ' + a + '.', f: function (L) { return L.indexOf(b) - L.indexOf(a) === 1; } });
          if (d > 1) pool.push({ t: a + ' står någonstans före ' + b + '.', f: function (L) { return L.indexOf(a) < L.indexOf(b); } });
          if (a < b && Math.abs(d) === 1) pool.push({ t: a + ' och ' + b + ' står bredvid varandra.', f: function (L) { return Math.abs(L.indexOf(a) - L.indexOf(b)) === 1; } });
          if (a < b && Math.abs(d) > 1) pool.push({ t: a + ' och ' + b + ' står inte bredvid varandra.', f: function (L) { return Math.abs(L.indexOf(a) - L.indexOf(b)) !== 1; } });
        });
      });
      var L = valjLedtradar(pool, perms(P), F[1], maxL);
      if (!L || L.length < 2) continue;
      var svar = F[1](ko);
      return { q: lista(P) + ' står i en kö. ' + L.map(function (c) { return c.t; }).join(' ') + '\n' + F[0], svar: svar, fel: P.filter(function (p) { return p !== svar && !(F[2] === 'bakom' + x && p === x); }), forkl: 'Det enda som stämmer med alla ledtrådar: kön är ' + ko.join(', ') + ' (först till sist).', koll: { pool: L, losningar: perms(P), svarAv: F[1] } };
    }
    return null;
  }
  var DJUR = [['katt', 'katten'], ['hund', 'hunden'], ['kanin', 'kaninen'], ['hamster', 'hamstern']];
  var FARG = [['röd', 'röda'], ['blå', 'blå'], ['grön', 'gröna'], ['gul', 'gula']];
  function agarPussel(niva) {
    var tva = niva <= 20, n = niva <= 10 ? 3 : niva <= 20 ? 3 : niva <= 30 ? 4 : 3;
    var maxL = tva ? (niva <= 10 ? 5 : 4) : (n === 4 ? 4 : 3);
    for (var forsok = 0; forsok < 300; forsok++) {
      var P = namn(n), D = blanda(DJUR).slice(0, n), Fa = blanda(FARG).slice(0, n);
      var dIdx = blanda([0, 1, 2, 3].slice(0, n)), fIdx = blanda([0, 1, 2, 3].slice(0, n));
      // lösning: person i har djur D[dIdx[i]] och tröja Fa[fIdx[i]]
      var lagen = [];
      perms([0, 1, 2, 3].slice(0, n)).forEach(function (pd) {
        if (tva) perms([0, 1, 2, 3].slice(0, n)).forEach(function (pf) { lagen.push({ d: pd, f: pf }); });
        else lagen.push({ d: pd, f: null });
      });
      var pool = [];
      P.forEach(function (p, i) {
        D.forEach(function (d, j) {
          if (dIdx[i] === j) pool.push({ t: p + ' har ' + d[1] + '.', f: function (L) { return L.d[i] === j; } });
          else pool.push({ t: p + ' har inte ' + d[1] + '.', f: function (L) { return L.d[i] !== j; } });
        });
        if (tva) Fa.forEach(function (c, j) {
          if (fIdx[i] === j) pool.push({ t: p + ' har ' + c[0] + ' tröja.', f: function (L) { return L.f[i] === j; } });
          else pool.push({ t: p + ' har inte ' + c[0] + ' tröja.', f: function (L) { return L.f[i] !== j; } });
        });
      });
      if (tva) D.forEach(function (d, j) {
        Fa.forEach(function (c, k) {
          var agare = dIdx.indexOf(j), sant = fIdx[agare] === k;
          pool.push({ t: 'Den som har ' + d[1] + ' har ' + (sant ? '' : 'inte ') + c[0] + ' tröja.', f: function (L) { var a = L.d.indexOf(j); return (L.f[a] === k) === sant; } });
        });
      });
      var F;
      if (!tva || R() < 0.4) { var jd = ri(0, n - 1); F = ['Vem har ' + D[jd][1] + '?', function (L) { return P[L.d.indexOf(jd)]; }]; }
      else { var jd2 = ri(0, n - 1); F = ['Vilken färg har tröjan hos den som har ' + D[jd2][1] + '?', function (L) { return Fa[L.f[L.d.indexOf(jd2)]][0]; }]; }
      // dela inte ut svaret direkt
      var fraga = F[0];
      pool = pool.filter(function (c) { return !(/ har (katten|hunden|kaninen|hamstern)\.$/.test(c.t) && fraga.indexOf(c.t.split(' har ')[1].replace('.', '')) >= 0); });
      var Lt = valjLedtradar(pool, lagen, F[1], maxL);
      if (!Lt || Lt.length < 2) continue;
      var sol = { d: dIdx, f: fIdx }, svar = F[1](sol);
      var start = lista(P) + ' har var sitt husdjur: ' + lista(D.map(function (d) { return 'en ' + d[0]; })) + '.' + (tva ? ' De har också var sin tröja: ' + lista(Fa.map(function (c) { return c[0]; })) + '.' : '');
      var alt = F[0].indexOf('färg') > 0 ? Fa.map(function (c) { return c[0]; }) : P;
      return { q: start + ' ' + Lt.map(function (c) { return c.t; }).join(' ') + '\n' + F[0], svar: svar, fel: alt.filter(function (x) { return x !== svar; }), forkl: 'Det enda som stämmer: ' + P.map(function (p, i) { return p + ' har ' + D[dIdx[i]][1] + (tva ? ' och ' + Fa[fIdx[i]][0] + ' tröja' : ''); }).join(', ') + '.', koll: { pool: Lt, losningar: lagen, svarAv: F[1] } };
    }
    return null;
  }
  function arligaLurare(n) {
    for (var forsok = 0; forsok < 400; forsok++) {
      var P = namn(n), stmts = [];
      var talare = n === 2 ? (R() < 0.5 ? [0, 1] : [ri(0, 1)]) : blanda([0, 1, 2]).slice(0, ri(2, 3));
      talare.forEach(function (s) {
        var andra = P.map(function (_, i) { return i; }).filter(function (i) { return i !== s; }), t = pick(andra);
        var typer = [
          [P[t] + ' är en lurare.', function (h) { return !h[t]; }],
          [P[t] + ' är ärlig.', function (h) { return h[t]; }],
          ['Jag och ' + P[t] + ' är av samma sort.', function (h) { return h[s] === h[t]; }],
          ['Jag och ' + P[t] + ' är av olika sort.', function (h) { return h[s] !== h[t]; }],
          ['Minst en av oss ' + (n === 2 ? 'två' : 'tre') + ' är en lurare.', function (h) { return h.some(function (x) { return !x; }); }],
          [n === 2 ? 'Vi är båda lurare.' : 'Vi är alla tre lurare.', function (h) { return h.every(function (x) { return !x; }); }]
        ];
        if (n === 3) typer.push(['Exakt en av oss tre är ärlig.', function (h) { return h.filter(Boolean).length === 1; }]);
        var v = pick(typer);
        stmts.push({ s: s, t: P[s] + ' säger: "' + v[0] + '"', f: v[1] });
      });
      var losn = [];
      for (var m = 0; m < (1 << n); m++) {
        var h = P.map(function (_, i) { return !!(m & (1 << i)); });
        if (stmts.every(function (st) { return st.f(h) === h[st.s]; })) losn.push(h);
      }
      if (losn.length !== 1) continue;
      var H = losn[0];
      var namnSet = function (h) { var a = P.filter(function (_, i) { return h[i]; }); return a.length === 0 ? 'Ingen' : a.length === n ? (n === 2 ? 'Båda' : 'Alla tre') : a.length === 1 ? 'Bara ' + a[0] : lista(a); };
      var svar = namnSet(H), fel = [];
      for (m = 0; m < (1 << n); m++) { var hh = P.map(function (_, i) { return !!(m & (1 << i)); }), s2 = namnSet(hh); if (s2 !== svar) fel.push(s2); }
      return {
        q: 'På Klurön bor ärliga, som alltid talar sanning, och lurare, som alltid ljuger. Du träffar ' + lista(P) + '. ' + stmts.map(function (s) { return s.t; }).join(' ') + '\nVem är ärlig?',
        svar: svar, fel: blanda(fel),
        forkl: 'Bara ett sätt går ihop: ' + P.map(function (p, i) { return p + (H[i] ? ' är ärlig' : ' är lurare'); }).join(', ') + '. Kolla: ' + stmts.map(function (st) { return P[st.s] + ' säger något ' + (H[st.s] ? 'sant' : 'falskt'); }).join(', ') + '.',
        koll: { arliga: stmts, n: n }
      };
    }
    return null;
  }

  /* ---------------- nivåerna ---------------- */
  function F(niva) { return function () { return pick(FOLJDER[niva])(); }; }
  var TYPER = {
    90: [['foljd', F(90)], ['monster', function () { return monster(90); }], ['rakna', rakna], ['storst', storstTal], ['tva', tvaPersoner], ['ordproblem', function () { return ordProblem(90); }]],
    80: [['foljd', F(80)], ['monster', function () { return monster(80); }], ['ordning', function () { return ordning(3); }], ['veckodag', function () { return veckodag(80); }], ['ordproblem', function () { return ordProblem(80); }], ['ko', function () { return koPlats(80); }]],
    70: [['foljd', F(70)], ['syllogism', function () { return syllogism(70); }], ['familj', familj], ['ko', function () { return koPlats(70); }], ['alder', function () { return alder(70); }], ['ordning', function () { return ordning(4); }]],
    60: [['foljd', F(60)], ['ordning', function () { return ordning(4, true); }], ['vag', function () { return vag(60); }], ['tanktal', function () { return tankTal(60); }], ['syllogism', function () { return syllogism(60); }], ['kopussel', function () { return koPussel(3); }], ['veckodag', function () { return veckodag(60); }]],
    50: [['foljd', F(50)], ['syllogism', function () { return syllogism(50); }], ['handslag', function () { return handslag(50); }], ['kobada', function () { return koPlats(50); }], ['klipp', klipp], ['kopussel', function () { return koPussel(4); }], ['klockan', klockan]],
    40: [['foljd', F(40)], ['strumpor', function () { return strumpor(40); }], ['benhuvud', benHuvud], ['omda', function () { return omDa(40); }], ['agare', function () { return agarPussel(40); }], ['vag', function () { return vag(40); }], ['tanktal', function () { return tankTal(40); }], ['syllogism', function () { return syllogism(40); }], ['handslag', function () { return handslag(40); }]],
    30: [['foljd', F(30)], ['omkorning', omkorning], ['syskon', syskon], ['alder', function () { return alder(30); }], ['tag', tag], ['strumpor', function () { return strumpor(30); }], ['syllogism', function () { return syllogism(30); }], ['agare', function () { return agarPussel(30); }], ['kopussel', function () { return koPussel(5); }], ['lurare', function () { return arligaLurare(2); }], ['veckodag', function () { return veckodag(30); }]],
    20: [['foljd', F(20)], ['boll', bollOchKlubba], ['maskiner', function () { return maskiner(20); }], ['nackros', nackros], ['snigel', function () { return snigel(20); }], ['alder', function () { return alder(20); }], ['omda', function () { return omDa(20); }], ['lurare', function () { return arligaLurare(2); }], ['agare', function () { return agarPussel(20); }], ['syllogism', function () { return syllogism(20); }], ['sidor', function () { return sidor(20); }], ['ring', ring]],
    10: [['foljd', F(10)], ['klockslag', klockslag], ['lurare', function () { return arligaLurare(3); }], ['maskiner', function () { return maskiner(10); }], ['agare', function () { return agarPussel(10); }], ['alder', function () { return alder(10); }], ['sidor', function () { return sidor(10); }], ['snigel', function () { return snigel(10); }], ['syllogism', function () { return syllogism(10); }], ['veckodag', function () { return veckodag(10); }], ['kopussel', function () { return koPussel(5); }]]
  };
  var NIVAER = [90, 80, 70, 60, 50, 40, 30, 20, 10];

  function fraga(niva, undvik) {
    var typer = TYPER[niva];
    undvik = undvik || [];
    var val = typer.filter(function (t) { return undvik.indexOf(t[0]) < 0; });
    if (!val.length) val = typer;
    for (var f = 0; f < 20; f++) {
      var t = pick(val), r = t[1]();
      if (!r) continue;
      var svar = String(r.svar), alt = [svar];
      (r.fel || []).forEach(function (x) { x = String(x); if (alt.length < 4 && alt.indexOf(x) < 0) alt.push(x); });
      var numeriskt = alt.every(function (x) { return /^-?\d+$/.test(x); });
      if (numeriskt) alt.sort(function (a, b) { return a - b; });
      else if (!r.ordnad) alt = blanda(alt);
      return { typ: t[0], niva: niva, q: r.q, bild: r.bild || '', alt: alt, svar: svar, forkl: r.forkl, koll: r.koll };
    }
    throw new Error('Kunde inte skapa fråga för nivå ' + niva);
  }

  G.LOGIK = { NIVAER: NIVAER, TYPER: TYPER, fraga: fraga };
})(typeof window !== 'undefined' ? window : globalThis);
