// Kontrollerar frågorna och bilderna till Körkortet.
// Kör: node verktyg/korkortet-test.mjs
import '../korkortet-bilder.js';
import '../korkortet-fragor.js';
const { OMRADEN, FRAGOR, PROV } = globalThis.KORKORT, B = globalThis.KORKORT_BILDER;
let fel = 0;
const problem = (id, m) => { fel++; console.log('FEL', id, m); };
const ids = new Set(), texter = new Set(), perOmr = {};
let langst = 0, skrivna = 0;
for (const f of FRAGOR) {
  perOmr[f.omr] = (perOmr[f.omr] || 0) + 1;
  if (ids.has(f.id)) problem(f.id, 'dubbelt id'); ids.add(f.id);
  const nyckel = f.q + '|' + f.bild;
  if (texter.has(nyckel)) problem(f.id, 'dubbel fråga'); texter.add(nyckel);
  const alt = [f.ratt, ...f.fel];
  if (alt.length !== 4) problem(f.id, 'ska ha fyra alternativ, har ' + alt.length);
  if (new Set(alt.map(a => a.toLowerCase())).size !== alt.length) problem(f.id, 'dubbla alternativ');
  if ([f.q, f.forkl, ...alt].some(t => !t || /undefined|null/.test(t))) problem(f.id, 'tom eller konstig text');
  if (!/[?.]$/.test(f.q)) problem(f.id, 'frågan saknar skiljetecken');
  if (f.bild && !B.hamta(f.bild)) problem(f.id, 'okänd bild ' + f.bild);
  if (!OMRADEN.some(o => o.id === f.omr)) problem(f.id, 'okänt område');
  if (f.omr !== 'marken') { skrivna++; if (f.fel.every(x => x.length < f.ratt.length)) langst++; }
}
for (const [k, b] of Object.entries({ ...B.marken, ...B.scener })) if (!b.syn || !b.svg.startsWith('<svg')) problem(k, 'bilden saknar svg eller beskrivning');
const summa = OMRADEN.reduce((a, o) => a + o.prov, 0);
if (summa !== PROV.antal) problem('prov', 'fördelningen ger ' + summa + ' frågor');
for (const o of OMRADEN) if (perOmr[o.id] < o.prov) problem(o.id, 'för få frågor till provet');
const andel = langst / skrivna;
if (andel > 0.45) problem('längd', 'rätt svar är längst i ' + Math.round(andel * 100) + ' % av frågorna, det avslöjar svaret');
console.log(FRAGOR.length + ' frågor', perOmr, 'rätt svar längst: ' + Math.round(andel * 100) + ' %');
console.log(fel ? fel + ' fel' : 'Allt ser bra ut');
process.exit(fel ? 1 : 0);
