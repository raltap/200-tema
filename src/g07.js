import { T, kat, mix, h2, sin, cos, abs, floor, sqrt, PI, TAU, kis, tasi, doku, hsl } from './kit.js';
import { W, K, F, R, B, G, S, M, repeat, sides, mod, path, polar, metal, shade, pen, field } from './g-kit.js';

// optik tezgâh
T('prizma', 'Prizma', 'Beyaz ışın renklerine ayrılır.', 'Işık Deneyleri', '#19243e', '#8fddff', 0.5, (g) => {
  const base = '#19243e', A = '#8fddff';
  g = field(g, base, A, 'mist', 0, -25, 511);
  const { p } = pen(g);
  p(shade(base, -86, 149), -86, 61, 0, -86, 86, 61);
  g.yol([-86, 61, 0, -86, 86, 61, -86, 61], A, 2);
  g.on((d, t) => {
    const { l, u } = pen(d);
    let y = 27 * sin(t);
    l(-270, y - 58, -50 + y * 0.58, y, W, 5);
    u(-50 + y * 0.58, y, 28, A);
    repeat(28, (i) => {
      let c = hsl(267 - i * 10, 0.83, 0.64);
      d.yol([-50 + y * 0.58, y, 53 + y * 0.58, y + 7, 265, y * 2 + i * 4 - 37], c, 2, 0.6);
      u(123, y + i * 2 - 4, 38, c, 0.07, 9);
    });
  });
}, { kenar: 0.45 });

// iğne deliği
T('karanlikkutu', 'Karanlık Kutu', 'Ters görüntü duvara düşer.', 'Işık Deneyleri', '#452f3a', '#f3bc79', 0.5, (g) => {
  const base = '#452f3a', A = '#f3bc79';
  g = field(g, base, A, 'wood', 0, -25, 512);
  const { b, bar } = pen(g);
  bar(-9, -97, 162, 183, K);
  bar(120, -88, 13, 167, M);
  b(-12, -89, 8, 86, S);
  b(-12, 4, 8, 77, S);
  g.on((d, t) => {
    const { l, u, star } = pen(d);
    let Y = 38 * sin(t);
    sides((s) => {
      let x = -8 - 118 * s;
      star(x, Y * s, 31, F, t + (s < 0 ? PI : 0));
      repeat(5, (_, v, a) => l(...polar(x, Y * s, 31, t + a + (s < 0 ? PI : 0)), -8, 0, A, 1, 0.44));
      u(x, Y * s, 38, A, 0.42);
    });
    u(-8, 0, 16, F, 0.53);
  });
}, { kenar: 0.45 });

// bıçak geometrisi
T('iris', 'İris', 'Metal yapraklar açıklığı kısar.', 'Işık Deneyleri', '#2e3649', '#a8d9ef', 0.5, (g) => {
  const base = '#2e3649', A = '#a8d9ef';
  g = field(g, base, A, 'cloth', 0, -25, 513);
  const { o } = pen(g);
  o(0, 0, 91, K);
  g.on((d, t) => {
    const { l, o: o2, p, h, u } = pen(d);
    let r = 36 + 23 * sin(t * 1.5);
    o2(0, 0, r + 2, A);
    repeat(12, (_, v, a) => {
      let z = a + t * 0.37;
      p(shade(kat(S, 0.45 + v * 0.5), -78, 161), ...polar(0, 0, r, z), ...polar(0, 0, 91, z + 0.54), ...polar(0, 0, 91, z + 1.22), ...polar(0, 0, r, z + 0.524));
      l(...polar(0, 0, r, z), ...polar(0, 0, 91, z + 0.54), K, 2);
    });
    h(0, 0, 92, M, 6);
    u(0, 0, r, A, 0.55);
  });
}, { kenar: 0.45 });

// üst üste cam
T('kutupfiltresi', 'Kutup Filtresi', 'Dönen filtre ışığı perdeler.', 'Işık Deneyleri', '#203245', '#a4cfff', 0.5, (g) => {
  const base = '#203245', A = '#a4cfff';
  g = field(g, base, A, 'mist', 0, -25, 514);
  g.on((d, t) => {
    const { l, o, h, u } = pen(d);
    sides((s) => {
      let x = 42 * s, a = s > 0 ? t * 0.87 : 0;
      o(x, 0, 81, base, 0.52);
      h(x, 0, 82, S, 4);
      repeat(36, (i) => {
        let y = (i - 18) * 4.4, w = sqrt(81 ** 2 - y * y);
        l(...tasi([-w, y, w, y], x, 0, 1, 1, a), A, 2, 0.48);
      });
    });
    u(0, 0, 49, A, 0.55 * cos(t * 0.87) ** 2);
  });
}, { kenar: 0.45 });

