import { T, kat, h2, sin, cos, max, sqrt, PI, TAU, tasi, doku, rng } from './kit.js';
import { W, K, F, R, B, G, S, M, repeat, sides, mod, path, polar, metal, shade, pen, field } from './g-kit.js';

// yuva kesiti
T('karinca', 'Karınca', 'İşçi karıncalar kıvrımlı tünellerde tohum taşır.', 'Küçük Evren', '#6b4431', '#f5af61', 0.5, (g) => {
  const base = '#6b4431', A = '#f5af61';
  g = field(g, base, A, 'cloth', 0, -25, 657);
  g.on((d, t) => {
    const { l, e, o } = pen(d);
    repeat(3, (i) => {
      let Y = (x) => i * 68 - 71 + 23 * sin(x * 0.035 + i);
      d.yol(path(100, (v) => [v * 540 - 270, Y(v * 540 - 270)]), base, 34);
      d.yol(path(100, (v) => [v * 540 - 270, Y(v * 540 - 270)]), K, 26);
      repeat(6, (k) => {
        let x = mod(t * 23 + 97 * k, 582) - 291, y = Y(x);
        repeat(3, (n) => {
          let X = x + 8 * n - 8;
          o(X, Y(X), n ? 4 : 6, M);
          sides((s) => l(X, Y(X), X + 6 * sin(t * 8 + n), Y(X) + 9 * s, A));
        });
        e(x + 12, y - 9, 8, 4, F, -0.4);
      });
    });
  });
}, { kenar: 0.45 });

// mikroskop
T('supiresi', 'Su Piresi', 'Saydam gövde antenlerle sıçrar.', 'Küçük Evren', '#1c3353', '#ebcbae', 0.5, (g) => {
  const base = '#1c3353', A = '#ebcbae';
  g = field(g, base, A, 'deep', 0, -25, 658);
  g.on((d, t) => {
    const { l, e, j, orb } = pen(d);
    let y = 30 * sin(t * 1.76);
    e(0, y, 49, 58, A, -0.57, 0.5);
    e(12, y, 26, 46, base, -0.6);
    orb(-26, y - 39, 12, K);
    j(F, 4, -42, y - 34, -49, y - 9, -9, y + 28, 61, y + 51);
    repeat(12, (i) => {
      let a = sin(4 * t + i * 0.19) * 0.65;
      j(A, 2, -37, y - 32, -79, y - 56, -103 + 43 * a, y - 22 + i * 4);
      l(-21, y + i * 3 - 17, -38 + 16 * a, y + i * 4, A, 2);
    });
    repeat(6, (i) => orb(i * 5 + 3, y + i * 7 - 27, 8, M));
  });
}, { kenar: 0.45 });

// zemin makrosu
T('kirkayak', 'Kırkayak', 'Bacak dalgası gövdeyi sürükler.', 'Küçük Evren', '#45302b', '#e8ab59', 0.5, (g) => {
  const base = '#45302b', A = '#e8ab59';
  g = field(g, base, A, 'wood', 0, -25, 659);
  g.on((d, t) => {
    const { j, orb } = pen(d);
    let Y = (x) => 27 * sin(x * 0.032 - t * 2);
    repeat(36, (i) => {
      let x = i * 9 - 153, y = Y(x);
      sides((s) => j(A, 2, x, y, x + 5, y + 22 * s, x + 13 * sin(t * 5 + i), y + s * 35));
      orb(x, y, 14, i == 35 ? R : M);
    });
    sides((s) => j(A, 2, 162, Y(162), 177, Y(162) + s * 14, 191, Y(162) + s * 24));
  });
}, { kenar: 0.45 });

