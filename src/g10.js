import { T, kat, h2, sin, cos, abs, max, floor, PI, tasi, doku, hsl } from './kit.js';
import { W, K, F, R, B, G, S, M, repeat, sides, mod, path, polar, metal, shade, pen, field } from './g-kit.js';

// gökyüzü dikişi
T('bulutterzisi', 'Bulut Terzisi', 'Dev iğne bulut yırtığını birleştirir.', 'Düş Mantığı', '#43466a', '#f9c7a4', 0.5, (g) => {
  const base = '#43466a', A = '#f9c7a4';
  g = field(g, base, A, 'sky', 0, -25, 730);
  g.on((d, t) => {
    const { l, e, j, u, rod } = pen(d);
    let x = 116 * sin(t * 0.79);
    sides((s) => repeat(23, (i) => {
      let X = i * 26 - 276, r = 25 + 24 * h2(i, s);
      e(X, s * (r + 5 + max(0, X - x) * 0.23), 48, r + 9, kat(S, 0.73 + 0.27 * h2(i, s)));
    }));
    repeat(24, (i) => {
      let X = i * 14 - 172;
      if (X < x) l(X, -24, X + 11, 25, A, 3);
    });
    let y = 28 * sin(t * 6);
    rod(x + 7, y - 81, x, y + 24, S, 4);
    e(x + 7, y - 75, 5, 9, K);
    j(F, 2, x, y + 17, x + 8, y - 72, x + 58, -89, 267, -97);
    u(x, y + 5, 25, A);
  });
}, { kenar: 0.45 });

// sürreal kesit
T('gecepostasi', 'Gece Postası', 'Zarflardan minik aylar çıkar.', 'Düş Mantığı', '#2c2844', '#edc990', 0.5, (g) => {
  const base = '#2c2844', A = '#edc990';
  g = field(g, base, A, 'space', 0, -25, 731);
  g.on((d, t) => {
    const { o, p, u, orb } = pen(d);
    repeat(5, (i) => {
      let x = i * 77 - 156, y = 19 + 21 * sin(i), v = mod(t * 0.22 + i * 0.32);
      p(M, x - 34, y, x, y - 31, x + 34, y);
      o(x, y + 19 - 118 * v, 23, A);
      o(x + 9, y + 11 - 118 * v, 20, base);
      u(x, y + 13 - 118 * v, 37, A, 0.4);
      p(shade(A, y, 48), x - 34, y, x, y + 23, x + 34, y, x + 34, y + 44, x - 34, y + 44);
      p(M, x - 34, y + 43, x, y + 14, x + 34, y + 43);
      orb(x, y + 21, 6, R);
    });
  });
}, { kenar: 0.45 });

// minik dünya
T('kibritormani', 'Kibrit Ormanı', 'Dev kibritler sırayla tutuşur.', 'Düş Mantığı', '#462737', '#ffa655', 0.5, (g) => {
  const base = '#462737', A = '#ffa655';
  g = field(g, base, A, 'night', 0, -25, 732);
  const { e, bar } = pen(g);
  repeat(23, (i) => {
    let x = i * 22 - 232, y = -19 + 39 * sin(i * 9);
    bar(x - 4, y, 8, 177, M);
    e(x, y, 8, 15, R);
  });
  g.on((d, t) => {
    const { e: e2, q, u } = pen(d);
    repeat(23, (i) => {
      let x = i * 22 - 232, y = -19 + 39 * sin(i * 9), v = mod(t * 0.27 - i * 0.051 + 9), r = sin(v * PI) ** 3;
      u(x, y, 37, A, 0.63 * r);
      e2(x, y, 8, 14, K, 0, v * 0.87);
      if (r > 0.06) {
        q(A, x - 7 * r, y, x + 5 * r * sin(i + t * 6), y - 64 * r, x + 9 * r, y);
        e2(x, y - 11 * r, 5 * r, 12 * r, W);
      }
    });
  });
}, { kenar: 0.45 });

// gök dokuması
T('yagmurkumasi', 'Yağmur Kumaşı', 'Damla sıraları havada renkli bir kurdeleye dönüşür.', 'Düş Mantığı', '#282b51', '#a9dfea', 0.5, (g) => {
  const base = '#282b51', A = '#a9dfea';
  g = field(g, base, A, 'night', 0, -25, 733);
  g.on((d, t) => {
    const { l, u, drop } = pen(d);
    repeat(28, (i) => {
      let x = i * 11 - 143, y = 24 + 26 * sin(t * 0.92 + x * 0.026), c = hsl(187 + 64 * sin(x * 0.012), 0.57, 0.65);
      repeat(7, (k) => {
        let v = mod(t * 0.59 + i * 0.052 + k / 7);
        drop(x, -120 + v * (115 + y), 2, c);
      });
      repeat(7, (k) => {
        let X = x - 5 + 11 * mod(t * 0.58 + k / 7);
        l(X, y + 5 * k, X + 8, y + 5 * k + 5, k % 2 ? c : F, 3);
      });
      u(x, y, 11, c, 0.35);
    });
  });
}, { kenar: 0.45 });

