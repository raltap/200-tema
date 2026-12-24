import { T, kat, h2, sin, cos, abs, PI, TAU, tasi, tugla, boru } from './kit.js';
import { W, K, F, R, B, G, S, M, repeat, sides, mod, path, polar, metal, shade, pen, field } from './g-kit.js';

// cephe
T('korukluezgi', 'Körüklü Ezgi', 'Akordeon açıldıkça tuşlar iner.', 'Ses Bahçesi', '#3d2534', '#f5b47b', 0.5, (g) => {
  const base = '#3d2534', A = '#f5b47b';
  g = field(g, base, A, 'wall', 0, -25, 219);
  g.on((d, t) => {
    const { sh, orb, bar } = pen(d);
    let w = 62 + 29 * sin(t * 1.7);
    sh(0, 69, 132);
    repeat(25, (i) => {
      let x = w * (i / 12 - 1);
      bar(x, -55, w / 12 + 1, 110, i % 2 ? R : base);
    });
    sides((s) => bar(w * s - 23, -69, 46, 138, R));
    repeat(14, (i) => {
      let y = i * 9 - 63;
      bar(w - 14, y, 30 + 5 * sin(i + t * 6), 8, W);
      if (i % 3) bar(w - 15, y - 2, 13, 4, K);
      repeat(3, (k) => orb(-w + k * 9 - 9, y, 2.7, F));
    });
  });
}, { kenar: 0.45 });

// deri makrosu
T('davul', 'Davul', 'Bagetler deri üstünde seker.', 'Ses Bahçesi', '#432532', '#f4ca90', 0.5, (g) => {
  const base = '#432532', A = '#f4ca90';
  g = field(g, base, A, 'soft', 0, -25, 220);
  const { e, tube, rod } = pen(g);
  tube(0, -7, 113, 67, R);
  e(0, -7, 113, 42, shade(A, -46, 81));
  repeat(9, (i) => rod(i * 25 - 100, 33 - abs(i - 4) * 4, i * 25 - 100, 74 - abs(i - 4) * 2, S, 4));
  g.on((d, t) => {
    const { o, u, orb, rod: rod2 } = pen(d);
    sides((s) => {
      let y = -8 - 59 * abs(sin(t * 4 + s));
      rod2(196 * s, -92, 33 * s, y, M, 10);
      orb(33 * s, y, 8, A);
      u(33 * s, y, 34, A, 0.54);
    });
    repeat(60, (i) => o(h2(i, 3) * 116 - 58, 8 - h2(i, 6) * 32 * abs(sin(t * 7 + i)), 1, W));
  });
}, { kenar: 0.45 });

// altın tel
T('arp', 'Arp', 'Teller sırayla çekilip bırakılır.', 'Ses Bahçesi', '#203146', '#f8ce86', 0.5, (g) => {
  const base = '#203146', A = '#f8ce86';
  g = field(g, base, A, 'mist', 0, -25, 221);
  const { j, bar } = pen(g);
  j(A, 14, -76, 67, -93, -65, -42, -51, 34, -68, 88, -49, 65, -36, -76, 67);
  bar(-100, 64, 59, 8, M);
  g.on((d, t) => {
    const { j: j2, u } = pen(d);
    repeat(25, (i) => {
      let x = -78 + i * 6, y = -60 + 8 * cos(x * 0.046 + 2), Y = 65 - (x + 79) * 0.71, z = sin(t * 7 - i) * 7;
      j2(i % 4 ? A : R, 1.4, x, y, x + z, (Y + y) / 2, x, Y);
      u(x, (Y + y) / 2, 13, A, 0.09 + 0.08 * sin(t * 3 - i * 0.36));
    });
  });
}, { kenar: 0.45 });

