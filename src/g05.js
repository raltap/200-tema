import { T, kat, h2, sin, cos, floor, PI, TAU, tasi, doku, rng } from './kit.js';
import { W, K, F, R, B, G, S, M, repeat, sides, mod, path, polar, metal, shade, pen, field } from './g-kit.js';

// hava fotoğrafı
T('menderes', 'Menderes', 'Akarsu kıvrımları çakıl adalarını dolanır.', 'Taş ve Su', '#384939', '#88ced3', 0.5, (g) => {
  const base = '#384939', A = '#88ced3';
  g = field(g, base, A, 'cloth', 0, -25, 365);
  let Y = (x) => 55 * sin(x * 0.027) + 13 * cos(x * 0.06);
  for (let w of [88, 74, 64]) g.yol(path(155, (v) => [v * 540 - 270, Y(v * 540 - 270)]), w == 88 ? M : w == 74 ? B : '#245875', w);
  g.on((d, t) => {
    const { l, e } = pen(d);
    let Y2 = (x) => 55 * sin(x * 0.027) + 13 * cos(x * 0.06);
    repeat(470, (i) => {
      let x = mod(h2(i, 9) * 538 + t * 39, 538) - 269, y = Y2(x) + 43 * (h2(i, 5) - 0.5);
      l(x, y, x + 6, y + Y2(x + 6) - Y2(x), A, 1, 0.65);
    });
    repeat(12, (i) => e(i * 4 - 31, Y2(i * 4 - 31), 9, 6, doku(M), 0.7));
  });
}, { kenar: 0.45 });

// kırık yüzey
T('obsidyen', 'Obsidyen', 'Camlaşan kabuk kızgın damarın üstüne yürür.', 'Taş ve Su', '#302338', '#ff8247', 0.5, (g) => {
  const base = '#302338', A = '#ff8247';
  g = field(g, base, A, 'mist', 0, -25, 366);
  const { b } = pen(g);
  b(-270, -112, 540, 235, doku('#a3331d', 1));
  g.on((d, t) => {
    const { l, p, u, sparks } = pen(d);
    repeat(14, (i) => {
      let y = i * 18 - 121, x = 54 * sin(t + i * 0.42);
      p(shade(base, y, y + 27), x + 31, y, x + 51, y - 7, 270, y - 35, 270, y + 25, x + 57, y + 13);
      p(K, -270, y - 33, x - 25, y - 9, x, y + 7, x - 66, y + 11, -270, y + 32);
      l(x - 25, y - 9, x, y + 7, A, 3);
      u(x + 13, y, 23, A, 0.35);
    });
    sparks(0, 0, t, A, 104, -104);
  });
}, { kenar: 0.45 });

// jeolojik profil
T('artezyen', 'Artezyen', 'Su eğimli katmandan kuyuya tırmanır.', 'Taş ve Su', '#453e41', '#7fddea', 0.5, (g) => {
  const base = '#453e41', A = '#7fddea';
  g = field(g, base, A, 'sky', 0, -25, 367);
  const { tube } = pen(g);
  repeat(8, (i) => {
    let y = -38 + 22 * i;
    g.yol(path(111, (v) => [v * 540 - 270, y - 45 * cos(v * 5)]), i == 4 ? B : kat(M, 0.48 + h2(i, 3) * 0.68), 25);
  });
  tube(41, -44, 12, 136, S);
  g.on((d, t) => {
    const { l, u, drop } = pen(d);
    repeat(38, (i) => {
      let v = mod(i / 38 + t * 0.51);
      l(41, 88 - v * 135, 41, 81 - v * 135, A, 12, 0.2 + 0.7 * sin(i) ** 2);
      sides((s) => {
        let x = 41 + s * (71 + 23 * sin(t * 2)) * v, y = -45 - (148 + 46 * cos(t * 2)) * v * (1 - v) + 62 * v * v * v;
        drop(x, y, 3 + i % 4, A);
      });
    });
    u(41, -43, 46, A, 0.46);
  });
}, { kenar: 0.45 });

// damla odağı
T('buzsacagi', 'Buz Saçağı', 'Saçaklardan su ince tellere dönüşür.', 'Taş ve Su', '#374863', '#cbefff', 0.5, (g) => {
  const base = '#374863', A = '#cbefff';
  g = field(g, base, A, 'hill', 0, -25, 368);
  const { l, p } = pen(g);
  repeat(19, (i) => {
    let x = i * 28 - 251, y = -74 + 108 * h2(i, 8);
    p(metal(A, x, 17), x - 19, -115, x + 17, -115, x, y);
    l(x - 7, -112, x, y, W, 1, 0.6);
  });
  g.on((d, t) => {
    const { u, drop } = pen(d);
    repeat(19, (i) => {
      let x = i * 28 - 251, y = -74 + 108 * h2(i, 8), v = mod(t * 0.89 + h2(i, 4));
      drop(x, y + 182 * v ** 3, 3 + 4 * cos(2 * v), A);
      u(x, y + 182 * v ** 3, 21, A, 0.4);
    });
  });
}, { kenar: 0.45 });

