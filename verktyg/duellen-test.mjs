// Spelar alla lekar i Duellen med riktiga, samtidiga pekningar.
// Kör: node verktyg/duellen-test.mjs [bredd höjd bildmapp]   (kräver playwright)
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { readFileSync, existsSync } from 'node:fs';
import { execSync } from 'node:child_process';
const { chromium } = createRequire(execSync('npm root -g').toString().trim() + '/')('playwright');
const [b = 820, hj = 1180, mapp] = process.argv.slice(2);
const typ = { html: 'text/html', js: 'text/javascript', svg: 'image/svg+xml' };
const srv = createServer((q, r) => {
  const f = new URL('..' + q.url.split('?')[0], import.meta.url);
  if (!existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': typ[f.pathname.split('.').pop()] || 'application/octet-stream' }); r.end(readFileSync(f));
}).listen(0);
const br = await chromium.launch();
const ctx = await br.newContext({ viewport: { width: +b, height: +hj }, hasTouch: true, serviceWorkers: 'block' });
await ctx.route(u => u.hostname !== 'localhost', r => r.abort());
const s = await ctx.newPage(), cdp = await ctx.newCDPSession(s);
let fel = 0;
s.on('pageerror', e => { fel++; console.log('FEL  JS: ' + e.message); });
const kolla = (ok, t) => { console.log((ok ? 'ok   ' : 'FEL  ') + t); if (!ok) fel++; };
const bild = n => mapp && s.screenshot({ path: `${mapp}/${b}-${n}.png` });
const pek = (type, p) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: p.map((q, id) => ({ x: q.x, y: q.y, id })) });
const mitt = sel => s.evaluate(q => { const r = document.querySelector(q).getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }, sel);
const poang = () => s.$$eval('.pt', e => e.map(x => +x.textContent));
const msg = () => s.$$eval('.msg', e => e.map(x => x.textContent));
const tryck = async (...sel) => { const p = []; for (const q of sel) p.push(await mitt(q)); await pek('touchStart', p); await pek('touchEnd', []); };
const L = +b > +hj;

await s.addInitScript(() => localStorage.setItem('spelhornan-v1', JSON.stringify({ players: [{ id: 'a1', name: 'Alva', sym: '🦊' }, { id: 'b1', name: 'Bosse', sym: '🐻' }, { id: 'c1', name: 'Cleo', sym: '🐼' }], active: 'b1', best: {}, dirty: {}, gone: {}, raderade: {} })));
await s.goto(`http://localhost:${srv.address().port}/duellen.html`);
await s.click('[data-lek=lampor]'); kolla(await s.isHidden('#scen') && (await s.textContent('#fel')).includes('två spelare'), 'måste välja två spelare');
const valj = n => s.click(`.vem:has-text("${n}")`), niva = (n, k) => s.click(`.sp:has-text("${n}") .niv button:nth-child(${k})`);
const vilka = () => s.textContent('#vilka');
await valj('Alva'); await valj('Bosse'); await valj('Cleo'); kolla(/Cleo möter .*Bosse/.test(await vilka()), 'en tredje spelare byter plats med den först valda');
await valj('Cleo'); await valj('Alva');
await s.fill('#namn', 'Mormor'); await s.click('#ny button'); kolla(/Alva möter .*Mormor/.test(await vilka()), 'ny spelare kan läggas till'); await valj('Bosse'); await valj('Mormor'); await valj('Alva'); await valj('Bosse');
await s.reload(); await valj('Bosse'); await valj('Mormor'); await valj('Alva'); await valj('Bosse');
kolla(/Alva möter .*Bosse/.test(await vilka()), 'valen: ' + await vilka());
await s.click('#val .b:text-is("3")'); await bild('start');
kolla(await s.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'ingen rullning i sidled');

