// Spelar en hel tävling i Femkampen med robotar och kontrollerar resultaten.
// Kör: node verktyg/femkampen-test.mjs [bredd höjd bildmapp]   (kräver playwright)
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { readFileSync, existsSync } from 'node:fs';
import { execSync } from 'node:child_process';
const req = createRequire(execSync('npm root -g').toString().trim() + '/');
const { chromium } = req('playwright');
const [b = 1180, hj = 820, mapp] = process.argv.slice(2);
const typ = { html: 'text/html', js: 'text/javascript', svg: 'image/svg+xml' };
const srv = createServer((q, r) => {
  const f = new URL('..' + q.url.split('?')[0], import.meta.url);
  if (!existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': typ[f.pathname.split('.').pop()] || 'application/octet-stream' }); r.end(readFileSync(f));
}).listen(0);
const bas = `http://localhost:${srv.address().port}/`;
const br = await chromium.launch();
const ctx = await br.newContext({ viewport: { width: +b, height: +hj }, hasTouch: true, serviceWorkers: 'block' });
// Aldrig riktiga anrop till topplistan (eller nätet) från testet.
await ctx.route(u => u.hostname !== 'localhost', r => r.abort());
const s = await ctx.newPage(), fel = [];
s.on('pageerror', e => fel.push('JS: ' + e.message));
const kolla = (ok, t) => { console.log((ok ? 'ok   ' : 'FEL  ') + t); if (!ok) fel.push(t); };
const bild = n => mapp && s.screenshot({ path: `${mapp}/${b}-${n}.png` });
await s.addInitScript(() => {
  if (!localStorage.getItem('spelhornan-v1')) localStorage.setItem('spelhornan-v1', JSON.stringify({ players: [{ id: 'a1', name: 'Alva', sym: '🦊' }, { id: 'b1', name: 'Bosse', sym: '🐻' }], active: 'b1', best: {}, dirty: {}, gone: {}, raderade: {} }));
});
await s.goto(bas + 'femkampen.html');
await s.click('.vem:has-text("Alva")'); await s.click('.vem:has-text("Bosse")');
await s.fill('#namn', 'Mormor'); await s.click('#ny button');
await s.click('.sp:has-text("Alva") .niv button:nth-child(1)');
await s.click('.sp:has-text("Mormor") .niv button:nth-child(3)');
await s.click('#val button:has-text("Alla sju")');
await bild('start');
kolla(await s.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'ingen sidrullning i sidled');
await s.click('#kor');
// Roboten: trycker rätt i varje gren, "fart" ms mellan trycken.
const robot = (id, fart) => s.evaluate(([id, fart]) => {
  const ner = (e, o = {}) => e && e.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerType: 'touch', ...o }));
  const q = c => document.querySelector(c), alla = c => [...document.querySelectorAll(c)];
  let fot = 0, sedd = [], i = 0, forr = null, t0 = 0;
  clearInterval(window.__r);
  if (id === 'minne') { // se vilka plattor som lyser under "Titta!"
    window.__r = setInterval(() => {
      const sk = q('.skylt'); if (!sk) return;
      const p = alla('.platta'), l = p.findIndex(e => e.classList.contains('pa'));
      if (sk.textContent === 'Titta!') { if (i) { sedd = []; i = 0; } if (l >= 0 && forr !== l) sedd.push(l); forr = l; }
      else if (sk.textContent === 'Din tur!' && Date.now() - t0 > 210) { t0 = Date.now(); const m = sedd.length > 4 && i === 2 ? (sedd[i] + 1) % p.length : sedd[i]; i++; ner(p[m]); }
    }, 15); return;
  }
  window.__r = setInterval(() => {
    if (id === 'lampor') ner(q('.lampa.pa,.lampa.guld'));
    if (id === 'sprint') ner(alla('.fot')[fot ^= 1]);
    if (id === 'klockan') { const k = q('.stopp'); if (!k) return; if (k.textContent === 'Starta') { ner(k); t0 = Date.now(); i++; } else if (k.textContent === 'Stopp!' && Date.now() - t0 >= [0, 3000, 5000, 7000][i]) ner(k); }
    if (id === 'pil') { const l = alla('.tavla line'); if (l[0] && Math.abs(l[l[1].getAttribute('visibility') === 'hidden' ? 0 : 1].getAttribute(l[1].getAttribute('visibility') === 'hidden' ? 'x1' : 'y1')) < 12) ner(q('.arena')); }
    if (id === 'stjarna') { const e = q('.stj'); if (e) { const r = e.getBoundingClientRect(); ner(q('.arena'), { clientX: r.x + r.width / 2, clientY: r.y + r.height / 2 }); } }
    if (id === 'udda') { const u = alla('.udd'); const f = u.find(e => u.filter(o => o.textContent === e.textContent).length === 1); if (f) ner(f); }
  }, id === 'klockan' || id === 'pil' ? 10 : fart);
}, [id, fart]);
const T = () => s.evaluate(() => JSON.parse(localStorage.getItem('femkampen-v1')).T);
const ids = (await T()).grenar;
for (let g = 0; g < ids.length; g++) {
  const id = ids[g];
  await bild('intro-' + id);
  if (g === 0) { // övning ska inte sparas
    await s.click('button:has-text("Öva först")'); await s.waitForSelector('.lampa'); await s.reload();
    await s.click('#fortsattB'); kolla(!Object.keys((await T()).res).length && await s.isVisible('text=Nu kör vi!'), 'övning räknas inte och tävlingen går att återuppta');
  }
  await s.click('button:has-text("Nu kör vi!")');
  for (let i = 0; i < 3; i++) {
    if (g === 1) await bild('tur' + i);
    await s.click('button:has-text("Jag är redo")');
    await robot(id, [150, 230, 330][i]);
    if (i === 1) { await s.waitForTimeout(id === 'minne' ? 3300 : id === 'pil' ? 5200 : id === 'klockan' ? 5000 : 9000);
      if (id === 'udda') await s.evaluate(() => clearInterval(window.__r)); await bild('spel-' + id); if (id === 'udda') await robot(id, 230); }
    await s.waitForSelector('.tab', { timeout: 120000 });
    kolla(await s.evaluate(() => document.querySelector('.vy .b').disabled), id + ': knappen är låst direkt efter turen');
    await s.evaluate(() => clearInterval(window.__r));
    if (i === 2) { await s.waitForTimeout(1000); await bild('resultat-' + id); }
    await s.click('.vy .b.hu');
  }
  const r = (await T()).res[id]; console.log('     ', id, JSON.stringify(Object.values(r)));
  kolla(Object.values(r).every(o => o.poang > 0), id + ': alla fick poäng');
  if (g === 1) { await s.waitForTimeout(700); await bild('stallning'); }
  await s.click('.vy .b.hu');
}
await s.waitForSelector('button:has-text("Revansch!"):visible', { timeout: 15000 });
await bild('pall');
const sh = await s.evaluate(() => JSON.parse(localStorage.getItem('spelhornan-v1')));
kolla(Object.keys(sh.best.a1.femkampen).length === 7 && Object.keys(sh.best.b1.femkampen).length === 7, 'rekord sparade för båda spelarna, alla grenar');
kolla(Object.keys(sh.best).length === 2 && sh.active === 'b1', 'gästen sparas inte och vald spelare är oförändrad');
await s.click('button:has-text("Revansch!")');
const T2 = await T(); kolla(T2.fas === 'intro' && !Object.keys(T2.res).length, 'revansch börjar om');
await s.goto(bas + 'topplista.html'); await bild('topplista'); kolla(await s.isVisible('text=Femkampen >> nth=0'), 'syns i topplistan');
await br.close(); srv.close();
console.log(fel.length ? 'FEL: ' + fel.join('; ') : 'Allt ok'); process.exit(fel.length ? 1 : 0);
