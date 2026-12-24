import { T, h2, sin, cos, min, max, floor, atan2, exp, tasi, tahta } from './kit.js';
import { W, K, F, R, B, G, S, M, repeat, sides, mod, path, polar, metal, shade, pen, field } from './g-kit.js';

// pist yanı
T('ruzgartulumu', 'Rüzgâr Tulumu', 'Pist kenarındaki çizgili tulum rüzgârda şişip kıvrılır.', 'Yol İşaretleri', '#283a54', '#f1b26b', 0.5, (g) => {
  const base = '#283a54', A = '#f1b26b';
  g = field(g, base, A, 'sky', 0, -25, 584);
  const { b, bar, rod } = pen(g);
  rod(-93, 74, -93, -65, S, 5);
  bar(-270, 37, 540, 21, base);
  repeat(39, (i) => b(i * 14 - 265, 37, 3, 1, A));
  g.on((d, t) => {
    const { e, p } = pen(d);
    let Y = (v) => -44 + v * (28 + 29 * sin(t * 2 - v * 6));
    repeat(10, (i) => {
      let v = i / 10;
      p(shade(i % 2 ? W : R, Y(v) - 20, 38), ...path(12, (z) => {
        let V = v + z / 10;
        return [-85 + V * 213, Y(V) - 25 + 14 * V];
      }), ...path(12, (z) => {
        let V = v + (1 - z) / 10;
        return [-85 + V * 213, Y(V) + 25 - 14 * V];
      }));
    });
    e(-86, -44, 11, 25, M);
  });
}, { kenar: 0.45 });

// dalga hizası
T('seyirsamandirasi', 'Seyir Şamandırası', 'Kafesli şamandıra yana yatar.', 'Yol İşaretleri', '#25364e', '#ff8449', 0.5, (g) => {
  const base = '#25364e', A = '#ff8449';
  g = field(g, base, A, 'sea', 0, -25, 585);
  g.on((d, t) => {
    const { l, p, u, orb, rod, wave } = pen(d);
    let a = 0.25 * sin(t * 1.8), y = 15 + 8 * cos(t), P = (v) => tasi(v, 0, y, 1, 1, a);
    p(shade(R, -19, 48), ...P([-43, -8, 43, -8, 32, 19, -32, 19]));
    sides((s) => rod(...P([23 * s, -7, 9 * s, -74]), R, 6));
    repeat(6, (i) => l(...P([-18, -9 - i * 11, 18, -9 - i * 11]), W, 2));
    orb(...P([0, -78]), 9, A);
    u(...P([0, -78]), 33, A, 0.82);
    wave(y + 8, 7, t, base);
    wave(y + 22, 8, t + 1, B, 0.41);
  });
}, { kenar: 0.45 });

// ray planı
T('makas', 'Makas', 'Ray dili vagonu yeni kola yollar.', 'Yol İşaretleri', '#423938', '#f1b55a', 0.5, (g) => {
  const base = '#423938', A = '#f1b55a';
  g = field(g, base, A, 'cloth', 0, -25, 586);
  const { bar, rod } = pen(g);
  sides((s) => repeat(24, (i) => {
    let x = i * 24 - 278, y = s * max(0, x + 44) * 0.38;
    bar(x, y - 33, 9, 66, M);
    sides((k) => rod(x, y + k * 19, x + 26, s * max(0, x + 70) * 0.38 + k * 19, S, 3));
  }));
  g.on((d, t) => {
    const { l, p, rod: rod2 } = pen(d);
    let z = mod(t * 0.24, 2), s = z < 1 ? 1 : -1, x = mod(z) * 917 - 303;
    rod2(-92, 0, -4, 18 * s, A, 6);
    repeat(5, (i) => {
      let X = x - 78 * i, Y = s * max(0, X + 44) * 0.38, P = (v) => tasi(v, X, Y, 1, 1, X > -44 ? 0.36 * s : 0);
      p(shade(i ? R : A, Y - 21, 42), ...P([-36, -22, 36, -22, 36, 22, -36, 22]));
      l(...P([-24, 0, 24, 0]), base, 21);
    });
  });
}, { kenar: 0.45 });

