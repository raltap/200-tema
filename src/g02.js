import { T, kat, h2, sin, cos, abs, min, max, floor, sqrt, atan2, exp, PI, TAU, kis, dik, tasi, doku, tahta } from './kit.js';
import { W, K, F, R, B, G, S, M, repeat, sides, mod, path, polar, metal, shade, pen, field } from './g-kit.js';

// yeşil çuha
T('bilardo', 'Bilardo', 'Istaka topları bantlara yollar.', 'Oyun Alanı', '#145245', '#f6c882', 0.5, (g) => {
  const base = '#145245', A = '#f6c882';
  g = field(g, base, A, 'cloth', 0, -25, 146);
  const { o, h, bar } = pen(g);
  sides((s) => {
    bar(-270, s * 89 - 8, 540, 16, M);
    o(0, s * 83, 15, K);
  });
  h(-88, 0, 51, W, 1, -PI / 2, PI / 2, 0.4);
  g.on((d, t) => {
    const { o: o2, sh, orb, rod } = pen(d);
    let z = mod(t * 0.32), x = -112 + 116 * min(1, z * 2);
    rod(-272, 0, x - 16 - 43 * max(0, sin((z - 0.5) * TAU)), 0, A, 6);
    orb(x, 0, 15, W);
    repeat(6, (i) => {
      let X = 34 + floor(sqrt(i * 2)) * 30, Y = [0, -16, 16, -32, 0, 32][i], v = sin(PI * kis((z - 0.5) * 2));
      X += v * (56 + i * 7);
      Y *= 1 + v;
      sh(X + 5, Y + 10, 14);
      orb(X, Y, 15, [R, F, B, M, G, K][i]);
      o2(X, Y, 5, W);
    });
  });
}, { kenar: 0.45 });

// alçak açı
T('topac', 'Topaç', 'Boyalı ahşap topaç yalpalar.', 'Oyun Alanı', '#47303b', '#e9b96c', 0.5, (g) => {
  const base = '#47303b', A = '#e9b96c';
  g = field(g, base, A, 'wood', 0, -25, 147);
  g.on((d, t) => {
    const { e, p, u, sh, rod } = pen(d);
    let a = t * 2, x = 47 * sin(t), X = x + 19 * cos(a);
    sh(x, 56, 57, 8);
    p(S, x - 8, 24, x, 55, x + 12, 24);
    rod(X, -62, x, 41, M, 11);
    repeat(77, (i) => {
      let v = i / 76, y = -45 + i, r = 8 + 46 * sin(PI * v) ** 0.74;
      e(X * (1 - v) + x * v, y, r, 5, kat([R, F, base, B, M][floor(v * 9) % 5], 0.72 + 0.3 * cos(v * 5)));
    });
    u(X - 22 + 14 * sin(9 * t), -12, 18, A, 0.47, 31);
  });
}, { kenar: 0.45 });

// üstten
T('langirt', 'Langırt', 'Metal çubuklarda oyuncular döner.', 'Oyun Alanı', '#24524c', '#f5c453', 0.5, (g) => {
  const base = '#24524c', A = '#f5c453';
  g = field(g, base, A, 'cloth', 0, -25, 148);
  const { b, h } = pen(g);
  h(0, 0, 51, W);
  b(-1, -120, 2, 240, W);
  sides((s) => b(s * 152, -60, 2, 120, W));
  g.on((d, t) => {
    const { orb, bar, rod } = pen(d);
    repeat(6, (i) => {
      let x = i * 61 - 152, z = sin(t * 2 + i), c = i % 2 ? R : B;
      rod(x, -115, x, 115, S, 5);
      repeat(3, (k) => {
        let y = (k - 1) * 61 + 17 * z;
        bar(x - 10, y - 9, 21, 18, c);
        rod(x, y, x + 24 * z, y, c, 10);
        orb(x - 11 * z, y, 7, F);
      });
    });
    orb(68 * sin(2 * t), 62 * cos(t * 3), 10, W);
  });
}, { kenar: 0.45 });