// tepeden yakın
T('cakilkiyisi', 'Çakıl Kıyısı', 'Köpük yuvarlak taşları örtüp çekilir.', 'Taş ve Su', '#3d5051', '#98deda', 0.5, (g) => {
  const base = '#3d5051', A = '#98deda';
  g = field(g, base, A, 'soft', 0, -25, 369);
  const { e, sh } = pen(g);
  repeat(470, (i) => {
    let x = 520 * h2(i, 3) - 260, y = 222 * h2(i, 4) - 110, r = 6 + 13 * h2(i, 6);
    sh(x, y + 5, r);
    e(x, y, r, 0.67 * r, shade(i % 2 ? M : S, y - r, r * 2), i);
  });
  g.on((d, t) => {
    const { o, b } = pen(d);
    let X = (y) => 66 * sin(t) + 26 * sin(y * 0.05 + t);
    repeat(108, (i) => {
      let y = i * 2 - 108, x = X(y);
      b(x, y, 340 - x, 2, base, 0.79);
      b(x - 16 * h2(i, 4), y, 14 + 10 * cos(i), 2, A, 0.78);
      o(x + 25 * sin(i), y, 4, W, 0.56);
    });
  });
}, { kenar: 0.45 });

// aksonometri
T('bazalt', 'Bazalt', 'Dalgalar altıgen sütun aralarına girer.', 'Taş ve Su', '#283f59', '#94dbdc', 0.5, (g) => {
  const base = '#283f59', A = '#94dbdc';
  g = field(g, base, A, 'sea', 0, -25, 370);
  const { b, p } = pen(g);
  repeat(48, (i) => {
    let x = i % 12 * 29 - 157 + 14 * (floor(i / 12) % 2), y = floor(i / 12) * 21 - 30 + 24 * sin(x * 0.03) + 17 * h2(i, 1);
    b(x - 14, y, 28, 138, metal(base, x, 15));
    p(kat(S, 0.65 + 0.35 * h2(i, 4)), ...path(6, (v) => polar(x, y, 16, TAU * v + PI / 6, 11)));
  });
  g.on((d, t) => {
    const { o, wave } = pen(d);
    repeat(6, (i) => wave(44 + i * 10, 9, t * 2 + i * 0.4, i % 2 ? base : B, 0.53));
    repeat(120, (i) => {
      let v = mod(i / 120 + t);
      o(320 * h2(i, 4) - 160, 54 - 34 * v * (1 - v) * 4, 2, A, 0.6 - v * 0.6);
    });
  });
}, { kenar: 0.45 });

// blok diyagramı
T('fay', 'Fay', 'Tabakalar kırık boyunca kayar.', 'Taş ve Su', '#493541', '#e9b675', 0.5, (g) => {
  const base = '#493541', A = '#e9b675';
  g = field(g, base, A, 'mist', 0, -25, 371);
  g.on((d, t) => {
    const { l, p } = pen(d);
    sides((s) => {
      let z = 27 * s * sin(t);
      repeat(9, (i) => {
        let y = i * 29 - 122 + z, Y = (x) => y + 13 * sin(x * 0.02);
        p(shade(i % 2 ? M : A, y - 5, 30), ...path(60, (v) => [v * 270 * s - Y(0) * 0.32, Y(v * 270 * s)]), s * 270 - y * 0.32, Y(s * 270) + 31, -(y + 31) * 0.32, y + 31);
      });
    });
    l(40, -120, -40, 120, K, 6);
  });
}, { kenar: 0.45 });

// çatlak haritası
T('buzuldili', 'Buzul Dili', 'Buz parçaları dar vadi boyunca ilerler.', 'Taş ve Su', '#214866', '#bce9ff', 0.5, (g) => {
  const base = '#214866', A = '#bce9ff';
  g = field(g, base, A, 'deep', 0, -25, 372);
  sides((s) => {
    repeat(26, (i) => g.kaya(s * (128 + 84 * h2(i, 5)), i * 10 - 104, 101, 43, base, rng(i), S));
  });
  g.on((d, t) => {
    const { l, p } = pen(d);
    repeat(78, (i) => {
      let y = mod(i * 67 + t * 14, 294) - 150, x = sin(i * 3) * 67 + 19 * cos(y * 0.026), r = 9 + 21 * h2(i, 5);
      p(kat(A, 0.55 + 0.52 * h2(i, 2)), ...path(6, (v, k) => polar(x, y, r * (0.71 + 0.4 * h2(k, i)), v * TAU + i)));
      l(x - r * 0.6, y - 4, x, y + 4, W, 2, 0.64);
    });
  });
}, { kenar: 0.45 });