// Lampduellen
await s.click('[data-lek=lampor]');
kolla(await s.isHidden('#hemknapp'), 'hemknappen göms under spelet');
const utanfor = await s.$$eval('.kn,.lampa', e => e.filter(x => { const r = x.getBoundingClientRect(); return r.x < 0 || r.y < 0 || r.right > innerWidth || r.bottom > innerHeight || r.width < 44 && x.className === 'kn'; }).length);
kolla(!utanfor, 'alla knappar syns och är minst 44 px');
await tryck('.s0 [data-l="2"]');
kolla((await msg())[0].startsWith('Tjuvstart'), 'för tidigt tryck ger tjuvstart');
await s.waitForSelector('.lampa.pa'); await bild('lampor');
const pa = () => s.$$eval('.lampa', e => e.findIndex(x => x.classList.contains('pa')));
let n = await pa();
await tryck(`.s0 [data-l="${n}"]`); kolla((await poang())[0] === 0, 'den som tjuvstartat kan inte ta poängen');
const a = await mitt(`.s1 [data-l="${n}"]`), l = await mitt(`.lampa:nth-child(${n + 1})`), c = await mitt(`.s0 [data-l="${n}"]`);
kolla(Math.abs(L ? a.y - l.y : a.x - l.x) < 2 && Math.abs(L ? c.y - l.y : c.x - l.x) < 2, 'knapparna ligger vid sin lampa på båda sidor');
await tryck(`.s1 [data-l="${n}"]`); kolla((await poang()).join() === '0,1', 'orange får poängen');
await s.waitForSelector('.lampa.pa', { state: 'detached' });
await tryck('.s0 [data-l="0"]', '.s1 [data-l="4"]');
kolla((await msg()).every(t => t.startsWith('Tjuvstart')), 'två samtidiga tryck räknas båda');
await s.waitForFunction(() => document.querySelector('.msg').textContent.startsWith('Vänta'));
kolla((await poang()).join() === '0,1', 'båda tjuvstartade: ingen poäng, ny lampa');
await s.click('#paus'); kolla(await s.isVisible('#hemknapp'), 'hemknappen syns i paus');
await s.click('text=Fortsätt');
for (let i = 0; i < 3; i++) {
  await s.waitForSelector('.lampa.pa'); n = await pa();
  await tryck(`.s0 [data-l="${n}"]`, `.s1 [data-l="${n}"]`); // blå först i samma ögonblick: bara en får poäng
  kolla((await poang()).join() === `${i + 1},1`, `exakt en poäng delas ut (${i + 1})`);
  if (i < 2) await s.waitForSelector('.lampa.pa', { state: 'detached' });
}
kolla((await msg())[0].includes('Du vann'), 'först till 3 vinner'); await bild('vinst');
await s.waitForTimeout(1000); await s.click('text=Välj spel');

