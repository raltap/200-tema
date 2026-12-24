import { T, kat, h2, sin, cos, abs, min, max, sqrt, PI, TAU, kis, tasi, doku } from './kit.js';
import { W, K, F, R, B, G, S, M, repeat, sides, mod, path, polar, metal, shade, pen, field } from './g-kit.js';

// kıvrık sürgün
T('egrelti', 'Eğrelti', 'Genç yaprak sarmaldan çözülür.', 'Botanik', '#224838', '#b5d778', 0.5, (g) => {
  const base = '#224838', A = '#b5d778';
  g = field(g, base, A, 'leaf', 0, -25, 292);
  g.on((d, t) => {
    const { leaf } = pen(d);
    let z = 0.58 + 0.28 * sin(t * 0.91), P = (v) => {
      let a = 9 * max(0, v - z);
      return [-38 + 24 * v + (42 - 4 * a) * (1 - cos(a)) + 4 * a, 105 - 187 * min(z, v) - (42 - 4 * a) * sin(a)];
    };
    d.yol(path(91, P), G, 7);
    repeat(32, (i) => {
      let v = i / 32, [x, y] = P(v);
      sides((s) => leaf(x, y, (11 + 28 * (1 - v)) * kis((z - v) * 9 + 0.4), -1.57 + s * 1.21 + 9 * max(0, v - z), i % 2 ? A : G));
    });
  });
}, { kenar: 0.45 });

// dişli profil
T('sinekkapan', 'Sinekkapan', 'Dikenli yapraklar kapanır.', 'Botanik', '#31452d', '#f59678', 0.5, (g) => {
  const base = '#31452d', A = '#f59678';
  g = field(g, base, A, 'soft', 0, -25, 293);
  const { j } = pen(g);
  j(G, 12, -58, 117, -72, 62, -34, 6);
  g.on((d, t) => {
    const { l, e, leaf } = pen(d);
    sides((s) => {
      let a = -0.14 + s * (0.59 + 0.39 * sin(t * 1.8)), P = (v) => tasi(v, -34, 5, 1, s, a);
      e(...P([53, 0]), 57, 19, G, a);
      e(...P([52, -6]), 55, 12, R, a);
      repeat(15, (i) => l(...P([i * 7, -11, i * 7 + 7, -38 + abs(i - 7) * 2]), A, 2));
    });
    leaf(-72, 62, 99, -0.07, G);
  });
}, { kenar: 0.45 });

// toprak kesiti
T('cimlenme', 'Çimlenme', 'Köklerle ilk yaprak zıt yönlerde büyür.', 'Botanik', '#383728', '#d5ed95', 0.5, (g) => {
  const base = '#383728', A = '#d5ed95';
  g = field(g, base, A, 'leaf', 0, -25, 294);
  const { e, b } = pen(g);
  b(-270, 4, 540, 125, doku('#493330', 0.96));
  repeat(670, (i) => e(460 * h2(i, 1) - 230, 110 * h2(i, 3), 4, 2, K, i, 0.42));
  g.on((d, t) => {
    const { e: e2, j, leaf } = pen(d);
    let v = 0.58 + 0.4 * sin(t * 0.8), x = 19 * sin(t);
    repeat(19, (i) => {
      let z = v * h2(i, 6);
      j(A, 2, 0, 0, 8 * sin(i), 35 * z, (i - 9) * 5 * z, 64 * z, (i - 9) * 9 * z, 93 * z);
    });
    j(G, 7, 0, 0, -13, -36 * v, x, -81 * v);
    sides((s) => {
      e2(s * 12, 1, 17, 9, M, s * v);
      leaf(x, -81 * v, 65 * v, s > 0 ? -0.38 : 3.55, G);
    });
  });
}, { kenar: 0.45 });

// düşüş izi
T('akcaagac', 'Akçaağaç', 'Kanatlı tohumlar dönerek düşer.', 'Botanik', '#543b41', '#fcb65c', 0.5, (g) => {
  const base = '#543b41', A = '#fcb65c';
  g = field(g, base, A, 'mist', 0, -25, 295);
  g.on((d, t) => {
    const { l, orb, leaf } = pen(d);
    repeat(32, (i) => {
      let v = mod(t * 0.13 + h2(i, 6)), x = h2(i, 5) * 480 - 240 + 32 * sin(7 * v + i), y = v * 280 - 139, a = t * 3 + i, r = 25 + i % 4 * 5;
      leaf(x, y, r, a, i % 2 ? R : A, 0.24);
      orb(x, y, 5, M);
      l(x, y, ...polar(x, y, r, a), W, 1, 0.62);
    });
  });
}, { kenar: 0.45 });