// kesik boru
T('panflut', 'Pan Flüt', 'Bambu ağızlardan hava kıvrılır.', 'Ses Bahçesi', '#374332', '#ebc075', 0.5, (g) => {
  const base = '#374332', A = '#ebc075';
  g = field(g, base, A, 'leaf', 0, -25, 222);
  const { e, b, tube, bar } = pen(g);
  repeat(14, (i) => {
    let x = i * 16 - 106;
    tube(x, -31, 8, 56 + i * 4, A);
    e(x, -31, 6, 2, K);
    b(x - 8, -20, 16, 2, M);
  });
  bar(-119, -8, 232, 13, M);
  g.on((d, t) => {
    const { e: e2, u } = pen(d);
    repeat(14, (i) => {
      let x = i * 16 - 106, y = sin(t * 2 + i * 0.57);
      repeat(15, (k) => {
        let v = mod(k / 15 + t * 0.52);
        e2(x + v * 19 * sin(t * 2 + i + v * 4), -31 - 61 * v, 5 + 10 * v, 7 + 7 * v, W, 0, (1 - v) * 0.13 * (1 + y));
      });
      u(x, -34, 17, B, 0.22 + 0.21 * y, 41);
    });
  });
}, { kenar: 0.45 });

// ağır çekim
T('ziller', 'Ziller', 'İki bronz zil çarpıp esner.', 'Ses Bahçesi', '#463534', '#eca950', 0.5, (g) => {
  const base = '#463534', A = '#eca950';
  g = field(g, base, A, 'mist', 0, -25, 223);
  g.on((d, t) => {
    const { e, u, orb, rod } = pen(d);
    sides((s) => {
      let a = s * 0.15 * cos(3 * t), P = (v) => tasi(v, 0, s * (6 + 30 * (1 + sin(t * 3))), 1, s, a);
      rod(...P([0, 0, 0, 112]), M, 13);
      repeat(18, (i) => {
        let [x, y] = P([0, i]);
        e(x, y, 105 - i * 3.5, 5, kat(A, 0.56 + 0.36 * sin(i * 0.91 + t)), a);
      });
      orb(...P([0, 18]), 15, F);
      repeat(5, (i) => {
        let [x, y] = P([0, i * 3]);
        e(x, y, 97 - i * 14, 1, W, a, 0.32);
      });
    });
    u(0, 0, 72, A, 0.5, 21);
  });
}, { kenar: 0.45 });

// çapraz kadraj
T('keman', 'Keman', 'Yay köprünün üzerinde kayar.', 'Ses Bahçesi', '#402839', '#f59a43', 0.5, (g) => {
  const base = '#402839', A = '#f59a43';
  g = field(g, base, A, 'wood', 0, -25, 224);
  const { l, p, q, j, bar } = pen(g);
  q(metal(M, 0, 59), -9, -77, -41, -52, -30, -19, -58, 28, -48, 65, 0, 76, 48, 65, 58, 28, 30, -19, 41, -52, 9, -77);
  sides((s) => j(K, 4, s * 32, -9, s * 18, 12, s * 26, 29));
  bar(-10, -133, 20, 124, K);
  repeat(4, (i) => l(i * 4 - 6, -120, i * 4 - 6, 55, W));
  p(K, -9, 68, -14, 35, 14, 35, 9, 68);
  g.on((d, t) => {
    const { l: l2, u, rod } = pen(d);
    let x = 76 * sin(t * 1.8);
    rod(x - 130, -19 - 0.25 * x, x + 130, 46 - 0.25 * x, A, 6);
    l2(x - 130, -14 - 0.25 * x, x + 130, 51 - 0.25 * x, W, 2);
    u(0, 14, 31, A, 0.36);
  });
}, { kenar: 0.45 });

