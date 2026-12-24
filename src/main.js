import { TEMALAR as HEPSI } from './hepsi.js';
import './v2.js';
import './v3.js';
import { h2 } from './motor.js';
import { palet, blok } from './palet.js';
import { ornek } from './ornek.js';
// üç galeri: V1 ilk 200, V2 sonraki 210, V3 son 200
const V = [HEPSI.slice(0, 200), HEPSI.slice(200, 410), HEPSI.slice(410)], yer = [0, 0, 0]; let gl = 0, L = V[0], N = L.length;
const $ = s => document.querySelector(s), kok = document.documentElement, cv = $('#c'), cx = cv.getContext('2d', { alpha: false });
const sakla = (k, v) => { try { if (v === undefined) return localStorage.getItem('t200.' + k); localStorage.setItem('t200.' + k, v) } catch { return null } };
const az = matchMedia('(prefers-reduced-motion: reduce)').matches, uc = n => String(n).padStart(3, '0');
let boy = +(sakla('boy') || 5), no = 0, W = 0, H = 0, im, px, S = null, dur = az, z = 9, son = 0, fps = 24, ort = 0, say = 0, eski = null, gb = 0, esik, yon = 1, oto = 0, otoB = 0, istek = 0;
const begeni = new Set((sakla('begeni') || '').split(',').filter(k => HEPSI.some(t => t.key === k)));

// ---- sahne ve önbellek
const bel = new Map(), getir = i => { const k = L[i].key + '|' + W + '|' + H; let s = bel.get(k); if (s) { bel.delete(k); bel.set(k, s); return s } s = L[i].yap(W, H, { compact: W < H, vista: H }); bel.set(k, s); while (bel.size > 4) bel.delete(bel.keys().next().value); return s };
const bos = window.requestIdleCallback || (f => setTimeout(f, 250));
function olc() {
  const r = $('#olcu').getBoundingClientRect(), w = Math.ceil(r.width / boy), h = Math.ceil(r.height / boy); if (w === W && h === H) return false;
  const k = document.createElement('canvas'); k.width = w; k.height = h; if (W) k.getContext('2d').drawImage(cv, 0, 0); W = w; H = h; cv.width = W; cv.height = H; cv.style.width = W * boy + 'px'; cv.style.height = H * boy + 'px'; im = cx.createImageData(W, H); px = im.data; for (let i = 3; i < px.length; i += 4) px[i] = 255; cx.drawImage(k, 0, 0); bel.clear(); eski = null; esik = new Float32Array(W * H); return true;
}
const DELIK = 'M6 1.5h8A4.5 4.5 0 0 1 18.5 6v8a4.5 4.5 0 0 1-4.5 4.5H6A4.5 4.5 0 0 1 1.5 14V6A4.5 4.5 0 0 1 6 1.5z';
function ortu(renk) { $('#ortu').style.backgroundImage = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="20" height="20"><path fill="${renk}" fill-rule="evenodd" d="M0 0h20v20H0z${DELIK}"/></svg>`)}")`; $('#ortu').style.backgroundSize = boy + 'px ' + boy + 'px' }
function yazi(i) {
  const T = L[i], p = palet(T.z, T.v); for (const k in p) kok.style.setProperty('--c-' + k, p[k]); kok.style.setProperty('--v', T.v); ortu(p.zemin);
  $('#no').textContent = uc(i + 1); $('#ad').textContent = T.ad; $('#not').textContent = T.not; $('#aile').textContent = T.aile; $('#sayac').textContent = uc(i + 1); $('#surgu').value = i + 1; document.title = T.ad + ' · Tema V' + (gl + 1); document.querySelector('meta[name=theme-color]').content = p.zemin;
  const b = begeni.has(T.key); $('#begen').classList.toggle('on', b); $('#begen').setAttribute('aria-pressed', b);
}
function ac(i, y) {
  i = (i + N) % N; yon = y ?? (i >= no ? 1 : -1); no = i; yer[gl] = i; yazi(i); try { history.replaceState(null, '', '#' + (gl ? 'v' + (gl + 1) + '-' : '') + (i + 1)) } catch { } otoB = performance.now(); if (sg && S) bildir(uc(i + 1) + ' ' + L[i].ad); const q = ++istek;
  setTimeout(() => { if (q !== istek) return; const o = S && !az ? px.slice() : null; S = getir(i); fps = 24; ort = 0; say = 0; if (o) { eski = o; gb = performance.now(); for (let Y = 0; Y < H; Y++) for (let X = 0; X < W; X++) esik[Y * W + X] = (yon > 0 ? X / W : 1 - X / W) * .55 + h2(X >> 1, Y >> 1, i) * .3 + h2(X, Y, i + 7) * .15 } ciz(true); bos(() => { if (q === istek) getir((i + yon + N) % N) }) }, 0);
}
function ciz(zorla) {
  if (!S) return; const a = performance.now(); S.draw(px, z); for (let i = 3; i < px.length; i += 4) px[i] = 255;
  const m = performance.now() - a; if (!zorla) { say++; ort += (m - ort) / Math.min(say, 20); if (say > 20) fps = ort > 15 ? 12 : ort > 9 ? 16 : 24 }
  if (eski) { const p = (performance.now() - gb) / 620; if (p >= 1.08) eski = null; else { const c = [1, 3, 5].map(k => parseInt(L[no].v.slice(k, k + 2), 16)); for (let j = 0, i = 0; j < esik.length; j++, i += 4) { const e = esik[j] - p; if (e > 0) { px[i] = eski[i]; px[i + 1] = eski[i + 1]; px[i + 2] = eski[i + 2] } else if (e > -.07) { const k = 1 + e / .07; px[i] += (c[0] - px[i]) * k * .7; px[i + 1] += (c[1] - px[i + 1]) * k * .7; px[i + 2] += (c[2] - px[i + 2]) * k * .7 } } } }
  cx.putImageData(im, 0, 0);
}
function dongu(t) {
  requestAnimationFrame(dongu); if (document.hidden) { son = t; return } const g = t - son; if (g < 1000 / (eski ? 30 : fps) - 3) return; son = t;
  if (oto) { const k = (performance.now() - otoB) / 9000; $('#oto').style.setProperty('--k', Math.min(1, k)); if (k >= 1 && !acik()) ac(no + 1, 1) }
  if (dur && !eski) return; if (!dur) z += Math.min(g, 120) / 1000; if (!acik() || eski) ciz();
}

