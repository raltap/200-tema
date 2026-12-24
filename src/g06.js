import { T, h2, sin, cos, abs, max, sqrt, atan2, exp, PI, TAU, kis, tasi, doku, boru } from './kit.js';
import { W, K, F, R, B, S, M, repeat, sides, mod, path, polar, metal, shade, pen, field } from './g-kit.js';

// şeffaf boru
T('pnomatikposta', 'Pnömatik Posta', 'Kapsüller kıvrılan tüplerde koşar.', 'İletim', '#243848', '#ffa560', 0.5, (g) => {
  const base = '#243848', A = '#ffa560';
  g = field(g, base, A, 'wall', 0, -25, 438);
  g.on((d, t) => {
    const { l, u, rod } = pen(d);
    repeat(3, (i) => {
      let Y = (x) => (i - 1) * 66 + 24 * sin(0.027 * x + i);
      for (let w of [38, 32, 26]) d.yol(path(128, (v) => [v * 540 - 270, Y(v * 540 - 270)]), w == 38 ? S : w == 32 ? base : K, w);
      repeat(3, (k) => {
        let x = mod(t * (68 + i * 14) + k * 186, 558) - 279, y = Y(x), a = atan2(Y(x + 1) - y, 1), P = (v) => tasi(v, x, y, 1, 1, a);
        rod(...P([-16, 0, 16, 0]), A, 18);
        l(...P([-6, -9, -6, 9]), M, 5);
        u(x, y, 24, A, 0.35);
      });
    });
  });
}, { kenar: 0.45 });

// konveyör planı
T('kargoayrimi', 'Kargo Ayrımı', 'Kanat kolileri saptırır.', 'İletim', '#344043', '#ffac5c', 0.5, (g) => {
  const base = '#344043', A = '#ffac5c';
  g = field(g, base, A, 'shop', 0, -25, 439);
  const { bar, rod } = pen(g);
  sides((s) => rod(0, 0, 270, s * 140, base, 74));
  bar(-270, -37, 540, 76, base);
  g.on((d, t) => {
    const { b, orb, bar: bar2, rod: rod2 } = pen(d);
    repeat(45, (i) => bar2(i * 13 - 280 + mod(t * 40, 13), -32, 10, 65, S));
    repeat(9, (i) => {
      let x = mod(t * 40 + i * 72, 648) - 324, s = i % 2 ? -1 : 1, y = s * max(0, x) * 0.52;
      bar2(x - 23, y - 25, 46, 50, M);
      b(x - 5, y - 25, 10, 50, A);
      b(x + 8, y + 3, 9, 12, W);
    });
    rod2(73, 0, 8, 51 * sin(t * 1.75), R, 8);
    orb(73, 0, 11, S);
  });
}, { kenar: 0.45 });

// şaft kesiti
T('tahilkovalari', 'Tahıl Kovaları', 'Zincire bağlı kovalar tahılı yukarı taşır.', 'İletim', '#503b36', '#e2b669', 0.5, (g) => {
  const base = '#503b36', A = '#e2b669';
  g = field(g, base, A, 'wood', 0, -25, 440);
  const { bar } = pen(g);
  sides((s) => {
    bar(66 * s - 8, -121, 16, 242, K);
    bar(66 * s - 19, -121, 5, 242, M);
  });
  g.on((d, t) => {
    const { e, o, b, p, orb, bar: bar2 } = pen(d);
    repeat(7, (i) => {
      let y = mod(i * 51 - t * 45, 357) - 171;
      p(shade(S, y, 32), -68, y, 65, y, 47, y + 27, -56, y + 27);
      e(0, y, 66, 7, M);
      repeat(89, (k) => o(h2(k, i) * 110 - 55, y - 5 + h2(k, 9) * 8, 2, A));
      sides((s) => {
        bar2(s * 62 - 6, y - 19, 12, 52, M);
        orb(s * 62, y + 9, 5, S);
      });
      repeat(4, (k) => b(-36 + k * 23, y + 9, 2, 13, K, 0.5));
    });
  });
}, { kenar: 0.45 });