// eğik sıra
T('ksilofon', 'Ksilofon', 'Çubuklar renkli tuşları döver.', 'Ses Bahçesi', '#253243', '#f09e62', 0.5, (g) => {
  const base = '#253243', A = '#f09e62';
  g = field(g, base, A, 'desk', 0, -25, 225);
  g.on((d, t) => {
    const { o, u, orb, bar, rod } = pen(d);
    repeat(14, (i) => {
      let x = i * 20 - 130, y = sin(t * 4 - i * 0.8);
      bar(x - 9, -73 + i * 3 + y * 5, 18, 137 - i * 5, [A, R, B, G][i % 4]);
      sides((s) => o(x, s * (52 - i * 2) + 5 * y, 2, K));
    });
    sides((s) => {
      let x = 89 * sin(t * 1.4 + s), y = 8 - 49 * abs(sin(t * 4 + s));
      rod(s * 149, 118, x, y, M, 7);
      orb(x, y, 16, W);
      u(x, y, 24, F, 0.52);
    });
  });
}, { kenar: 0.45 });

// pirinç profil
T('trombon', 'Trombon', 'Sürgü uzayıp geri gelir.', 'Ses Bahçesi', '#202e38', '#ecbc73', 0.5, (g) => {
  const base = '#202e38', A = '#ecbc73';
  g = field(g, base, A, 'wall', 0, -25, 226);
  const { e, q, j } = pen(g);
  j(A, 9, 67, 5, 125, 4, 126, -34, 44, -34, -52, -34);
  q(metal(F, -67, 39), -39, -39, -90, -76, -90, 10, -39, -29);
  e(-90, -33, 11, 43, M);
  g.on((d, t) => {
    const { j: j2, u, rod } = pen(d);
    let x = -112 + 58 * sin(t * 1.8);
    j2(F, 8, 68, -8, x, -8, x - 22, 13, x, 33, 65, 33);
    sides((s) => rod(33 + s * 16, -34, 33 + s * 16, 34, A, 6));
    u(x, 8, 38, A, 0.34);
  });
}, { kenar: 0.45 });

// deri çember
T('tef', 'Tef', 'Sarsılan tefte küçük ziller döner.', 'Ses Bahçesi', '#582e31', '#ffbd77', 0.5, (g) => {
  const base = '#582e31', A = '#ffbd77';
  g = field(g, base, A, 'soft', 0, -25, 227);
  g.on((d, t) => {
    const { e, o, h, star } = pen(d);
    let x = 31 * sin(t * 3), y = 9 * cos(t * 4);
    o(x, y, 68, shade('#bd875a', -70, 140));
    h(x, y, 72, M, 11);
    h(x, y, 65, A, 3);
    repeat(14, (_, v, a) => {
      let [X, Y] = polar(x, y, 73, a + 0.2 * sin(t * 4));
      e(X, Y, 14, 8, S, a);
      e(X, Y, 14, 6 + 4 * sin(t * 9 + a), A, a + 0.5);
      o(X, Y, 3, K);
    });
    star(x, y, 29, M, t * 0.24, 8);
  });
}, { kenar: 0.45 });

// mimari ritim
T('org', 'Org', 'Dev boruların ağızlarından ses yayılır.', 'Ses Bahçesi', '#353346', '#fcd590', 0.5, (g) => {
  const base = '#353346', A = '#fcd590';
  g = field(g, base, A, 'wall', 0, -25, 228);
  const { tube, bar } = pen(g);
  repeat(29, (i) => {
    let y = -98 + 68 * cos(i * 0.23) ** 4;
    tube((i - 14) * 11, y, 5, 74 - y, S);
  });
  bar(-172, 59, 344, 18, M);
  g.on((d, t) => {
    const { l, b, u } = pen(d);
    repeat(29, (i) => {
      let x = (i - 14) * 11, y = 28 + 19 * sin(t * 2 - i * 0.51);
      b(x - 4, y, 8, 11, K);
      u(x, y, 13, A, 0.62, 38);
      l(x, y, x, y - 36, A, 2, 0.66);
    });
  });
}, { kenar: 0.45 });

