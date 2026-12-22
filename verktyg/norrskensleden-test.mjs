// Spelar igenom alla banor i norrskensleden.html med en sökande robot.
// Kontrollerar att alla fyra figurer klarar varje bana på varje nivå utan skada,
// och att varje kristall går att ta med någon figur.
// Kör: node verktyg/norrskensleden-test.mjs [bana-id]
import { readFileSync } from 'node:fs';
const html = readFileSync(new URL('../norrskensleden.html', import.meta.url), 'utf8');
const kod = html.split('/*SIM-START')[1].split('/*SIM-END*/')[0].replace(/^[^\n]*\n/, '');
const M = new Function(kod + ';return{BANOR,NIVA,FIGS,nytt,klon,step,mark,ater}')();
const DT = 1 / 60, H = { h: 1 };
const DRAG = [[H, H], [{ h: 1, j: 1 }, { h: 1, j: 1 }], [{ h: 1, j: 1 }, H], [{}, {}], [{ v: 1 }, { v: 1 }], [{ h: 1, n: 1 }, { h: 1, n: 1 }], [{ j: 1 }, { j: 1 }]];
const KRAFT = [[{ h: 1, k: 1 }, H], [{ h: 1, k: 1 }, { h: 1, j: 1 }], [{ j: 1, k: 1 }, { j: 1 }], [{ k: 1 }, {}], [{ v: 1, j: 1 }, { v: 1, j: 1 }], [{ v: 1, k: 1 }, { v: 1 }]];

function sok(L, start, { mal, varde, drag, bredd = 24, maxT = 150 }) {
  let front = [start];
  const slutT = start.t + maxT;
  while (front.length && front[0].t < slutT) {
    const nya = new Map();
    for (const S of front) for (const d of drag) {
      const C = M.klon(S), liv = C.liv, cp = C.cp; let ok = true;
      for (let i = 0; i < 12; i++) {
        const y = C.p.y; M.step(L, C, d[i < 6 ? 0 : 1], DT);
        if (C.ev.some(e => e[0] === 'aj' || e[0] === 'plask') || C.liv < liv || C.slut) { ok = false; break; }
        if (mal(C)) return C;
        C.ev.length = 0;
      }
      if (!ok) continue;
      const v = varde(C), k = [C.p.x / 14 | 0, C.p.y / 20 | 0, C.p.vy / 220 | 0, C.p.mark, C.p.slag, C.bro.length].join();
      if (!nya.has(k) || nya.get(k)[0] < v) nya.set(k, [v, C]);
    }
    front = [...nya.values()].sort((a, b) => b[0] - a[0]).slice(0, bredd).map(a => a[1]);
  }
  return null;
}
// Den som redan fallit under nästa kant är förlorad och ska inte ta plats i sökningen.
function sjunker(L, S) {
  if (!isNaN(M.mark(L, S.p.x)) || S.p.mark) return 0;
  let x = S.p.x; while (x < L.langd && isNaN(M.mark(L, x))) x += 8;
  return S.p.y > M.mark(L, x) + 40 && !L.vind.some(v => Math.abs(v.x - S.p.x) < 200) ? 600 : 0;
}
let fel = 0;
for (const B of M.BANOR) {
  if (process.argv[2] && process.argv[2] !== B.id) continue;
  const L = B.L, tider = [];
  for (let n = 0; n < 3; n++) for (const f of M.FIGS) {
    let bast = 0;
    const r = sok(L, M.nytt(L, n, f), { mal: S => S.klar, varde: S => { bast = Math.max(bast, S.p.x); return S.p.x - sjunker(L, S); }, drag: DRAG });
    if (r) tider.push(r.t.toFixed(0)); else { fel++; console.log(`FEL ${B.id} ${M.NIVA[n].id} ${f}: fastnar vid x=${bast | 0} av ${L.langd}`); }
  }
  const kr = L.kr.map((K, i) => {
    const kan = M.FIGS.filter(f => {
      let sx = K.x - 620; while (sx > 70 && isNaN(M.mark(L, sx))) sx -= 20; sx = Math.max(70, sx);
      const S = M.nytt(L, 1, f); S.p.x = sx; S.p.y = M.mark(L, sx); S.storm = sx - 500; S.p.inv = .5;
      return sok(L, S, { mal: C => C.kr[i], varde: C => -Math.hypot(C.p.x - K.x, (C.p.y - 20 - K.y) * .6) + (K.bl >= 0 && C.bl[K.bl] ? 200 : 0), drag: [...DRAG, ...KRAFT], bredd: 90, maxT: 14 });
    });
    if (!kan.length) { fel++; console.log(`FEL ${B.id}: kristall ${i + 1} vid x=${K.x} går inte att ta`); }
    return kan.join('/') || '-';
  });
  console.log(`${B.id}: längd ${L.langd}, ${L.gn.length} gnistor, tider ${tider.join(' ')} s, kristaller: ${kr.join(' | ')}`);
  if (L.kr.length !== 3) { fel++; console.log('FEL: ska ha tre kristaller'); }
}
console.log(fel ? fel + ' fel' : 'Alla banor går att klara.');
process.exit(fel ? 1 : 0);