// çelik kesit
T('rulman', 'Rulman', 'Bilyeler bilezikler arasında döner.', 'İletim', '#2b3549', '#9bc9ec', 0.5, (g) => {
  const base = '#2b3549', A = '#9bc9ec';
  g = field(g, base, A, 'cloth', 0, -25, 441);
  const { o } = pen(g);
  o(0, 0, 94, metal(S, 0, 94));
  o(0, 0, 80, K);
  o(0, 0, 49, metal(S, 0, 49));
  o(0, 0, 30, base);
  g.on((d, t) => {
    const { h, orb } = pen(d);
    repeat(13, (_, v, a) => {
      let [x, y] = polar(0, 0, 64, a + t * 0.64);
      orb(x, y, 15, A);
      h(x, y, 12, W, 2, t * 2 + a, t * 2 + a + 1.6);
    });
    repeat(4, (_, v, a) => orb(...polar(0, 0, 39, a + t * 1.3), 5, K));
  });
}, { kenar: 0.45 });

// krank şeması
T('piston', 'Piston', 'Biyel kolu pistonu iter.', 'İletim', '#303646', '#fca873', 0.5, (g) => {
  const base = '#303646', A = '#fca873';
  g = field(g, base, A, 'shop', 0, -25, 442);
  const { bar } = pen(g);
  sides((s) => bar(s * 43 - 5, -116, 10, 116, S));
  g.on((d, t) => {
    const { b, u, orb, bar: bar2, rod, wheel } = pen(d);
    let x = 32 * cos(t * 2), y = 49 + 32 * sin(2 * t), Y = y - sqrt(103 ** 2 - x * x);
    wheel(0, 49, 42, t * 2, M, 5);
    rod(x, y, 0, Y, S, 18);
    orb(x, y, 11, F);
    bar2(-37, Y - 21, 74, 38, S);
    repeat(3, (i) => b(-36, Y - 17 + i * 5, 72, 2, K));
    u(0, -91, 41, A, kis((Y + 72) / 50));
  });
}, { kenar: 0.45 });

// bağlı kaplar
T('hidrolik', 'Hidrolik', 'İki silindir yükü sırayla kaldırır.', 'İletim', '#224552', '#6addde', 0.5, (g) => {
  const base = '#224552', A = '#6addde';
  g = field(g, base, A, 'wall', 0, -25, 443);
  const { j } = pen(g);
  j(S, 23, -73, 7, -73, 57, 0, 70, 73, 57, 73, 7);
  j(B, 14, -73, 7, -73, 57, 0, 70, 73, 57, 73, 7);
  g.on((d, t) => {
    const { b, bar, rod } = pen(d);
    sides((s) => {
      let y = -28 + s * 33 * sin(t * 1.62), x = s * 73;
      bar(x - 35, -68, 70, 118, S);
      b(x - 29, -68, 58, 107, K);
      b(x - 28, y, 56, 40 - y, A);
      bar(x - 29, y - 7, 58, 9, M);
      rod(x, y - 9, x, y - 41, S, 16);
      bar(x - 49, y - 48, 98, 10, R);
    });
  });
}, { kenar: 0.45 });

