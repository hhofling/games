// Krypterar quiz till fragekampen-quiz.js så att facit inte går att läsa i det publika repot.
// Kör: node verktyg/fragekampen-kryptera.mjs quiz.json ledarkod
// quiz.json: [{"id":"...","titel":"...","fragor":[{"q":"...","a":["1","X","2"],"r":0}]}]  (checka inte in den)
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const [fil, kod] = process.argv.slice(2);
if (!fil || !kod) { console.error('Ange quiz.json och ledarkod.'); process.exit(1); }
const text = JSON.stringify(JSON.parse(readFileSync(fil, 'utf8'))), c = globalThis.crypto, varv = 300000;
const salt = c.getRandomValues(new Uint8Array(16)), iv = c.getRandomValues(new Uint8Array(12));
const bas = await c.subtle.importKey('raw', new TextEncoder().encode(kod.trim().toLowerCase()), 'PBKDF2', false, ['deriveKey']);
const nyckel = await c.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: varv }, bas, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
const data = await c.subtle.encrypt({ name: 'AES-GCM', iv }, nyckel, new TextEncoder().encode(text));
const b = x => Buffer.from(x).toString('base64');
writeFileSync(join(dirname(fileURLToPath(import.meta.url)), '..', 'fragekampen-quiz.js'),
  '/* Krypterade quiz till Frågekampen. Skapas med verktyg/fragekampen-kryptera.mjs */\nwindow.FRAGEKAMPEN = ' + JSON.stringify({ varv, salt: b(salt), iv: b(iv), data: b(data) }) + ';\n');