// diş kesiti
T('asmakilit', 'Asma Kilit', 'Anahtar pimleri sıraya getirir.', 'Yol İşaretleri', '#443134', '#e6bd7c', 0.5, (g) => {
  const base = '#443134', A = '#e6bd7c';
  g = field(g, base, A, 'wood', 0, -25, 587);
  const { j, bar } = pen(g);
  j(S, 16, -66, -18, -66, -55, -34, -87, 0, -90, 41, -72, 44, -30);
  bar(-94, -50, 211, 129, M);
  bar(-96, 13, 190, 50, K);
  g.on((d, t) => {
    const { p, h, tube } = pen(d);
    let x = -92 + 27 * sin(t * 1.6);
    repeat(6, (i) => {
      let X = i * 31 - 76, y = 5 + 12 * sin(x * 0.12 + i);
      tube(X, -38, 9, 44 + y, S);
      d.yol(path(46, (v) => [X + 7 * sin(v * 51), -44 + v * 32]), W, 2);
    });
    p(metal(A, x + 100, 148), x - 15, 22, x + 143, 22, x + 174, 42, x + 157, 51, x - 11, 51);
    repeat(6, (i) => p(A, x + 22 * i, 23, x + 12 + 22 * i, 7 + i % 3 * 4, x + 26 + 22 * i, 23));
    h(x - 34, 37, 27, A, 9);
  });
}, { kenar: 0.45 });

// gece yaklaşması
T('havaalani', 'Havaalanı', 'Pist ışıkları uçağın altından geçer.', 'Yol İşaretleri', '#192942', '#ffaa78', 0.5, (g) => {
  const base = '#192942', A = '#ffaa78';
  g = field(g, base, A, 'night', 0, -25, 588);
  const { p } = pen(g);
  p(base, -28, -4, 28, -4, 187, 126, -187, 126);
  g.on((d, t) => {
    const { o, b, u } = pen(d);
    repeat(21, (i) => {
      let v = mod(i / 21 + t * 0.17), y = 116 * v * v, w = 23 + 158 * v * v;
      sides((s) => {
        o(s * w, y, 1 + 3 * v, A);
        u(s * w, y, 13, F, 0.48);
      });
      b(-3 * v, y, 6 * v + 1, 11 * v * v, W);
    });
    u(0, -4, 89, A, 0.28, 8);
  });
}, { kenar: 0.45 });

// yüzme kulvarı
T('dubahatti', 'Duba Hattı', 'Boncuklar dalgalarla yukarı kalkar.', 'Yol İşaretleri', '#1c455a', '#e88549', 0.5, (g) => {
  const base = '#1c455a', A = '#e88549';
  g = field(g, base, A, 'deep', 0, -25, 589);
  g.on((d, t) => {
    const { e, b } = pen(d);
    repeat(5, (i) => {
      let y = 42 * i - 83;
      repeat(47, (k) => {
        let x = k * 12 - 270, Y = y + 11 * sin(t * 2 + i + x * 0.059);
        e(x, Y, 7, 10, k % 9 < 5 ? A : W, 0.45 * cos(t + x * 0.059));
        e(x, Y + 13, 8, 3, K, 0, 0.32);
      });
    });
    repeat(94, (i) => b(mod(i * 61 + t * 36, 520) - 260, 207 * h2(i, 3) - 104, 22, 1, B, 0.65));
  });
}, { kenar: 0.45 });

// solucan gözü
T('telsizdiregi', 'Telsiz Direği', 'Bakım sepeti kafeste tırmanır.', 'Yol İşaretleri', '#343549', '#f69b68', 0.5, (g) => {
  const base = '#343549', A = '#f69b68';
  g = field(g, base, A, 'town', 0, -25, 590);
  const { l, rod } = pen(g);
  repeat(9, (i) => {
    let Y = (v2) => -116 + v2 * v2 * 250, X = (v2) => 13 + 111 * v2 * v2, v = i / 9, V = v + 1 / 9;
    sides((s) => {
      rod(s * X(v), Y(v), s * X(V), Y(V), S, 4);
      l(s * X(v), Y(v), -s * X(V), Y(V), S, 2);
    });
  });
  g.on((d, t) => {
    const { u, bar, rod: rod2 } = pen(d);
    let y = -13 + 73 * sin(t * 0.79);
    rod2(0, -120, 0, y, K, 5);
    bar(-36, y, 72, 21, A);
    repeat(6, (i) => rod2(i * 14 - 35, y, i * 14 - 35, y - 24, S, 2));
    rod2(-35, y - 23, 35, y - 23, S, 3);
    u(0, y, 41, A, 0.49);
  });
}, { kenar: 0.45 });