// eksenel bakış
T('turbin', 'Türbin', 'Hava kanatçıkların içine çekilir.', 'İletim', '#263745', '#bbe0df', 0.5, (g) => {
  const base = '#263745', A = '#bbe0df';
  g = field(g, base, A, 'soft', 0, -25, 444);
  const { o } = pen(g);
  o(0, 0, 98, metal(S, 0, 98));
  o(0, 0, 87, K);
  g.on((d, t) => {
    const { l, p, orb } = pen(d);
    repeat(19, (i, v, a) => {
      let z = a + t * 1.1;
      p(shade(S, -79, 163), ...polar(0, 0, 17, z), ...polar(0, 0, 86, z + 0.26), ...polar(0, 0, 83, z + 0.51), ...polar(0, 0, 39, z + 0.39));
    });
    orb(0, 0, 29, S);
    repeat(53, (i) => {
      let r = mod(h2(i, 9) * 150 - 56 * t, 150);
      l(...polar(0, 0, r, i + t), ...polar(0, 0, r + 17, i + t - 0.1), A, 1, 0.55);
    });
  });
}, { kenar: 0.45 });

// zemin takibi
T('palet', 'Palet', 'Çelik pabuçlar kayalık üstünde ilerler.', 'İletim', '#4b4037', '#f9b66c', 0.5, (g) => {
  const base = '#4b4037', A = '#f9b66c';
  g = field(g, base, A, 'hill', 0, -25, 445);
  g.sirt(66, 19, 0.031, 6, doku(M));
  g.on((d, t) => {
    const { p, sh, rod, wheel, sparks } = pen(d);
    p(M, -118, 8, -122, -6, -40, -9, -19, -22, 73, -22, 117, 9, 95, 29, -114, 29);
    sh(0, 61, 140);
    let Y = 16 + 3 * sin(t * 4);
    repeat(5, (i) => wheel(i * 52 - 104, Y + 11, 25, t, A, 8));
    repeat(3, (i) => wheel(i * 72 - 72, Y - 25, 14, -t * 1.75, S, 5));
    repeat(56, (i) => {
      let v = mod(i * 12.5 + t * 36, 700), x = 0, y = 0, a = 0;
      if (v < 214) {
        x = v - 107;
        y = -43;
      } else if (v < 350) {
        a = (v - 214) / 43;
        x = 107 + 43 * sin(a);
        y = -43 * cos(a);
      } else if (v < 564) {
        x = 457 - v;
        y = 43;
        a = PI;
      } else {
        a = PI + (v - 564) / 43;
        x = -107 + 43 * sin(a);
        y = -43 * cos(a);
      }
      rod(...tasi([-5, 0, 5, 0], x, y + Y, 1, 1, a), S, 7);
    });
    sparks(-101, 55, t, A, -85, -26);
  });
}, { kenar: 0.45 });

// tesisat planı
T('vanalar', 'Vanalar', 'El çarkı akışı başka hatta çevirir.', 'İletim', '#293942', '#f07a4e', 0.5, (g) => {
  const base = '#293942', A = '#f07a4e';
  g = field(g, base, A, 'wall', 0, -25, 446);
  const { rod } = pen(g);
  repeat(3, (i) => {
    let y = (i - 1) * 68;
    rod(15, y, 271, y, S, 24);
    rod(15, y, 15, 0, S, 24);
  });
  rod(-270, 0, 0, 0, S, 29);
  g.on((d, t) => {
    const { b, orb, wheel } = pen(d);
    let a = t * 1.35;
    repeat(3, (i) => {
      let y = (i - 1) * 68;
      repeat(24, (k) => b(19 + k * 11 + mod(t * 39, 11), y - 5, 8, 13, W, 0.48 + 0.48 * sin(a + i * 2)));
    });
    wheel(0, 0, 47, a, A, 6);
    orb(0, 0, 14, M);
  });
}, { kenar: 0.45 });