// iz takibi
T('ucandisk', 'Uçan Disk', 'Uçan disk gövdelerin arasından kavis çizerek geçer.', 'Oyun Alanı', '#2d4047', '#ffb266', 0.5, (g) => {
  const base = '#2d4047', A = '#ffb266';
  g = field(g, base, A, 'hill', 0, -25, 149);
  g.on((d, t) => {
    const { e, u, rod } = pen(d);
    repeat(21, (i) => {
      let x2 = mod(i * 29 - t * 14, 580) - 290;
      rod(x2, 126, x2 + 17, -120, base, 7 + i % 9);
    });
    let x = 109 * sin(t * 0.81), y = 7 - 53 * cos(t * 0.81);
    repeat(13, (i) => e(x - i * 3 * cos(t * 0.81), y, 52, 11, A, sin(t) * 0.28, 0.065));
    e(x, y, 54, 12, R, sin(t) * 0.28);
    e(x, y - 5, 51, 9, A, sin(t) * 0.28);
    u(x, y, 42, A, 0.38);
  });
}, { kenar: 0.45 });

// pota arkası
T('basket', 'Basket', 'Basketbol topu çemberden geçerken file uzar.', 'Oyun Alanı', '#273354', '#ff9b48', 0.5, (g) => {
  const base = '#273354', A = '#ff9b48';
  g = field(g, base, A, 'town', 0, -25, 150);
  const { b, bar } = pen(g);
  bar(-113, -95, 226, 94, '#607b96');
  b(-52, -67, 104, 53, W);
  b(-48, -63, 96, 49, base);
  g.on((d, t) => {
    const { l, j, h, orb, rod } = pen(d);
    let z = mod(t * 0.42), y = z * 273 - 116;
    orb(0, y, 33, A);
    repeat(3, (i) => h(0, y, 31, K, 2, t + i * 2, t + i * 2 + 1.7));
    l(-32, y, 32, y, K, 2);
    sides((s) => j(K, 2, 0, y - 32, 18 * s, y, 0, y + 32));
    repeat(13, (i) => {
      let x = (i - 6) * 8, r = exp(-((y - 25) ** 2) / 1300);
      sides((s) => j(W, 1, x, 0, x * 0.74 + s * 13, 26 + r * 12, x * 0.58 + s * 5, 57 + r * 17));
    });
    rod(-54, 0, 54, 0, R, 6);
  });
}, { kenar: 0.45 });

// rampa şeması
T('misketyolu', 'Misket Yolu', 'Cam bilyeler eğimlerde kıvrılır.', 'Oyun Alanı', '#443245', '#f8c379', 0.5, (g) => {
  const base = '#443245', A = '#f8c379';
  g = field(g, base, A, 'wall', 0, -25, 151);
  const { orb, bar, rod } = pen(g);
  sides((s) => bar(s * 144 - 6, -113, 12, 230, base));
  repeat(4, (i) => {
    let s = i % 2 ? -1 : 1;
    rod(-s * 142, -65 + i * 43, s * 114, -42 + i * 43, M, 9);
    orb(-s * 141, -65 + i * 43, 4, F);
  });
  g.on((d, t) => {
    const { h, u, orb: orb2 } = pen(d);
    repeat(7, (i) => {
      let v = mod(t * 0.57 + i * 4 / 7, 4), z = floor(v), k = mod(v), x = (k - 0.5) * 246 * (z % 2 ? -1 : 1), y = -81 + z * 43 + k * 23 + 20 * k ** 14;
      orb2(x, y, 12, [A, B, R][i % 3]);
      h(x, y, 9, W, 1, x * 0.1, x * 0.1 + 2);
      u(x - 4, y - 5, 16, A, 0.34);
    });
  });
}, { kenar: 0.45 });