// kamera kusuru
T('merceklekesi', 'Mercek Lekesi', 'Mercek yansımaları çapraz yürür.', 'Işık Deneyleri', '#1c1939', '#ff9565', 0.5, (g) => {
  const base = '#1c1939', A = '#ff9565';
  g = field(g, base, A, 'space', 0, -25, 515);
  g.on((d, t) => {
    const { h, u } = pen(d);
    let x = 123 * sin(t * 0.61), y = -44 * cos(t * 0.61);
    u(x, y, 55, A, 0.92);
    u(x, y, 255, B, 0.37, 3);
    repeat(14, (i) => {
      let v = (i - 6) / 5, X = x * v, Y = y * v, r = 4 + 47 * h2(i, 6), c = i % 2 ? A : B;
      d.cok(path(7, (z) => polar(X, Y, r, z * TAU + t * 0.17)), c, 0.13);
      h(X, Y, r, c, 1, 0, TAU, 0.3);
      u(X, Y, r, c, 0.11);
    });
  });
}, { kenar: 0.45 });

// negatif
T('seritfilm', 'Şerit Film', 'Kareler kapıdan kesik kesik akar.', 'Işık Deneyleri', '#493237', '#ffc986', 0.5, (g) => {
  const base = '#493237', A = '#ffc986';
  g = field(g, base, A, 'wall', 0, -25, 516);
  const { b } = pen(g);
  b(-95, -111, 190, 224, K);
  g.on((d, t) => {
    const { o, b: b2, p } = pen(d);
    repeat(5, (i) => {
      let y = mod(108 * i + 108 * floor(t * 2.27) + 108 * kis(mod(t * 2.27) * 3), 540) - 265;
      b2(-73, y, 146, 99, shade(A, y, 89));
      o(40, y + 27, 15, W);
      repeat(5, (k) => {
        let x = mod(t * 27 + k * 31, 145) - 73;
        p(base, x - 19, y + 98, x, y + 43 + k * 7, x + 17, y + 98);
      });
    });
    sides((s) => repeat(20, (i) => b2(84 * s - 4, mod(i * 13 + 108 * floor(t * 2.27) + 108 * kis(mod(t * 2.27) * 3), 260) - 130, 8, 8, A)));
  });
}, { kenar: 0.45 });

// güneş saati
T('golgelikadran', 'Gölgeli Kadran', 'Güneş saatinin gölgesi taş çizgileri tarar.', 'Işık Deneyleri', '#62473e', '#f3c57d', 0.5, (g) => {
  const base = '#62473e', A = '#f3c57d';
  g = field(g, base, A, 'cloth', 0, -25, 517);
  const { l, e } = pen(g);
  e(0, 0, 126, 85, doku(M));
  repeat(29, (_, v, a) => l(...polar(0, 0, 85, a, 61), ...polar(0, 0, 119, a, 80), A, 2));
  g.on((d, t) => {
    const { p, u } = pen(d);
    let a = t * 0.63;
    d.cok([0, 16, -11, -4, ...polar(0, 0, 117, a, 76)], K, 0.83);
    p(metal(A, 0, 25), -36, 19, 28, 0, 7, -58);
    u(...polar(0, 0, 98, a + PI, 67), 84, F, 0.42);
  });
}, { kenar: 0.45 });

// ışın çizimi
T('kavisliayna', 'Kavisli Ayna', 'Yansıyan demet odakta toplanır.', 'Işık Deneyleri', '#1b2645', '#78cee6', 0.5, (g) => {
  const base = '#1b2645', A = '#78cee6';
  g = field(g, base, A, 'soft', 0, -25, 518);
  const { h } = pen(g);
  h(0, 0, 149, S, 9, -0.71, 0.71);
  g.on((d, t) => {
    const { l, u } = pen(d);
    let x = 25 + 33 * sin(t * 1.4);
    repeat(19, (i) => {
      let y = i * 9 - 81, X = sqrt(149 ** 2 - y * y);
      l(-265, y, X, y, A, 1, 0.38);
      l(X, y, x, 0, F, 2, 0.73);
      l(x, 0, -207, -y * (x + 207) / (X - x), A, 1, 0.44);
    });
    u(x, 0, 28, F, 0.84);
  });
}, { kenar: 0.45 });

