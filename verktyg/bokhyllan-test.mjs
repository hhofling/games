// Kontrollerar Bokhyllans berättelser: node verktyg/bokhyllan-test.mjs
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
const rot = join(dirname(fileURLToPath(import.meta.url)), '..');
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(readFileSync(join(rot, 'bokhyllan-berattelser.js'), 'utf8'), ctx);
vm.runInContext(readFileSync(join(rot, 'bokhyllan-bilder.js'), 'utf8'), ctx);
const { BOCKER, BILDSAKER, BILDBG, ritaBild } = ctx.window;
let fel = 0; const F = m => { fel++; console.log('FEL:', m); };
const ids = new Set(), antal = { latt: 0, svar: 0 }, ord = { latt: [], svar: [] };
for (const b of BOCKER) {
  if (ids.has(b.id)) F('dubbelt id ' + b.id); ids.add(b.id);
  if (!(b.niva in antal)) { F(b.id + ': okänd nivå'); continue; }
  antal[b.niva]++;
  if (b.kapitel.length !== 5) F(b.id + ': ska ha 5 kapitel');
  b.kapitel.forEach((k, i) => {
    const namn = `${b.id} kap ${i + 1}`;
    if (k.sidor.length < 2) F(namn + ': för få sidor');
    for (const [bg, saker, text] of k.sidor) {
      if (!BILDBG.includes(bg.split(':')[0])) F(namn + ': okänd bakgrund ' + bg);
      for (const s of saker) if (!BILDSAKER.includes(s[0])) F(namn + ': okänd bildsak ' + s[0]);
      if (/NaN|undefined/.test(ritaBild({ bg, saker }))) F(namn + ': trasig bild');
      if (!text || !text.trim()) F(namn + ': tom sida');
      ord[b.niva].push(text.split(/\s+/).length);
    }
    if (k.fragor.length < 3) F(namn + ': för få frågor');
    if (!k.fragor.some(q => q[0] === 'o')) F(namn + ': ingen ordfråga');
    for (const q of k.fragor) {
      if (q.length !== 5 || !['h', 'o'].includes(q[0])) F(namn + ': fel form ' + q[1]);
      if (new Set(q.slice(2)).size !== 3) F(namn + ': lika svar ' + q[1]);
    }
  });
}
for (const n of ['latt', 'svar']) if (antal[n] !== 5) F(n + ': ska ha 5 böcker, har ' + antal[n]);
const maxLatt = Math.max(...ord.latt);
if (maxLatt > 30) F('en lätt sida har ' + maxLatt + ' ord (max 30)');
const snitt = a => Math.round(a.reduce((s, x) => s + x, 0) / a.length);
console.log(`${BOCKER.length} böcker. Ord per sida: lätt ${snitt(ord.latt)} (max ${maxLatt}), svår ${snitt(ord.svar)}. ` + (fel ? fel + ' fel' : 'Allt ok'));
process.exit(fel ? 1 : 0);