// çimen hizası
T('kroket', 'Kroket', 'Tokmak topu çemberden geçirir.', 'Oyun Alanı', '#365339', '#f5d394', 0.5, (g) => {
  const base = '#365339', A = '#f5d394';
  g = field(g, base, A, 'hill', 0, -25, 152);
  const { l, b } = pen(g);
  b(-260, 26, 520, 99, doku(base, 0.75));
  repeat(420, (i) => {
    let x = h2(i, 7) * 531 - 265, y = 28 + h2(i, 9) * 90;
    l(x, y, x + 3, y - 8, G, 1, 0.5);
  });
  g.on((d, t) => {
    const { j, h, sh, orb, rod } = pen(d);
    let x = 100 * sin(t * 1.4), y = 31 + 5 * sin(t * 2);
    sh(x, 50, 26);
    orb(x, y, 20, A);
    h(x, y, 15, R, 4, 2 * t, 2 * t + PI);
    rod(x - 54, 31, x - 101, -125, M, 10);
    rod(x - 72, 31, x - 22, 31, R, 26);
    j(W, 6, 29, 48, 29, 0, 48, -17, 68, 0, 68, 48);
  });
}, { kenar: 0.45 });

// tebeşir perspektifi
T('seksek', 'Seksek', 'Yassı taş tebeşirle çizilmiş karelerde seker.', 'Oyun Alanı', '#45415a', '#fca792', 0.5, (g) => {
  const base = '#45415a', A = '#fca792';
  g = field(g, base, A, 'cloth', 0, -25, 153);
  const { l, star } = pen(g);
  repeat(8, (i) => {
    let y = -92 + i * 23, w = 42 + i * 3;
    g.yol([-w, y, w, y, w, y + 23, -w, y + 23, -w, y], W, 2, 0.69);
    if (i % 3) l(0, y, 0, y + 23, W, 2);
    star((i % 3 ? 1 : 0) * w / 2, y + 12, 8, i % 2 ? A : B);
  });
  g.on((d, t) => {
    const { e, u, sh } = pen(d);
    let v = mod(t * 1.9, 7), x = 39 * sin(v * 2), y = 75 - v * 23;
    sh(x, y, 30, 11);
    let Y = y - 36 * sin(mod(v) * PI);
    e(x, Y, 29, 16, metal(A, x, 25), t * 3);
    u(x, Y, 41, A, 0.45);
  });
}, { kenar: 0.45 });

// ağ hizası
T('badminton', 'Badminton', 'Tüylü top yön değiştirir.', 'Oyun Alanı', '#193952', '#f8efd7', 0.5, (g) => {
  const base = '#193952', A = '#f8efd7';
  g = field(g, base, A, 'mist', 0, -25, 154);
  const { l, bar } = pen(g);
  repeat(15, (i) => l(-260, i * 6 + 29, 260, i * 6 + 29, S, 1, 0.5));
  repeat(90, (i) => l(i * 6 - 270, 29, i * 6 - 270, 116, S));
  bar(-270, 24, 540, 5, W);
  g.on((d, t) => {
    const { l: l2, orb, rod } = pen(d);
    let a = t * 1.48, x = 122 * sin(a), y = 8 - 67 * abs(cos(a)), P = (v) => tasi(v, x, y, 1, 1, atan2(1.1 * sin(a) * Math.sign(cos(a)), cos(a)));
    repeat(11, (i) => {
      let X = -55 + i % 2 * 5, Y = i * 5 - 25;
      rod(...P([0, 0, X, Y]), W, 4);
    });
    orb(x, y, 12, A);
    l2(...P([-13, -7, -13, 7]), R, 6);
  });
}, { kenar: 0.45 });

// panoramik takip
T('yelkenlikizak', 'Yelkenli Kızak', 'Kızak donmuş düzlükte kayar.', 'Oyun Alanı', '#344863', '#f2ae68', 0.5, (g) => {
  const base = '#344863', A = '#f2ae68';
  g = field(g, base, A, 'sky', 0, -25, 155);
  const { b } = pen(g);
  b(-260, 21, 520, 110, dik(S, base, 21, 116));
  g.on((d, t) => {
    const { l, b: b2, p, sh, rod, sparks } = pen(d);
    repeat(90, (i) => b2(mod(i * 83 - t * 63, 540) - 270, 22 + h2(i, 2) * 87, 27, 1, W, 0.55));
    let x = 22 * sin(t);
    sh(x, 50, 98, 4);
    rod(x - 76, 37, x + 75, 37, K, 7);
    l(x, 36, x - 14, -89, K, 4);
    p(shade(A, -88, 114), x - 12, -85, x + 1, 24, x + 76, 21);
    p(R, x - 10, -71, x - 65, 24, x - 5, 19);
    sides((s) => rod(x + s * 59, 45, x + s * 78, 45, K, 5));
    sparks(x - 52, 42, t, W, -126, 9);
  });
}, { kenar: 0.45 });