// diken ormanı
T('denizkestanesi', 'Deniz Kestanesi', 'Dikenler akıntıya döner.', 'Küçük Evren', '#243751', '#c38ee0', 0.5, (g) => {
  const base = '#243751', A = '#c38ee0';
  g = field(g, base, A, 'deep', 0, -25, 660);
  g.sirt(92, 35, 0.039, 11, doku(base));
  g.on((d, t) => {
    const { l, o, orb } = pen(d);
    orb(0, 7, 56, base);
    repeat(220, (i) => {
      let a = i * 2.39, r = 52 * sqrt(i / 220), P = polar(0, 7, r, a);
      l(...P, ...polar(0, 7, r * 1.56 + 13 * sin(i + t * 2), a + 0.08 * cos(t + i)), i % 4 ? A : S, 2, 0.7);
      o(...P, 2, F);
    });
  });
}, { kenar: 0.45 });

// lam üstü
T('planarya', 'Planarya', 'Yassı gövde bükülerek kayar.', 'Küçük Evren', '#193d43', '#a7d8ac', 0.5, (g) => {
  const base = '#193d43', A = '#a7d8ac';
  g = field(g, base, A, 'mist', 0, -25, 661);
  g.on((d, t) => {
    const { e, o, q } = pen(d);
    let Y = (x2) => 36 * sin(t * 1.5 - x2 * 0.029), X = 22 * sin(t);
    repeat(119, (i) => {
      let x2 = i * 2 - 134 + X;
      e(x2, Y(x2), 8, 9 + 10 * sin(i * 0.022), kat(A, 0.56 + i * 3e-3));
      o(x2, Y(x2), 3, G);
    });
    let x = 105 + X, y = Y(x);
    q(A, x - 18, y, x + 3, y - 25, x + 21, y - 6, x + 22, y + 24);
    sides((s) => o(x + 9, y + s * 8, 4, K));
  });
}, { kenar: 0.45 });

// dal profili
T('tirtil', 'Tırtıl', 'Gövde kemerlenip uzar.', 'Küçük Evren', '#253635', '#cddd78', 0.5, (g) => {
  const base = '#253635', A = '#cddd78';
  g = field(g, base, A, 'leaf', 0, -25, 662);
  const { j } = pen(g);
  j(M, 19, -265, 71, -73, 49, 106, 40, 268, 24);
  g.on((d, t) => {
    const { o, orb, rod } = pen(d);
    let a = 0.5 + 0.5 * sin(t * 2.8);
    repeat(13, (i) => {
      let v = i / 12, x = -101 + v * 193 + a * (41 - 82 * v), y = 25 - 0.06 * x - 68 * a * sin(PI * v);
      if (i < 2 || i > 10) rod(x, y, x + 2, 40 - 0.05 * x, M, 6);
      orb(x, y, i == 12 ? 20 : 16, i % 2 ? G : A);
      o(x, y, 4, F);
      if (i == 12) orb(x + 10, y - 7, 5, K);
    });
  });
}, { kenar: 0.45 });

// lamba altı
T('guve', 'Güve', 'Gece güveleri ampulü çevreler.', 'Küçük Evren', '#383048', '#fdd391', 0.5, (g) => {
  const base = '#383048', A = '#fdd391';
  g = field(g, base, A, 'night', 0, -25, 663);
  const { o, tube, rod } = pen(g);
  rod(0, -121, 0, -58, K, 6);
  tube(0, -62, 17, 24, M);
  o(0, -17, 28, A);
  g.isil(0, -14, 86, 86, F, 0.61);
  g.on((d, t) => {
    const { l, e, o: o2 } = pen(d);
    repeat(15, (i) => {
      let a = t * (0.7 + h2(i, 7)) + i, x = cos(a) * (66 + 53 * h2(i, 3)), y = -9 + sin(a * 2 + i) * 69, r = 17 + 11 * sin(i + 7 * t);
      sides((s) => {
        e(x + s * r * 0.43, y, r * 0.58, 8, i % 2 ? M : W, -s * 0.6);
        o2(x + s * r * 0.55, y, 3, base);
      });
      l(x, y - 7, x, y + 11, K, 4);
    });
  });
}, { kenar: 0.45 });

