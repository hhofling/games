// Provspelar Dockbyn: node verktyg/dockbyn-test.mjs [mapp för skärmbilder]
// Kräver playwright (npm i playwright).
import { createServer } from 'node:http';
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const rot = join(dirname(fileURLToPath(import.meta.url)), '..');
const { chromium } = createRequire(process.env.PLAYWRIGHT_ROT || import.meta.url)('playwright');
const bilder = process.argv[2];
const typer = { '.html': 'text/html', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/json' };
const server = createServer((q, r) => {
  const f = join(rot, decodeURIComponent(new URL(q.url, 'http://x').pathname));
  if (!f.startsWith(rot) || !existsSync(f) || !extname(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': typer[extname(f)] || 'text/plain' }); r.end(readFileSync(f));
}).listen(0);
const bas = `http://localhost:${server.address().port}/dockbyn.html`;
let fel = 0;
const b = await chromium.launch();
await Promise.all([['dator', 1280, 760, false], ['mobil', 390, 844, true], ['liggande', 844, 390, true]].map(async ([namn, w, h, touch]) => {
  const ok = (v, t) => { console.log(`${v ? '✓' : '✗'} ${namn}: ${t}`); if (!v) fel++; };
  const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: touch, serviceWorkers: 'block' });
  await c.route(/googleapis|gstatic/, r => r.abort());
  const p = await c.newPage(); p.setDefaultTimeout(4000); const jsfel = [];
  p.on('pageerror', e => jsfel.push(e.message));
  const bild = n => bilder && p.screenshot({ path: join(bilder, `${namn}-${n}.png`) });
  await p.goto(bas); await bild('1-valj');
  await p.click('[data-d=ella]'); await bild('2-klader');
  for (const f of await p.$$('#kflikar .k')) await f.click();
  await p.click('#kflikar [data-k=hatt]'); await p.click('#krutor .ruta:has-text("Krona")');
  ok(await p.evaluate(() => __dockbyn.D.dockor.ella.hatt === 'krona'), 'kronan sitter på');
  await p.click('#klar'); await p.waitForTimeout(500); await bild('3-hus');
  // Gå genom att trycka på golvet
  const r = await p.locator('#scen').boundingBox();
  const x0 = await p.evaluate(() => __dockbyn.spelare.x);
  await p.mouse.click(r.x + r.width * .12, r.y + r.height * (namn === 'mobil' ? .72 : .93)); await p.waitForTimeout(900);
  ok(await p.evaluate(x => Math.abs(__dockbyn.spelare.x - x) > 60, x0), 'dockan går dit man trycker');
  // Alla saker som går att använda, på alla platser
  const anv = await p.evaluate(async () => {
    const G = __dockbyn, ut = [];
    for (const pl of ['hus', 'affar', 'lekplats']) {
      document.querySelector(`[data-p=${pl}]`).click();
      for (const o of G.fig.filter(o => !o.lev && DB_FIG.SAKER[o.q.t].akt && DB_FIG.SAKER[o.q.t].akt !== 'klader')) {
        G.spelare.x = G.spelare.mx = o.x; G.spelare.y = G.spelare.my = o.y + 10; G.gorSak(o);
        for (let i = 0; i < 90; i++) G.uppdatera(.05, i * .05);
        const t = G.spelare.g.querySelector('.in').getAttribute('transform'); if (/NaN|undefined/.test(t)) ut.push(o.q.t);
        document.querySelector('#prat').hidden || document.querySelector('#prat .x').click();
        if (G.spelare.akt) document.querySelector('#gor').click(); // sluta
      }
    } return ut;
  });
  ok(!anv.length, 'alla saker går att använda ' + anv);
  // Riktigt tryck mitt på några saker: glassbilen ska ge en glass i handen, studsmattan ska studsa
  await p.click('[data-p=lekplats]');
  const tryck = async t => {
    const m = await p.evaluate(t => { const G = __dockbyn, o = G.fig.find(o => o.q.t === t); for (const f of G.fig) if (f.lev && !f.spelare) f.x = f.mx = f.q.x = 60;
      G.spelare.x = G.spelare.mx = o.x - 60; G.spelare.y = G.spelare.my = 600; for (let i = 0; i < 90; i++) G.uppdatera(.05, i * .05);
      const r = o.g.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }, t);
    await p.mouse.click(m.x, m.y); await p.waitForTimeout(700);
  };
  for (const t of ['gunga', 'studs']) { await tryck(t); ok(await p.evaluate(t => __dockbyn.spelare.akt?.typ === t, t), 'tryck startar ' + t); await p.click('#gor'); }
  await tryck('glassbil'); await p.click('#prat .svar .k >> nth=0'); await p.waitForTimeout(300);
  ok(await p.evaluate(() => __dockbyn.spelare.akt?.typ === 'ata' && __dockbyn.spelare.g.querySelector('.hand').textContent === '🍦'), 'glass från glassbilen'); await bild('8-glass');
  await p.evaluate(() => { for (let i = 0; i < 120; i++) __dockbyn.uppdatera(.05, i * .05); });
  ok(await p.evaluate(() => !__dockbyn.spelare.akt && !document.querySelector('#gor').hidden), 'glassen äts upp och knappen syns');
  ok(await p.evaluate(() => Object.values(DB_FIG.SAKER).every(s => s.akt)), 'alla saker har något man kan göra');
  ok(await p.evaluate(() => { const k = (h, m) => __dockbyn.klockan(new Date(2026, 0, 1, h, m)); return k(14, 30).includes('halv tre') && k(11, 58).includes('tolv') && k(6, 45).includes('kvart i sju'); }), 'klockan säger rätt tid');
  // Prata med alla kompisar och djur, tryck på alla svar
  const prat = await p.evaluate(() => {
    const G = __dockbyn; let n = 0; const knappar = () => [...document.querySelectorAll('#prat .svar .k')];
    for (const pl of ['hus', 'affar', 'lekplats']) {
      document.querySelector(`[data-p=${pl}]`).click();
      for (const o of G.fig.filter(o => o.lev && !o.spelare)) for (let i = 0; i < 6; i++) {
        G.samtal(o); const k = knappar()[i]; if (!k || /andra kläder/.test(k.textContent)) continue; k.click(); n++;
        for (let j = 0; j < 6 && knappar().length; j++) { const v = knappar().filter(q => !/andra kläder|Följ med|Stanna/.test(q.textContent)); v[j % v.length].click(); }
        if (/undefined|NaN|\{jag/.test(document.querySelector('#prat').textContent)) return -1;
      }
    } return n;
  });
  ok(prat > 40, `samtalen fungerar (${prat})`);
  // Kassan
  await p.evaluate(() => { const G = __dockbyn; document.querySelector('[data-p=affar]').click(); G.D.kassa = 0; G.kassan(G.fig.find(o => o.q.t === 'kassa')); });
  const pris = await p.evaluate(() => [...document.querySelectorAll('.vara')].reduce((a, v) => a + parseInt(v.lastChild.textContent), 0));
  await bild('4-kassa');
  for (let i = 0; i < pris; i++) await p.click('.mynt >> nth=0');
  await p.click('#prat .k:text-is("Betala")');
  ok(await p.evaluate(() => __dockbyn.D.kassa === 1), `betalade ${pris} kr i kassan`);
  await p.click('#prat .x');
  // Önskan: bygg något
  await p.click('[data-p=lekplats]');
  await p.evaluate(() => { __dockbyn.onskan = { id: 'sam', plats: 'lekplats', typ: 'bygg', vad: 'karusell', text: 'Bygg en karusell här', sag: '' }; });
  await p.waitForTimeout(400); await bild('5-lekplats');
  await p.click('#byggknapp'); await p.waitForTimeout(100);
  await p.locator('#lada .ruta', { hasText: 'Karusell' }).click();
  ok(await p.evaluate(() => __dockbyn.D.hjartan.sam === 1 && !__dockbyn.onskan), 'önskan uppfylld gav ett hjärta');
  await p.waitForTimeout(300); await bild('6-bygg');
  // Dra saken i scenen
  await p.evaluate(() => { for (const o of __dockbyn.fig) if (o.lev) o.x = o.mx = 60; }); await p.waitForTimeout(80);
  const d = await p.evaluate(() => { const o = __dockbyn.fig.find(o => o.q.t === 'karusell'), q = o.g.querySelector('path').getBoundingClientRect(); return { x: q.x + q.width / 2, y: q.y + q.height / 2, x0: o.x }; });
  await p.mouse.move(d.x, d.y); await p.mouse.down(); await p.mouse.move(d.x - 80, d.y + 5, { steps: 5 }); await p.mouse.up();
  ok(await p.evaluate(x => __dockbyn.fig.find(o => o.q.t === 'karusell').x < x - 30, d.x0), 'saken går att dra');
  // Dra ur lådan
  const fore = await p.evaluate(() => __dockbyn.D.platser.lekplats.saker.length);
  const l = await p.locator('#lada .ruta', { hasText: 'Karusell' }).boundingBox(), s2 = await p.locator('#scen').boundingBox();
  await p.mouse.move(l.x + 40, l.y + 40); await p.mouse.down(); await p.mouse.move(s2.x + s2.width * .4, s2.y + s2.height * .6, { steps: 8 }); await p.mouse.up(); await p.waitForTimeout(120);
  ok(await p.evaluate(n => __dockbyn.D.platser.lekplats.saker.length === n + 1, fore), 'dra ur lådan lägger ut en sak');
  await p.click('#verktyg .k:has-text("Ta bort")'); await p.click('#verktyg .k:has-text("Ångra")');
  ok(await p.evaluate(n => __dockbyn.D.platser.lekplats.saker.length === n + 1, fore), 'ångra ger tillbaka saken');
  await p.click('#bflikar [data-k=rum]'); await p.click('#lada .k:has-text("Nytt rum")'); await p.click('#lada .ruta:has-text("Natt ute")');
  ok(await p.evaluate(() => { const r = __dockbyn.D.platser.lekplats.rum; return r.length === 3 && r[2].v === 'natt'; }), 'nytt rum med egen vägg');
  await p.waitForTimeout(150); await bild('7-rum');
  await p.click('#lada .k:has-text("Ta bort rummet")');
  await p.click('#byggknapp'); await p.reload();
  ok(await p.evaluate(() => __dockbyn.D.platser.lekplats.saker.some(q => q.t === 'karusell') && __dockbyn.D.dockor.ella.hatt === 'krona'), 'allt är sparat efter omladdning');
  ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'inget sticker ut åt sidan');
  ok(!jsfel.length, 'inga fel i koden ' + jsfel.join(' | '));
  await c.close();
}));
await b.close(); server.close();
console.log(fel ? `${fel} fel` : 'Allt godkänt'); process.exit(fel ? 1 : 0);