// kanal ağzı
T('acilirkopru', 'Açılır Köprü', 'Köprü iki kanadını kaldırır.', 'Yol İşaretleri', '#2a3645', '#f9ad78', 0.5, (g) => {
  const base = '#2a3645', A = '#f9ad78';
  g = field(g, base, A, 'sea', 0, -25, 591);
  const { bar } = pen(g);
  sides((s) => {
    bar(128 * s - 22, -29, 44, 81, base);
    bar(s < 0 ? -270 : 121, -18, 149, 14, M);
  });
  g.on((d, t) => {
    const { l, u, orb, rod, wave } = pen(d);
    sides((s) => {
      let a = s * (0.51 + 0.45 * sin(t * 0.87)), P = (v) => tasi(v, s * 123, -14, -s, 1, a);
      rod(...P([0, 0, 122, 0]), S, 9);
      l(...P([0, -14, 122, -14]), K, 2);
      repeat(10, (i) => l(...P([i * 13, 0, i * 13, -15]), K, 2));
      u(...P([121, 0]), 19, A, 0.8);
      orb(123 * s, -14, 11, M);
    });
    wave(34, 4, t, base);
  });
}, { kenar: 0.45 });

// çatı detayı
T('ruzgargulu', 'Rüzgâr Gülü', 'Ok yön değiştirirken bulutlar koşar.', 'Yol İşaretleri', '#492e40', '#e6b66b', 0.5, (g) => {
  const base = '#492e40', A = '#e6b66b';
  g = field(g, base, A, 'town', 0, -25, 592);
  const { p, rod } = pen(g);
  p(tahta(base, 11), -218, 126, 0, 25, 218, 126);
  rod(0, 46, 0, -81, M, 6);
  g.on((d, t) => {
    const { l, p: p2, orb } = pen(d);
    let a = t * 1.41, P = (v) => tasi(v, 0, -29, cos(a), 1, 0.16);
    p2(shade(A, -64, 68), ...P([-127, -29, -77, -11, -77, -3, 69, -3, 69, -19, 126, 0, 69, 19, 69, 3, -77, 3, -77, 11, -127, 29, -108, 0]));
    orb(0, -29, 11, F);
    repeat(57, (i) => l(mod(i * 41 + t * 53, 536) - 268, h2(i, 9) * 100 - 107, mod(i * 41 + t * 53, 536) - 233, h2(i, 9) * 100 - 107, S, 1, 0.33));
  });
}, { kenar: 0.45 });

// ıslak asfalt
T('sinyallambasi', 'Sinyal Lambası', 'Fren ışıkları kavşakta birikir.', 'Yol İşaretleri', '#24283b', '#f66453', 0.5, (g) => {
  const base = '#24283b', A = '#f66453';
  g = field(g, base, A, 'road', 0, -25, 593);
  const { tube, bar } = pen(g);
  tube(-38, 8, 6, 83, M);
  bar(-68, -91, 60, 126, K);
  g.on((d, t) => {
    const { o, b, u, orb, bar: bar2, rain } = pen(d);
    repeat(3, (i) => {
      let c = [R, F, G][i], y = i * 39 - 63, v = floor(t * 0.61) % 3 == i;
      orb(-38, y, 16, v ? c : base);
      if (v) {
        u(-38, y, 52, c, 0.76);
        u(-36, 67, 38, c, 0.45, 32);
      }
    });
    repeat(7, (i) => {
      let x = mod(floor(t * 0.61 / 3) * 161 + max(0, mod(t * 0.61, 3) - 2) * 161 + 83 * i, 581) - 290;
      bar2(x, 35, 66, 25, base);
      b(x + 8, 27, 45, 12, K);
      sides((s) => {
        o(x + 32 + s * 20, 59, 8, K);
        u(x + 61, 48, 18, R, 0.8);
      });
    });
    rain(t, B, 133);
  });
}, { kenar: 0.45 });