// pul dizisi
T('kozalak', 'Kozalak', 'Kozalağın pulları geriye açıldıkça tohumlar ayrılır.', 'Botanik', '#273935', '#d69965', 0.5, (g) => {
  const base = '#273935', A = '#d69965';
  g = field(g, base, A, 'leaf', 0, -25, 296);
  const { j } = pen(g);
  j(M, 12, 84, -132, 39, -97, 0, -60);
  g.on((d, t) => {
    const { e, leaf } = pen(d);
    e(0, 0, 35, 73, base);
    repeat(11, (i) => {
      let y = i * 12 - 65, r = sqrt(1 - (y / 77) ** 2);
      repeat(7, (k) => {
        let x = (k - 3) * 11 * r, a = 1.57 - (k - 3) * (0.16 + 0.31 * sin(t * 1.6 + i * 0.23));
        leaf(x, y, 26 * r + 6, a, kat(A, 0.74 + 0.26 * cos(k)), 0.45);
      });
    });
    repeat(17, (i) => {
      let v = mod(t * 0.25 + i / 17);
      e(v * 117 - 51, i * 7 - 72 + v * 92, 6, 2, A, v * 9, v * 0.75);
    });
  });
}, { kenar: 0.45 });

// botanik levha
T('kustumotu', 'Küstüm Otu', 'Yaprak çiftleri sırayla katlanır.', 'Botanik', '#26443e', '#b5dc76', 0.5, (g) => {
  const base = '#26443e', A = '#b5dc76';
  g = field(g, base, A, 'cloth', 0, -25, 297);
  g.on((d, t) => {
    const { rod, leaf } = pen(d);
    sides((s) => {
      let a = 0.34 * s + 0.12 * sin(t), P = (v) => tasi(v, 0, 95, 1, 1, a);
      rod(...P([0, 0, 0, -176]), G, 3);
      repeat(19, (i) => {
        let v = 0.6 + 0.54 * sin(t * 1.6 - i * 0.23 + s);
        sides((k) => leaf(...P([0, -i * 9]), 34 + 6 * cos(i * 0.27), a - 1.57 + k * 1.23 * v, i % 2 ? G : A, 0.19));
      });
    });
  });
}, { kenar: 0.45 });

// iç kesit
T('surahiotu', 'Sürahi Otu', 'Yağmur bitkinin kesesinde birikir.', 'Botanik', '#3a3442', '#fc8f65', 0.5, (g) => {
  const base = '#3a3442', A = '#fc8f65';
  g = field(g, base, A, 'leaf', 0, -25, 298);
  g.on((d, t) => {
    const { e, q, j, leaf, rain } = pen(d);
    let a = sin(t) * 0.23;
    j(G, 8, -171, -120, -66, -98, -42, -29);
    q(shade(R, -39, 121), -43, -39, 28, -39, 14, 0, 47, 55, 12, 84, -40, 72, -44, 1);
    e(-7, -39, 39, 10, A);
    e(-7, -39, 32, 7, base);
    q(B, -36, 30 + 9 * sin(t), 28, 30 - 9 * sin(t), 35, 59, 9, 75, -29, 64);
    leaf(-46, -42, 95, a - 0.48, A);
    rain(t, B, 154);
  });
}, { kenar: 0.45 });

// su hizası
T('nilcanagi', 'Nil Çanağı', 'Kocaman yaprak kenarından su boşalır.', 'Botanik', '#174144', '#92cc81', 0.5, (g) => {
  const base = '#174144', A = '#92cc81';
  g = field(g, base, A, 'deep', 0, -25, 299);
  g.on((d, t) => {
    const { e, j, drop, wave } = pen(d);
    let a = 0.23 * sin(t * 1.5), y = -18;
    j(G, 9, -62, 116, -39, 34, 0, y);
    e(0, y, 112, 31, G, a);
    e(0, y - 7, 108, 25, base, a);
    e(0, y - 6, 96, 17, B, a);
    sides((s) => repeat(17, (i) => {
      let v = mod(i / 17 + t * 0.86);
      drop(s * (103 + v * 21), y + s * a * 95 + v * v * 96, 2 + 3 * kis(s * a * 6), B);
    }));
    wave(59, 5, t, base);
    wave(74, 7, -t, K, 0.45);
  });
}, { kenar: 0.45 });