// ince film
T('sabunzari', 'Sabun Zarı', 'Renk şeritleri baloncukta süzülür.', 'Işık Deneyleri', '#1b2841', '#f4c6ea', 0.5, (g) => {
  const base = '#1b2841', A = '#f4c6ea';
  g = field(g, base, A, 'deep', 0, -25, 519);
  g.on((d, t) => {
    const { h, u } = pen(d);
    let r = 82 + 5 * sin(t), x = 21 * sin(t * 0.76);
    d.kur(x, -5, r, (a, v, k, z) => mix(base, hsl(190 + 119 * sin(v * 11 + a * 2 + t * 2 + 2 * sin(a * 3 - t)), 0.7, 0.68), kis(0.16 + 0.81 * (1 - z) + 0.38 * k ** 8)));
    h(x, -5, r, A, 2);
    h(x, -5, r - 9, W, 4, 3.76, 4.39);
    u(x - 45, -65, 27, A, 0.46);
  });
}, { kenar: 0.45 });

// çizgili baskı
T('hare', 'Hare', 'İki tarak optik dalga üretir.', 'Işık Deneyleri', '#252941', '#d7a991', 0.5, (g) => {
  const base = '#252941', A = '#d7a991';
  g = field(g, base, A, 'cloth', 0, -25, 520);
  const { l } = pen(g);
  repeat(144, (i) => l(i * 4 - 290, -121, i * 4 - 275, 121, A, 1, 0.74));
  g.on((d, t) => {
    const { l: l2, h } = pen(d);
    let a = sin(t * 0.67) * 0.24;
    repeat(151, (i) => l2(...tasi([i * 4 - 300, -145, i * 4 - 300, 145], 0, 0, 1, 1, a), W, 2, 0.66));
    h(0, 0, 85, B, 2);
  });
}, { kenar: 0.45 });

// sahne arkası
T('projektor', 'Projektör', 'Yarıklar sis içinde desen gezdirir.', 'Işık Deneyleri', '#2d2948', '#f7c2a0', 0.5, (g) => {
  const base = '#2d2948', A = '#f7c2a0';
  g = field(g, base, A, 'mist', 0, -25, 521);
  const { rod } = pen(g);
  rod(-107, -125, -107, -64, K, 12);
  g.on((d, t) => {
    const { e, p, u, orb } = pen(d);
    let a = 0.29 + 0.26 * sin(t * 1.24), P = (v) => tasi(v, -107, -64, 1, 1, a);
    repeat(14, (i) => {
      let Y = i * 14 - 91;
      d.cok(P([28, -4, 395, Y, 395, Y + 8, 28, 6]), i % 2 ? A : B, 0.24);
      e(...P([250, Y * 0.61]), 19, 5, i % 2 ? A : B, a, 0.68);
    });
    p(metal(base, -119, 38), ...P([-61, -23, 10, -23, 42, -32, 42, 32, 10, 21, -61, 21]));
    orb(-107, -64, 12, S);
    e(...P([42, 0]), 6, 29, W, a);
    u(...P([43, 0]), 44, W, 0.7);
  });
}, { kenar: 0.45 });

// cam lif
T('isikipligi', 'Işık İpliği', 'Işık, bükülen cam liflerin ucuna doğru koşar.', 'Işık Deneyleri', '#1e233b', '#7fe6ef', 0.5, (g) => {
  const base = '#1e233b', A = '#7fe6ef';
  g = field(g, base, A, 'space', 0, -25, 522);
  g.on((d, t) => {
    const { l, o, u } = pen(d);
    repeat(88, (i) => {
      let x = h2(i, 8) * 258 - 72, y = h2(i, 3) * 194 - 103;
      let P = (v2) => [-265 + (x + 265) * v2, -14 + 31 * sin(6 * v2) + v2 * v2 * y];
      d.yol(path(26, P), i % 3 ? B : A, 1, 0.28);
      let v = mod(t * 0.41 + h2(i, 6));
      l(...P(v), ...P(v - 0.038), W, 2, 0.86);
      o(...P(1), 2, A);
      if (i % 5 === 0) u(...P(v), 13, A, 0.4);
    });
  });
}, { kenar: 0.45 });