// süspansiyon
T('amortisor', 'Amortisör', 'Teker sıçradıkça helezon sıkışır.', 'İletim', '#344253', '#f58f4a', 0.5, (g) => {
  const base = '#344253', A = '#f58f4a';
  g = field(g, base, A, 'road', 0, -25, 447);
  g.on((d, t) => {
    const { h, bar, rod, wheel } = pen(d);
    let y = 34 - 39 * abs(sin(t * 2));
    d.cok([...path(117, (v) => {
      let X = 540 * v - 270;
      return [X, 75 + (y - 34) * exp(-X * X / 6500)];
    }), 270, 125, -270, 125], base);
    wheel(0, y, 35, t * 4, S, 7);
    h(0, y, 36, K, 12);
    rod(0, -117, 0, y, S, 13);
    d.yol(path(150, (v) => [21 * cos(v * TAU * 8), -91 + (y + 67) * v]), A, 5);
    bar(-37, -100, 74, 8, S);
    bar(-29, y - 25, 58, 6, S);
  });
}, { kenar: 0.45 });

// geniş saha
T('petrolati', 'Petrol Atı', 'Salıncak kolu kuyu milini çeker.', 'İletim', '#512e38', '#f8ad70', 0.5, (g) => {
  const base = '#512e38', A = '#f8ad70';
  g = field(g, base, A, 'sky', 0, -25, 448);
  const { p, bar } = pen(g);
  p(K, -57, 54, -13, -39, 6, -41, 29, 54, 18, 54, -7, -21, -42, 54);
  bar(-135, 51, 246, 10, M);
  g.on((d, t) => {
    const { p: p2, rod, wheel } = pen(d);
    let a = sin(t) * 0.32, P = (v) => tasi(v, -7, -38, 1, 1, a);
    rod(...P([-84, 0, 100, 0]), base, 13);
    p2(M, ...P([90, -19, 119, -8, 123, 21, 101, 46, 88, 32]));
    let [x, y] = P([115, 22]);
    rod(x, y, x, 71, S, 4);
    wheel(-85, 28, 24, t, A, 5);
    rod(...P([-73, 0]), ...polar(-85, 28, 22, t), S, 4);
  });
}, { kenar: 0.45 });

// yandan kesit
T('havayastigi', 'Hava Yastığı', 'Körüklü araç suyu geriye iter.', 'İletim', '#32495c', '#f9da91', 0.5, (g) => {
  const base = '#32495c', A = '#f9da91';
  g = field(g, base, A, 'sea', 0, -25, 449);
  g.on((d, t) => {
    const { e, p, wheel, wave, sparks } = pen(d);
    let y = 17 + 4 * cos(t * 3);
    repeat(19, (i) => e(i * 11 - 98, y, 12, 16 + 4 * cos(i + t * 5), metal(base, i * 11 - 98, 12)));
    p(shade(A, y - 46, 49), -96, y - 3, -70, y - 49, 44, y - 49, 99, y - 3);
    p(base, -62, y - 45, 38, y - 45, 68, y - 19, -72, y - 19);
    wheel(-86, y - 30, 31, t * 6, S, 7);
    sparks(-41, y + 12, t, W, -155, -32);
    wave(y + 16, 4, t * 4, base);
  });
}, { kenar: 0.45 });

// kaçış noktası
T('yuruyenmerdiven', 'Yürüyen Merdiven', 'Metal basamaklar yukarıdan aşağıya doğru açılır.', 'İletim', '#374b56', '#f6c98c', 0.5, (g) => {
  const base = '#374b56', A = '#f6c98c';
  g = field(g, base, A, 'shop', 0, -25, 450);
  const { p, rod } = pen(g);
  sides((s) => {
    p(S, s * 93, -86, s * 232, 118, s * 147, 118, s * 42, -86);
    rod(s * 72, -93, s * 194, 115, K, 9);
  });
  g.on((d, t) => {
    const { b, bar } = pen(d);
    for (let i = 18; i >= 0; i--) {
      let v = (i + mod(t * 0.92)) / 19, w = 41 + 104 * v * v, y = -81 + 203 * v * v;
      bar(-w, y, w * 2, 22, S);
      b(-w, y, w * 2, 2, A);
      repeat(17, (k) => b(w * (k / 9 - 1), y + 4, 1, 18, K, 0.68));
    }
  });
}, { kenar: 0.45 });