// kuru gravür
T('hashas', 'Haşhaş', 'Kapsül sallandıkça taneler saçılır.', 'Botanik', '#57433b', '#f3d190', 0.5, (g) => {
  const base = '#57433b', A = '#f3d190';
  g = field(g, base, A, 'cloth', 0, -25, 300);
  g.on((d, t) => {
    const { l, e, o, j } = pen(d);
    repeat(5, (i) => {
      let x = i * 72 - 141, y = -42 + 16 * sin(i), X = x + 24 * sin(t * 1.64 + i);
      j(M, 5, x, 125, x - 17, 48, X, y);
      e(X, y, 24, 33, metal(A, X, 27));
      repeat(9, (k) => {
        l(X + (k - 4) * 2, y - 29, X + (k - 4) * 4, y + 21, M);
        e(X + (k - 4) * 6, y - 30, 5, 3, K);
      });
      e(X, y - 35, 27, 7, M);
      repeat(25, (k) => {
        let v = mod(k / 25 + t * 0.68);
        o(X + v * (77 + 34 * sin(k)), y - 28 + v * (179 * v - 69), 2, W);
      });
    });
  });
}, { kenar: 0.45 });

// zaman atlaması
T('bagsulugu', 'Bağ Sülüğü', 'İnce sürgün tele dolanır.', 'Botanik', '#28354e', '#9bd88b', 0.5, (g) => {
  const base = '#28354e', A = '#9bd88b';
  g = field(g, base, A, 'soft', 0, -25, 301);
  const { rod } = pen(g);
  rod(-269, -31, 269, -31, S, 5);
  g.on((d, t) => {
    const { j, u, leaf } = pen(d);
    let v = 0.56 + 0.41 * sin(t * 0.86);
    j(G, 9, -111, 121, -86, 34, -90, -14, -89, -58);
    leaf(-93, 46, 82, -0.36, A);
    d.yol(path(160, (z) => {
      let a = z * v * 43;
      return [-89 + v * z * 224 + 7 * sin(a), -30 - 28 * cos(a)];
    }), A, 5);
    repeat(7, (i) => {
      if (i * TAU < v * 43) leaf(-89 + 32.73 * i, -57, 24, -1 + 0.42 * cos(t * 2 + i), G);
    });
    let X = -89 + v * 224 + 7 * sin(v * 43), Y = -30 - 28 * cos(v * 43);
    leaf(X, Y, 33, sin(v * 43), A);
    u(X, Y, 34, A, 0.34);
  });
}, { kenar: 0.45 });

// yumuşak lif
T('pamuk', 'Pamuk', 'Çatlayan koza içinden pamuk kabarır.', 'Botanik', '#393b52', '#f1dfc2', 0.5, (g) => {
  const base = '#393b52', A = '#f1dfc2';
  g = field(g, base, A, 'hill', 0, -25, 302);
  g.on((d, t) => {
    const { e, j, leaf } = pen(d);
    repeat(5, (i) => {
      let x = i * 72 - 145, y = -34 + 24 * cos(i), v = 0.59 + 0.34 * sin(t * 1.51 + i);
      j(M, 4, x - 17, 111, x + 5, 44, x, y);
      sides((s) => leaf(x, y + 18, 51, -1.57 + s * v * 1.52, M));
      repeat(5, (_, k, a) => {
        let [X, Y] = polar(x, y, 21 * v, a);
        e(X, Y, 22 * v + 3, 25 * v + 5, shade(A, Y - 17, 43), a);
      });
    });
  });
}, { kenar: 0.45 });

// yandan kayan
T('yuvarlanancali', 'Yuvarlanan Çalı', 'Kuru çalı toz kaldırarak yuvarlanır.', 'Botanik', '#644140', '#f8c974', 0.5, (g) => {
  const base = '#644140', A = '#f8c974';
  g = field(g, base, A, 'sky', 0, -25, 303);
  const { b } = pen(g);
  b(-260, 50, 520, 72, doku(M));
  g.on((d, t) => {
    const { l, j, sh, sparks } = pen(d);
    let x = 99 * sin(0.52 * t), y = -6 - 9 * abs(sin(3 * t)), a = 2 * sin(t * 0.52);
    sh(x, 51, 62);
    repeat(54, (i, v, f) => {
      let r = 37 + 23 * h2(i, 4), X = polar(x, y, r, f + a);
      j(i % 3 ? base : A, 2, ...polar(x, y, 49, f + a + 2.9), ...polar(x, y, 34 * sin(i), f + a + 0.7), ...X);
      l(...X, ...polar(x, y, r - 4, f + a + 0.32), M);
    });
    sparks(x, 49, t, A, -90, -11);
  });
}, { kenar: 0.45 });

