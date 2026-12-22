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
    for (const pl of ['hus', 'affar', 'lekplats', 'tradgard']) {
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
    for (const pl of ['hus', 'affar', 'lekplats', 'tradgard']) {
      document.querySelector(`[data-p=${pl}]`).click();
      for (const o of G.fig.filter(o => o.lev && !o.spelare)) for (let i = 0; i < 9; i++) {
        G.samtal(o); const k = knappar()[i]; if (!k || /andra kläder|Ändra mig|Följ med/.test(k.textContent)) continue; k.click(); n++;
        for (let j = 0; j < 6 && knappar().length; j++) { const v = knappar().filter(q => !/andra kläder|Ändra mig|Följ med|Stanna/.test(q.textContent)); v[j % v.length].click(); }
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
  const hjFore = await p.evaluate(() => __dockbyn.D.hjartan.sam || 0); // en present i samtalen kan redan ha gett ett
  await p.click('#byggknapp'); await p.waitForTimeout(100);
  await p.locator('#lada .ruta', { hasText: 'Karusell' }).click();
  ok(await p.evaluate(h => __dockbyn.D.hjartan.sam === h + 1 && !__dockbyn.onskan, hjFore), 'önskan uppfylld gav ett hjärta');
  await p.waitForTimeout(300); await bild('6-bygg');
  // Dra saken i scenen
  await p.evaluate(() => { for (const o of __dockbyn.fig) if (o.lev) o.x = o.mx = 60; }); await p.waitForTimeout(80);
  const d = await p.evaluate(() => { const o = __dockbyn.fig.find(o => o.q.t === 'karusell'), q = o.g.querySelector('path').getBoundingClientRect(); return { x: q.x + q.width / 2, y: q.y + q.height / 2, x0: o.x }; });
  await p.mouse.move(d.x, d.y); await p.mouse.down(); await p.mouse.move(d.x - 80, d.y + 5, { steps: 5 }); await p.mouse.up();
  ok(await p.evaluate(x => __dockbyn.fig.find(o => o.q.t === 'karusell').x < x - 30, d.x0), 'saken går att dra');
  // Dra ur lådan
  const fore = await p.evaluate(() => __dockbyn.varld().platser.lekplats.saker.length);
  const l = await p.locator('#lada .ruta', { hasText: 'Karusell' }).boundingBox(), s2 = await p.locator('#scen').boundingBox();
  await p.mouse.move(l.x + 40, l.y + 40); await p.mouse.down(); await p.mouse.move(s2.x + s2.width * .4, s2.y + s2.height * .6, { steps: 8 }); await p.mouse.up(); await p.waitForTimeout(120);
  ok(await p.evaluate(n => __dockbyn.varld().platser.lekplats.saker.length === n + 1, fore), 'dra ur lådan lägger ut en sak');
  await p.click('#verktyg .k:has-text("Ta bort")'); await p.click('#verktyg .k:has-text("Ångra")');
  ok(await p.evaluate(n => __dockbyn.varld().platser.lekplats.saker.length === n + 1, fore), 'ångra ger tillbaka saken');
  await p.click('#bflikar [data-k=rum]'); await p.click('#lada .k:has-text("Nytt rum")'); await p.click('#lada .ruta:has-text("Natt ute")');
  ok(await p.evaluate(() => { const r = __dockbyn.varld().platser.lekplats.rum; return r.length === 3 && r[2].v === 'natt'; }), 'nytt rum med egen vägg');
  await p.waitForTimeout(150); await bild('7-rum');
  await p.click('#lada .k:has-text("Ta bort rummet")');
  await p.click('#byggknapp');
  // Skapa en egen kompis och ett eget djur
  await p.click('#nyvan'); await p.click('#prat .k:has-text("En kompis")'); await p.fill('#namn', 'Testa');
  await p.click('#kflikar [data-k=pers]'); await p.click('#krutor .ruta:has-text("Busig")'); await bild('9-personlighet'); await p.click('#klar');
  await p.click('#nyvan'); await p.click('#prat .k:has-text("Ett djur")'); await p.fill('#djurnamn', 'Studs');
  await p.click('#drutor .ruta:has-text("Hund")'); await p.click('#dfarger .farg >> nth=9'); await bild('10-djur');
  await p.click('#dflikar [data-k=monster]'); await p.click('#drutor .ruta:has-text("Stjärnor")');
  await p.evaluate(() => { __dockbyn.D.djur.a1.pryl = []; }); await p.click('#dflikar [data-k=pryl]'); await p.click('#drutor .ruta:has-text("Vingar")'); await p.click('#drutor .ruta:has-text("Krona")'); await bild('10b-prylar');
  await p.click('#dflikar [data-k=lat]'); await p.click('#drutor .ruta:has-text("Hokus")'); await p.click('#dflikar [data-k=mat]'); await p.click('#drutor .ruta:has-text("Pizza")');
  await p.click('#dflikar [data-k=pers]'); await p.click('#drutor .ruta:has-text("Busig")'); await p.click('#djurklar');
  ok(await p.evaluate(() => { const d = __dockbyn.D.djur.a1, P = __dockbyn.djurData('a1'); return d.monster === 'stjarna' && d.pryl.join() === 'vingar,krona' && P.lat === 'Hokus pokus!' && P.mat[0].includes('Pizza') && P.mat.length === 3; }), 'djurets egna val är med');
  ok(await p.evaluate(() => { const G = __dockbyn, h = t => G.PL().saker.some(q => q.t === t); return G.D.dockor.n1.namn === 'Testa' && G.D.dockor.n1.pers === 'busig' && G.D.djur.a1.namn === 'Studs' && G.D.djur.a1.art === 'hund' && h('k:n1') && h('d:a1'); }), 'egen kompis och eget djur finns i världen');
  // Ta med dem och dansa ihop
  const gang = await p.evaluate(() => { const G = __dockbyn; for (const t of ['k:n1', 'd:a1']) G.folj(G.fig.find(o => o.q.t === t)); const d = G.D.foljer.length;
    document.querySelector('[data-p=hus]').click(); return d === 2 && G.fig.filter(o => o.foljer).length === 2; });
  ok(gang, 'gänget följer med till huset');
  await p.click('#gang'); await p.click('#prat .k:has-text("Dansa")'); await p.waitForTimeout(900); await bild('11-dans');
  ok(await p.evaluate(() => __dockbyn.fig.filter(o => o.trick?.typ === 'dans').length === 3), 'alla dansar');
  const tr = await p.evaluate(() => { const G = __dockbyn, ut = []; for (const o of G.fig.filter(o => o.lev)) for (const t of ['hopp', 'volt', 'snurr', 'dans', 'sjung', 'sov', 'gom', 'gung', 'hjarta']) { G.trick(o, t); for (let i = 0; i < 12; i++) G.uppdatera(.05, i * .05); if (/NaN|undefined/.test(o.g.outerHTML)) ut.push(o.q.t + t); } return ut; });
  ok(!tr.length, 'alla trick ' + tr);
  const alla = await p.evaluate(() => { // varje sak i spelet, även de som inte står framme från början
    const G = __dockbyn, ut = [], q = G.PL().saker.slice();
    for (const t in DB_FIG.SAKER) { const o = G.laggTill(t, 900, DB_FIG.SAKER[t].vagg ? 200 : 460); if (!o) { ut.push('full'); break; }
      G.spelare.x = G.spelare.mx = 880; G.spelare.y = G.spelare.my = 480; G.gorSak(o); const k = document.querySelector('#prat:not([hidden]) .stora .svar .k, #prat.stora:not([hidden]) .svar .k'); if (k) k.click();
      for (let i = 0; i < 60; i++) { G.uppdatera(.05, i * .05); if (i % 9 === 0 && /NaN|undefined/.test(G.spelare.g.outerHTML + o.g.outerHTML)) { ut.push(t); break; } }
      if (!document.querySelector('#gor') || !document.querySelector('#klader').hidden) document.querySelector('#klar').click();
      const x = document.querySelector('#prat:not([hidden]) .x'); if (x) x.click(); if (G.spelare.akt) document.querySelector('#gor').click();
      if (!(DB_PRAT.MER[t] || []).length) ut.push('inget extra: ' + t);
      for (const rad of DB_PRAT.MER[t] || []) { G.gorSak(o); const y = document.querySelector('#prat:not([hidden]) .x'); if (y) y.click(); if (!document.querySelector('#klader').hidden) document.querySelector('#klar').click();
        G.gorMer(o, rad); for (let i = 0; i < 12; i++) G.uppdatera(.05, i * .05); if (/NaN|undefined/.test(G.spelare.g.outerHTML)) ut.push(rad); if (G.spelare.akt) document.querySelector('#gor').click(); }
      G.PL().saker = G.PL().saker.filter(s => s.t !== t || q.includes(s)); }
    return ut; });
  ok(!alla.length, 'alla saker i lådan fungerar ' + alla);
  // Lekarna spelas igenom på låtsastid
  await p.click('#gaut'); await p.click('#kartbild [data-p=lekplats]');
  const lekar = await p.evaluate(() => {
    const G = __dockbyn, ut = {}, sp = G.spelare, tick = (n, f) => { for (let i = 0; i < n && G.lek; i++) { G.uppdatera(.05, i * .05); if (f) f(); } }, kn = t => [...document.querySelectorAll('#lekruta .k')].find(b => b.textContent.includes(t));
    const hj = () => Object.values(G.D.hjartan).reduce((a, b) => a + b, 0);
    let h = hj(); G.startaLek('gom'); tick(130); while (G.lek && G.lek.kvar.length) { const n = G.lek.kvar.length; G.lek.tryck(G.lek.kvar[0].gomd); if (G.lek && G.lek.kvar.length === n) break; } ut.gom = !G.lek && hj() > h;
    h = hj(); G.startaLek('kull'); tick(1200, () => { const o = G.lek?.kvar[0]; if (o) { sp.mx = o.x; sp.my = o.y; } }); ut.kull = !G.lek && hj() > h;
    G.startaLek('skatt'); for (let i = 0; i < 3 && G.lek; i++) { sp.x = sp.mx = G.lek.x; sp.y = sp.my = G.lek.y; tick(1); kn('Gräv').click(); } ut.skatt = !G.lek;
    h = hj(); G.startaLek('harma'); for (let v = 0; v < 6; v++) { tick(400, () => {}); if (!G.lek) break; const rad = G.lek.rad.slice(); for (const n of rad) document.querySelectorAll('#lekruta .k')[n].click(); } ut.harma = !G.lek && hj() > h;
    h = hj(); G.startaLek('stopp'); tick(4000, () => { if (G.lek?.lage === 'stopp') kn('Stopp').click(); }); ut.stopp = !G.lek && hj() > h;
    G.startaLek('leta'); for (let i = 0; i < 6 && G.lek; i++) G.lek.tryck(G.fig.find(o => o.q.t === G.lek.ko[0])); ut.leta = !G.lek;
    for (const t of ['talang', 'kalas']) { G.startaLek(t); tick(2000); ut[t] = !G.lek; }
    G.korLek(['dans', 'ring', 'rad', 'spring', 'hurra', 'rakna', 'staty', 'hopp'], 'Test'); tick(2000); ut.egen = !G.lek;
    return Object.entries(ut).filter(x => !x[1]).map(x => x[0]).join();
  });
  ok(!lekar, 'alla lekar går att spela klart ' + lekar);
  // Riktiga tryck: kurragömma och att bygga en egen lek
  await p.click('#lekknapp'); await bild('14-lekar'); await p.click('#prat .k:has-text("Kurragömma")'); await p.evaluate(() => { for (let i = 0; i < 125; i++) __dockbyn.uppdatera(.05, i * .05); }); await p.waitForTimeout(100); await bild('15-kurragomma');
  await p.click('#lekruta .k:has-text("✕")');
  await p.click('#lekknapp'); await p.click('#prat .k:has-text("Hitta på en egen")'); await p.fill('#leknamn', 'Hoppleken');
  for (const t of ['Bilda ring', 'Hoppa', 'Dansa', 'Ropa hurra']) await p.click(`#prat .svar .k:has-text("${t}")`);
  await bild('16-egen-lek'); await p.click('#prat .k:has-text("Spara och lek")'); await p.waitForTimeout(1500); await bild('17-ring');
  ok(await p.evaluate(() => __dockbyn.lek?.typ === 'egen' && __dockbyn.D.lekar[0].namn === 'Hoppleken' && __dockbyn.D.lekar[0].steg.join() === 'ring,hopp,dans,hurra'), 'egen lek sparas och startar');
  await p.click('#lekruta .k:has-text("✕")');
  // Rida och kasta boll
  const rida = await p.evaluate(() => { const G = __dockbyn; const o = G.laggTill('d:enhorning', 700, 500); G.rid(o); G.spelare.mx = 1000; for (let i = 0; i < 40; i++) G.uppdatera(.05, i * .05); const med = Math.abs(o.x - G.spelare.x) < 5 && G.spelare.x > 900; G.avRid();
    const h = G.fig.find(o => o.q.t === 'd:hund'); G.kastaBoll(h); for (let i = 0; i < 200 && h.hamta; i++) G.uppdatera(.05, i * .05); return med && !G.spelare.rid && !h.hamta; });
  ok(rida, 'rida och kasta boll');
  // Trädgården: mata, träna, hinderbana och ungar
  await p.click('.plats[data-p=tradgard]'); await p.waitForTimeout(900); await bild('18-tradgard');
  await p.click('#djurknapp'); await bild('19-djuren');
  await p.evaluate(() => { for (const d of Object.values(__dockbyn.D.djur)) d.matt = 0; }); await p.click('#prat .k:has-text("Mata alla")');
  await p.evaluate(() => { const G = __dockbyn, h = G.fig.find(o => o.q.t === 'foderho'); G.spelare.x = G.spelare.mx = h.x; G.spelare.y = G.spelare.my = 560; for (let i = 0; i < 90; i++) G.uppdatera(.05, i * .05); }); await p.waitForTimeout(150); await bild('20-mata');
  ok(await p.evaluate(() => { const G = __dockbyn; for (let i = 0; i < 700; i++) G.uppdatera(.05, i * .05); return G.fig.filter(o => o.djur && !o.foljer).every(o => G.magen(o.q.t.slice(2)) === 1); }), 'alla djur kommer och äter');
  ok(await p.evaluate(() => { const d = __dockbyn.D.djur.ko; d.matt = 3; d.matT = Date.now() - 11 * 60000; const a = __dockbyn.magen('ko'); d.matT = Date.now() - 1e9; return a === 1 && __dockbyn.magen('ko') === 0; }), 'djuren blir hungriga igen');
  await p.evaluate(() => { const G = __dockbyn; G.samtal(G.fig.find(o => o.q.t === 'd:gris')); }); await bild('21-djurmeny');
  await p.click('#prat .k:has-text("Träna")'); await bild('22-konster'); await p.click('#prat .k:has-text("Vacker tass")');
  await p.evaluate(() => { __dockbyn.tranar.p = 0; [...document.querySelectorAll('#prat .k')].find(b => b.textContent.includes('Nu!')).click(); });
  ok(await p.evaluate(() => !(__dockbyn.D.djur.gris.tran || {}).tass && !!__dockbyn.tranar), 'miss ger ingen stjärna men ett nytt försök');
  for (let i = 0; i < 3; i++) { if (i === 2) { await p.waitForTimeout(500); await bild('23-trana'); } await p.evaluate(() => { __dockbyn.tranar.p = .5; [...document.querySelectorAll('#prat .k')].find(b => b.textContent.includes('Nu!')).click(); }); }
  ok(await p.evaluate(() => __dockbyn.D.djur.gris.tran.tass === 3 && /Jag kan det/.test(document.querySelector('#prat').textContent)), 'tre stjärnor lär ut en konst');
  await p.click('#prat .k:has-text("Klart för i dag")');
  const bana = await p.evaluate(() => { const G = __dockbyn, ut = []; for (const id of ['far', 'skoldpadda', 'ponny']) { const o = G.fig.find(o => o.q.t === 'd:' + id); G.banan(o); let hojd = 0; for (let i = 0; i < 1500 && !G.D.djur[id].bana; i++) { G.uppdatera(.05, i * .05); hojd = Math.max(hojd, -(+/translate\(\S+ (\S+)\)/.exec(o.g.querySelector('.in').getAttribute('transform'))[1])); } if (!(G.D.djur[id].bana > 2 && hojd > 50)) ut.push(id); } return ut.join(); });
  ok(!bana, 'hinderbanan går att klara ' + bana);
  await p.evaluate(() => { const G = __dockbyn, o = G.fig.find(o => o.q.t === 'd:rav'); G.banan(o); for (let i = 0; i < 900 && !(o.arende?.hojd && Math.abs(o.x - (o.arende.fran + o.arende.x) / 2) < 12); i++) G.uppdatera(.05, i * .05); }); await bild('24-bana');
  await p.evaluate(() => { const G = __dockbyn; for (let i = 0; i < 900; i++) G.uppdatera(.05, i * .05); });
  await p.click('#djurknapp'); await p.click('#prat .k:has-text("Få ungar")'); await p.click('#prat [data-d=ko]'); await p.click('#prat [data-d=enhorning]'); await p.click('#prat .k:has-text("Ge mat")');
  await p.evaluate(() => { const G = __dockbyn, b = G.fig.find(o => o.q.kull); G.spelare.x = G.spelare.mx = b.x; G.spelare.y = G.spelare.my = 580; for (let i = 0; i < 160; i++) G.uppdatera(.05, i * .05); }); await p.waitForTimeout(100); await bild('25-boet');
  const nfore = await p.evaluate(() => Object.keys(__dockbyn.D.djur).length);
  await p.reload(); await p.click('[data-d=ella]'); await p.click('#klar'); // boet ska överleva att man stänger spelet
  const nytt = await p.evaluate(() => { const G = __dockbyn, b = G.fig.find(o => o.q.kull); if (!b) return 0; const n = b.q.kull.barn.length; for (let i = 0; i < 6; i++) G.fodaUpp(null, b); G.uppdatera(.05, 1); return n; });
  await p.waitForTimeout(300); await bild('26-ungar');
  const ung = await p.evaluate(([n, nytt]) => { const G = __dockbyn, l = Object.keys(G.D.djur).slice(-nytt), d = G.D.djur[l[0]], o = G.fig.find(o => o.q.t === 'd:' + l[0]), h = o?.z.h; if (!nytt || Object.keys(G.D.djur).length !== n + nytt || !['ko', 'enhorning'].includes(d.art) || d.unge !== 5 || d.foraldrar.length !== 2) return false;
    for (let i = 0; i < 6; i++) { d.matt = 0; G.at(o); } return d.unge === 0 && o.z.h > h * 1.8; }, [nfore, nytt]);
  ok(ung, `ungar föds (${nytt}), ärver sort och växer upp`);
  await p.click('#prat .djurval .ruta >> nth=0'); await p.fill('#djurnamn', 'Lillan'); await p.click('#djurklar');
  ok(await p.evaluate(() => __dockbyn.fig.some(o => o.djur && __dockbyn.D.djur[o.q.t.slice(2)].namn === 'Lillan')), 'ungen får ett eget namn');
  await p.click('#djurknapp'); await p.click('#prat .k:has-text("Hämta fler djur")'); await p.click('#prat [data-d=drake]');
  ok(await p.evaluate(() => __dockbyn.fig.some(o => o.q.t === 'd:drake')), 'fler djur kan flytta hit'); await p.click('#prat .x');
  // Karta och flera världar
  await p.click('#gaut'); await bild('12-karta');
  ok(await p.evaluate(() => document.querySelectorAll('#kartbild [data-p]').length === 4 && !/NaN|undefined/.test(document.querySelector('#kartbild').innerHTML)), 'kartan visar hela världen');
  await p.click('#tomvarld'); await p.fill('#varldnamn', 'Rymdön'); await p.click('#sparaknapp'); await bild('13-tom-varld');
  await p.click('#kartbild [data-p=lekplats]');
  ok(await p.evaluate(() => __dockbyn.PL().saker.length === 0 && __dockbyn.D.plats === 'lekplats'), 'gick in i den tomma världen');
  await p.click('#gaut'); await p.click('#varldar [data-v=v1]'); await p.click('#kartbild [data-p=lekplats]');
  ok(await p.evaluate(() => __dockbyn.PL().saker.some(q => q.t === 'karusell')), 'första världen är kvar');
  // Rösten: den naturligaste svenska väljs, skämtröster undviks
  ok(await p.evaluate(() => { const v = (name, lang, localService) => ({ name, lang, localService, voiceURI: name }); let l = [];
    Object.defineProperty(speechSynthesis, 'getVoices', { value: () => l, configurable: true });
    l = [v('Eddy (svenska)', 'sv-SE', true), v('Microsoft Bengt', 'sv-SE', true), v('Google svenska', 'sv-SE', false), v('Microsoft Sofie Online (Natural) - Swedish', 'sv-SE', false), v('Samantha', 'en-US', true)];
    const a = __dockbyn.valjRost().name; l = [v('Eddy (svenska)', 'sv-SE', true), v('Alva', 'sv-SE', true), v('Alva (förbättrad)', 'sv-SE', true)]; const b = __dockbyn.valjRost().name; l = []; return a.includes('Sofie') && b === 'Alva (förbättrad)' && __dockbyn.valjRost() === null; }), 'bästa svenska rösten väljs');
  await p.reload();
  ok(await p.evaluate(() => { const D = __dockbyn.D; return D.varldar.length === 2 && D.varldar[1].namn === 'Rymdön' && D.foljer.length === 2 && D.dockor.n1.namn === 'Testa' && D.lekar.length === 1 && D.djur.a1.monster === 'stjarna' && D.djur.gris.tran.tass === 3 && D.djur.ponny.bana > 2 && Object.values(D.djur).some(d => d.namn === 'Lillan' && d.foraldrar.length === 2); }), 'världar, gäng och egna figurer är sparade');
  // Sparat innan trädgården fanns: den läggs till, utan dubbletter av djur som redan står någon annanstans
  await p.evaluate(() => { const D = JSON.parse(localStorage['dockbyn-v1']); for (const v of D.varldar) delete v.platser.tradgard; D.varldar[0].platser.hus.saker.push({ t: 'd:ko', x: 300, y: 500 }); localStorage['dockbyn-v1'] = JSON.stringify(D); });
  await p.reload();
  ok(await p.evaluate(() => { const s = __dockbyn.D.varldar[0].platser.tradgard.saker; return s.some(q => q.t === 'd:gris') && !s.some(q => q.t === 'd:ko') && s.some(q => q.t === 'foderho'); }), 'äldre världar får en trädgård');
  // Sparat från första versionen ska gå att läsa
  await p.evaluate(() => { const D = JSON.parse(localStorage['dockbyn-v1']); D.platser = D.varldar[0].platser; delete D.varldar; delete D.varld; delete D.djur; D.foljer = 'katt'; for (const k in D.dockor) { delete D.dockor[k].pers; if (k[0] === 'n' && k !== 'nova') delete D.dockor[k]; } for (const k in D.platser) D.platser[k].saker = D.platser[k].saker.filter(q => !/:[na]\d/.test(q.t)); __dockbyn.D.ljud = true; localStorage['dockbyn-v1'] = JSON.stringify(D); });
  await p.reload();
  ok(await p.evaluate(() => { const D = __dockbyn.D; return D.varldar.length === 1 && D.varldar[0].platser.lekplats.saker.some(q => q.t === 'karusell') && D.foljer[0] === 'd:katt' && D.dockor.ella.pers === 'kramig'; }), 'gamla sparningar läses in');
  ok(await p.evaluate(() => __dockbyn.varld().platser.lekplats.saker.some(q => q.t === 'karusell') && __dockbyn.D.dockor.ella.hatt === 'krona'), 'allt är sparat efter omladdning');
  ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'inget sticker ut åt sidan');
  ok(!jsfel.length, 'inga fel i koden ' + jsfel.join(' | '));
  await c.close();
}));
await b.close(); server.close();
console.log(fel ? `${fel} fel` : 'Allt godkänt'); process.exit(fel ? 1 : 0);