// ceviz kaplama
T('metronom', 'Metronom', 'Ağırlıklı kol iki yana yatar.', 'Ses Bahçesi', '#4e3639', '#e3ac70', 0.5, (g) => {
  const base = '#4e3639', A = '#e3ac70';
  g = field(g, base, A, 'desk', 0, -25, 229);
  const { b, p, sh, bar } = pen(g);
  sh(0, 69, 84);
  p(metal(M, 0, 65), -18, -83, 18, -83, 66, 65, -66, 65);
  p(K, -11, -72, 11, -72, 26, 35, -26, 35);
  repeat(18, (i) => b(-8, -63 + i * 5, 16, 1, A));
  bar(-70, 56, 140, 12, M);
  g.on((d, t) => {
    const { p: p2, u, orb, rod } = pen(d);
    let a = sin(t * 2.8) * 0.71, P = (v) => tasi(v, 0, 39, 1, 1, a);
    rod(...P([0, 0, 0, -126]), S, 6);
    p2(metal(F, 42 * sin(a), 30), ...P([-15, -95, 15, -95, 15, -74, -15, -74]));
    orb(0, 39, 10, A);
    u(...P([0, -83]), 27, F, 0.36);
  });
}, { kenar: 0.45 });

// iç görünüş
T('yagmurcubugu', 'Yağmur Çubuğu', 'Taneler çapraz pimlerden dökülür.', 'Ses Bahçesi', '#2b4042', '#f0b26c', 0.5, (g) => {
  const base = '#2b4042', A = '#f0b26c';
  g = field(g, base, A, 'mist', 0, -25, 230);
  const { l, rod } = pen(g);
  sides((s) => rod(52 * s, -99, 52 * s, 99, M, 7));
  repeat(10, (i) => {
    let y = i * 17 - 82;
    l(-51, y, 51, y + 13, S, 2, 0.52);
  });
  g.on((d, t) => {
    const { o, bar } = pen(d);
    repeat(370, (i) => {
      let v = mod(t * 0.36 + h2(i, 3)), y = v * 180 - 90, x = sin(v * PI * 6 + i * 0.11) * (23 + h2(i, 5) * 24);
      o(x, y, 1 + i % 3, i % 3 ? A : W);
    });
    sides((s) => bar(-60, s * 92 - 6, 120, 12, M));
  });
}, { kenar: 0.45 });

// metal dil
T('kalimba', 'Kalimba', 'Çelik diller gövdeden yukarı esner.', 'Ses Bahçesi', '#3c2e34', '#8dd6d2', 0.5, (g) => {
  const base = '#3c2e34', A = '#8dd6d2';
  g = field(g, base, A, 'wood', 0, -25, 231);
  const { o, h, bar } = pen(g);
  bar(-118, -74, 236, 150, M);
  o(0, 37, 32, K);
  h(0, 37, 38, A, 2);
  bar(-123, -38, 246, 9, S);
  g.on((d, t) => {
    const { l, u, bar: bar2 } = pen(d);
    repeat(17, (i) => {
      let x = i * 13 - 104, y = 55 - 6 * abs(i - 8) + 14 * sin(t * 5 - i * 0.67);
      bar2(x - 5, -61, 10, 61 + y, i % 3 ? S : A);
      u(x, y, 13, A, 0.46);
      l(x - 3, -58, x - 3, y, W, 1, 0.54);
    });
  });
}, { kenar: 0.45 });