// mikro alan
T('polen', 'Polen', 'Dikenli polenler başçıktan ayrılır.', 'Botanik', '#423042', '#f4b345', 0.5, (g) => {
  const base = '#423042', A = '#f4b345';
  g = field(g, base, A, 'soft', 0, -25, 304);
  const { e } = pen(g);
  e(-126, 9, 64, 104, metal(M, -126, 71), -0.39);
  g.on((d, t) => {
    const { l, o, orb } = pen(d);
    repeat(18, (i) => {
      let v = mod(t * 0.16 + h2(i, 8)), x = -84 + 334 * v, y = 74 * sin(v * 7 + i), r = 6 + i % 4 * 4;
      orb(x, y, r, A);
      repeat(14, (_, k, a) => {
        let z = a + t * 0.5;
        l(...polar(x, y, r * 0.8, z), ...polar(x, y, r * 1.3, z), F, 2);
        o(...polar(x, y, r * 0.73, z), 2, M);
      });
    });
  });
}, { kenar: 0.45 });

// aşağı bakan
T('kupecicegi', 'Küpe Çiçeği', 'Küpe çiçekleri rüzgârda sallanıp eteklerini açar.', 'Botanik', '#1f3d3d', '#ff718e', 0.5, (g) => {
  const base = '#1f3d3d', A = '#ff718e';
  g = field(g, base, A, 'leaf', 0, -25, 305);
  g.on((d, t) => {
    const { l, e, o, j, leaf } = pen(d);
    repeat(5, (i) => {
      let x = 73 * i - 146, y = -21 + 23 * cos(i), z = 19 * sin(t * 1.5 + i);
      j(G, 3, x, -120, x - 18, -80, x + z, y);
      let X = x + z;
      e(X, y + 17, 24, 25, '#883b92');
      repeat(6, (k) => {
        l(X, y, X + z + (k - 3) * 4, y + 65, A);
        o(X + z + (k - 3) * 4, y + 65, 3, F);
      });
      sides((s) => leaf(X, y - 7, 52, 1.57 + s * (0.82 + 0.39 * cos(2 * t + i)), A));
    });
  });
}, { kenar: 0.45 });

// orman tabanı
T('yosunkapsulu', 'Yosun Kapsülü', 'Sporlar eğik saplardan püskürür.', 'Botanik', '#294429', '#c9e16e', 0.5, (g) => {
  const base = '#294429', A = '#c9e16e';
  g = field(g, base, A, 'deep', 0, -25, 306);
  g.sirt(103, 45, 0.07, 4, doku(G));
  g.on((d, t) => {
    const { e, o, j } = pen(d);
    repeat(12, (i) => {
      let x = i * 32 - 183, y = -25 + 39 * sin(i), a = 0.8 + 0.5 * sin(2 * t + i), X = x + 28 * cos(a * 3);
      j(G, 3, x, 100, x + 6, 27, X, y);
      e(X, y, 18, 7, shade(A, y - 8, 17), a);
      repeat(24, (k) => {
        let v = mod(k / 24 + t * 0.55);
        o(X + v * 63, y - v * (39 + h2(k, i) * 54) + v * v * 29, 1.6, A, 1 - v);
      });
    });
  });
}, { kenar: 0.45 });

// iki ortam
T('yuzenkokler', 'Yüzen Kökler', 'Su mercimeğinin ince kökleri akıntıda kıvrılır.', 'Botanik', '#153844', '#99e599', 0.5, (g) => {
  const base = '#153844', A = '#99e599';
  g = field(g, base, A, 'deep', 0, -25, 307);
  g.on((d, t) => {
    const { e, b, j } = pen(d);
    repeat(10, (i) => {
      let x = i * 46 - 220, y = -43 + 6 * sin(t + i);
      repeat(6, (k) => {
        let r = h2(i, k) * 93 + 38;
        j(i % 2 ? G : A, 1.5, x, y, x + 19 * sin(t * 2 + i + k * 0.13), y + r * 0.42, x + 10 * k - 19 + 25 * cos(t * 2 + i), y + r);
      });
      e(x, y, 27, 8, G, 0.19 * sin(t + i));
    });
    b(-270, -122, 540, 69, A, 0.4);
  });
}, { kenar: 0.45 });

