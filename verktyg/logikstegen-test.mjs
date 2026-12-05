// Testar alla frågegeneratorer i logikstegen-fragor.js.
// Kör: node verktyg/logikstegen-test.mjs [antal per nivå] [visa]
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const rot = join(dirname(fileURLToPath(import.meta.url)), '..');
const ctx = { Math, String, Object, Array, Error, isFinite };
ctx.globalThis = ctx;
vm.createContext(ctx);
vm.runInContext(readFileSync(join(rot, 'logikstegen-fragor.js'), 'utf8'), ctx);
const { LOGIK } = ctx;
const N = Number(process.argv[2] || 3000), visa = process.argv[3] === 'visa';

let fel = 0;
const problem = (niva, f, msg) => { fel++; if (fel < 40) console.log(`FEL nivå ${niva} (${f.typ}): ${msg}\n  ${f.q}\n  ${f.bild}\n  alt=${JSON.stringify(f.alt)} svar=${f.svar}`); };

for (const niva of LOGIK.NIVAER) {
  const typer = {};
  for (let i = 0; i < N; i++) {
    const f = LOGIK.fraga(niva);
    typer[f.typ] = (typer[f.typ] || 0) + 1;
    const text = [f.q, f.bild, f.forkl, ...f.alt].join(' | ');
    if (/undefined|NaN|null|\[object/.test(text)) problem(niva, f, 'konstig text');
    if (!f.alt.includes(f.svar)) problem(niva, f, 'svaret finns inte bland alternativen');
    if (new Set(f.alt).size !== f.alt.length) problem(niva, f, 'dubbla alternativ');
    const binar = f.alt.includes('Kan inte veta') || f.typ === 'tva' || f.typ === 'storst';
    if (f.alt.length < (binar ? 2 : 3)) problem(niva, f, 'för få alternativ: ' + f.alt.length);
    if (f.q.length > 420) problem(niva, f, 'för lång fråga: ' + f.q.length);
    if (/-\d/.test(f.alt.join(' '))) problem(niva, f, 'negativt svar');
    // Pussel: kontrollera att ledtrådarna ger exakt ett svar.
    if (f.koll && f.koll.pool) {
      const svar = new Set();
      for (const L of f.koll.losningar) if (f.koll.pool.every(c => c.f(L))) svar.add(f.koll.svarAv(L));
      if (svar.size !== 1 || !svar.has(f.svar)) problem(niva, f, 'pusslet har inte ett enda svar: ' + [...svar]);
    }
    if (f.koll && f.koll.arliga) {
      const n = f.koll.n; let antal = 0;
      for (let m = 0; m < (1 << n); m++) { const h = [...Array(n)].map((_, i) => !!(m & (1 << i))); if (f.koll.arliga.every(s => s.f(h) === h[s.s])) antal++; }
      if (antal !== 1) problem(niva, f, 'lurarpusslet har ' + antal + ' lösningar');
    }
    if (visa && i < 2 * Object.keys(LOGIK.TYPER[niva]).length && typer[f.typ] <= 2) console.log(`[${niva}] ${f.typ}: ${f.q}${f.bild ? '\n    ' + f.bild.replace(/\n/g, '  ') : ''}\n    ${f.alt.join(' / ')}  → ${f.svar}\n    ${f.forkl}\n`);
  }
  const saknas = LOGIK.TYPER[niva].map(t => t[0]).filter(t => !typer[t]);
  console.log(`Nivå ${niva}: ${N} frågor, ${Object.keys(typer).length} typer` + (saknas.length ? ' SAKNAS: ' + saknas : ''));
  if (saknas.length) fel++;
}
console.log(fel ? `${fel} fel` : 'Alla frågor ok');
process.exit(fel ? 1 : 0);