// önden hedef
T('dart', 'Dart', 'Oklar sırayla tahtaya saplanır.', 'Oyun Alanı', '#433231', '#f9c477', 0.5, (g) => {
  const base = '#433231', A = '#f9c477';
  g = field(g, base, A, 'wood', 0, -25, 156);
  const { o, p, h } = pen(g);
  o(0, -5, 87, K);
  repeat(20, (i) => {
    let a = i * PI / 10;
    p(i % 2 ? K : '#d4b988', 0, -5, ...polar(0, -5, 77, a), ...polar(0, -5, 77, a + 0.314));
  });
  for (let r of [38, 70]) h(0, -5, r, R, 7);
  o(0, -5, 10, G);
  o(0, -5, 5, R);
  g.on((d, t) => {
    const { p: p2, u, rod } = pen(d);
    repeat(4, (i) => {
      let v = mod(t * 0.37 + i / 4), x = 28 * cos(i * 4) + 180 * max(0, 1 - 3 * v), y = 26 * sin(4 * i) - x * 0.25;
      rod(x, y, x + 59, y - 33, S, 5);
      p2(i % 2 ? A : B, x + 44, y - 25, x + 64, y - 54, x + 83, y - 46, x + 61, y - 22);
      u(x, y, 21, A, 0.5);
    });
  });
}, { kenar: 0.45 });

// ip geometrisi
T('yoyo', 'Yoyo', 'İp açılırken yoyo döner.', 'Oyun Alanı', '#262143', '#f8ac75', 0.5, (g) => {
  const base = '#262143', A = '#f8ac75';
  g = field(g, base, A, 'soft', 0, -25, 157);
  g.on((d, t) => {
    const { o, j, h, u, orb, star } = pen(d);
    let y = -21 + 61 * sin(t * 2), x = 49 * sin(t);
    j(W, 2, 0, -125, x * 0.3, -63, x - 18, y);
    o(x, y, 36, shade(R, y - 36, 72));
    h(x, y, 29, A, 4);
    repeat(6, (_, v, a) => star(...polar(x, y, 19, a + y * 0.1), 7, A, t * 4));
    orb(x, y, 10, S);
    u(x, y, 63, A, 0.12);
  });
}, { kenar: 0.45 });

// çukur kamerası
T('golf', 'Golf', 'Golf topu dalgalanan bayrağın dibine yuvarlanır.', 'Oyun Alanı', '#37583f', '#eec582', 0.5, (g) => {
  const base = '#37583f', A = '#eec582';
  g = field(g, base, A, 'hill', 0, -25, 158);
  const { e, sh, rod } = pen(g);
  e(0, 52, 176, 49, doku(G, 0.33));
  sh(61, 33, 25, 7);
  rod(61, 33, 61, -65, S, 3);
  g.on((d, t) => {
    const { o, sh: sh2, orb } = pen(d);
    let x = 156 * sin(t * 0.83) - 77, y = 33 + 8 * sin(2 * t);
    sh2(x, y + 9, 21, 5);
    orb(x, y - 6, 17, W);
    repeat(47, (i) => o(x + 12 * cos(i * 3 + t) * sin(i), y - 6 + 12 * sin(i * 3 + t) * sin(i), 1, base, 0.49));
    d.cok([61, -65, ...path(30, (v) => [61 + v * 68, -65 + v * 13 + v * 9 * sin(t * 5 + v * 5)]), 61, -24], R);
  });
}, { kenar: 0.45 });

