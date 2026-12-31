// Kollar alla bitar och exempel i Klossverkstan och bygger, vrider, flyttar, sparar och öppnar med riktiga pekningar.
// Kör: node verktyg/klossverkstan-test.mjs [bredd höjd bildmapp]
// Kräver playwright och three@0.128.0; NODE_BAS=mapp med node_modules om de inte är globala, CHROME=webbläsaren vid behov.
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { readFileSync, existsSync } from 'node:fs';
import { execSync } from 'node:child_process';
const req = createRequire((process.env.NODE_BAS || execSync('npm root -g').toString().trim()) + '/');
let pw; try { pw = req('playwright'); } catch { pw = req('playwright-core'); }
const three = readFileSync(req.resolve('three/build/three.min.js'));
const [b = 390, hj = 844, mapp] = process.argv.slice(2);
const typ = { html: 'text/html', js: 'text/javascript', svg: 'image/svg+xml' };
const srv = createServer((q, r) => {
  const f = new URL('..' + q.url.split('?')[0], import.meta.url);
  if (!existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': typ[f.pathname.split('.').pop()] || 'application/octet-stream' }); r.end(readFileSync(f));
}).listen(0);
const br = await pw.chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const ctx = await br.newContext({ viewport: { width: +b, height: +hj }, hasTouch: true, serviceWorkers: 'block' });
await ctx.route(u => u.hostname !== 'localhost', r => r.request().url().includes('three.min.js') ? r.fulfill({ contentType: 'text/javascript', body: three }) : r.abort());
const s = await ctx.newPage(), cdp = await ctx.newCDPSession(s);
let fel = 0;
s.on('pageerror', e => { fel++; console.log('FEL  JS: ' + e.message); });
const kolla = (ok, t) => { console.log((ok ? 'ok   ' : 'FEL  ') + t); if (!ok) fel++; };
const bild = async n => { if (mapp) { await s.waitForTimeout(900); await s.screenshot({ path: `${mapp}/${b}-${n}.png` }); } };
const pek = (type, p) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: p.map(([x, y], id) => ({ x, y, id })) });
const tryck = async p => { await pek('touchStart', [p]); await pek('touchEnd', []); };
const pa = (x, y, z) => s.evaluate(([x, y, z]) => { const k = __kloss, v = new THREE.Vector3(x, y, z).project(k.camera), r = document.getElementById('scen').getBoundingClientRect(); return [r.x + (v.x + 1) / 2 * r.width, r.y + (1 - v.y) / 2 * r.height]; }, [x, y, z]);
const alla = () => s.evaluate(() => [...__kloss.bitar].map(p => ({ ...p })));
const verktyg = v => s.click(`[data-v=${v}]`);
const url = `http://localhost:${srv.address().port}/klossverkstan.html`;
await s.goto(url); await s.waitForFunction(() => window.__kloss);

const utanfor = await s.evaluate(() => Bitar.BITAR.flatMap(b => { const g = __kloss.geo(b.id), x = new THREE.Box3(); for (const l in g) { x.union(g[l].boundingBox); if (g[l].attributes.position.array.some(isNaN) || g[l].attributes.normal.array.some(isNaN)) return [b.id + ' NaN']; } const e = .06, H = b.h * Bitar.PL; return x.min.x < -b.w / 2 - e || x.max.x > b.w / 2 + e || x.min.z < -b.d / 2 - e || x.max.z > b.d / 2 + e || x.min.y < -e || x.max.y > H + .21 || x.max.y < H - .45 ? [`${b.id} ${x.min.toArray().map(v => v.toFixed(2))} ${x.max.toArray().map(v => v.toFixed(2))} mått ${b.w}x${b.d}x${H.toFixed(1)}`] : []; }));
kolla(!utanfor.length, `${await s.evaluate(() => Bitar.BITAR.length)} bitar håller sig inom sina mått ${utanfor.join('\n     ')}`);
const krock = await s.evaluate(() => Bitar.EXEMPEL.flatMap(e => { const m = [], P = e.b.map(([id, f, x, y, z, r]) => ({ id, f, x, y, z, r })); if (P.some(p => p.f === undefined || !Bitar.BIT[p.id])) return [e.namn + ' okänd bit/färg']; __kloss.ladda({ storlek: 32, underlag: 'gras', bitar: [] }, { id: null, namn: 'x' }); for (const p of P) if (__kloss.ledig(p.id, p.r, p.x, p.y, p.z)) __kloss.laggIn(p); else m.push(e.namn + ' ' + JSON.stringify(p)); return m; }));
kolla(!krock.length, 'exempelbyggena krockar inte ' + krock.join('\n     '));
await s.evaluate(() => __kloss.ladda({ storlek: 32, underlag: 'gras', bitar: [] }, { id: null, namn: 'Nytt bygge' }));
kolla(await s.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'ingen rullning i sidled');
const tackt = await s.evaluate(() => [...document.querySelectorAll('#yta button')].filter(k => { const r = k.getBoundingClientRect(); if (k.closest('[hidden]')) return false; const e = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return r.right > innerWidth || r.x < 0 || r.width < 44 || r.height < 44 || !k.contains(e); }).map(k => k.id || k.dataset.v));
kolla(!tackt.length, 'alla knappar syns och går att trycka på ' + tackt); await bild('tom');