// katlanır ufuk
T('dusmerdiveni', 'Düş Merdiveni', 'Merdiven göğe kıvrılırken basamakları şeride dönüşür.', 'Düş Mantığı', '#35355c', '#fbb685', 0.5, (g) => {
  const base = '#35355c', A = '#fbb685';
  g = field(g, base, A, 'space', 0, -25, 734);
  g.on((d, t) => {
    const { u } = pen(d);
    repeat(33, (i) => {
      let v = mod(i / 33 + t * 0.086), x = 98 * sin(v * 7), y = 94 - 202 * v, w = 69 - 42 * v, a = v * 5.8 + t;
      d.cok(tasi([-w, -8, w, -8, w, 8, -w, 8], x, y, cos(a), 1, 0.28 * sin(v * 6)), shade(i % 3 ? S : A, y - 7, 14));
      u(x, y, 25, A, 0.13);
    });
  });
}, { kenar: 0.45 });

// denim kolaj
T('cepyagmuru', 'Cep Yağmuru', 'Küçük bulut bir cebe yağar.', 'Düş Mantığı', '#283e5f', '#a8d7fc', 0.5, (g) => {
  const base = '#283e5f', A = '#a8d7fc';
  g = field(g, base, A, 'cloth', 0, -25, 735);
  const { p } = pen(g);
  p(doku('#4270a6'), -82, -1, 82, -1, 73, 63, 0, 87, -73, 63);
  g.on((d, t) => {
    const { l, e, b, drop } = pen(d);
    repeat(9, (i) => {
      let x = 15 * i - 59 + 17 * sin(t);
      e(x, -54, 27, 13 + 23 * h2(i, 5), shade(A, -82, 54));
      repeat(5, (k) => {
        let v = mod(k * 0.2 + t * 0.87 + i * 0.33);
        drop(x, -44 + v * 55, 2.7, B);
      });
    });
    e(0, 4, 78, 7 + 3 * sin(t * 1.7), B);
    sides((s) => l(80 * s, 2, 73 * s, 61, S, 2));
    sides((s) => l(73 * s, 61, 0, 86, S, 2));
    repeat(26, (i) => {
      let x = i * 6 - 75;
      b(x, 8, 3, 2, F);
      b(x, 71 - abs(x) * 0.24, 3, 2, F);
    });
  });
}, { kenar: 0.45 });

// absürt natürmort
T('ayrendesi', 'Ay Rendesi', 'Ay rende boyunca yıldız talaşı bırakır.', 'Düş Mantığı', '#35314c', '#f9dc95', 0.5, (g) => {
  const base = '#35314c', A = '#f9dc95';
  g = field(g, base, A, 'space', 0, -25, 736);
  const { e, p } = pen(g);
  p(metal(S, 39, 79), -11, -77, 123, -64, 83, 66, -50, 58);
  repeat(6, (i) => repeat(6, (k) => e(i * 18 - k * 5, -62 + k * 21, 6, 4, K)));
  g.on((d, t) => {
    const { u, orb, star } = pen(d);
    let y = -26 + 45 * sin(t * 1.64), x = -41 - y * 0.26;
    orb(x, y, 47, A);
    u(x, y, 68, A, 0.34);
    repeat(42, (i) => {
      let v = mod(h2(i, 4) + t * 0.41);
      star(x + v * 121 * h2(i, 9), y + 18 + 129 * v, 3 + 6 * v, F, t + i);
    });
  });
}, { kenar: 0.45 });

// alttan kumaş
T('ucanhali', 'Uçan Halı', 'Püsküller çatıların üstünde dalgalanır.', 'Düş Mantığı', '#332e4c', '#e8bc72', 0.5, (g) => {
  const base = '#332e4c', A = '#e8bc72';
  g = field(g, base, A, 'town', 0, -25, 737);
  g.on((d, t) => {
    const { l, u } = pen(d);
    repeat(54, (i) => {
      let x = i * 4 - 105, y = -12 + 17 * sin(t * 2 + i * 0.13);
      l(x, y, x + 44, y + 46, i % 8 < 3 ? A : R, 5);
      for (let k of [8, 37]) l(x + k, y + k, x + k + 3, y + k + 3, K, 3);
      if (i < 2 || i > 51) l(x + 44, y + 46, x + 47, y + 59 + 5 * sin(t * 4 + i), F, 2);
    });
    u(-54, 27, 62, A, 0.24);
  });
}, { kenar: 0.45 });