// pencereden içeri
T('cankulesi', 'Çan Kulesi', 'Ağır çan tokmağını sürükler.', 'Ses Bahçesi', '#35324b', '#fdbb72', 0.5, (g) => {
  const base = '#35324b', A = '#fdbb72';
  g = field(g, base, A, 'night', 0, -25, 232);
  const { bar } = pen(g);
  sides((s) => bar(s * 131 - 29, -132, 58, 254, tugla(base, 16, 8)));
  bar(-156, -82, 312, 14, M);
  g.on((d, t) => {
    const { p, orb, rod, star } = pen(d);
    let a = 0.52 * sin(2 * t), P = (v) => tasi(v, 0, -71, 1, 1, a), [x, y] = polar(0, -71, 132, a + 1.57 + 0.22 * cos(2 * t));
    rod(0, -71, x, y, M, 9);
    orb(x, y, 15, A);
    p(metal(A, 56 * sin(-a), 59), ...P([-11, 0, 11, 0, 31, 27, 40, 76, 64, 111, -64, 111, -40, 76, -31, 27]));
    for (let i of [30, 77, 85, 110]) rod(...P([-24 - i * 0.34, i, 24 + i * 0.34, i]), F, i == 110 ? 7 : 2);
    orb(0, -71, 8, M);
    star(...P([0, 51]), 13, M, a, 7);
  });
}, { kenar: 0.45 });

// radyal kesit
T('seskonisi', 'Ses Konisi', 'Hoparlörün diyaframı dışarı vurur.', 'Ses Bahçesi', '#292533', '#f97364', 0.5, (g) => {
  const base = '#292533', A = '#f97364';
  g = field(g, base, A, 'cloth', 0, -25, 233);
  const { o, h, orb } = pen(g);
  o(0, 0, 96, K);
  h(0, 0, 93, S, 3);
  repeat(8, (_, v, a) => orb(...polar(0, 0, 87, a), 4, S));
  g.on((d, t) => {
    const { h: h3, u, orb: orb2 } = pen(d);
    let z = sin(t * 5);
    repeat(24, (i) => h3(0, 0, 76 - i * (1.85 - 0.44 * z), kat(S, 0.29 + 0.16 * cos(i * 1.3 + z * 2)), 3));
    orb2(0, 0, 32 + 9 * z, base);
    u(0, 0, 53, A, 0.25 + 0.2 * z);
  });
}, { kenar: 0.45 });

// kumaş gövde
T('tulum', 'Tulum', 'Torba şişip püskülleri oynatır.', 'Ses Bahçesi', '#452845', '#ffc773', 0.5, (g) => {
  const base = '#452845', A = '#ffc773';
  g = field(g, base, A, 'cloth', 0, -25, 234);
  g.on((d, t) => {
    const { e, o, j, orb, rod } = pen(d);
    let r = 56 + 12 * sin(t * 2);
    e(-21, 12, 91, r, (x, y) => kat(R, 0.75 + 0.24 * cos(x * 0.25) + 0.19 * sin(y * 0.31)), 0.26);
    repeat(3, (i) => {
      let x = -76 + i * 24;
      rod(x, -9, x - 25, -99 + i * 11, M, 14);
      orb(x - 25, -99 + i * 11, 10, F);
    });
    rod(45, 10, 130, 51, M, 17);
    repeat(7, (i) => o(67 + i * 9, 21 + i * 4, 3, K));
    repeat(15, (i) => j(A, 2, 43, 38, 36 + i * 2, 63, 24 + i * 3 + 12 * sin(t * 3), 84));
  });
}, { kenar: 0.45 });

// krom yakın plan
T('mizika', 'Mızıka', 'Nefes delikler boyunca dolaşır.', 'Ses Bahçesi', '#253a52', '#a4e7ed', 0.5, (g) => {
  const base = '#253a52', A = '#a4e7ed';
  g = field(g, base, A, 'mist', 0, -25, 235);
  const { bar } = pen(g);
  bar(-141, -27, 282, 66, M);
  sides((s) => bar(-147, 29 * s - 15, 294, 30, S));
  g.on((d, t) => {
    const { b, u, orb } = pen(d);
    repeat(12, (i) => {
      let x = i * 22 - 121, y = sin(i * 0.58 - t * 3);
      b(x - 8, -11, 16, 22, K);
      b(x - 6, -8, 12, 9 + 8 * y, A);
      u(x, 0, 21, B, 0.34 + y * 0.3, 49);
    });
    sides((s) => orb(s * 126, -31, 5, K));
  });
}, { kenar: 0.45 });