// çapraz atış
T('cemberatisi', 'Çember Atışı', 'Renkli halkalar kazıklara takılır.', 'Oyun Alanı', '#413142', '#f6c66a', 0.5, (g) => {
  const base = '#413142', A = '#f6c66a';
  g = field(g, base, A, 'desk', 0, -25, 159);
  const { tube, bar } = pen(g);
  bar(-132, 52, 264, 17, M);
  repeat(3, (i) => tube(i * 91 - 91, -15, 8, 66, F));
  g.on((d, t) => {
    repeat(4, (i) => {
      let v = mod(t * 0.46 + i / 4), x = i % 3 * 91 - 91 - 144 * (1 - kis(v * 2)), y = 42 - 107 * sin(v * PI);
      d.yol(path(45, (z) => polar(x, y, 42, z * TAU, 10 + 13 * abs(cos(4 * v)))), [R, B, A, G][i], 6);
    });
  });
}, { kenar: 0.45 });

// tavan kamerası
T('buztasi', 'Buz Taşı', 'Saplı taşlar buzda kayarak yaklaşır.', 'Oyun Alanı', '#608599', '#f1b46a', 0.5, (g) => {
  const base = '#608599', A = '#f1b46a';
  g = field(g, base, A, 'cloth', 0, -25, 160);
  const { o } = pen(g);
  repeat(4, (i) => o(52, 0, 96 - i * 23, [base, W, R, W][i]));
  g.on((d, t) => {
    const { o: o2, sh, orb, rod } = pen(d);
    repeat(4, (i) => {
      let v = mod(t * 0.21 + i / 4), x = -250 + 335 * (1 - (1 - v) ** 2), y = 53 * sin(5 * v + i * 4);
      sh(x + 6, y + 9, 28, 16);
      orb(x, y, 24, S);
      o2(x, y, 19, i % 2 ? A : R);
      rod(...polar(x, y, 14, v * 13), ...polar(x, y, -14, v * 13), W, 7);
    });
  });
}, { kenar: 0.45 });

// esnek ağ
T('trambolin', 'Trambolin', 'Çizgili top gerilen ağdan sıçrar.', 'Oyun Alanı', '#253351', '#fa9574', 0.5, (g) => {
  const base = '#253351', A = '#fa9574';
  g = field(g, base, A, 'town', 0, -25, 161);
  const { rod } = pen(g);
  sides((s) => rod(140 * s, 23, 160 * s, 96, K, 7));
  g.on((d, t) => {
    const { j, h, orb } = pen(d);
    let z = abs(sin(t * 2)), y = -8 - 73 * z + 37 * (1 - z) ** 7;
    repeat(20, (i) => j(i % 3 ? S : W, 2, -141, 12 + i, 0, 15 + i + 41 * (1 - z) ** 7, 141, 12 + i));
    sides((s) => orb(141 * s, 21, 11, B));
    orb(0, y, 28, A);
    h(0, y, 20, R, 5, t * 3, t * 3 + PI);
  });
}, { kenar: 0.45 });

// tahta oyuncak
T('tahterevalli', 'Tahterevalli', 'İki ağırlık sırayla yükselir.', 'Oyun Alanı', '#343249', '#f6bf66', 0.5, (g) => {
  const base = '#343249', A = '#f6bf66';
  g = field(g, base, A, 'desk', 0, -25, 162);
  const { p, sh } = pen(g);
  sh(0, 67, 143);
  p(metal(M, 0, 39), -38, 68, 0, -21, 37, 68);
  g.on((d, t) => {
    const { orb, rod } = pen(d);
    let a = 0.41 * sin(t * 1.67), P = (v) => tasi(v, 0, 0, 1, 1, a);
    rod(...P([-131, 0, 131, 0]), A, 13);
    sides((s) => {
      let [x, y] = P([102 * s, -28]);
      orb(x, y, 24, s > 0 ? B : R);
      rod(...P([69 * s, 0, 69 * s, -26]), M, 6);
    });
    orb(0, 0, 13, S);
  });
}, { kenar: 0.45 });