// tarla kesiti
T('cayirgemisi', 'Çayır Gemisi', 'Yelkenli başakları yararak geçer.', 'Düş Mantığı', '#594233', '#f0c376', 0.5, (g) => {
  const base = '#594233', A = '#f0c376';
  g = field(g, base, A, 'hill', 0, -25, 738);
  g.on((d, t) => {
    const { l, e, p, q, rod } = pen(d);
    let y = 8 + 6 * sin(t);
    p(M, -93, y, 96, y - 8, 66, y + 28, -61, y + 35);
    rod(0, y + 7, 0, y - 99, M, 5);
    q(shade(A, -91, 93), 6, y - 91, 73 + 8 * sin(t), y - 44, 73, y - 18, 5, y - 11);
    p(W, -6, y - 79, -69, y - 13, -5, y - 8);
    repeat(380, (i) => {
      let x = mod(i * 37 - t * 24, 540) - 270, Y = 3 + h2(i, 9) * 63, z = x + 8 * sin(t * 2 + i) + 17 * sin(x * 0.04);
      l(x, 129, z, Y, M, 2);
      e(z, Y, 3, 11, A, 0.43);
    });
  });
}, { kenar: 0.45 });

// ters yerçekimi
T('terskar', 'Ters Kar', 'Kar bir taş çanak içinden göğe yağar.', 'Düş Mantığı', '#343d5c', '#bce6ff', 0.5, (g) => {
  const base = '#343d5c', A = '#bce6ff';
  g = field(g, base, A, 'night', 0, -25, 739);
  const { e, tube } = pen(g);
  tube(0, 30, 93, 37, S);
  e(0, 27, 91, 18, K);
  g.on((d, t) => {
    const { u, star } = pen(d);
    repeat(79, (i) => {
      let v = mod(h2(i, 2) + t * 0.21), x = (h2(i, 7) - 0.5) * (137 + 168 * v) + 16 * sin(t + i);
      star(x, 36 - v * 161, 1 + 4 * v, A, i + t, 6);
    });
    u(0, 22, 72, B, 0.58, 19);
  });
}, { kenar: 0.45 });

// elektrik gravürü
T('isikagaci', 'Işık Ağacı', 'Kablo dallarında ampuller çiçek açar.', 'Düş Mantığı', '#224443', '#ffc371', 0.5, (g) => {
  const base = '#224443', A = '#ffc371';
  g = field(g, base, A, 'wall', 0, -25, 740);
  g.on((d, t) => {
    const { e, j, u, tube } = pen(d);
    repeat(13, (i) => {
      let x = i * 22 - 133, y = -63 + 27 * sin(i), a = sin(t * 1.42 + i * 0.5);
      j(K, 4, 0, 113, 0, 54, x * 0.68, 11, x + 11 * a, y);
      e(x + 11 * a, y, 10 + 4 * a, 16 + 6 * a, shade(A, y - 17, 42));
      tube(x + 11 * a, y + 12, 6, 11, M);
      u(x + 11 * a, y, 27, A, 0.4 + 0.28 * a);
    });
  });
}, { kenar: 0.45 });

// seramik sürahi
T('sutyolu', 'Süt Yolu', 'Dökülen süt uzayda yıldızlara dağılır.', 'Düş Mantığı', '#2d3454', '#ffdaa8', 0.5, (g) => {
  const base = '#2d3454', A = '#ffdaa8';
  g = field(g, base, A, 'space', 0, -25, 741);
  const { q, h } = pen(g);
  q(shade(B, -84, 81), -113, -68, -62, -92, -14, -66, 18, -72, -15, -36, -59, 2, -119, -12);
  h(-119, -37, 28, B, 9);
  g.on((d, t) => {
    const { u, star } = pen(d);
    repeat(92, (i) => {
      let v = mod(t * 0.29 + h2(i, 7)), x = 14 + 163 * v + 51 * v * v * sin(i + t), y = -65 + v * v * 135 + 46 * sin(i * 4 + t) * v;
      star(x, y, 1.6 + 2 * v, W, t + i);
      if (i % 7 === 0) u(x, y, 16, A, 0.38);
    });
    u(23, -61, 35, W, 0.45);
  });
}, { kenar: 0.45 });