// kanca yakın planı
T('vincpalangasi', 'Vinç Palangası', 'Kablo kancayı makaralara çeker.', 'İletim', '#313747', '#f39b45', 0.5, (g) => {
  const base = '#313747', A = '#f39b45';
  g = field(g, base, A, 'mist', 0, -25, 451);
  const { wheel } = pen(g);
  sides((s) => wheel(s * 53, -78, 26, 0, S));
  g.on((d, t) => {
    const { l, j, orb, wheel: wheel2 } = pen(d);
    let y = -22 + 31 * sin(t * 1.4);
    sides((s) => {
      l(79 * s, -78, 33 * s, y, S, 4);
      l(26 * s, -78, 9 * s, y, S, 4);
    });
    wheel2(0, y, 32, t * 1.45, A);
    j(A, 12, 0, y + 31, 0, y + 45, -12, y + 63, 14, y + 74, 28, y + 49);
    orb(0, y, 9, S);
  });
}, { kenar: 0.45 });

// sarmal kesit
T('sonsuzvida', 'Sonsuz Vida', 'Vida kum tanelerini ileri taşır.', 'İletim', '#463934', '#f1ca85', 0.5, (g) => {
  const base = '#463934', A = '#f1ca85';
  g = field(g, base, A, 'shop', 0, -25, 452);
  const { b, bar } = pen(g);
  b(-270, -37, 540, 77, K);
  bar(-270, 43, 540, 12, M);
  g.on((d, t) => {
    const { o, j, rod } = pen(d);
    rod(-271, 0, 271, 0, S, 24);
    repeat(14, (i) => {
      let x = i * 43 - 321 + mod(t * 36, 43);
      repeat(67, (k) => o(x + 15 + h2(i, k) * 33, 15 + 22 * h2(k, 6), 2, A));
      j(S, 9, x, -39, x + 19, -24, x + 23, 10, x + 28, 38);
      j(W, 2, x, -41, x + 17, -26, x + 21, 10, x + 26, 36);
    });
  });
}, { kenar: 0.45 });

// mekanik profil
T('eksantrikmil', 'Eksantrik Mil', 'Dönen kamlar iticileri sırayla yukarı kaldırır.', 'İletim', '#273442', '#f79658', 0.5, (g) => {
  const base = '#273442', A = '#f79658';
  g = field(g, base, A, 'wall', 0, -25, 453);
  const { rod } = pen(g);
  rod(-270, 16, 270, 16, M, 17);
  g.on((d, t) => {
    const { o, orb, tube, bar } = pen(d);
    repeat(5, (i) => {
      let x = i * 61 - 122, a = i * 1.23 + t * 2, y = 16 + 21 * sin(a);
      tube(x, -135, 9, y + 104, S);
      bar(x - 27, y - 37, 54, 9, F);
      o(x + 19 * cos(a), y, 29, metal(A, x, 38));
      orb(x, 16, 11, S);
    });
  });
}, { kenar: 0.45 });

// fabrika cephesi
T('mafsallikol', 'Mafsallı Kol', 'Mafsallı kol parçayı kıskacında ileri geri taşır.', 'İletim', '#263d49', '#f8b84c', 0.5, (g) => {
  const base = '#263d49', A = '#f8b84c';
  g = field(g, base, A, 'shop', 0, -25, 454);
  const { tube, bar } = pen(g);
  bar(-235, 51, 470, 21, S);
  tube(-91, 22, 31, 38, M);
  g.on((d, t) => {
    const { j, orb, bar: bar2, rod } = pen(d);
    let a = t * 1.51, x = -91 + 91 * cos(-0.96 + 0.41 * sin(a)), y = 24 + 91 * sin(-0.96 + 0.41 * sin(a)), X = x + 103 * cos(0.06 + 0.26 * cos(a)), Y = y + 25 + 103 * sin(0.06 + 0.26 * cos(a));
    rod(-91, 24, x, y, A, 25);
    rod(x, y, X, Y - 25, A, 20);
    orb(x, y, 16, S);
    orb(-91, 24, 17, S);
    bar2(X - 18, Y, 36, 29, B);
    sides((s) => j(K, 6, X, Y - 25, X + s * 21, Y - 7, X + s * 21, Y + 17));
  });
}, { kenar: 0.45 });