// rüzgâr kesiti
T('savruntu', 'Savruntu', 'Taneler kumulun sırtından aşar.', 'Taş ve Su', '#895544', '#f7c377', 0.5, (g) => {
  const base = '#895544', A = '#f7c377';
  g = field(g, base, A, 'sky', 0, -25, 373);
  const { p } = pen(g);
  p(shade(M, -25, 123), -267, 63, -12, -43, 113, 24, 267, 33, 267, 135, -267, 135);
  g.on((d, t) => {
    const { l, u } = pen(d);
    repeat(670, (i) => {
      let v = mod(t * (0.16 + h2(i, 9) * 0.2) + h2(i, 3)), x = v * 380 - 196, y = x < 0 ? -46 - x * 0.415 : -46 + x * 0.48;
      y -= h2(i, 4) * 35 * sin(v * PI) ** 6;
      l(x, y, x + 6, y - 1, A, 1, 0.68);
    });
    u(-19, -46, 84, A, 0.36, 24);
  });
}, { kenar: 0.45 });

// dipten yukarı
T('kuyu', 'Kuyu', 'Kova taş çeper boyunca iner.', 'Taş ve Su', '#373043', '#98dcec', 0.5, (g) => {
  const base = '#373043', A = '#98dcec';
  g = field(g, base, A, 'wall', 0, -25, 374);
  const { l, o, h } = pen(g);
  repeat(11, (i) => {
    let r = 221 - 16 * i;
    h(0, 0, r - 8, K, 3);
    h(0, 0, r, kat(M, 0.39 + 0.053 * i + 0.11 * sin(i * 3)), 16);
    repeat(26, (_, v, a) => l(...polar(0, 0, r - 8, a + i * 0.17), ...polar(0, 0, r + 8, a + i * 0.17), K, 2));
  });
  o(0, 0, 54, A);
  g.on((d, t) => {
    const { l: l2, o: o2, h: h3, u } = pen(d);
    let r = 38 + 18 * sin(t * 0.89);
    sides((s) => l2(s * r, 0, 15, -126, K, 4));
    o2(0, 0, r, metal(M, 0, r));
    h3(0, 0, r, F, 4);
    o2(0, 0, r * 0.73, metal(M, 0, r));
    repeat(17, (_, v, a) => l2(...polar(0, 0, r * 0.77, a), ...polar(0, 0, r, a), K, 2));
    u(0, 0, 82, A, 0.24);
  });
}, { kenar: 0.45 });

// kıyı kesiti
T('gelgitmagarasi', 'Gelgit Mağarası', 'Dalganın sıkıştırdığı su kaya aralığından fışkırır.', 'Taş ve Su', '#344159', '#92e1ec', 0.5, (g) => {
  const base = '#344159', A = '#92e1ec';
  g = field(g, base, A, 'sea', 0, -25, 375);
  const { p } = pen(g);
  sides((s) => {
    let P = (v) => tasi(v, 0, 0, s, 1);
    p(doku(M, 0.88), ...P([11, -31, 39, -53, 67, -42, 132, -67, 265, -71, 270, 9, 67, 6, 18, 28]));
    repeat(16, (i) => g.kaya(s * (28 + i * 14), -29 - i * 2, 46, 12 + 14 * h2(i, 3), M, rng(i), S));
  });
  g.on((d, t) => {
    const { o, u, wave } = pen(d);
    let r = 0.65 + 0.32 * sin(2 * t);
    wave(37, 14, t * 2, base);
    repeat(165, (i) => {
      let v = mod(t * 0.79 + h2(i, 4)), x = (h2(i, 2) - 0.5) * (13 + 76 * v * v);
      o(x, 34 - r * v * 148, 2 + i % 4, A, 0.94 - v * 0.84);
    });
    u(0, -18, 26, A, 0.56, 51);
  });
}, { kenar: 0.45 });