// kauçuk mimari
T('bukulenev', 'Bükülen Ev', 'Esnek cephe nefes alıp verir.', 'Düş Mantığı', '#373455', '#e9b775', 0.5, (g) => {
  const base = '#373455', A = '#e9b775';
  g = field(g, base, A, 'night', 0, -25, 742);
  g.on((d, t) => {
    const { l, b, p, u, sh, bar } = pen(d);
    b(-270, 62, 540, 61, doku(base));
    sh(0, 75, 105, 6);
    let X = (y) => 25 * sin(y * 0.034 + t * 1.63);
    repeat(130, (i) => {
      let y = i - 55, w = 66 + 11 * cos(i * 0.05 - t * 1.63);
      b(X(y) - w, y, w * 2, 1, kat(M, 0.68 + 0.13 * cos(i * 0.4)));
    });
    p(base, X(-55) - 89, -55, X(-55) + 89, -55, X(-79), -88);
    repeat(12, (i) => {
      let y = floor(i / 3) * 28 - 44, x = X(y) + i % 3 * 42 - 42;
      bar(x - 7, y, 14, 16, A);
      l(x, y, x, y + 15, M, 2);
      u(x, y, 15, F, 0.23);
    });
  });
}, { kenar: 0.45 });

// balıkçı ağı
T('ruyaagi', 'Rüya Ağı', 'Ağ yıldızları toplayıp yükselir.', 'Düş Mantığı', '#27264a', '#fdd279', 0.5, (g) => {
  const base = '#27264a', A = '#fdd279';
  g = field(g, base, A, 'space', 0, -25, 743);
  g.on((d, t) => {
    const { j, u, star } = pen(d);
    let Y = (x) => 54 * sin(t) + 27 - 64 * x * x / 16900;
    repeat(23, (i) => {
      let x = i * 12 - 132, y = Y(x);
      j(S, 1, -118, -119, x * 0.76, y - 53, x, y);
      star(x, y - 7, 8, F, t + i);
    });
    repeat(8, (i) => d.yol(path(49, (v) => [v * 264 - 132, Y(v * 264 - 132) - i * 7]), A, 1, 0.61));
    u(0, Y(0), 81, F, 0.34);
  });
}, { kenar: 0.45 });

// derin perspektif
T('ucurtmakuyusu', 'Uçurtma Kuyusu', 'Uçurtmalar açık kitabın sayfalarından göğe yükselir.', 'Düş Mantığı', '#413252', '#f6a772', 0.5, (g) => {
  const base = '#413252', A = '#f6a772';
  g = field(g, base, A, 'mist', 0, -25, 744);
  const { l, p } = pen(g);
  sides((s) => {
    p(shade(W, 25, 62), 0, 39, s * 124, 15, s * 152, 67, 0, 84);
    repeat(8, (i) => l(0, 82 - i, s * 150, 66 - i, M));
  });
  g.on((d, t) => {
    const { l: l2, p: p2, j } = pen(d);
    repeat(4, (i) => {
      let x = i * 63 - 99 + 24 * sin(t + i), y = -41 + 21 * cos(t * 1.43 + i);
      j(W, 1, 0, 44, x + 22, y + 68, x, y);
      p2(i % 2 ? A : R, x, y - 23, x + 26, y, x, y + 33, x - 26, y);
      p2(B, x, y - 23, x, y + 33, x - 26, y);
      sides((s) => l2(x, y, x + s * 25, y, W));
    });
  });
}, { kenar: 0.45 });

// mekanik jeot
T('tascicek', 'Taş Çiçek', 'Ağır kaya dilimleri taç gibi açılır.', 'Düş Mantığı', '#2e3948', '#fc9b84', 0.5, (g) => {
  const base = '#2e3948', A = '#fc9b84';
  g = field(g, base, A, 'deep', 0, -25, 745);
  g.on((d, t) => {
    const { p, u, orb } = pen(d);
    repeat(13, (i, v, a) => {
      let r = 51 + 28 * sin(t * 1.26), P = (v2) => tasi(v2, 0, 0, 1, 1, a);
      p(shade(S, -51, 101), ...P([9, 0, r * 0.8, -16, r + 16, 0, r * 0.8, 16]));
      p(base, ...P([9, 0, r + 16, 0, r * 0.8, 16]));
      orb(...P([r * 0.8, 0]), 5, M);
    });
    orb(0, 0, 26, A);
    u(0, 0, 64, A, 0.48);
  });
}, { kenar: 0.45 });