// yol makrosu
T('seritcizgisi', 'Şerit Çizgisi', 'Boya memesi kesik çizgi bırakır.', 'Yol İşaretleri', '#343948', '#ffc14c', 0.5, (g) => {
  const base = '#343948', A = '#ffc14c';
  g = field(g, base, A, 'cloth', 0, -25, 594);
  g.on((d, t) => {
    const { o, b, p, u, bar, rod } = pen(d);
    repeat(6, (i) => {
      let y = mod(i * 67 + t * 42, 402) - 176;
      if (y > -46) b(-17, max(0, y), 34, min(46, y + 46), A);
    });
    rod(0, -115, 0, -54, M, 23);
    p(S, -18, -56, 18, -56, 28, -19, -28, -19);
    repeat(140, (i) => {
      let v = mod(h2(i, 4) + t * 2);
      o((h2(i, 8) - 0.5) * (16 + 24 * v), -18 + 34 * v, 2, A, 0.6);
    });
    u(0, 0, 28, A, 0.46);
    sides((s) => {
      rod(s * 14, -75, s * 72, -34, M, 12);
      bar(s * 71 - 18, -63, 36, 79, K);
      repeat(9, (i) => b(71 * s - 16, -64 + mod(i * 9 + t * 42, 78), 32, 3, S, 0.68));
    });
  });
}, { kenar: 0.45 });

// terminal
T('bavul', 'Bavul', 'Valizler oval bantta dolaşır.', 'Yol İşaretleri', '#3e414c', '#db8055', 0.5, (g) => {
  const base = '#3e414c', A = '#db8055';
  g = field(g, base, A, 'desk', 0, -25, 595);
  const { e } = pen(g);
  e(0, 0, 178, 76, K);
  e(0, 0, 113, 39, S);
  g.on((d, t) => {
    const { l, p } = pen(d);
    repeat(13, (i, v, z) => {
      let a = z + t * 0.53, [x, y] = polar(0, 0, 147, a, 53), P = (v2) => tasi(v2, x, y, 1, 1, a + 1.57);
      p(shade([A, B, M, R][i % 4], y - 23, 46), ...P([-26, -18, 26, -18, 26, 18, -26, 18]));
      l(...P([-7, -20, -7, -26]), K, 3);
      l(...P([-7, -25, 7, -25]), K, 3);
      l(...P([13, -18, 13, 18]), F, 4);
    });
  });
}, { kenar: 0.45 });

// eşik görünüşü
T('turnike', 'Turnike', 'Krom kollar sırayla geçit verir.', 'Yol İşaretleri', '#243849', '#69dfc7', 0.5, (g) => {
  const base = '#243849', A = '#69dfc7';
  g = field(g, base, A, 'wall', 0, -25, 596);
  const { tube, bar } = pen(g);
  bar(-260, -95, 137, 213, S);
  bar(126, -95, 136, 213, S);
  tube(-95, -62, 25, 148, S);
  g.on((d, t) => {
    const { u, orb, rod } = pen(d);
    repeat(3, (_, v, a) => {
      let z = a + t * 1.56, x = 98 + 27 * sin(z), y = -9 + 73 * cos(z);
      rod(-78, -29, x, y, S, 11);
      orb(x, y, 8, A);
    });
    orb(-82, -29, 31, M);
    u(127, -67, 26, A, 0.84);
  });
}, { kenar: 0.45 });