// kumsal
T('kumyengeci', 'Kum Yengeci', 'Yengeç yana seğirtip kıskacını kaldırır.', 'Küçük Evren', '#745055', '#ff8561', 0.5, (g) => {
  const base = '#745055', A = '#ff8561';
  g = field(g, base, A, 'sea', 0, -25, 664);
  const { b } = pen(g);
  b(-270, 23, 540, 101, doku('#aa845f'));
  g.on((d, t) => {
    const { e, sh, orb, rod } = pen(d);
    let x = 65 * sin(t * 1.3);
    sh(x, 53, 92);
    sides((s) => {
      repeat(4, (i) => {
        let X = x + s * (91 - i * 11);
        d.yol([x + s * 23, 15, X, 18 + i * 4, X + s * 9 * sin(t * 6 + i), 54], R, 6);
      });
      rod(x + 38 * s, 6, x + 81 * s, -23, R, 9);
      e(x + 84 * s, -27, 21, 13, A, -0.55 * s);
      rod(x + 79 * s, -29, x + 72 * s, -49 + 9 * sin(t * 4), R, 9);
    });
    e(x, 8, 54, 33, shade(A, -26, 66));
    sides((s) => {
      rod(x + s * 22, 0, x + s * 22, -29, A, 7);
      orb(x + s * 22, -32, 9, K);
    });
  });
}, { kenar: 0.45 });

// nemli kesit
T('solucan', 'Solucan', 'Halkalı gövde toprağı iter.', 'Küçük Evren', '#543a38', '#e5a496', 0.5, (g) => {
  const base = '#543a38', A = '#e5a496';
  g = field(g, base, A, 'cloth', 0, -25, 665);
  g.on((d, t) => {
    const { e } = pen(d);
    repeat(100, (i) => {
      let v = i / 100, x = -281 + v * 560 + 17 * sin(2 * t + i * 0.21), y = 45 * sin(x * 0.024 - t);
      e(x, y, 12, 14 + 4 * cos(t * 3 + i * 0.25), shade(i % 2 ? A : R, y - 14, 27), 0.25 * cos(i * 0.19));
      e(x, y - 8, 3, 2, W, 0, 0.5);
    });
  });
}, { kenar: 0.45 });

// su içi profil
T('deniztaragi', 'Deniz Tarağı', 'Kabuk su iterek sıçrar.', 'Küçük Evren', '#214a55', '#f6aa8b', 0.5, (g) => {
  const base = '#214a55', A = '#f6aa8b';
  g = field(g, base, A, 'deep', 0, -25, 666);
  g.on((d, t) => {
    const { rod, sparks } = pen(d);
    let z = sin(2 * t), x = 49 * cos(t), y = 5 * z;
    sides((s) => {
      repeat(19, (i) => {
        let a = s * (0.08 + (z + 1) * 0.11 + i * 0.028);
        rod(x - 51, y, ...polar(x - 51, y, 86 + 20 * sin(i * 0.177), a), i % 2 ? A : M, 9);
      });
    });
    sparks(x - 49, y, t, B, -91, 22);
  });
}, { kenar: 0.45 });

// saydam profil
T('karides', 'Karides', 'Kuyruk vuruşuyla geriye kaçar.', 'Küçük Evren', '#1e364c', '#f6a287', 0.5, (g) => {
  const base = '#1e364c', A = '#f6a287';
  g = field(g, base, A, 'deep', 0, -25, 667);
  g.on((d, t) => {
    const { l, e, j, orb, leaf } = pen(d);
    let x = 53 * sin(1.61 * t);
    repeat(12, (i) => {
      let a = -1.7 + i * 0.22 + 0.44 * sin(t * 3) * i / 12, [X, Y] = polar(x, 27, 52, a);
      e(X, Y, 23 - i * 0.9, 19 - i * 0.55, kat(A, 0.71 + i * 0.022), a);
      l(X, Y, X + 12 * sin(6 * t + i), Y + 26, A, 2);
      if (i == 11) sides((s) => leaf(X, Y, 32, a + 1.36 + s * 0.46, A));
    });
    orb(x - 14, -32, 7, K);
    sides((s) => j(A, 2, x - 17, -26, x - 81, -57, x - 133, 23 * s + 18 * sin(t * 2)));
  });
}, { kenar: 0.45 });