// ses deneyi
T('yaylilevha', 'Yaylı Levha', 'Çelik testere yayla çalındıkça dalga gibi bükülür.', 'Ses Bahçesi', '#283048', '#f7bb73', 0.5, (g) => {
  const base = '#283048', A = '#f7bb73';
  g = field(g, base, A, 'soft', 0, -25, 236);
  g.on((d, t) => {
    const { p, u, rod } = pen(d);
    let Y = (v) => 41 * sin(v * 6.28 + t * 2);
    d.cok([...path(95, (v) => [v * 280 - 140, Y(v)]), ...path(95, (v) => [140 - v * 280, Y(1 - v) + 10 + 28 * v])], shade(S, -50, 91));
    repeat(46, (i) => {
      let v = i / 46, x = v * 280 - 140;
      p(S, x, Y(v), x + 6, Y(v + 0.02), x + 3, Y(v) - 6);
    });
    rod(-139, Y(0) + 21, -239, Y(0) + 21, M, 24);
    rod(0, Y(0.5) - 80, 0, Y(0.5) + 76, A, 6);
    u(0, Y(0.5), 21, A);
  });
}, { kenar: 0.45 });

// konsol perspektifi
T('sesmasasi', 'Ses Masası', 'Mikser sürgüleri kanallarda gezinir.', 'Ses Bahçesi', '#21314a', '#70e3c6', 0.5, (g) => {
  const base = '#21314a', A = '#70e3c6';
  g = field(g, base, A, 'shop', 0, -25, 237);
  const { b, j, orb, bar } = pen(g);
  repeat(15, (i) => {
    let x = i * 20 - 140;
    bar(x - 9, -83, 18, 166, base);
    orb(x, -67, 6, i % 3 ? B : R);
    b(x - 2, -48, 4, 108, K);
    repeat(16, (j2) => b(x + 4, j2 * 7 - 48, 4, 1, S));
  });
  g.on((d, t) => {
    const { b: b2, u, bar: bar2 } = pen(d);
    repeat(15, (i) => {
      let x = i * 20 - 140, y = 39 * sin(i * 0.83 + t * 2.1);
      bar2(x - 8, y - 9, 16, 18, W);
      b2(x - 8, y, 16, 2, R);
      u(x, y, 17, A, 0.33);
      repeat(7, (k) => b2(x - 5 + k, 68, 2, 9, k < 4 + 3 * sin(t * 3 + i) ? G : K));
    });
  });
}, { kenar: 0.45 });

// sarmal makro
T('vinilkesimi', 'Vinil Kesimi', 'Kesici uç plağa oluk açar.', 'Ses Bahçesi', '#262037', '#e3a275', 0.5, (g) => {
  const base = '#262037', A = '#e3a275';
  g = field(g, base, A, 'wood', 0, -25, 238);
  const { o } = pen(g);
  o(-22, 0, 99, K);
  o(-22, 0, 27, R);
  g.on((d, t) => {
    const { l, j, h, u, bar, rod } = pen(d);
    repeat(36, (i) => h(-22, 0, 29 + i * 1.85, S, 1, t, t + TAU, 0.25 + 0.16 * sin(i * 0.7 + t)));
    repeat(4, (_, v, a) => {
      l(...polar(-22, 0, 29, t + a), ...polar(-22, 0, 95, t + a), B, 12, 0.19);
    });
    let x = 37 + 24 * sin(0.5 * t);
    rod(148, -93, x, 8, S, 12);
    bar(x - 13, 0, 29, 19, M);
    j(A, 2, x, 11, x + 23, 29, x + 27 + 25 * sin(t * 3), 64);
    u(x, 12, 26, A, 0.58);
  });
}, { kenar: 0.45 });