// Räkneduellen och Tvillingjakten: fel svar ställer över, rätt svar ger poäng.
const inne = () => s.$$eval('.sv,.sv button,.msg', e => e.every(x => { const r = x.getBoundingClientRect(); return !r.width || r.x >= 0 && r.y >= 0 && r.right <= innerWidth + 1 && r.bottom <= innerHeight + 1; }) && !e.filter(x => x.className === 'msg').some(m => e.some(k => { if (k.tagName !== 'BUTTON') return false; const a = m.getBoundingClientRect(), c = k.getBoundingClientRect(); return a.height && a.width && a.x < c.right - 1 && c.x < a.right - 1 && a.y < c.bottom - 1 && c.y < a.bottom - 1; })));
for (const [k, g] of [[1, '4'], [3, '9']]) { // samma grad: samma tal; bilder 4/9
  await niva('Alva', k); await niva('Bosse', k);
  await s.click('[data-lek=tal]'); await s.waitForSelector('.sv button');
  const y = await s.$$eval('.sv', e => e.map(x => x.innerText)); kolla(y[0] === y[1], 'samma grad ger samma tal: ' + y[0].replace(/\s+/g, ' '));
  await s.click('#paus'); await s.click('text=Välj spel');
  await s.click('[data-lek=par]'); await s.waitForSelector('.sv button');
  kolla((await s.$$('.s0 .sv button')).length === +g && await inne(), `par: ${g} bilder ryms`); await bild('par' + g);
  await s.click('#paus'); await s.click('text=Välj spel');
}
// Lampduellen: Lätt hinner före Svår om trycket kommer strax efter.
await niva('Alva', 3); await niva('Bosse', 1);
await s.click('[data-lek=lampor]'); await s.waitForSelector('.lampa.pa'); n = await pa();
await s.evaluate(n => { const d = c => document.querySelector(`${c} [data-l="${n}"]`).dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); d('.s0'); setTimeout(() => d('.s1'), 60); }, n);
await s.waitForTimeout(400); kolla((await poang()).join() === '0,1', 'lättare grad får försprång');
await s.waitForSelector('.lampa.pa', { state: 'detached' }); await s.waitForSelector('.lampa.pa'); n = await pa();
await tryck(`.s0 [data-l="${n}"]`); await s.waitForTimeout(500); kolla((await poang()).join() === '1,1', 'svårare grad får poäng om ingen hinner före');
await s.click('#paus'); await s.click('text=Välj spel');
await niva('Bosse', 2); // Alva Svår, Bosse Normal
const marke = () => s.evaluate(() => { // märker knapparna: data-r=1 för rätt
  const H = [...document.querySelectorAll('.halva')], bild = H.map(x => [...x.querySelectorAll('.bilder button')].map(b => b.textContent));
  let ok = true;
  H.forEach((x, i) => { const fr = x.querySelector('.fr'); let n = 0;
    x.querySelectorAll('.sv button').forEach(b => { const r = fr ? Function('return ' + fr.textContent.replace('·', '*').replace('−', '-'))() === +b.textContent : bild[1 - i].includes(b.textContent); b.dataset.r = +r; n += r; });
    if (n !== 1 || new Set([...x.querySelectorAll('.sv button')].map(b => b.textContent)).size !== x.querySelectorAll('.sv button').length) ok = false; });
  return ok; });
for (const l of ['tal', 'par']) {
  await s.click(`[data-lek=${l}]`);
  await s.waitForSelector('.sv button'); kolla(await marke(), l + ': exakt ett rätt svar på var sida');
  await bild(l);
  await tryck('.s0 [data-r="0"]'); kolla(await inne(), l + ': allt ryms utan att text täcker knappar');
  await tryck('.s0 [data-r="1"]'); kolla((await poang())[0] === 0, l + ': efter fel får man stå över');
  await tryck('.s1 [data-r="1"]'); kolla((await poang()).join() === '0,1', l + ': rätt svar ger poäng');
  for (let i = 0; i < 2; i++) { await s.waitForSelector('.sv button', { state: 'detached' }); await s.waitForSelector('.sv button'); await marke(); await tryck('.s1 [data-r="1"]'); }
  kolla((await msg())[1].includes('Du vann'), l + ': matchen tar slut');
  await s.waitForTimeout(1000); await s.click('text=Välj spel');
}
// Dragkampen: båda trycker lika fort. Orange tar stjärnorna, blå trycker även på rött och halkar.
const lagY = () => s.evaluate(() => +document.querySelector('.lag').style.transform.match(/-?[\d.e-]+(?=cqh)/)[0]);
await niva('Alva', 2);
await s.click('[data-lek=drag]'); await tryck('.s0 .dk');
await s.waitForFunction(() => document.querySelector('.msg').textContent === 'Dra!');
await tryck('.s0 .dk'); const y1 = await lagY(); await s.waitForTimeout(150); kolla(await lagY() > y1 && y1 >= 0, 'drag: repet glider vidare efter ett drag');
let sett = {}, start = Date.now();
while (Date.now() - start < 30000 && !(await poang()).some(x => x)) {
  const l = await s.evaluate(() => document.querySelector('.stopp') ? 'stopp' : document.querySelector('.stj') ? 'stj' : '');
  if (l && !sett[l]) { sett[l] = 1; await s.waitForTimeout(260); await bild('drag-' + l);
    if (l === 'stj') kolla(await s.$$eval('.stj', e => e.every(x => { const r = x.getBoundingClientRect(), d = x.parentNode.querySelector('.dk').getBoundingClientRect(); return r.x >= 0 && r.y >= 0 && r.right <= innerWidth && r.bottom <= innerHeight && (r.right <= d.x + 6 || r.x >= d.right - 6 || r.bottom <= d.y + 6 || r.y >= d.bottom - 6); })), 'drag: stjärnan ryms bredvid knappen'); }
  if (l === 'stj') { const f = await lagY(); await s.evaluate(() => document.querySelector('.s1 .stj')?.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }))); await s.waitForTimeout(350); const e = await lagY(); if (!sett.super) { sett.super = 1; kolla(e < f || !!(await poang())[1], 'drag: stjärnan ger superdrag'); } }
  else if (l === 'stopp') await tryck('.s0 .dk'); else await tryck('.s0 .dk', '.s1 .dk');
  await s.waitForTimeout(60);
}
kolla((await poang()).join() === '0,1', `drag: stjärnor och halk avgör (${((Date.now() - start) / 1000).toFixed(1)} s)`);
await s.click('#paus'); await s.click('text=Välj spel');