// ---- galeri
const acik = () => !$('#galeri').hidden; let suz = 'Hepsi', kartlar = [];
function galeriKur() {
  const iz = $('#izgara'); iz.replaceChildren(); $('#cipler').replaceChildren(); kartlar = []; suz = 'Hepsi'; $('#ara').value = ''; L.forEach((T, i) => { const d = document.createElement('div'); d.className = 'kart'; d.style.setProperty('--z', T.z); d.innerHTML = `<button class="git"><img alt="" loading="lazy" decoding="async" width="384" height="216" src="kucuk/${T.key}.webp"><span><b>${uc(i + 1)}</b>${T.ad}</span></button><button class="kalp" aria-label="${T.ad} temasını beğen">${IK.kalp}</button>`; d.children[0].onclick = () => { galeri(false); ac(i) }; d.children[0].firstChild.onerror = e => e.target.remove(); d.children[1].onclick = () => begen(i); iz.append(d); kartlar.push(d) });
  const ai = [...new Set(L.map(t => t.aile))]; for (const a of ['Hepsi', 'Beğendiklerim', ...ai]) { const b = document.createElement('button'); b.dataset.a = a; b.onclick = () => { suz = a; suzgec() }; $('#cipler').append(b) } $('#ara').oninput = suzgec; suzgec();
}
const sade = s => s.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i');
function suzgec() {
  const q = sade($('#ara').value.trim()); let n = 0; L.forEach((T, i) => { const g = (suz === 'Hepsi' || suz === T.aile || (suz === 'Beğendiklerim' && begeni.has(T.key))) && (!q || sade(T.ad + ' ' + T.not + ' ' + T.aile + ' ' + (i + 1)).includes(q)); kartlar[i].hidden = !g; n += g; kartlar[i].children[1].classList.toggle('on', begeni.has(T.key)); kartlar[i].children[1].setAttribute('aria-pressed', begeni.has(T.key)) });
  for (const b of $('#cipler').children) { const a = b.dataset.a; b.textContent = a + ' ' + (a === 'Hepsi' ? N : a === 'Beğendiklerim' ? L.filter(t => begeni.has(t.key)).length : L.filter(t => t.aile === a).length); b.classList.toggle('on', a === suz); b.setAttribute('aria-pressed', a === suz) }
  $('#yok').hidden = n > 0; $('#yok').textContent = suz === 'Beğendiklerim' && !q ? 'Henüz beğendiğin tema yok. Kalbe bas, burada birikir.' : 'Bu aramayla eşleşen tema yok.'; $('#liste').hidden = !L.some(t => begeni.has(t.key));
}
function galeri(a) { $('#galeri').hidden = !a; document.body.classList.toggle('gal', a); if (a) { suzgec(); kartlar.forEach((k, i) => k.classList.toggle('on', i === no)); kartlar[no].scrollIntoView({ block: 'center' }); kartlar[no].children[0].focus({ preventScroll: true }) } else $('#gal').focus({ preventScroll: true }) }
function begen(i) { const k = L[i].key; begeni.has(k) ? begeni.delete(k) : begeni.add(k); sakla('begeni', [...begeni].join(',')); if (i === no) yazi(no); suzgec() }