// faset
T('aynakuresi', 'Ayna Küresi', 'Dönen kürenin küçük aynaları duvara ışık benekleri düşürür.', 'Işık Deneyleri', '#362649', '#e3b5f3', 0.5, (g) => {
  const base = '#362649', A = '#e3b5f3';
  g = field(g, base, A, 'wall', 0, -25, 523);
  const { rod } = pen(g);
  rod(0, -120, 0, -68, S, 4);
  g.on((d, t) => {
    const { b, u } = pen(d);
    repeat(102, (i) => {
      let z = t * 0.76 + i, x = 189 * sin(z), y = h2(i, 5) * 220 - 110;
      b(x, y, 8, 5, i % 3 ? A : B, 0.35);
      if (i % 5 == 0) u(x, y, 14, A, 0.31);
    });
    d.kur(0, -7, 68, (a, v, k) => {
      let x = (a + t * 0.76) * 10, y = v * 10;
      return mod(x) < 0.11 || mod(y) < 0.1 ? K : kat(A, 0.26 + 0.87 * h2(floor(x), floor(y)) * (0.59 + k));
    });
    u(-35, -45, 28, W, 0.41);
  });
}, { kenar: 0.45 });

// deri perde
T('golgekuklasi', 'Gölge Kuklası', 'İpli kuş gagasını açar.', 'Işık Deneyleri', '#9a6042', '#ffe099', 0.5, (g) => {
  const base = '#9a6042', A = '#ffe099';
  g = field(g, base, A, 'cloth', 0, -25, 524);
  g.on((d, t) => {
    const { l, e, o, p, j, rod, leaf } = pen(d);
    let y = 16 * sin(t), a = 0.73 * sin(3 * t);
    rod(-10, 8, -83, 123, K, 4);
    e(-21, 2, 59, 35, K);
    j(K, 18, 17, 4, 37, -33, 64, y - 32);
    o(66, y - 32, 23, K);
    o(73, y - 38, 6, F);
    p(K, 82, y - 41, 131, y - 28, 84, y - 29);
    p(K, 83, y - 32, 125, y - 21 + 12 * a, 80, y - 20);
    leaf(-69, 1, 61, 3.34, K);
    p(base, ...tasi([-4, 0, -59, -22, -77, 20, -16, 12], -17, 0, 1, 1, a));
    l(-52, -121, -46, -11 + 26 * a, K, 2);
  });
}, { kenar: 0.45 });

// viraj çizimi
T('uzunpoz', 'Uzun Poz', 'Işık izleri dönemeçleri dolaşır.', 'Işık Deneyleri', '#212842', '#fc925e', 0.5, (g) => {
  const base = '#212842', A = '#fc925e';
  g = field(g, base, A, 'town', 0, -25, 525);
  g.on((d, t) => {
    const { l, u } = pen(d);
    let P = (v) => [v * 540 - 270, 37 + 46 * cos(v * TAU * 1.66)];
    d.yol(path(120, P), K, 42);
    sides((s) => repeat(9, (i) => {
      let v = mod(i * 0.113 + s * t * 0.15);
      repeat(12, (k) => {
        let [x2, y2] = P(v - k * s * 3e-3);
        l(x2, y2 + s * 9, x2 + 2, y2 + s * 9, s < 0 ? R : F, 3, 1 - k / 12);
      });
      let [x, y] = P(v);
      u(x, y + 9 * s, 18, s > 0 ? F : R, 0.5);
    }));
  });
}, { kenar: 0.45 });

// kırılma kesiti
T('sumercegi', 'Su Merceği', 'Dalgalı yüzey ışığı tabanda büker.', 'Işık Deneyleri', '#1a4155', '#7ae1df', 0.5, (g) => {
  const base = '#1a4155', A = '#7ae1df';
  g = field(g, base, A, 'deep', 0, -25, 526);
  g.on((d, t) => {
    const { l, e, u } = pen(d);
    let Y = (x) => -41 + 9 * sin(x * 0.063 + t * 2);
    d.cok([-270, -130, 270, -130, ...path(120, (v) => [270 - v * 540, Y(270 - v * 540)])], B, 0.51);
    repeat(75, (i) => {
      let x = i * 7 - 261, y = Y(x), X = x + 28 * cos(x * 0.063 + t * 2);
      l(x - 42, -117, x, y, A, 1, 0.41);
      l(x, y, X, 66, W, 2, 0.32);
      e(X, 66, 8, 2, A);
    });
    u(20, 66, 123, A, 0.25, 11);
  });
}, { kenar: 0.45 });