// mozaik plan
T('tuztavalari', 'Tuz Tavaları', 'Tuzlu su renkli gözlere yayılır.', 'Taş ve Su', '#333844', '#f0bc96', 0.5, (g) => {
  const base = '#333844', A = '#f0bc96';
  g = field(g, base, A, 'cloth', 0, -25, 376);
  g.on((d, t) => {
    const { l, p } = pen(d);
    repeat(54, (i) => {
      let x = i % 9 * 64 - 266, y = floor(i / 9) * 47 - 135, Y = y + 12 * sin(x * 0.024), X = x + 6 * cos(y * 0.05), P = (z) => [X, Y, x + z, Y - 8, x + z - 6, Y + 31, X - 3, Y + 42];
      p(doku(M), ...P(64));
      p(base, ...P(59));
      let w = 31 + 22 * sin(t + i * 2);
      p(shade([A, B, G, R][i % 4], Y, 46), ...P(w));
      l(X, Y, x + 58, Y - 8, W, 2, 0.66);
      l(x + w, Y - 8, x + w - 6, Y + 31, A, 2, 0.65);
    });
  });
}, { kenar: 0.45 });

// derin dip
T('siyahbaca', 'Siyah Baca', 'Mineral bulutları bacalardan yükselir.', 'Taş ve Su', '#153247', '#7ac7d2', 0.5, (g) => {
  const base = '#153247', A = '#7ac7d2';
  g = field(g, base, A, 'deep', 0, -25, 377);
  const { e, p } = pen(g);
  g.sirt(86, 42, 0.026, 6, base);
  repeat(7, (i) => {
    let x = i * 42 - 112, y = 42 - 76 * h2(i, 9);
    p(doku('#384357', 1), x - 33, 94, x - 10, y, x + 9, y, x + 31, 94);
    e(x, y, 11, 4, K);
  });
  g.on((d, t) => {
    const { o } = pen(d);
    repeat(220, (i) => {
      let k = i % 7, v = mod(t * 0.32 + h2(i, 8)), x = k * 42 - 112 + v * 39 * sin(i + t);
      o(x, 42 - 76 * h2(k, 9) - 136 * v, 7 + 23 * v, K, 0.35 * (1 - v));
    });
  });
}, { kenar: 0.45 });

// çentikli siluet
T('kayadengesi', 'Kaya Dengesi', 'İri bir kaya dar sırtın üstünde dengesini bulur.', 'Taş ve Su', '#454055', '#f8cb82', 0.5, (g) => {
  const base = '#454055', A = '#f8cb82';
  g = field(g, base, A, 'hill', 0, -25, 378);
  g.kaya(0, 126, 155, 94, '#302636', rng(4), M);
  g.on((d, t) => {
    const { p, u } = pen(d);
    let a = 0.3 * sin(t * 1.48), x = 54 * a;
    d.cok(tasi([-71, -11, -53, -42, -9, -56, 48, -41, 73, -8, 48, 26, -3, 40, -41, 29], x, -2, 1, 1, a), doku(M));
    p(shade(A, -56, 11), ...tasi([-71, -11, -53, -42, -9, -56, 48, -41, 9, -25], x, -2, 1, 1, a));
    u(-25, -29, 38, A, 0.27);
  });
}, { kenar: 0.45 });

// cilalı dilim
T('akik', 'Akik', 'Renk kuşakları kovuğu doldurur.', 'Taş ve Su', '#382940', '#a5dfcb', 0.5, (g) => {
  const base = '#382940', A = '#a5dfcb';
  g = field(g, base, A, 'soft', 0, -25, 379);
  g.on((d, t) => {
    const { u } = pen(d);
    repeat(23, (i) => {
      let r = 121 - i * 4.7;
      d.cok(path(96, (v) => {
        let a = v * TAU, z = r * (1 + 0.09 * cos(a * 4 + t) + 0.049 * sin(a * 7 + t * 2 + i * 0.19));
        return polar(0, 0, z, a, z * 0.71);
      }), [base, '#356577', B, A, W, '#446478'][i % 6]);
    });
    u(-29, -36, 42, A, 0.41);
  });
}, { kenar: 0.45 });

// yüzey makrosu
T('camurgozu', 'Çamur Gözü', 'Kabarcıklar kilde şişip çöker.', 'Taş ve Su', '#715142', '#ecc4a6', 0.5, (g) => {
  const base = '#715142', A = '#ecc4a6';
  g = field(g, base, A, 'cloth', 0, -25, 380);
  g.on((d, t) => {
    const { e } = pen(d);
    repeat(24, (i) => {
      let x = h2(i, 4) * 401 - 200, y = h2(i, 3) * 184 - 92, v = mod(t * 0.55 + h2(i, 5)), r = 8 + 31 * h2(i, 7);
      e(x, y, r, r * 0.48, base);
      e(x, y, r * 0.89, r * 0.38, K);
      let H = r * sin(PI * v);
      e(x, y - H * 0.46, r * 0.89, H, shade(M, y - H, H * 1.5));
      e(x - r * 0.3, y - H, r * 0.3, H * 0.15, A, -0.36, 0.7);
    });
  });
}, { kenar: 0.45 });