// Pingis: båda håller racketen bakom bollen (block), sedan sviker orange och till sist sveper blå hårt.
await niva('Alva', 2);
await s.click('[data-lek=pingis]');
const pb = async () => { const q = await mitt('.skugga'); return L ? { u: q.y, v: b - q.x } : { u: q.x, v: q.y }; }; // v: 0 hos orange
const LA = L ? +b : +hj, pt = (u, v) => L ? { x: b - v, y: u } : { x: u, y: v };
let ret = 0, rikt = 0, fv = null, br1 = 0;
const t0 = Date.now(); await pek('touchStart', [pt(0, LA * .93), pt(0, LA * .07)]);
let lyft = false;
while (Date.now() - t0 < 25000 && !(await poang()).some(x => x)) {
  const q = await pb(), serv = await msg(), si = serv.findIndex(x => x.startsWith('Din serve'));
  const y0 = si === 0 ? q.v + LA * .05 : LA * .93, y1 = si === 1 ? q.v - LA * .05 : LA * .07;
  if (ret >= 5) lyft = true; // orange låter bollen gå
  await pek('touchMove', [pt(q.u, y0), pt(lyft ? (q.u > Math.min(b, hj) / 2 ? 0 : Math.min(b, hj)) : q.u, y1)]);
  if (fv != null && Math.abs(q.v - fv) > 1) { const r = Math.sign(q.v - fv); if (rikt && r !== rikt) { ret++; if (ret === 3) await bild('pingis'); } rikt = r; } fv = q.v;
}
kolla(ret >= 5, `pingis: bollen gick fram och tillbaka (${ret} returer)`);
kolla((await poang()).join() === '1,0', 'pingis: miss ger motståndaren poäng');
// Ett snabbt svep mot bollen efter studsen ska ge en smash.
let smash = false; const t2 = Date.now(), B2 = Math.min(b, hj);
while (!smash && Date.now() - t2 < 20000) {
  const q = await pb(), m = await msg(), si = m.findIndex(x => x.startsWith('Din serve'));
  if (si < 0 && rikt > 0 && q.v > LA * .62) { for (const v of [.98, .89, .8, .71, .62]) await pek('touchMove', [pt(q.u, LA * v), pt(q.u, LA * .07)]); }
  else await pek('touchMove', [pt(q.u, si === 0 ? q.v + LA * .05 : LA * .96), pt(q.u, si === 1 ? q.v - LA * .05 : LA * .07)]);
  if (Math.abs(q.v - fv) > 1) rikt = Math.sign(q.v - fv); fv = q.v;
  smash = (await msg())[0].includes('Smash');
}
kolla(smash, 'pingis: snabbt svep ger smash');
await pek('touchEnd', []);
if (await s.isVisible('#paus')) await s.click('#paus'); else await s.waitForTimeout(1000);
await s.click('text=Välj spel');

