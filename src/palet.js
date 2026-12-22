// İki renkten (yüzey, vurgu) sitedeki değişken düzeninde tam palet üretir.
export const rgb = h => { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255] };
export const hslYap = h => { const [r, g, b] = rgb(h).map(v => v / 255), M = Math.max(r, g, b), m = Math.min(r, g, b), l = (M + m) / 2, d = M - m; if (!d) return [0, 0, l]; const s = d / (1 - Math.abs(2 * l - 1)), H = M === r ? ((g - b) / d + 6) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4; return [H * 60, s, l] };
const hx = (h, s, l) => { const f = n => { const k = (n + h / 30) % 12, a = s * Math.min(l, 1 - l); return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))) }; return '#' + [f(0), f(8), f(4)].map(v => v.toString(16).padStart(2, '0')).join('').toUpperCase() };
export const palet = (z, v) => {
  const [a, s1] = hslYap(z), c = hslYap(v), p = Math.min(1, .55 + s1); let b = c[0]; const s2 = Math.min(1, .5 + c[1] * .6);
  let f = ((b - a + 540) % 360) - 180; if (Math.abs(f) < 28) b = (a + (f < 0 ? -38 : 38) + 360) % 360; // iki renk birbirinden ayrı kalsın
  return { zemin: hx(a, .2 * p, .059), panel: hx(a, .23 * p, .076), kutu: hx(a, .22 * p, .096), 'kutu-acik': hx(a, .23 * p, .122), cizgi: hx(a, .19 * p, .165), 'yosun-derin': hx(b, .2 * s2, .088), 'yosun-koyu': hx(b, .25 * s2, .135), yosun: hx(b, .27 * s2, .245), 'yosun-acik': hx(b, .25 * s2, .361), 'kahve-koyu': hx(a, .36 * p, .135), kahve: hx(a, .42 * p, .286), 'sekme-cizgi': hx(a, .4 * p, .137) };
};
export const blok = T => { const p = palet(T.z, T.v), R = k => rgb(p[k]).join(', '), s = k => `  --c-${k}: ${p[k]};`, i = k => `${s(k)} --rgb-${k}: ${R(k)};`; return `/* ${T.ad} */\nhtml[data-tema="${T.key}"] {\n${[i('zemin'), i('panel'), i('kutu'), s('kutu-acik'), i('cizgi'), s('yosun-derin'), i('yosun-koyu'), i('yosun'), i('yosun-acik'), s('kahve-koyu'), s('kahve'), s('sekme-cizgi')].join('\n')}\n}` };