// ---- V1 / V2 / V3
function surum() { document.querySelectorAll('[data-g]').forEach(b => { const a = +b.dataset.g === gl; b.classList.toggle('on', a); b.setAttribute('aria-pressed', a) }); $('#toplam').textContent = $('#kac').textContent = N; $('#surgu').max = N }
function galeriSec(g, i) { if (g === gl && i === undefined) return; const y = g > gl ? 1 : -1; if (g !== gl) { gl = g; L = V[g]; N = L.length; no = 0; surum(); galeriKur() } ac(i ?? yer[g], y); if (acik()) { kartlar.forEach((k, j) => k.classList.toggle('on', j === no)); kartlar[no].scrollIntoView({ block: 'center' }) } bildir('V' + (gl + 1) + ' · ' + N + ' tema') }
const adres = () => { const m = /^#(?:v([23])-)?(\d+)$/.exec(location.hash), g = m && m[1] ? m[1] - 1 : 0; return [g, Math.min(V[g].length, Math.max(1, m ? +m[2] : 1)) - 1] };

// ---- düğmeler
let bt; const bildir = s => { const e = $('#bildir'); e.textContent = s; e.classList.add('on'); clearTimeout(bt); bt = setTimeout(() => e.classList.remove('on'), 2200) };
const kopya = async (s, m) => { try { await navigator.clipboard.writeText(s) } catch { const t = document.createElement('textarea'); t.value = s; document.body.append(t); t.select(); document.execCommand('copy'); t.remove() } bildir(m) };
const cizgi = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`, IK = { kalp: cizgi('M12 20S4 15 4 9.2A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 8 2.2C20 15 12 20 12 20z'), geri: cizgi('M15 5l-7 7 7 7'), ileri: cizgi('M9 5l7 7-7 7'), gal: cizgi('M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z'), oto: cizgi('M5 5l8 7-8 7zM18 5v14'), rast: cizgi('M4 7h3l10 10h3M4 17h3l3-3M14 10l3-3h3M18 4l3 3-3 3M18 14l3 3-3 3'), site: cizgi('M3 5h18v14H3zM3 9h18M7 13h5M7 16h3M15 13h3v3h-3z'), dur: cizgi('M8 5v14M16 5v14'), oyna: cizgi('M7 5l11 7-11 7z'), png: cizgi('M12 4v11M7 11l5 5 5-5M5 20h14'), renk: cizgi('M12 4s6 6.5 6 10.5a6 6 0 0 1-12 0C6 10.500 12 4 12 4z'), tam: cizgi('M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5'), gizle: cizgi('M4 4l16 16M9 6.500A10 10 0 0 1 12 6c6 0 9 6 9 6a16 16 0 0 1-3 3.600M6 8.500A16 16 0 0 0 3 12s3 6 9 6a9 9 0 0 0 4-1') };
document.querySelectorAll('[data-i]').forEach(b => b.insertAdjacentHTML('afterbegin', IK[b.dataset.i]));
const durdur = v => { dur = v; $('#dur').querySelector('svg').outerHTML = v ? IK.oyna : IK.dur; $('#dur span').textContent = v ? 'Oynat' : 'Durdur'; $('#dur').title = (v ? 'Oynat' : 'Durdur') + ' (Boşluk)' };
const otomatik = v => { oto = +v; otoB = performance.now(); $('#oto').classList.toggle('on', v); $('#oto').setAttribute('aria-pressed', !!v); $('#oto').style.setProperty('--k', 0) };
const rastgele = () => { let i; do i = Math.floor(Math.random() * N); while (i === no); ac(i) };
let sg = 0; const site = v => { if (v === sg) v = 0; if (v && !$('#ornek').firstChild) $('#ornek').innerHTML = ornek(); sg = v; const c = document.body.classList; c.toggle('site', v > 0); c.toggle('s1', v === 1); c.toggle('s2', v === 2); for (const i of [1, 2]) { $('#site' + i).classList.toggle('on', i === v); $('#site' + i).setAttribute('aria-pressed', i === v) } yenile() };
const gizle = v => { document.body.classList.toggle('gizli', v); if (v) bildir('Geri getirmek için ekrana dokun ya da H') };
const tam = () => document.fullscreenElement ? document.exitFullscreen() : kok.requestFullscreen?.().catch(() => bildir('Bu tarayıcı tam ekrana izin vermiyor'));
async function kaydet() {
  bildir('Duvar kâğıdı hazırlanıyor…'); await new Promise(r => setTimeout(r, 60)); const d = W < H, w = d ? 108 : 384, h = d ? 240 : 216, s = 10, T = L[no], I = new ImageData(w, h), a = document.createElement('canvas'), b = document.createElement('canvas'); T.yap(w, h, { compact: d, vista: h }).draw(I.data, z); for (let i = 3; i < I.data.length; i += 4) I.data[i] = 255; a.width = w; a.height = h; a.getContext('2d').putImageData(I, 0, 0); b.width = w * s; b.height = h * s; const x = b.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(a, 0, 0, b.width, b.height);
  const k = document.createElement('canvas'); k.width = k.height = s; const y = k.getContext('2d'); y.scale(s / 20, s / 20); y.fillStyle = palet(T.z, T.v).zemin; y.fill(new Path2D('M0 0h20v20H0z' + DELIK), 'evenodd'); x.fillStyle = x.createPattern(k, 'repeat'); x.fillRect(0, 0, b.width, b.height);
  b.toBlob(q => { const e = document.createElement('a'); e.href = URL.createObjectURL(q); e.download = (gl ? 'v' + (gl + 1) + '-' : '') + uc(no + 1) + '-' + T.key + '.png'; e.click(); setTimeout(() => URL.revokeObjectURL(e.href), 4000); bildir(`${b.width}×${b.height} kaydedildi`) }, 'image/png');
}
const boyla = v => { boy = v; sakla('boy', v); $('#boyd').textContent = v; yenile() };
function yenile() { if (olc()) { S = null; ac(no) } }
$('#geri').onclick = () => ac(no - 1, -1); $('#ileri').onclick = () => ac(no + 1, 1); $('#gal').onclick = () => galeri(true); $('#kapat').onclick = () => galeri(false); $('#begen').onclick = () => { begen(no); bildir(begeni.has(L[no].key) ? 'Beğendiklerine eklendi' : 'Beğendiklerinden çıkarıldı') };
document.querySelectorAll('[data-g]').forEach(b => b.onclick = () => galeriSec(+b.dataset.g)); $('#oto').onclick = () => otomatik(!oto); $('#rast').onclick = rastgele; $('#site1').onclick = () => site(1); $('#site2').onclick = () => site(2); $('#cik').onclick = () => site(0); $('#dur').onclick = () => durdur(!dur); $('#png').onclick = kaydet; $('#renk').onclick = () => kopya(blok(L[no]), 'Renk kodu kopyalandı'); $('#tam').onclick = tam; $('#gizle').onclick = () => gizle(true);
$('#liste').onclick = () => kopya(L.map((t, i) => begeni.has(t.key) ? `${uc(i + 1)} ${t.ad} (${t.key})` : '').filter(Boolean).join('\n'), 'Beğendiklerinin listesi kopyalandı');
$('#boy').value = boy; $('#boyd').textContent = boy; $('#boy').onchange = e => boyla(+e.target.value); $('#boy').oninput = e => $('#boyd').textContent = e.target.value;
$('#surgu').oninput = e => { const i = e.target.value - 1; $('#no').textContent = $('#sayac').textContent = uc(i + 1); $('#ad').textContent = L[i].ad; $('#not').textContent = L[i].not; $('#aile').textContent = L[i].aile }; $('#surgu').onchange = e => ac(e.target.value - 1);
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return; const k = e.key; if (acik()) { if (k === 'Escape' || (k.toLowerCase() === 'g' && e.target.id !== 'ara')) { e.preventDefault(); galeri(false) } return }
  if (e.target.matches('input[type=range]') && /^(Arrow|Home|End|Page)/.test(k)) return; const f = { ArrowLeft: () => ac(no - 1, -1), ArrowRight: () => ac(no + 1, 1), g: () => galeri(true), a: () => otomatik(!oto), r: rastgele, v: () => galeriSec((gl + 1) % V.length), s: () => site(sg === 2 ? 0 : sg + 1), 1: () => site(1), 2: () => site(2), f: tam, b: () => $('#begen').click(), h: () => gizle(!document.body.classList.contains('gizli')), Escape: () => document.body.classList.contains('gizli') ? gizle(false) : sg && site(0), ' ': () => e.target.matches('button') ? 0 : durdur(!dur) }[k.length === 1 ? k.toLowerCase() : k]; if (!f || (k === ' ' && e.target.matches('button'))) return; e.preventDefault(); f();
});
cv.parentNode.addEventListener('touchmove', e => { if (e.touches.length < 2 && e.cancelable) e.preventDefault() }, { passive: false });
let dx = 0, dy = 0, dt = 0; cv.parentNode.addEventListener('pointerdown', e => { dx = e.clientX; dy = e.clientY; dt = performance.now() }); addEventListener('pointerup', e => { if (!dt || acik()) return; const x = e.clientX - dx, y = e.clientY - dy, g = performance.now() - dt; dt = 0; if (Math.abs(x) > 50 && Math.abs(x) > Math.abs(y) * 1.6 && g < 800) ac(no + (x < 0 ? 1 : -1), x < 0 ? 1 : -1); else if (document.body.classList.contains('gizli')) gizle(false) });
let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(yenile, 180) }); addEventListener('hashchange', () => { const [g, i] = adres(); if (g !== gl) galeriSec(g, i); else if (i !== no) ac(i) });
const [g0, i0] = adres(); gl = g0; L = V[g0]; N = L.length; surum(); olc(); galeriKur(); durdur(dur); ac(i0, 1); requestAnimationFrame(dongu);
window.T200 = { get durum() { return { no: no + 1, gl: gl + 1, N, key: L[no].key, W, H, fps, ort, dur, oto, sg, begeni: begeni.size } } };