// apron üstü
T('korukkopru', 'Körük Köprü', 'Körüklü geçit uçağa uzanır.', 'Yol İşaretleri', '#394155', '#f1b965', 0.5, (g) => {
  const base = '#394155', A = '#f1b965';
  g = field(g, base, A, 'cloth', 0, -25, 597);
  const { b, p, q, bar } = pen(g);
  q(shade(W, -143, 252), 58, -163, 143, -150, 152, 62, 97, 97, 60, 53);
  repeat(11, (i) => b(71, i * 13 - 112, 7, 8, K));
  p(base, 68, 54, 103, 64, 139, 52, 128, 70, 104, 77, 76, 69);
  bar(54, 0, 27, 49, base);
  g.on((d, t) => {
    const { u, bar: bar2 } = pen(d);
    let w = 154 + 40 * sin(t);
    bar2(-260, -13, 127, 72, M);
    repeat(29, (i) => bar2(-137 + i * w / 29, -10, w / 29 + 2, 62, i % 2 ? S : base));
    bar2(w - 152, -19, 33, 81, A);
    sides((s) => u(w - 136, 21 + s * 33, 14, F, 0.67));
  });
}, { kenar: 0.45 });

// kaldırım
T('yolfircasi', 'Yol Fırçası', 'Döner kıllar yaprakları toplar.', 'Yol İşaretleri', '#424451', '#f9ad6d', 0.5, (g) => {
  const base = '#424451', A = '#f9ad6d';
  g = field(g, base, A, 'road', 0, -25, 598);
  const { bar } = pen(g);
  bar(-270, 68, 540, 31, S);
  g.on((d, t) => {
    const { l, e, rod, leaf } = pen(d);
    let x = 46 * sin(t * 1.5);
    rod(x, -129, x, 26, M, 17);
    repeat(72, (_, v, a) => {
      let z = a + t * 3;
      l(x + 20 * cos(z), 22, x + 77 * cos(z), 55 + 13 * sin(z), v < 0.6 ? B : S, 3);
    });
    e(x, 18, 47, 16, A);
    repeat(37, (i) => {
      let X = mod(81 * i + t * 65, 560) - 280;
      leaf(X, 58 - 49 * exp(-((X - x) ** 2) / 3100) * sin(i) ** 2, 14, t + i, R);
    });
  });
}, { kenar: 0.45 });

// önden araç
T('karbicagi', 'Kar Bıçağı', 'Bıçak karı yolun iki yanına iter.', 'Yol İşaretleri', '#2c455a', '#ffad53', 0.5, (g) => {
  const base = '#2c455a', A = '#ffad53';
  g = field(g, base, A, 'hill', 0, -25, 599);
  const { orb, bar } = pen(g);
  bar(-76, -71, 152, 105, A);
  bar(-66, -63, 132, 49, base);
  sides((s) => {
    bar(s * 71 - 18, 8, 36, 66, K);
    orb(49 * s, 1, 9, W);
  });
  g.on((d, t) => {
    const { p, u, rain, sparks } = pen(d);
    let y = 6 * sin(t * 3);
    sides((s) => {
      p(shade(R, 0, 83), 0, y + 11, 109 * s, y, 115 * s, y + 52, 0, y + 74);
      u(s * 49, 0, 31, F, 0.5);
      sparks(s * 86, 42, t, W, s * 135, -49, 180);
    });
    rain(t, W, 200);
  });
}, { kenar: 0.45 });

// su sütunu
T('cipa', 'Çıpa', 'Zincir halkalarıyla demir dibe iner.', 'Yol İşaretleri', '#173849', '#b6c2cc', 0.5, (g) => {
  const base = '#173849', A = '#b6c2cc';
  g = field(g, base, A, 'deep', 0, -25, 600);
  g.on((d, t) => {
    const { e, p, j, h, rod } = pen(d);
    let y = 37 * sin(t * 0.87);
    repeat(19, (i) => {
      let Y = y - 65 - i * 12;
      e(0, Y, i % 2 ? 7 : 3, 10, S);
      e(0, Y, i % 2 ? 4 : 1, 7, base);
    });
    h(0, y - 63, 11, A, 5);
    rod(0, y - 51, 0, y + 31, S, 9);
    rod(-33, y - 41, 33, y - 41, A, 7);
    j(S, 9, -57, y - 12, -35, y + 19, 0, y + 33, 36, y + 19, 57, y - 12);
    sides((s) => p(A, 40 * s, y - 6, 63 * s, y - 28, 65 * s, y + 6));
  });
}, { kenar: 0.45 });