// açılır kitap
T('bavulbahari', 'Bavul Baharı', 'Bavuldan bir çayır doğrulur.', 'Düş Mantığı', '#482f38', '#f6c890', 0.5, (g) => {
  const base = '#482f38', A = '#f6c890';
  g = field(g, base, A, 'desk', 0, -25, 746);
  const { bar } = pen(g);
  bar(-129, 33, 258, 39, M);
  g.on((d, t) => {
    const { l, b, bar: bar2, rod, star } = pen(d);
    let y = 9 - 79 * (0.5 + 0.5 * sin(t));
    bar2(-121, y, 242, 43 - y, M);
    b(-111, y + 7, 222, 33 - y, base);
    repeat(57, (i) => {
      let x = h2(i, 3) * 199 - 99, Y = 39 - (34 - y) * h2(i, 5);
      l(x, 41, x + 9, Y, G, 2);
      star(x + 9, Y, 8, i % 2 ? A : R, t + i);
    });
    bar2(-126, 39, 252, 28, M);
    sides((s) => bar2(s * 92 - 7, 42, 14, 19, F));
    rod(-32, 64, 32, 64, K, 7);
  });
}, { kenar: 0.45 });

// tepeden sofra
T('gokcorbasi', 'Gök Çorbası', 'Kaşık kâsedeki gezegenleri karıştırır.', 'Düş Mantığı', '#513637', '#b9a3e4', 0.5, (g) => {
  const base = '#513637', A = '#b9a3e4';
  g = field(g, base, A, 'wood', 0, -25, 747);
  const { e } = pen(g);
  e(0, 0, 119, 93, shade(W, -91, 182));
  e(0, 0, 103, 80, K);
  g.on((d, t) => {
    const { e: e2, h, u, orb, rod } = pen(d);
    repeat(11, (i) => {
      let a = t * (0.49 + i * 0.052) + i * 4, r = i * 7 + 13, [x2, y2] = polar(0, 0, r, a, r * 0.73);
      orb(x2, y2, 4 + i % 4 * 3, i % 3 ? A : F);
      h(x2, y2, 13, B, 1);
      u(x2, y2, 19, A, 0.38);
    });
    let x = 58 * sin(t), y = 40 * cos(t);
    rod(x, y, 204, -118, S, 8);
    e2(x, y, 30, 16, metal(S, x, 31), -0.53);
  });
}, { kenar: 0.45 });

// sokak profili
T('balonevler', 'Balon Evler', 'Çatılar şişip bacaları kaldırır.', 'Düş Mantığı', '#49334a', '#fcac76', 0.5, (g) => {
  const base = '#49334a', A = '#fcac76';
  g = field(g, base, A, 'town', 0, -25, 748);
  g.on((d, t) => {
    const { l, e, b, j, u, bar } = pen(d);
    repeat(5, (i) => {
      let x = i * 72 - 144, v = 0.5 + 0.5 * sin(t * 1.52 + i), y = 19 - 58 * v;
      bar(x - 29, 15, 58, 117, M);
      j(M, 3, x - 25, 18, x - 15, 2, x - 29, y);
      l(x + 25, 18, x + 29, y, M, 3);
      bar(x + 12, y - 39, 9, 39, base);
      e(x, y, 36, 15 + 19 * v, metal(i % 2 ? A : R, x, 37));
      repeat(4, (k) => b(x + k % 2 * 21 - 18, 34 + floor(k / 2) * 26, 13, 14, F));
      u(x, y, 32, A, 0.23);
    });
  });
}, { kenar: 0.45 });

// katlı sahne
T('geceninetegi', 'Gecenin Eteği', 'Yıldızlı kumaş kalktıkça gün belirir.', 'Düş Mantığı', '#242343', '#f8ae75', 0.5, (g) => {
  const base = '#242343', A = '#f8ae75';
  g = field(g, base, A, 'sky', 0, -25, 749);
  g.yuv(0, -12, 35, A);
  g.on((d, t) => {
    const { o, b, u } = pen(d);
    let Y = (x) => -16 + 49 * sin(t * 0.69) + 28 * cos(x * 0.033 + t);
    repeat(137, (i) => {
      let x = i * 4 - 272, y = Y(x);
      b(x, -121, 5, 121 + y, kat(base, 0.86 + 0.35 * cos(x * 0.09)));
      b(x, y, 5, 3, A);
      repeat(3, (k) => {
        let z = h2(i, k) * (y + 108) - 108;
        o(x, z, 1, W, 0.76);
      });
    });
    u(0, Y(0) + 2, 87, A, 0.48, 27);
  });
}, { kenar: 0.45 });