// yüzey gerilimi
T('sukosucusu', 'Su Koşucusu', 'İnce bacaklar suya bastıkça yüzeyde çukurlar açılır.', 'Küçük Evren', '#1f4243', '#cddcbd', 0.5, (g) => {
  const base = '#1f4243', A = '#cddcbd';
  g = field(g, base, A, 'mist', 0, -25, 668);
  g.on((d, t) => {
    const { e, j, u } = pen(d);
    let x = 61 * sin(t), y = 23 * cos(2 * t);
    e(x, y, 37, 7, K, -0.24);
    repeat(3, (i) => sides((s) => {
      let X = x + (i - 1) * 63 + 22 * sin(t * 4 + i), Y = y + s * (41 + i * 6);
      j(K, 2, x, y, x + (i - 1) * 36, y + 29 * s, X, Y);
      e(X, Y, 18, 7, base);
      d.yol(path(37, (v) => polar(X, Y, 17 + 7 * sin(4 * t + i), v * TAU, 8)), A, 1);
      u(X, Y, 12, A, 0.32);
    }));
  });
}, { kenar: 0.45 });

// lif sarımı
T('kozadakiipek', 'Kozadaki İpek', 'İnce ipek teller kozanın çevresine sarılır.', 'Küçük Evren', '#354337', '#eadfbd', 0.5, (g) => {
  const base = '#354337', A = '#eadfbd';
  g = field(g, base, A, 'leaf', 0, -25, 669);
  const { l, e, j } = pen(g);
  j(M, 11, -260, -86, 17, -70, 270, -104);
  l(0, -67, 0, -49, A, 2);
  e(0, 6, 39, 61, metal(M, 0, 39));
  g.on((d, t) => {
    const { l: l2, e: e2, u, orb } = pen(d);
    repeat(102, (i) => {
      let a = i * 2.39 + t * 0.97, y = i * 1.09 - 49, x = 38 * sqrt(max(0, 1 - ((y - 6) / 60) ** 2));
      e2(x * cos(a) * 0.47, y, 11, 6, A, 0.41, 0.35);
      d.yol(path(16, (v) => [x * cos(a + PI * v), y + 11 * sin(v * TAU + a)]), A, 1, 0.54);
    });
    let X = 106 + 25 * sin(t * 1.6), Y = 68 * cos(t * 2);
    l2(22 * sin(t), Y * 0.72, X, Y, W, 2);
    repeat(6, (k) => orb(X + 6 * k, Y + 4 * sin(t * 3 + k), 7 + k * 0.42, k ? W : M));
    u(X, Y, 37, F, 0.42);
  });
}, { kenar: 0.45 });

// mağara tavanı
T('gecekanatlari', 'Gece Kanatları', 'Yarasalar mağaranın girişinde kanat çırpar.', 'Küçük Evren', '#262339', '#937796', 0.5, (g) => {
  const base = '#262339', A = '#937796';
  g = field(g, base, A, 'night', 0, -25, 670);
  const { p } = pen(g);
  repeat(24, (i) => {
    let x = i * 24 - 270;
    p(K, x, -114, x + 13, -35 - 42 * h2(i, 4), x + 27, -113);
  });
  g.on((d, t) => {
    const { e, p: p2 } = pen(d);
    repeat(7, (i) => {
      let x = mod(i * 91 + t * 37, 637) - 318, y = 8 + 43 * sin(i + t * 0.95), z = 33 * sin(t * 5 + i);
      sides((s) => p2(K, x, y, x + 27 * s, y - 21, x + 61 * s, y - z, x + 45 * s, y + 3 - z * 0.4, x + 34 * s, y, x + 28 * s, y + 13, x + 18 * s, y + 5, x, y + 18));
      e(x, y, 9, 22, K);
      sides((s) => p2(K, x, y - 17, x + s * 9, y - 28, x + s * 7, y - 10));
    });
  });
}, { kenar: 0.45 });