// kabuk makrosu
T('recine', 'Reçine', 'Kehribar damlalar yarıktan süzülür.', 'Botanik', '#532e25', '#ffb247', 0.5, (g) => {
  const base = '#532e25', A = '#ffb247';
  g = field(g, base, A, 'wood', 0, -25, 308);
  const { j } = pen(g);
  repeat(18, (i) => {
    let x = i * 31 - 270;
    j(i % 2 ? M : K, 9, x, -130, x + 6, -31, x - 4, 72, x + 7, 125);
  });
  g.on((d, t) => {
    const { j: j2, u, drop } = pen(d);
    repeat(9, (i) => {
      let v = mod(t * 0.18 + i * 0.28), x = i * 44 - 189, y = -75 + v * v * 230, r = 9 + 10 * sin(v * PI);
      j2(M, 9, x, -104, x - 7, y - 48, x, y);
      drop(x, y, r, A);
      u(x, y, 32, A, 0.36);
    });
  });
}, { kenar: 0.45 });

// natürmort
T('bezelye', 'Bezelye', 'Bakla bükülerek tanelerini bırakır.', 'Botanik', '#263c34', '#b8de64', 0.5, (g) => {
  const base = '#263c34', A = '#b8de64';
  g = field(g, base, A, 'cloth', 0, -25, 309);
  g.on((d, t) => {
    const { j, orb, leaf } = pen(d);
    let a = 0.47 + 0.38 * sin(t * 1.2);
    sides((s) => {
      let Y = (v) => 9 + s * a * 85 * sin(v * PI);
      d.cok([...path(66, (v) => [-122 + v * 233, Y(v)]), ...path(66, (v) => [111 - v * 233, Y(v) - s * 24 * sin(v * PI)])], shade(G, -61, 116));
      d.yol(path(66, (v) => [-122 + v * 233, Y(v)]), G, 6);
    });
    repeat(8, (i) => {
      let x = i * 29 - 100, v = mod(t * 0.36 + i * 0.04), y = 7 + 108 * kis((v - 0.55) * 3) ** 2;
      orb(x, y, 15, A);
    });
    leaf(-122, 11, 56, -2.56, G);
    j(G, 5, -122, 12, -162, -11, -202, 14);
  });
}, { kenar: 0.45 });

// enine kesim
T('yillikhalka', 'Yıllık Halka', 'Odun katmanları düzensiz genişler.', 'Botanik', '#5d3530', '#f1b378', 0.5, (g) => {
  const base = '#5d3530', A = '#f1b378';
  g = field(g, base, A, 'wood', 0, -25, 310);
  g.on((d, t) => {
    const { l } = pen(d);
    repeat(38, (i) => {
      let r = mod(i * 6 + 7 * t, 228);
      d.yol(path(116, (v) => {
        let a = v * TAU;
        return polar(-27, 1, r * (1 + 0.06 * sin(a * 7) + 0.05 * cos(a * 3 + r * 0.06)), a, r * 0.77 * (1 + 0.09 * sin(a * 4)));
      }), kat(A, 0.49 + 0.37 * sin(i * 0.7 + t)), 3);
    });
    repeat(7, (i) => l(...polar(-27, 1, 55 + i * 10, i * 5), ...polar(-27, 1, 242, i * 5), K, 2, 0.5));
  });
}, { kenar: 0.45 });

// gece çekimi
T('kumzambagi', 'Kum Zambağı', 'Kumun ortasında beyaz bir zambak açılır.', 'Botanik', '#2a3551', '#e9ecff', 0.5, (g) => {
  const base = '#2a3551', A = '#e9ecff';
  g = field(g, base, A, 'night', 0, -25, 311);
  const { j } = pen(g);
  g.sirt(95, 42, 0.034, 7, doku(M));
  j(G, 7, 5, 95, -10, 32, 0, -17);
  g.on((d, t) => {
    const { l, o, j: j2, u, leaf } = pen(d);
    repeat(12, (_, v, a) => {
      let r = 47 + 28 * cos(t * 1.3 + a * 2);
      j2(A, 4, 0, -17, ...polar(0, -17, r * 0.67, a + 0.46), ...polar(0, -17, r, a));
      leaf(0, -17, r * 0.55, a, A, 0.25);
      let P = polar(0, -17, r * 0.62, a);
      l(0, -17, ...P, F);
      o(...P, 3, F);
    });
    u(0, -17, 54, A, 0.36);
  });
}, { kenar: 0.45 });