// Grodfesten: orange fångar flugor, blå väntar in ett bi.
await s.click('[data-lek=grodor]');
await s.evaluate(() => { window.__stuck = false; window.__r = setInterval(() => {
  const L = innerWidth > innerHeight, m = L ? innerHeight / 2 : innerWidth / 2;
  const nu = {}; document.querySelectorAll('.fluga').forEach(f => { const q = f.getBoundingClientRect(), x = L ? q.y + q.height / 2 : q.x + q.width / 2, d = f._x == null ? 0 : (x - f._x) / 16; f._x = x; if (d && Math.abs(x + d * 100 - m) < 14) nu[f.dataset.typ] = 1; });
  const tryck = c => document.querySelector(c + ' .groda').dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
  if (nu.fluga || nu.fjaril) { if (!nu.bi) tryck('.s1'); } else if (nu.bi && !window.__stuck) tryck('.s0');
  if (document.querySelector('.s0 .stucken')) window.__stuck = true; }, 16); });
await s.waitForSelector('.fluga'); await s.waitForTimeout(2500); await tryck('.s0 .groda'); await s.waitForTimeout(60); await bild('grodor');
await s.waitForFunction(() => +document.querySelector('.s1 .pt').textContent > 0, null, { timeout: 40000 }).catch(() => {});
kolla((await poang())[1] === 1, 'grodor: fem flugor ger poäng');
for (let i = 0; i < 40 && !await s.evaluate(() => window.__stuck); i++) await s.waitForTimeout(500);
kolla(await s.evaluate(() => window.__stuck), 'grodor: bi gör att grodan får vila');
await s.evaluate(() => clearInterval(window.__r)); await s.click('text=/^Välj spel$/', { timeout: 300 }).catch(async () => { await s.click('#paus'); await s.click('text=Välj spel'); });

// Studsbollen: båda drar samtidigt efter bollen, sedan släpper orange.
await s.click('[data-lek=studs]');
const lage = async () => { const q = await mitt('.boll'); return L ? [{ x: b * .04, y: q.y }, { x: b * .96, y: q.y }] : [{ x: q.x, y: hj * .96 }, { x: q.x, y: hj * .04 }]; };
await pek('touchStart', await lage());
const slut = Date.now() + 12000; let k = 0, vand = 0, forr = 0, sist = 0;
while (Date.now() < slut) {
  await pek('touchMove', await lage());
  const q = await mitt('.boll'), v = L ? q.x : q.y, d = Math.sign(v - forr);
  if (d && sist && d !== sist) vand++; if (d) sist = d; forr = v;
  if (++k === 60) await bild('studs');
}
kolla((await poang()).join() === '0,0' && vand >= 5, `båda rackarna följer var sitt finger (${vand} returer)`);
await s.click('#paus'); const p1 = await mitt('.boll'); await s.waitForTimeout(300); const p2 = await mitt('.boll');
kolla(p1.x === p2.x && p1.y === p2.y, 'bollen står still i paus');
await s.setViewportSize({ width: +hj, height: +b }); await s.waitForTimeout(100);
const p3 = await mitt('.boll'); kolla(p3.x > 0 && p3.x < hj && p3.y > 0 && p3.y < b, 'planen klarar att skärmen vrids');
await s.setViewportSize({ width: +b, height: +hj });
await pek('touchEnd', []); await s.click('text=Fortsätt');
await s.evaluate(() => { const r = () => { const q = document.querySelector('.boll').getBoundingClientRect(), L = innerWidth > innerHeight, x = q.x + q.width / 2, y = q.y + q.height / 2, sc = document.querySelector('.halva');
  const o = { bubbles: true, pointerId: 77, clientX: L ? 30 : x, clientY: L ? y : innerHeight - 30 }; sc.dispatchEvent(new PointerEvent('pointerdown', o)); requestAnimationFrame(r); }; r(); });
await s.waitForSelector('text=Du vann', { timeout: 90000 });
kolla((await poang())[0] === 3, 'missar ger poäng och matchen tar slut');
await br.close(); srv.close();
console.log(fel ? fel + ' fel' : 'Allt gick bra'); process.exit(fel ? 1 : 0);