// asılı yuva
T('dokumacikus', 'Dokumacı Kuş', 'Dokumacı kuş asılı yuvasına bir ot sapı getirir.', 'Küçük Evren', '#344737', '#e8c574', 0.5, (g) => {
  const base = '#344737', A = '#e8c574';
  g = field(g, base, A, 'leaf', 0, -25, 671);
  const { j } = pen(g);
  j(M, 9, -273, -65, 46, -91, 262, -61);
  g.on((d, t) => {
    const { l, e, o, p, j: j2, leaf } = pen(d);
    let x = 12 * sin(t);
    repeat(73, (i) => {
      let a = i * 0.5;
      j2(kat(A, 0.52 + 0.37 * h2(i, 7)), 2, 36, -89, x + 31 + 19 * cos(a), -21, x + 42 + 61 * cos(a), 12, x + 38 + 43 * sin(a), 56, x + 35, 70);
    });
    o(x + 23, 3, 20, base);
    let X = -62 + 42 * sin(t);
    e(X, 5, 42, 19, F, -0.36);
    leaf(X, 0, 59, -2 + sin(t * 5), M);
    o(X + 29, -13, 18, G);
    o(X + 34, -18, 4, K);
    p(M, X + 42, -16, X + 67, -9, X + 39, -5);
    l(X + 65, -9, X + 102, 32, A, 2);
  });
}, { kenar: 0.45 });

// alttan bakış
T('cekicbas', 'Çekiç Baş', 'Geniş başlı köpekbalığı yukarıdan geçer.', 'Küçük Evren', '#184461', '#69ced6', 0.5, (g) => {
  const base = '#184461', A = '#69ced6';
  g = field(g, base, A, 'deep', 0, -25, 672);
  g.on((d, t) => {
    const { o, p, u } = pen(d);
    let y = 25 * sin(t * 0.92), a = 0.22 * sin(t * 1.3), P = (v) => tasi(v, 0, y, 1, 1, a - 1.57);
    p(K, ...P([-72, -61, -67, -85, -18, -81, 0, -86, 18, -81, 67, -85, 72, -61, 18, -57, 20, -24, 72, 32, 16, -7, 7, 53, -7, 53, -16, -7, -72, 32, -20, -24, -18, -57]));
    let x = 25 * sin(t * 2.8);
    p(K, ...P([-11, 18, x - 5, 83, x - 47, 121, x, 94, x + 44, 112, x + 6, 81, 11, 18]));
    sides((s) => o(...P([s * 66, -78]), 2, A));
    u(0, -74, 95, A, 0.32);
  });
}, { kenar: 0.45 });

// dokunaç buketi
T('denizlalesi', 'Deniz Lalesi', 'Tentaküller içeri kıvrılır.', 'Küçük Evren', '#153650', '#e78aa3', 0.5, (g) => {
  const base = '#153650', A = '#e78aa3';
  g = field(g, base, A, 'deep', 0, -25, 673);
  const { tube } = pen(g);
  g.sirt(87, 36, 0.04, 19, doku(base));
  tube(0, 16, 32, 54, M);
  g.kaya(0, 95, 182, 36, base, rng(5), S);
  g.on((d, t) => {
    const { o, j } = pen(d);
    repeat(65, (i) => {
      let x = 60 * sin(i), y = -44 + 31 * cos(i * 6.6), a = sin(t * 1.54 + i * 0.45);
      j(kat(A, 0.46 + 0.56 * h2(i, 5)), 5, x * 0.38, 28, x * 0.92, -5, x + 32 * a, y, x + 41 * a + 21, y + 23 * cos(t * 2 + i));
      o(x + 41 * a + 21, y + 23 * cos(t * 2 + i), 3, F);
    });
  });
}, { kenar: 0.45 });