await tryck(await pa(16, 0, 16)); let p = await alla();
kolla(p.length === 1 && p[0].id === 'k2x4' && p[0].x === 14 && p[0].z === 15 && p[0].y === 0, 'tryck på plattan sätter klossen där ' + JSON.stringify(p));
await tryck(await pa(16, 1.2, 16)); p = await alla(); kolla(p.length === 2 && p[1].y === 3 && p[1].x === 14, 'tryck ovanpå staplar');
await tryck(await pa(16, .6, 17)); p = await alla(); kolla(p.length === 3 && p[2].y === 0 && p[2].z === 17, 'tryck på sidan sätter biten bredvid ' + JSON.stringify(p[2]));
await s.click('#vrid'); await tryck(await pa(22, 0, 16)); p = await alla(); kolla(p[3].r === 1, 'vrid');
await s.click('#angra'); kolla((await alla()).length === 3, 'ångra'); await s.click('#gorom'); kolla((await alla()).length === 4, 'gör om');
await verktyg('flytta'); let P = p[3]; await tryck(await pa(P.x + 1, 1.2, P.z + 2)); kolla((await alla()).length === 3, 'lyft'); await tryck(await pa(9, 0, 16)); p = await alla(); kolla(p.length === 4 && p[3].x === 8 && p[3].r === 1, 'flytta ' + JSON.stringify(p[3]));
await s.click('#angra'); p = await alla(); kolla(p.length === 4 && p[3].x === P.x, 'ångra flytt');
await s.click('.f[title="Blå"]'); await verktyg('mala'); await tryck(await pa(16, 2.4, 16)); kolla((await alla()).some(q => q.f === 9), 'måla');
await verktyg('sudda'); await tryck(await pa(16, 2.4, 16)); kolla((await alla()).length === 3, 'ta bort');
await verktyg('bygg'); let q = await pa(12, 0, 22); await pek('touchStart', [q]); await s.waitForTimeout(450); await pek('touchMove', [[q[0] + 20, q[1] + 20]]); await pek('touchEnd', []); kolla((await alla()).length === 4, 'håll, sikta och släpp');
const a0 = await s.evaluate(() => [__kloss.kam.a, __kloss.kam.d]); q = await pa(16, 0, 16);
await pek('touchStart', [q]); await pek('touchMove', [[q[0] + 60, q[1]]]); await pek('touchEnd', []);
await pek('touchStart', [q]); await pek('touchStart', [q, [q[0] + 60, q[1]]]); await pek('touchMove', [q, [q[0] + 120, q[1]]]); await pek('touchEnd', []);
const a1 = await s.evaluate(() => [__kloss.kam.a, __kloss.kam.d]); kolla(a0[0] !== a1[0] && a1[1] < a0[1] * .7 && (await alla()).length === 4, 'dra snurrar, nyp zoomar, inget råkar byggas');
await bild('byggt');