// zaman dilimleri
T('yariktarama', 'Yarık Tarama', 'Dönen şeklin izi satırlara bükülür.', 'Işık Deneyleri', '#34224b', '#7bc5db', 0.5, (g) => {
  const base = '#34224b', A = '#7bc5db';
  g = field(g, base, A, 'cloth', 0, -25, 527);
  g.on((d, t) => {
    const { l, b, u, orb, bar } = pen(d);
    sides((s) => bar(s * 139 - 3, -93, 6, 185, M));
    repeat(170, (i) => {
      let z = t * 1.41 - i * 0.028, y2 = i - 85, x = 74 * sin(z);
      let w = 19 + 34 * abs(cos(2 * z));
      b(x - w, y2, 2 * w, 1, metal(i % 21 < 3 ? W : A, x, w));
      b(x + w, y2, 7, 1, R);
    });
    let y = 82 * sin(t * 1.4);
    l(-134, y, 134, y, W, 1);
    u(0, y, 138, B, 0.6, 5);
    sides((s) => orb(s * 139, y, 6, F));
  });
}, { kenar: 0.45 });

// bölümlü disk
T('renkcarki', 'Renk Çarkı', 'Renkli kanatlar tek renge karışır.', 'Işık Deneyleri', '#3c3445', '#fbc172', 0.5, (g) => {
  const base = '#3c3445', A = '#fbc172';
  g = field(g, base, A, 'wood', 0, -25, 528);
  g.on((d, t) => {
    const { p, h, orb } = pen(d);
    let z = sin(t * 0.78), v = 0.72 + 0.28 * z;
    repeat(33, (i) => {
      let a = TAU * i / 33 + t * 2.83 + 1.2 * cos(t * 0.78);
      p(mix(hsl(i * 11, 0.69, 0.6), W, 0.39 + 0.38 * z), 0, 0, ...polar(0, 0, 84, a), ...polar(0, 0, 84, a + 0.197));
    });
    h(0, 0, 85, F, 3);
    orb(0, 0, 13, S);
  });
}, { kenar: 0.45 });

// panjur
T('dusengolge', 'Düşen Gölge', 'Jaluzi dönerek ışık aralıklarını açar.', 'Işık Deneyleri', '#44394b', '#ffc784', 0.5, (g) => {
  const base = '#44394b', A = '#ffc784';
  g = field(g, base, A, 'wall', 0, -25, 529);
  const { b, bar } = pen(g);
  bar(-166, -107, 332, 130, M);
  b(-153, -99, 306, 115, A);
  g.on((d, t) => {
    const { l, b: b2, u, orb, bar: bar2 } = pen(d);
    let w = 9 + 7 * cos(t * 1.24);
    repeat(7, (i) => {
      let y = i * 17 - 102;
      bar2(-155, y, 310, w, base);
      b2(-155, y + w, 310, 2, W, 0.46);
      let Y = 18 + i * 15;
      d.cok([-152, Y, 153, Y, 175, Y + 16 - w * 0.91, -144, Y + 16 - w * 0.91], A, 0.45);
    });
    sides((s) => l(s * 117, -110, s * 117, 16, M, 3));
    u(0, 16, 113, A, 0.29, 84);
    l(141, -105, 141, 48, M, 2);
    orb(141, 48, 7, F);
  });
}, { kenar: 0.45 });

// stroboskop
T('coklupoz', 'Çoklu Poz', 'Sıçrayan yayın evreleri yan yana donar.', 'Işık Deneyleri', '#282647', '#77dedb', 0.5, (g) => {
  const base = '#282647', A = '#77dedb';
  g = field(g, base, A, 'soft', 0, -25, 530);
  g.on((d, t) => {
    const { u, sh } = pen(d);
    repeat(11, (i) => {
      let x = i * 31 - 155, z = abs(sin(t * 2 - i * 0.43)), y = 39 - 108 * z;
      sh(x, 61, 16);
      d.yol(path(100, (v) => [x + 14 * cos(v * 47), y + v * (21 + 36 * z)]), i == 6 ? W : A, 2, 0.32 + 0.68 * sin(i * 0.314));
      u(x, y, 26, A, 0.27);
    });
  });
}, { kenar: 0.45 });
