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
const ids = new Set();
for (const b of BOCKER) {
  if (ids.has(b.id)) F('dubbelt id ' + b.id); ids.add(b.id);
  b.kapitel.forEach((k, i) => {
    const var_ = `${b.id} kap ${i + 1}`;
    if (!BILDBG.includes(k.bild.bg)) F(var_ + ': okänd bakgrund ' + k.bild.bg);
    for (const s of k.bild.saker) if (!BILDSAKER.includes(s[0])) F(var_ + ': okänd bildsak ' + s[0]);
    const svg = ritaBild(k.bild); if (svg.includes('NaN') || svg.includes('undefined')) F(var_ + ': trasig bild');
    for (const n of ['latt', 'svar']) {
      const v = k[n]; if (!v || !v.text) { F(var_ + ' ' + n + ': text saknas'); continue; }
      if (v.fragor.length < 3) F(var_ + ' ' + n + ': för få frågor');
      if (!v.fragor.some(q => q[0] === 'o')) F(var_ + ' ' + n + ': ingen ordfråga');
      for (const q of v.fragor) {
        if (q.length !== 5 || !['h', 'o'].includes(q[0])) F(var_ + ' ' + n + ': fel form ' + q[1]);
        if (new Set(q.slice(2)).size !== 3) F(var_ + ' ' + n + ': lika svar ' + q[1]);
      }
    }
    const ord = t => t.split(/\s+/).length;
    if (ord(k.latt.text) >= ord(k.svar.text)) F(var_ + ': lätt text är inte kortare');
  });
}
console.log(BOCKER.length + ' böcker, ' + BOCKER.reduce((s, b) => s + b.kapitel.length, 0) + ' kapitel. ' + (fel ? fel + ' fel' : 'Allt ok'));
process.exit(fel ? 1 : 0);