await s.click('#centrera'); await verktyg('markera'); const fyra = await s.evaluate(() => __kloss.koda());
const ytan = await s.evaluate(() => { const r = document.getElementById('scen').getBoundingClientRect(); return [r.x, r.y, r.width, r.height]; }), antal = () => s.evaluate(() => __kloss.valda.size);
const hornA = [ytan[0] + 6, ytan[1] + 66], hornB = [ytan[0] + ytan[2] - 80, ytan[1] + ytan[3] - 120];
const c = await pa(16, .6, 16); await pek('touchStart', [[c[0] - 25, c[1] - 25]]); await pek('touchMove', [[c[0], c[1]]]); await pek('touchMove', [[c[0] + 25, c[1] + 25]]);
kolla(await s.isVisible('#ruta'), 'rutan syns medan man drar'); await pek('touchEnd', []); let n = await antal(); kolla(n > 0 && n < 4 && !(await s.isVisible('#ruta')), 'ruta markerar bara bitarna i den: ' + n);
await bild('markerat');
const tacktU = await s.evaluate(() => [...document.querySelectorAll('#yta button')].filter(k => { const r = k.getBoundingClientRect(); if (!r.width || k.disabled) return false; const e = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); const t = document.getElementById('tips').getBoundingClientRect(); return r.right > innerWidth || r.height < 44 || !k.contains(e) || r.x < t.right && r.right > t.x && r.y < t.bottom && r.bottom > t.y; }).map(k => k.id || k.dataset.v)); kolla(!tacktU.length, 'markeringsknapparna syns ' + tacktU);
await s.click('#uBort'); kolla((await alla()).length === 4 - n, 'ta bort markerade'); await s.click('#angra'); kolla((await alla()).length === 4, 'ångra tar tillbaka alla');
await pek('touchStart', [hornA]); await pek('touchMove', [[c[0], c[1]]]); await pek('touchMove', [hornB]); await pek('touchEnd', []); n = await antal(); await s.click('#uAllt'); kolla(n >= 3 && await antal() === 4, 'stor ruta och markera allt');
q = await pa(16, 1.2, 16); await tryck(q); kolla(await antal() === 3, 'tryck avmarkerar en bit'); await s.click('.f[title="Gul"]'); await s.click('#uMala'); kolla((await alla()).filter(p => p.f === 2).length === 3, 'måla markerade'); await s.click('#angra');
await s.click('#uOm'); kolla((await alla()).length === 0, 'börja om tömmer plattan'); await s.click('#angra'); kolla((await alla()).length === 4, 'börja om går att ångra');
await verktyg('bygg'); kolla(await antal() === 0 && await s.isVisible('#vrid'), 'markeringen släpps när man byter verktyg');
kolla((await s.evaluate(() => __kloss.koda())).length === fyra.length, 'bygget är oförändrat efteråt');

const kod = await s.evaluate(() => __kloss.koda());
await s.click('#spara'); await s.fill('#fragaI', 'Test & <b>'); await s.click('#fragaK .ja'); kolla(!(await s.evaluate(() => __kloss.lage.andrat)), 'sparat');
await s.click('#meny'); await bild('meny'); await s.click('#ny'); kolla((await alla()).length === 0, 'nytt bygge utan fråga när allt är sparat');
await tryck(await pa(16, 0, 16)); await s.waitForTimeout(700); await s.reload(); await s.waitForFunction(() => window.__kloss);
kolla((await alla()).length === 1, 'osparat bygge finns kvar efter omladdning');
await s.click('#meny'); await s.click('.bygge .oppna'); await s.click('#fragaK .fara'); kolla(await s.evaluate(k => __kloss.koda() === k && __kloss.lage.nu.namn === 'Test & <b>', kod), 'öppna sparat bygge ger exakt samma bygge');
await s.goto('about:blank'); await s.goto(url + '#b=Delat!' + kod); await s.waitForFunction(() => window.__kloss); kolla(await s.evaluate(k => __kloss.koda() === k && __kloss.lage.nu.namn === 'Delat', kod), 'delad länk öppnar bygget');
kolla(await s.evaluate(() => __kloss.avkoda('skräp') === null && __kloss.avkoda('1.32.gras.constructor.AAAAAAAA').bitar.length === 0), 'trasiga koder stoppas');
const ms = await s.evaluate(() => { const B = []; for (let y = 0; y < 45; y += 3) for (let x = 0; x < 32; x += 4) for (let z = 0; z < 32; z += 2) B.push({ id: 'k2x4', f: (x + y) % 20, x, y, z, r: 0 }); __kloss.ladda({ storlek: 32, underlag: 'gras', bitar: B }, { id: null, namn: 'Stort' }); const r = document.getElementById('scen').getBoundingClientRect(), t = performance.now(); for (let i = 0; i < 10; i++) __kloss.plats(__kloss.traff(r.x + r.width / 2 + i, r.y + r.height / 2), 'k2x4', 0); return [B.length, (performance.now() - t) / 10]; });
kolla(ms[1] < 60, `${ms[0]} bitar: en pekning räknas ut på ${ms[1].toFixed(1)} ms`);
if (mapp) {
  await s.evaluate(() => { localStorage.removeItem('klossverkstan-nu'); });
  for (let i = 0; i < 4; i++) { await s.click('#meny'); await s.locator('#exempel .kn').nth(i).click(); if (await s.isVisible('#fraga')) await s.click('#fragaK .fara'); await s.locator('#kat .kn').nth([7, 11, 12, 6][i]).click(); await bild('exempel' + i); }
}
console.log(fel ? fel + ' fel' : 'Allt gick bra'); await br.close(); srv.close(); process.exit(fel ? 1 : 0);