// ahşap bulmaca
T('halkakule', 'Halka Kule', 'Diskler direkler arasında taşınır.', 'Oyun Alanı', '#384049', '#f3bc71', 0.5, (g) => {
  const base = '#384049', A = '#f3bc71';
  g = field(g, base, A, 'wood', 0, -25, 163);
  const { e, j, tube, bar } = pen(g);
  bar(-159, 57, 318, 11, M);
  repeat(3, (i) => {
    let x = i * 101 - 101;
    tube(x, -36, 5, 93, A);
    repeat(3, (j2) => {
      let r = 45 - j2 * 6;
      bar(x - r, 41 - j2 * 16, 2 * r, 15, [R, G, B][j2]);
      e(x, 41 - j2 * 16, r, 5, [R, G, B][j2]);
      tube(x, -36, 5, 45, A);
    });
  });
  g.on((d, t) => {
    const { e: e2, u, bar: bar2, rod } = pen(d);
    let v = mod(t * 0.55, 4), x = 101 * (1 - abs(v - 2)), y = -64 + 54 * (1 - abs(sin(PI * v))) ** 4;
    bar2(x - 31, y, 62, 18, A);
    e2(x, y, 31, 6, F);
    e2(x, y, 6, 3, K);
    sides((s) => rod(x + s * 26, y - 4, x + s * 26, -120, S, 5));
    u(x, y, 39, F, 0.27);
  });
}, { kenar: 0.45 });

// yarış krokisi
T('pist', 'Pist', 'Oyuncak arabalar virajlarda döner.', 'Oyun Alanı', '#254335', '#f8b050', 0.5, (g) => {
  const base = '#254335', A = '#f8b050';
  g = field(g, base, A, 'cloth', 0, -25, 164);
  const { e } = pen(g);
  e(0, 0, 175, 96, K);
  e(0, 0, 113, 42, base);
  g.on((d, t) => {
    const { l, p, u } = pen(d);
    repeat(2, (i) => {
      let X = 129 + i * 29, Y = 57 + i * 25;
      d.yol(path(90, (v) => polar(0, 0, X, v * TAU, Y)), S, 2);
      repeat(4, (k) => {
        let a = t * (0.89 + i * 0.32) + k * 1.57, [x, y] = polar(0, 0, X, a, Y), P = (v) => tasi(v, x, y, 1, 1, atan2(Y * cos(a), -X * sin(a)));
        p([R, B, A, W][k], ...P([-15, -8, 9, -8, 16, -4, 16, 5, 8, 8, -15, 8]));
        sides((s) => {
          l(...P([-11, 8 * s, -6, 8 * s]), K, 3);
          l(...P([7, 8 * s, 11, 8 * s]), K, 3);
        });
        l(...P([3, -5, 3, 5]), K, 7);
        u(x, y, 23, A, 0.37);
      });
    });
  });
}, { kenar: 0.45 });

// yaylı düzenek
T('tiltmasasi', 'Tilt Masası', 'Bilye tamponlarda sekip paletlere iner.', 'Oyun Alanı', '#372348', '#f1799c', 0.5, (g) => {
  const base = '#372348', A = '#f1799c';
  g = field(g, base, A, 'wall', 0, -25, 165);
  const { rod, star } = pen(g);
  sides((s) => {
    rod(s * 115, -103, s * 94, 75, B, 6);
    rod(s * 88, 14, s * 57, 42, R, 6);
    repeat(5, (i) => star(124 * s, i * 29 - 61, 6, F));
  });
  g.on((d, t) => {
    const { h, u, orb, rod: rod2, star: star2 } = pen(d);
    let v = mod(t * 0.65, 4), [x, y] = [[0, 54], [94, -56], [15, -81], [-91, -19], [0, 54]][floor(v)], [X, Y] = [[94, -56], [15, -81], [-91, -19], [0, 54]][floor(v)];
    x += (X - x) * mod(v);
    y += (Y - y) * mod(v);
    for (let [a, z] of [[66, -42], [-61, -15], [12, -51], [0, 6]]) {
      orb(a, z, 21, A);
      h(a, z, 15, W, 2);
      star2(a, z, 10, R, t);
      u(a, z, 31, A, 0.38 + 0.33 * sin(t * 5 + a));
    }
    sides((s) => rod2(78 * s, 59, 17 * s, 54 + 21 * sin(5 * t + s), F, 12));
    orb(x, y, 12, S);
    u(x, y, 23, W, 0.49);
  });
}, { kenar: 0.45 });