// buz deliği
T('fok', 'Fok', 'Fok buz deliğinden başını çıkarıp soluklanır.', 'Küçük Evren', '#446079', '#d2f6ff', 0.5, (g) => {
  const base = '#446079', A = '#d2f6ff';
  g = field(g, base, A, 'hill', 0, -25, 674);
  const { e, b } = pen(g);
  b(-270, 18, 540, 120, doku(A));
  e(0, 44, 117, 29, base);
  g.on((d, t) => {
    const { l, e: e2, b: b2, u, orb } = pen(d);
    let y = 9 + 29 * sin(t * 1.45);
    e2(0, y + 21, 54, 68, shade(S, y - 45, 102));
    sides((s) => {
      orb(25 * s, y - 7, 8, K);
      e2(s * 13, y + 14, 19, 13, W);
      repeat(6, (i) => l(12 * s, y + 12 + i, s * 72, y + 3 + i * 6, K));
    });
    e2(0, y + 6, 11, 7, K);
    b2(-114, 56, 228, 60, doku(A));
    d.yol(path(65, (v) => polar(0, 43, 111, v * PI, 21)), A, 23);
    u(0, y - 34, 42, A, 0.26);
  });
}, { kenar: 0.45 });

// tümsek
T('kostebek', 'Köstebek', 'Pençeler toprağı dışarı yığar.', 'Küçük Evren', '#474332', '#e5b480', 0.5, (g) => {
  const base = '#474332', A = '#e5b480';
  g = field(g, base, A, 'hill', 0, -25, 675);
  const { b } = pen(g);
  b(-270, 43, 540, 82, doku(M));
  g.on((d, t) => {
    const { l, e, o, orb, sparks } = pen(d);
    let y = 11 + 29 * sin(t * 1.7);
    e(0, y, 49, 54, shade(base, y - 49, 107));
    sides((s) => {
      orb(26 * s, y - 4, 5, K);
      e(s * 52, y + 27, 21, 12, A, 0.33 * s);
      repeat(4, (i) => l(s * (40 + i * 7), y + 27, s * (42 + i * 7), y + 43, W, 4));
      sparks(s * 47, 40, t, M, s * 96, 57);
    });
    orb(0, y + 9, 13, R);
    repeat(110, (i) => o(h2(i, 2) * 180 - 90, 61 + 22 * h2(i, 3), 14, kat(M, 0.51 + 0.47 * h2(i, 5))));
  });
}, { kenar: 0.45 });

// kromatofor
T('murekkepbaligi', 'Mürekkep Balığı', 'Yüzgeç boyunca benek dalgası akar.', 'Küçük Evren', '#143744', '#fcab79', 0.5, (g) => {
  const base = '#143744', A = '#fcab79';
  g = field(g, base, A, 'deep', 0, -25, 676);
  g.on((d, t) => {
    const { e, o, j, orb } = pen(d);
    let x = 35 * sin(t);
    repeat(70, (i) => {
      let X = i * 2 + x - 73, r = sqrt(max(0, 1 - ((i - 35) / 35) ** 2)), y = 9 * sin(i * 0.31 - t * 4);
      e(X, 0, 6, 42 * r + y, A, 0, 0.7);
      e(X, 0, 4, 31 * r, kat(R, 0.8 + 0.5 * sin(i * 0.29 - t * 3)));
      repeat(5, (k) => o(X, 17 * cos(k * 4) * r, 1.5, F));
    });
    repeat(8, (i) => j(A, 3, x - 45, 0, x - 91, i * 6 - 20, x - 143, 31 * sin(t * 3 + i)));
    orb(x - 59, -8, 13, S);
    e(x - 60, -8, 9, 3, K);
  });
}, { kenar: 0.45 });