// kasnak düzeni
T('kayis', 'Kayış', 'Kademeli kasnaklarda şerit ilerler.', 'İletim', '#41353c', '#e5b879', 0.5, (g) => {
  const base = '#41353c', A = '#e5b879';
  g = field(g, base, A, 'wood', 0, -25, 455);
  const { bar } = pen(g);
  sides((s) => bar(s * 92 - 8, -123, 16, 247, base));
  g.on((d, t) => {
    const { l, o, b, h, wheel } = pen(d);
    sides((s) => {
      let x = s * 94, r = s > 0 ? 39 : 71;
      o(x, 0, r, metal(M, x, r));
      repeat(6, (_, v, a) => o(...polar(x, 0, r * 0.63, a + t * 69 / r), r * 0.24, K));
      wheel(x, 0, r, t * 69 / r, A, 6);
      h(x, 0, r - 9, S, 3);
      l(-99, 71 * s, 100, 39 * s, K, 8);
      repeat(18, (i) => {
        let X = mod(i * 11 - t * 69 * s, 198) - 99;
        b(X, s * (55 - 0.16 * X), 5, 2, A);
      });
    });
  });
}, { kenar: 0.45 });

// kafesli platform
T('makaslilift', 'Makaslı Lift', 'Çapraz kollar yükselip alçalır.', 'İletim', '#334554', '#f5bc5c', 0.5, (g) => {
  const base = '#334554', A = '#f5bc5c';
  g = field(g, base, A, 'shop', 0, -25, 456);
  const { bar } = pen(g);
  bar(-121, 63, 242, 18, base);
  g.on((d, t) => {
    const { orb, bar: bar2, rod } = pen(d);
    let r = 32 + 15 * sin(t * 1.25), w = sqrt(88 ** 2 - r * r);
    repeat(3, (i) => {
      let y = 63 - i * r;
      sides((s) => rod(-w * 0.5 * s, y, w * 0.5 * s, y - r, A, 10));
      orb(0, y - r / 2, 6, S);
    });
    bar2(-105, 49 - r * 3, 210, 15, S);
    bar2(-43, 15 - r * 3, 86, 34, M);
  });
}, { kenar: 0.45 });

// delikli tambur
T('donerelek', 'Döner Elek', 'Çakıllar boyuna göre ayrılır.', 'İletim', '#433943', '#f1c182', 0.5, (g) => {
  const base = '#433943', A = '#f1c182';
  g = field(g, base, A, 'soft', 0, -25, 457);
  const { e } = pen(g);
  repeat(55, (i) => e(273 * h2(i, 2) - 135, 80 + 26 * h2(i, 7), 10, 6, M, i));
  g.on((d, t) => {
    const { e: e2, o, orb, rod } = pen(d);
    repeat(90, (i) => {
      let a = t * 1.6 + i, x = h2(i, 5) * 224 - 112, y = 33 * sin(a);
      orb(x, y, 3 + i % 7, i % 3 ? M : S);
    });
    repeat(14, (i) => {
      let a = t * 1.6 + TAU * i / 14;
      if (cos(a) > 0) rod(-119, 52 * sin(a), 119, 52 * sin(a), A, 3);
    });
    sides((s) => {
      e2(121 * s, 0, 11, 54, S);
      orb(121 * s, 0, 10, K);
    });
    repeat(50, (i) => o(h2(i, 6) * 225 - 112, 52 + mod(i * 9 + t * 59, 49), 3, A));
  });
}, { kenar: 0.45 });
