
// Yerel çizim araçları. Her kalem yalnızca bağlandığı katmana çizer.
import { C, kat, dik, yat, mix, h2, fbm, vn, tahta, tugla, doku, tasi, sin, cos, exp, PI, TAU, kis, boru, rng } from './kit.js';
export const W = '#fff3d5', K = '#0a0a13', F = '#ffc574', R = '#cf5150', B = '#70c5ce', G = '#7ca972', S = '#98aec5', M = '#916046';
export const repeat = (n, f) => {
  for (let i = 0; i < n; i++) f(i, i / n, i * TAU / n);
};
export const sides = (f) => {
  f(-1);
  f(1);
};
export const mod = (a, b = 1) => a - b * Math.floor(a / b);
export const path = (n, f) => {
  const p = [];
  for (let i = 0; i <= n; i++) p.push(...f(i / n, i));
  return p;
};
export const polar = (x, y, r, a, h = r) => [x + r * cos(a), y + h * sin(a)];
export const metal = (c, x, w) => {
  const f = boru([kat(c, 0.26), kat(c, 0.72), mix(c, W, 0.54)]);
  return (a) => f((a - x) / w);
};
export const shade = (c, y, h) => dik(mix(c, W, 0.23), kat(c, 0.38), y, y + h);
export function pen(d) {
  const l = (x, y, u2, v, c, w, k) => d.cz(x, y, u2, v, c, w, k), e = (x, y, w, h3, c, a = 0, k = 1) => d.elp(x, y, w, h3, c, k, a), o = (x, y, r, c, k) => d.yuv(x, y, r, c, k), b = (x, y, w, h3, c, k) => d.kut(x, y, w, h3, c, k), p = (c, ...v) => d.cok(v, c), q = (c, ...v) => d.yum(v, c), j = (c, w, ...v) => d.kiv(v, c, w), h = (x, y, r, c, w = 1, a = 0, z = TAU, k = 1) => d.hal(x, y, r, w, c, k, a, z), u = (x, y, r, c, k = 0.5, v = r) => d.isik(x, y, r, v, c, k), sh = (x, y, w, h3 = 5) => e(x, y, w, h3, K, 0, 0.62), orb = (x, y, r, c) => {
    d.kur(x, y, r, (a, b2, v, z) => mix(kat(c, 0.32 + 0.74 * v + 0.25 * (1 - z)), W, 0.6 * v ** 19));
    if (r > 5) o(x - r * 0.43, y - r * 0.5, r * 0.11, W, 0.75);
  }, tube = (x, y, r, H, c) => {
    b(x - r, y, 2 * r, H, metal(c, x, r));
    e(x, y + H, r, r * 0.18, kat(c, 0.45));
    e(x, y, r, r * 0.18, mix(c, W, 0.27));
  }, bar = (x, y, w, H, c) => {
    b(x + 2, y + 3, w, H, K, 0.56);
    b(x, y, w, H, typeof c === 'function' ? c : shade(c, y, H));
    b(x, y, w, 1, W, 0.48);
    b(x, y + H - 1, w, 1, K, 0.6);
  }, rod = (x, y, X, Y, c, w) => {
    l(x + 1, y + 2, X + 1, Y + 2, K, w + 1, 0.55);
    l(x, y, X, Y, c, w);
    l(x - 1, y - w * 0.26, X - 1, Y - w * 0.26, W, Math.max(1, w * 0.15), 0.45);
  }, wheel = (x, y, r, a, c, n = 8) => {
    h(x, y, r, K, 6);
    h(x, y, r, c, 3);
    repeat(n, (_, v, f) => {
      l(x, y, ...polar(x, y, r, f + a), c, 2);
      o(...polar(x, y, r, f + a), 1.5, W);
    });
    orb(x, y, r * 0.18, c);
  }, leaf = (x, y, r, a, c, w = 0.33) => {
    const f = (v) => tasi(v, x, y, r, w * r, a);
    p(dik(c, kat(c, 0.5), y - r / 2, y + r / 2), ...f([0, 0, 0.28, -0.72, 0.62, -0.85, 1, 0, 0.58, 0.74, 0.24, 0.61]));
    p(kat(c, 0.66), ...f([0, 0, 1, 0, 0.58, 0.74, 0.24, 0.61]));
    l(x, y, ...polar(x, y, r * 0.86, a), W, 1, 0.35);
  }, star = (x, y, r, c, a = 0, n = 5) => {
    p(c, ...path(n * 2, (v, i) => polar(x, y, i % 2 ? r * 0.43 : r, v * TAU + a)));
    u(x, y, r * 2, c, 0.3);
  }, drop = (x, y, r, c) => {
    p(c, x - r * 0.92, y, x, y - r * 2.2, x + r * 0.92, y);
    orb(x, y, r, c);
  }, wave = (y, a, t, c, k = 0.8, f = 0.06) => {
    const pts = path(140, (v) => {
      let x = v * 540 - 270;
      return [x, y + a * (sin(x * f + t) + 0.4 * sin(x * f * 2.4 - t * 1.3))];
    });
    d.cok([...pts, 270, 140, -270, 140], c, k);
    d.yol(pts, W, 1, 0.42);
  }, rain = (t, c, n = 90) => repeat(n, (i) => {
    let x = h2(i, 9) * 520 - 260, y = mod(h2(i, 4) * 240 + t * (53 + i % 21), 240) - 120;
    l(x, y, x - 3, y + 11, c, 1, 0.55);
  }), sparks = (x, y, t, c, dx = 110, dy = 70, n = 110) => repeat(n, (i) => {
    let v = mod(t * (0.55 + h2(i, 4)) + h2(i, 2)), X = x + dx * v * (0.35 + h2(i, 7)), Y = y + dy * v * (h2(i, 6) - 0.6 + v);
    l(X, Y, X + dx * 0.05, Y + dy * 0.05 * v, c, 1.4, 1 - v);
    if (i % 6 === 0) u(X, Y, 6, c, 0.3 * (1 - v));
  });
  return { l, e, o, b, p, q, j, h, u, sh, orb, tube, bar, rod, wheel, leaf, star, drop, wave, rain, sparks };
}

