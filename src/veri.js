import fs from 'fs'; import { TEMALAR as L } from './hepsi.js'; import { palet, blok, hslYap } from './palet.js';
fs.writeFileSync('temalar.css', `/* 200 tema: her blok iki renkten (yüzey ve vurgu) üretildi. Değişken adları sitedeki düzenle aynıdır. */\n${L.map(blok).join('\n')}\n`);
fs.writeFileSync('temalar.json', '[\n' + L.map((t, i) => JSON.stringify({ no: i + 1, key: t.key, ad: t.ad, not: t.not, aile: t.aile, yuzey: t.z, vurgu: t.v, ufuk: t.y })).join(',\n') + '\n]\n');
const y = L.filter(t => { const p = palet(t.z, t.v), d = Math.abs(((hslYap(p.yosun)[0] - hslYap(p.kahve)[0] + 540) % 360) - 180); return d < 20 }); console.log('palet:', L.length, 'iki rengi yakın kalan:', y.length, y.map(t => t.key).join(' '));