// kesit yol
T('hiztumsegi', 'Hız Tümseği', 'Araçlar kasiste öne eğilir.', 'Yol İşaretleri', '#373550', '#f9cf77', 0.5, (g) => {
  const base = '#373550', A = '#f9cf77';
  g = field(g, base, A, 'town', 0, -25, 601);
  g.on((d, t) => {
    const { o, p, wheel } = pen(d);
    let Y = (x) => 48 - 34 * exp(-x * x / 1678);
    d.yol(path(111, (v) => [v * 540 - 270, Y(v * 540 - 270)]), K, 14);
    repeat(2, (i) => {
      let x = mod(t * 71 + i * 366, 732) - 366, y = Y(x - 41), z = Y(x + 41), P = (v) => tasi(v, x, (y + z) / 2 - 22, 1, 1, atan2(z - y, 82));
      p(A, ...P([-64, -20, -38, -21, -19, -42, 22, -42, 42, -21, 67, -13, 67, 5, -64, 5]));
      p(base, ...P([-31, -22, -16, -38, 17, -38, 31, -22]));
      sides((s) => {
        o(x + s * 41, (s > 0 ? z : y) - 19, 15, K);
        wheel(x + s * 41, (s > 0 ? z : y) - 19, 10, t * 4, S, 4);
      });
    });
  });
}, { kenar: 0.45 });

// atriyum
T('asansor', 'Asansör', 'Cam asansör yolcularıyla birlikte katları geçer.', 'Yol İşaretleri', '#34354a', '#f2be72', 0.5, (g) => {
  const base = '#34354a', A = '#f2be72';
  g = field(g, base, A, 'wall', 0, -25, 602);
  const { bar, rod } = pen(g);
  repeat(6, (i) => {
    let y = i * 51 - 132;
    sides((s) => bar(s < 0 ? -270 : 65, y, 208, 9, S));
  });
  sides((s) => rod(59 * s, -120, 59 * s, 128, K, 6));
  g.on((d, t) => {
    const { b, u, bar: bar2, rod: rod2 } = pen(d);
    let y = 63 * sin(t * 0.82);
    sides((s) => rod2(s * 23, -118, s * 23, y - 39, S, 3));
    bar2(-54, y - 42, 108, 84, S);
    b(-47, y - 34, 94, 68, base);
    repeat(4, (i) => guy(28 * i - 43));
    function guy(x) {
      d.kisi(x, y + 32, 41, K);
    }
    b(-47, y - 34, 94, 68, A, 0.25);
    b(-2, y - 34, 4, 68, S);
    u(0, y - 28, 72, F, 0.45, 35);
  });
}, { kenar: 0.45 });

// gece sürüşü
T('sinirtaslari', 'Sınır Taşları', 'Farlar virajı ve reflektörleri tarar.', 'Yol İşaretleri', '#222439', '#f4af63', 0.5, (g) => {
  const base = '#222439', A = '#f4af63';
  g = field(g, base, A, 'night', 0, -25, 603);
  g.on((d, t) => {
    const { l, o, p, u } = pen(d);
    let X = (v) => 73 * sin(3 * v + t * 0.79) * (1 - v), P = (v, s) => [X(v) + s * (11 + 241 * v), 9 + 108 * v * v];
    p(K, ...path(62, (v) => P(v, -1)), ...path(62, (v) => P(1 - v, 1)));
    repeat(16, (i) => {
      let v = mod(i / 16 + t * 0.24);
      sides((s) => {
        let [x, y] = P(v, s);
        l(x, y, x, y - 47 * v, S, 5 * v);
        o(x, y - 41 * v, 6 * v, A);
        u(x, y - 41 * v, 19 * v, A, 0.58);
      });
      l(...P(v, 0), ...P(v + 0.032, 0), W, 5 * v);
    });
    u(X(0.55), 64, 105, F, 0.27, 32);
  });
}, { kenar: 0.45 });