// pencere detayı
T('buztulu', 'Buz Tülü', 'Kırağı cama dallanarak yayılır.', 'Taş ve Su', '#283758', '#b6ecff', 0.5, (g) => {
  const base = '#283758', A = '#b6ecff';
  g = field(g, base, A, 'night', 0, -25, 381);
  g.on((d, t) => {
    const { l } = pen(d);
    sides((s) => repeat(13, (i) => {
      let x = i * 38 - 224, z = 54 + 39 * sin(t * 0.85 + i), a = -s * PI / 2 + 0.33 * sin(i);
      l(x, s * 111, ...polar(x, s * 111, z, a), A, 2);
      repeat(13, (k) => {
        let X = polar(x, s * 111, z * k / 13, a);
        sides((w) => l(...X, ...polar(...X, z * 0.35 * (1 - k / 15), a + w * 0.75), A, 2, 0.83));
      });
    }));
  });
}, { kenar: 0.45 });

// tepeden akıntı
T('duden', 'Düden', 'Su daralan deliğe kıvrılır.', 'Taş ve Su', '#164654', '#ace5dc', 0.5, (g) => {
  const base = '#164654', A = '#ace5dc';
  g = field(g, base, A, 'cloth', 0, -25, 382);
  const { o } = pen(g);
  repeat(28, (i) => g.kaya(cos(i * 2.4) * 154, sin(i * 2.4) * 95 + 24, 72, 53, M, rng(i), S));
  o(0, 0, 26, K);
  g.on((d, t) => {
    const { o: o2 } = pen(d);
    repeat(12, (i) => d.yol(path(85, (v) => polar(0, 0, 24 + v * 121, i * 0.52 + t * 1.3 - 4 * v, 19 + v * 66)), i % 3 ? B : W, 2, 0.61));
    repeat(190, (i) => {
      let v = mod(h2(i, 4) - t * 0.36);
      o2(...polar(0, 0, 24 + v * 121, i + t * 1.3 - 4 * v, 19 + v * 66), 2, A);
    });
  });
}, { kenar: 0.45 });

// su perspektifi
T('tassekmesi', 'Taş Sekmesi', 'Yassı taş suda sekip iz bırakır.', 'Taş ve Su', '#2e405b', '#f1c589', 0.5, (g) => {
  const base = '#2e405b', A = '#f1c589';
  g = field(g, base, A, 'sea', 0, -25, 383);
  g.on((d, t) => {
    const { e, o, u } = pen(d);
    let z = mod(t * 1.67, 7);
    repeat(7, (i) => {
      let v = mod(z - i, 7), x2 = i * 43 - 146, y2 = 27 + 6 * i;
      if (v < 3) {
        d.yol(path(44, (w) => polar(x2, y2, 5 + 26 * v, w * TAU, 3 + 7 * v)), W, 2, 1 - v / 3);
        repeat(24, (k) => {
          let V = k / 24;
          o(x2 + v * 41 * V, y2 - 104 * v * (1 - v) * V, 2, A, 1 - v);
        });
      }
    });
    let x = z * 43 - 146, y = 27 + 6 * z - 63 * (1 - z / 8) * sin(mod(z) * PI);
    e(x, y, 18, 7, shade(S, y - 8, 16), t * 4);
    u(x, y, 19, A, 0.37);
  });
}, { kenar: 0.45 });

// uzak telefoto
T('yagisperdesi', 'Yağış Perdesi', 'Yağmur sütunları kırda gezinir.', 'Taş ve Su', '#343e51', '#e1ceaf', 0.5, (g) => {
  const base = '#343e51', A = '#e1ceaf';
  g = field(g, base, A, 'hill', 0, -25, 384);
  g.bulut(-120, -25, K, { es: 0.36, k: 0.84, hiz: 12 });
  g.on((d, t) => {
    const { l, u } = pen(d);
    repeat(560, (i) => {
      let x = mod(t * 26 + i * 52, 600) - 300 + h2(i, 4) * 40, y = mod(t * 97 + i * 5, 113) - 65;
      l(x, y, x - 10, y + 39, A, 1, 0.12 + 0.19 * h2(i, 2));
    });
    u(85 * sin(t * 0.51), 3, 52, A, 0.29, 81);
  });
}, { kenar: 0.45 });