// Işık ve yüzey. Ekran kenarları geniş en boy oranlarında da dolu kalır.
export function field(g, c, a, type, x, y, seed) {
  const { b, l, e, o, leaf, bar } = pen(g), r = rng(seed);
  const far = kat(c, 0.26), mid = kat(c, 0.8), lit = mix(c, a, 0.42);
  g.gok([far, mid, lit, far], g.t, g.b);
  if (type === 'wood' || type === 'cloth' || type === 'wall') {
    g.kut(-270, -120, 540, 250, type === 'wood' ? tahta(c, 24, seed, true) : type === 'wall' ? tugla(c, 21, 10, 0.7, seed) : doku(c, 0.7, 0.65, 0.6, seed));
    if (type === 'cloth') for (let i = -270; i < 270; i += 3) l(i, -120, i + 54, 120, K, 1, 0.16);
  }
  if (['sky', 'hill', 'town', 'night', 'sea', 'road'].includes(type)) {
    g.gok([far, mid, mix(c, a, 0.64)], g.t, 19);
    g.isil(x, 7, 109, 59, a, 0.44);
    if (type === 'night') g.yildiz(0.011, -25, W, seed);
    g.bulut(-110, 15, lit, { hiz: 6, k: 0.37, s: seed, uc: a });
    g = g.kat();
    for (let i = 0; i < 3; i++) g.sirt(20 + i * 14, 38 - i * 6, 0.011 + i * 5e-3, seed + i, mix(lit, far, 0.42 + i * 0.24), { pus: c, pk: 0.35, uc: lit });
    if (type === 'town' || type === 'road') for (let X = -264; X < 264; X += 12) {
      let Y = 21 - 60 * r();
      g.kut(X, Y, 12, 86, kat(c, 0.27 + r() * 0.38));
      for (let z = Y + 3; z < 37; z += 6) for (let k = 2; k < 11; k += 4) if (r() < 0.4) g.kut(X + k, z, 2, 2, a, r() * 0.8);
    }
    if (type === 'sea') {
      g.kut(-270, 12, 540, 120, dik(c, far, 12, 105));
      g.yansi(12, { k: 0.65, dalga: 2 });
    }
    if (type === 'hill') repeat(120, (i) => {
      let X = r() * 540 - 270;
      g.cam(X, 51, 12 + r() * 44, far, lit, 0.27);
    });
    if (type === 'road') g.kut(-270, 39, 540, 90, doku(far, 0.8, 0.1, 0.46));
  } else {
    g.isil(x, y, 126, 94, a, 0.22);
    if (type === 'shop' || type === 'desk') {
      if (type === 'shop') {
        repeat(19, (i) => {
          let X = i * 31 - 270;
          b(X, -110, 5, 192, far);
          l(X, -90, X + 56, -30, far, 3);
          repeat(6, (j) => b(X + 7 + j % 3 * 6, -87 + Math.floor(j / 3) * 16, 5, 13, a, 0.07 + r() * 0.13));
        });
        bar(-270, -51, 540, 4, mid);
      } else for (let i = -252; i < 260; i += 36) {
        b(i, -114, 34, 165, far, 0.35);
        b(i, -110, 1, 161, a, 0.07);
      }
      g.kut(-270, 54, 540, 80, tahta(kat(c, 0.77), 10, seed, true));
      g.isil(x, 59, 125, 22, a, 0.27);
      g.huzme(x - 52, -135, 0.78, 1.85, a, { k: 0.16 });
    }
    if (type === 'space') {
      g.yildiz(0.014, 110, W, seed);
      g.bulut(-110, 109, a, { k: 0.18, hiz: 4, s: seed });
    }
    if (['leaf', 'deep', 'mist', 'soft'].includes(type)) {
      repeat(86, () => {
        let X = r() * 520 - 260, Y = r() * 220 - 110, R2 = 1 + r() ** 2 * 18;
        o(X, Y, R2, r() < 0.5 ? far : a, 0.038 + r() * 0.1);
      });
      if (type === 'leaf') repeat(68, (i) => {
        let X = (i % 2 ? 1 : -1) * (92 + r() * 162), Y = r() * 240 - 120;
        leaf(X, Y, 22 + r() * 64, r() * TAU, kat(c, 0.35 + r() * 0.54));
      });
      if (type === 'deep' || type === 'leaf') g.huzme(x, -143, 0.72, 2.22, a, { k: 0.26, f: 17 });
      g.dus(65, [a, W], { k: 0.43, yukari: true, isik: 1 });
    }
  }
  g.isil(x, y, 86, 62, a, 0.13);
  repeat(2350, () => g.p(r() * 520 - 260, r() * 216 - 108, r() < 0.54 ? K : W, 0.025 + r() * 0.05));
  return g;
}
