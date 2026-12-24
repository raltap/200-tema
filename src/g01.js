import { T, kat, h2, vn, sin, cos, abs, min, max, PI, kis, doku } from './kit.js';
import { W, K, F, R, B, S, M, repeat, sides, mod, path, polar, metal, shade, pen, field } from './g-kit.js';

// profil
T('comlek', 'Çömlek', 'Kil çarkta kıvrılarak yükselir.', 'Atölye', '#512d2e', '#f9ac71', 0.5, (g) => {
  const base = '#512d2e', A = '#f9ac71';
  g = field(g, base, A, 'desk', -35, -25, 73);
  const { sh, tube } = pen(g);
  sh(6, 66, 91, 9);
  tube(0, 46, 70, 12, M);
  g.on((d, t) => {
    const { e, o, sh: sh2 } = pen(d);
    let y = -56 + 19 * sin(t * 1.3), r = (v) => 30 + 22 * sin(v * PI * 1.28) + 7 * cos(9 * v + t * 1.3);
    d.don(0, y, 46, r, (x, v) => kat(A, (0.73 - 0.36 * x + 0.08 * sin(x * 13 + t * 5)) * (0.93 + 0.07 * cos(v * 146 + t * 4))));
    e(0, y, r(0), 8, A);
    e(0, y, r(0) - 4, 6, base);
    repeat(12, (_, v, a) => o(...polar(0, 47, 65, a + t * 2, 10), 2, F));
    sh2(0, 61, 41);
  });
}, { kenar: 0.45 });

// büyütme
T('fermuar', 'Fermuar', 'Fermuarın dişleri sürgüde birleşir.', 'Atölye', '#253653', '#edbc79', 0.5, (g) => {
  const base = '#253653', A = '#edbc79';
  g = field(g, base, A, 'cloth', 0, -25, 74);
  g.on((d, t) => {
    const { p, q, h, rod } = pen(d);
    let y = 47 * sin(t), X = (z) => 16 + max(0, y - z) * 0.63;
    sides((s) => {
      p(shade('#506991', -98, 219), s * 260, -120, s * X(-120), -120, s * 16, y, s * 16, 120, s * 260, 120);
      repeat(38, (i) => {
        let z = i * 6 - 112 + s * 1.5, x = s * X(z);
        rod(x, z, x - s * 15, z, A, 4);
      });
    });
    q(metal(S, 0, 26), -29, y - 17, 29, y - 17, 17, y + 22, -17, y + 22);
    rod(0, y, 8 * sin(2 * t), y + 35, A, 11);
    h(8 * sin(2 * t), y + 37, 10, A, 5);
  });
}, { kenar: 0.45 });

// ters ışık
T('taslama', 'Taşlama', 'Biley çarkından kıvılcımlar uçar.', 'Atölye', '#293949', '#ff9944', 0.5, (g) => {
  const base = '#293949', A = '#ff9944';
  g = field(g, base, A, 'shop', -43, 0, 75);
  const { tube } = pen(g);
  tube(28, 16, 24, 60, S);
  g.on((d, t) => {
    const { l, o, u, bar, wheel, sparks } = pen(d);
    o(27, 0, 72, shade(S, -70, 140));
    repeat(48, (i, v, a) => {
      l(...polar(27, 0, 37, a + t * 2), ...polar(27, 0, 70, a + t * 2), K, 1, 0.24);
    });
    wheel(27, 0, 29, t * 2, M, 6);
    bar(-263, -8, 218, 13, S);
    u(-45, -3, 41, A, 0.85);
    sparks(-45, 0, t, A, -144, 85, 280);
    sparks(-45, 0, t * 0.85, W, -66, 66);
  });
}, { kenar: 0.45 });

// kuşbakışı
T('deridelgisi', 'Deri Delgisi', 'Döner zımba deride delikler açar.', 'Atölye', '#572c2c', '#e6b475', 0.5, (g) => {
  const base = '#572c2c', A = '#e6b475';
  g = field(g, base, A, 'wood', 0, -25, 76);
  const { bar } = pen(g);
  bar(-270, 8, 540, 66, M);
  bar(-65, -115, 42, 119, K);
  g.on((d, t) => {
    const { o, b, h, orb, rod, wheel } = pen(d);
    let a = t * 0.86;
    repeat(27, (i) => {
      let x = mod(i * 22 + 126 + t * 0.86 * 88, 594) - 297;
      if (x > 0) {
        o(x, 37, 7, K);
        h(x, 37, 8, A);
      }
      sides((s) => b(x, 37 + s * 25, 11, 1, F));
    });
    let y = -29 - 6 * cos(12 * a);
    rod(-46, -94, 0, y, S, 25);
    o(0, y, 52, metal(M, 0, 52));
    repeat(12, (_, v, z) => {
      rod(...polar(0, y, 43, z + a), ...polar(0, y, 65, z + a), S, 9);
      o(...polar(0, y, 65, z + a), 4, K);
    });
    wheel(0, y, 35, a, A, 6);
    orb(0, y, 14, S);
  });
}, { kenar: 0.45 });

// lif çizimi
T('iplikbukumu', 'İplik Bükümü', 'Renkli lifler burguya girer.', 'Atölye', '#392842', '#eaa675', 0.5, (g) => {
  const base = '#392842', A = '#eaa675';
  g = field(g, base, A, 'soft', 0, -25, 77);
  g.on((d, t) => {
    const { l, u } = pen(d);
    repeat(3, (i, v, a) => {
      let c = [A, B, R][i];
      repeat(8, (k) => {
        let pts = path(120, (z) => {
          let x = z * 540 - 270;
          return [x, (5 + 54 * kis(0.35 - x / 162)) * sin(x * 0.024 - t + a) + k - 4];
        });
        d.yol(pts, kat(c, 0.62 + k * 0.07), 2);
      });
    });
    repeat(44, (i) => {
      let x = i * 6 + mod(t * 22, 6);
      l(x, -9, x + 9, 9, i % 2 ? A : B, 4);
    });
    u(39, 0, 42, F, 0.33);
  });
}, { kenar: 0.45 });

// kesit
T('hadde', 'Hadde', 'Kızgın levha silindirler arasında incelir.', 'Atölye', '#3a293b', '#ff8139', 0.5, (g) => {
  const base = '#3a293b', A = '#ff8139';
  g = field(g, base, A, 'shop', 0, -25, 78);
  const { p, bar } = pen(g);
  p(shade(R, -30, 60), -270, -27, -21, -27, 19, -7, 19, 7, -21, 27, -270, 27);
  bar(-6, -8, 273, 16, A);
  g.on((d, t) => {
    const { o, b, u, wheel, sparks } = pen(d);
    sides((s) => {
      let y = s * 51;
      o(20, y, 43, metal(S, 20, 43));
      wheel(20, y, 30, -s * t, base, 7);
      repeat(26, (i) => {
        let x = mod(i * 21 + t * 39, 530) - 265;
        b(x, x < -19 ? s * 17 : 0, 9, 3, W, 0.54);
      });
    });
    u(12, 0, 82, A, 0.61, 26);
    sparks(26, 0, t, F, 85, 21);
  });
}, { kenar: 0.45 });

// serigrafi
T('renkelegi', 'Renk Eleği', 'Ragle çiçek baskısını ortaya çıkarır.', 'Atölye', '#234043', '#f59174', 0.5, (g) => {
  const base = '#234043', A = '#f59174';
  g = field(g, base, A, 'cloth', 0, -25, 79);
  const { b, bar } = pen(g);
  bar(-136, -79, 272, 151, M);
  b(-126, -70, 252, 132, '#dbcdab');
  g.on((d, t) => {
    const { e, o, b: b2, bar: bar2, rod } = pen(d);
    let x = 120 * sin(t);
    repeat(5, (i) => {
      let X = i * 50 - 100;
      repeat(9, (_, v, a) => e(...polar(X, 0, 18, a), 14, 6, X < x ? R : base, a));
      o(X, 0, 10, F);
    });
    b2(x, -69, 125 - x, 130, base, 0.61);
    bar2(x - 7, -80, 14, 151, S);
    rod(x, -47, x, 38, M, 8);
  });
}, { kenar: 0.45 });

// talaş makrosu
T('marangozrendesi', 'Marangoz Rendesi', 'Ahşap şerit ağızdan kıvrılarak çıkar.', 'Atölye', '#543b31', '#ebc386', 0.5, (g) => {
  const base = '#543b31', A = '#ebc386';
  g = field(g, base, A, 'desk', 0, -25, 80);
  const { bar } = pen(g);
  bar(-263, 22, 526, 44, M);
  g.on((d, t) => {
    const { l, p, j, sh, orb, rod } = pen(d);
    let x = sin(t) * 78;
    p(shade(S, -10, 24), x - 79, -7, x + 72, -7, x + 86, 22, x - 82, 22);
    rod(x - 47, 0, x - 64, -41, M, 19);
    rod(x + 52, -15, x + 52, 1, M, 9);
    orb(x + 52, -20, 15, M);
    p(S, x, 15, x - 32, -44, x - 19, -46, x + 9, 15);
    j(A, 5, ...path(80, (v) => {
      let a = v * 13 + 1.57, r = (27 + 6 * sin(3 * t)) * (1 - v);
      return [x + 17 + cos(a) * r, -42 + r * sin(a)];
    }));
    l(x, 16, x + 17, -12, A, 4);
    sh(x + 5, 24, 85);
  });
}, { kenar: 0.45 });

// kuyumcu büyüteci
T('mine', 'Mine', 'Altın bölmelere renkli sır dolar.', 'Atölye', '#193447', '#56d9c5', 0.5, (g) => {
  const base = '#193447', A = '#56d9c5';
  g = field(g, base, A, 'mist', 0, -25, 81);
  const { o } = pen(g);
  o(0, -6, 85, metal(F, 0, 85));
  o(0, -6, 81, base);
  g.on((d, t) => {
    const { e, u, orb } = pen(d);
    repeat(12, (i, v, a) => {
      let r = 24 + 10 * sin(t * 1.7 + i);
      e(...polar(0, -6, 44, a), 34, 10, F, a);
      e(...polar(0, -6, 44, a), r, 8, i % 2 ? B : A, a);
      u(...polar(0, -6, 44, a), 15, A, 0.32);
    });
    orb(0, -6, 21, F);
    orb(0, -6, 15, B);
  });
}, { kenar: 0.45 });

// tokmak dizisi
T('kece', 'Keçe', 'Tokmaklar yün tabakayı sırayla döver.', 'Atölye', '#45363e', '#f4cc9a', 0.5, (g) => {
  const base = '#45363e', A = '#f4cc9a';
  g = field(g, base, A, 'shop', 0, -25, 82);
  const { bar } = pen(g);
  bar(-260, 42, 520, 24, M);
  g.on((d, t) => {
    const { e, o, tube, bar: bar2 } = pen(d);
    repeat(9, (i) => {
      let x = i * 38 - 152, y = 4 - 53 * abs(sin(t * 2 - i * 0.64));
      e(x, 38, 37, 12 - y * 0.37, shade(A, 22, 29));
      repeat(27, (k) => o(x + h2(k, i) * 48 - 24, 32 - h2(k, 4) * (8 - y * 0.3), 3, W, 0.55));
      tube(x, -140, 6, y + 140, S);
      bar2(x - 16, y, 32, 26, M);
    });
  });
}, { kenar: 0.45 });

// yan görünüş
T('cikrik', 'Çıkrık', 'Pedal hareketi ahşap çarktan iğe aktarılır.', 'Atölye', '#322536', '#f2bf71', 0.5, (g) => {
  const base = '#322536', A = '#f2bf71';
  g = field(g, base, A, 'desk', 0, -25, 83);
  const { tube, rod } = pen(g);
  sides((s) => rod(-28, 0, -28 + s * 57, 68, M, 9));
  tube(96, -25, 12, 87, M);
  g.on((d, t) => {
    const { l, h, bar, rod: rod2, wheel } = pen(d);
    let x = cos(t) * 23, y = sin(t) * 23;
    wheel(-28, -6, 63, t, A, 11);
    h(-28, -6, 56, M, 3);
    rod2(-28, -6, x - 28, y - 6, M, 6);
    rod2(x - 28, y - 6, 32, 63, S, 4);
    sides((s) => l(-14, -6 + s * 61, 94, -17 + s * 9, W, 2));
    wheel(94, -17, 10, t * 6, F);
    bar(1, 62 + y * 0.34, 67, 7, M);
  });
}, { kenar: 0.45 });

// katlı deri
T('koruk', 'Körük', 'Körük sıkıştıkça közler savrulur.', 'Atölye', '#522926', '#ff9541', 0.5, (g) => {
  const base = '#522926', A = '#ff9541';
  g = field(g, base, A, 'shop', 91, 34, 84);
  g.ates(97, 46, 91, 81);
  g.duman(99, 2);
  g.on((d, t) => {
    const { l, p, u, rod, sparks } = pen(d);
    let y = -35 + 29 * sin(t * 2);
    for (let i = 0; i < 10; i++) {
      let v = i / 10;
      l(-124 + i % 2 * 9, y + (43 - y) * v, 23, -2 + 26 * v, i % 2 ? M : base, 11);
    }
    rod(-145, y, 32, -6, A, 9);
    rod(-145, 48, 32, 22, M, 10);
    p(S, 25, -6, 68, 10, 23, 25);
    u(96, 19, 52, A, 0.42);
    sparks(91, 27, t, A, 77, -102);
  });
}, { kenar: 0.45 });

// silindirik tarama
T('masura', 'Masura', 'Kılavuz ipi makaraya çapraz sarar.', 'Atölye', '#23354a', '#dba6cf', 0.5, (g) => {
  const base = '#23354a', A = '#dba6cf';
  g = field(g, base, A, 'soft', 0, -25, 85);
  const { tube, rod } = pen(g);
  rod(-82, 76, 82, 76, K, 14);
  rod(0, 77, 0, -82, S, 12);
  tube(0, -70, 71, 9, M);
  tube(0, 51, 71, 10, M);
  g.on((d, t) => {
    const { l, h, rod: rod2 } = pen(d);
    d.don(0, -61, 51, (v) => 54 - 6 * sin(v * PI), (x, v) => kat(A, 0.73 - 0.34 * x + 0.14 * sin(v * 224 + x * 7 - t * 6)));
    let y = 47 * sin(t * 1.36);
    l(158, -122, 95, y, W, 2);
    l(95, y, -45, y + 12, W, 2);
    rod2(103, y, 230, y, S, 9);
    h(95, y, 9, F, 4);
  });
}, { kenar: 0.45 });

// yakma resim
T('oymaci', 'Oymacı', 'Kor uç ahşaba sarmaşık çizer.', 'Atölye', '#87573b', '#ffba68', 0.5, (g) => {
  const base = '#87573b', A = '#ffba68';
  g = field(g, base, A, 'wood', 0, -25, 86);
  g.on((d, t) => {
    const { u, rod, leaf, sparks } = pen(d);
    let x = 140 * sin(t * 0.69), Y = (X) => 32 * sin(X * 0.048);
    d.yol(path(145, (v) => [v * (x + 160) - 160, Y(v * (x + 160) - 160)]), K, 4);
    repeat(19, (i) => {
      let X = i * 16 - 150;
      if (X < x) leaf(X, Y(X), 24, i % 2 ? -1 : 1, base);
    });
    rod(x, Y(x), x + 65, Y(x) - 113, K, 15);
    rod(x, Y(x), x + 16, Y(x) - 28, S, 6);
    u(x, Y(x), 32, A, 0.8);
    sparks(x, Y(x), t, A, 32, -64);
  });
}, { kenar: 0.45 });

// kabartma
T('bakirci', 'Bakırcı', 'Çekiç dönen tabağa çukurlar işler.', 'Atölye', '#4e2929', '#ffa971', 0.5, (g) => {
  const base = '#4e2929', A = '#ffa971';
  g = field(g, base, A, 'cloth', 0, -25, 87);
  const { o, h } = pen(g);
  o(0, 0, 85, metal(A, 0, 85));
  h(0, 0, 77, M, 5);
  h(0, 0, 36, M, 2);
  g.on((d, t) => {
    const { l, o: o2, bar, rod } = pen(d);
    repeat(6, (i) => repeat(26, (_, v, a) => {
      let [x, y2] = polar(0, 0, 20 + i * 10, a + t * 0.45 + i * 0.14);
      o2(x, y2, 4, M);
      o2(x + 1, y2 + 1, 3, A);
      l(x, y2 + 3, x + 2, y2 + 3, W);
    }));
    let y = -42 - 27 * abs(sin(t * 6));
    rod(60, y, 246, y - 24, M, 11);
    bar(44, y - 17, 34, 42, S);
  });
}, { kenar: 0.45 });

// boy kesiti
T('dalmamum', 'Dalma Mum', 'Fitiller balmumuna batıp çıkar.', 'Atölye', '#533544', '#f7d391', 0.5, (g) => {
  const base = '#533544', A = '#f7d391';
  g = field(g, base, A, 'desk', 0, -25, 88);
  const { e, tube } = pen(g);
  tube(0, 10, 117, 56, M);
  e(0, 10, 110, 18, A);
  g.on((d, t) => {
    const { l, e: e2, u, tube: tube2, bar, drop } = pen(d);
    let y = -64 + 32 * sin(t * 1.6);
    bar(-109, y - 11, 218, 10, M);
    repeat(6, (i) => {
      let x = i * 35 - 88;
      l(x, y, x, y + 14, K, 2);
      tube2(x, y + 9, 9, min(67, 3 - y), W);
      if (y < -56) drop(x, y + 69 + mod(t * 51 + i, 21), 3, A);
      e2(x, 11, 14, 3, W, 0, 0.27);
    });
    u(0, 12, 111, A, 0.25, 28);
  });
}, { kenar: 0.45 });

// eğik yüzey
T('vernik', 'Vernik', 'Fırça ahşap damarlarını belirginleştirir.', 'Atölye', '#795035', '#ffd085', 0.5, (g) => {
  const base = '#795035', A = '#ffd085';
  g = field(g, base, A, 'wood', 0, -25, 89);
  g.on((d, t) => {
    const { l, b, p, q, u, orb, bar } = pen(d);
    let x = 122 * sin(t * 0.78);
    b(-270, -46, x + 270, 93, '#421612', 0.58);
    repeat(30, (i) => {
      let y = i * 3 - 44;
      l(-270, y, x, y, A, 1, 0.09 + 0.35 * h2(i, 3));
      l(x - 21 * h2(i, 5), y, x + 9, y, M, 3);
    });
    p(shade(M, -45, 90), x - 14, -46, x + 34, -39, x + 34, 42, x - 12, 46);
    repeat(38, (i) => l(x - 9, i * 2.3 - 43, x + 26, i * 2.1 - 41, F, 1, h2(i, 5) * 0.7));
    q(shade(M, -30, 64), x + 26, -41, x + 73, -38, x + 102, -17, x + 219, -22, x + 217, 16, x + 96, 17, x + 63, 40, x + 26, 42);
    bar(x + 21, -43, 30, 86, S);
    sides((s) => orb(x + 34, 29 * s, 4, K));
    u(x - 25, 0, 12, A, 0.35, 57);
  });
}, { kenar: 0.45 });

// yan makro
T('taskesimi', 'Taş Kesimi', 'Elmas tel mermeri suyla keser.', 'Atölye', '#293c49', '#8bdeff', 0.5, (g) => {
  const base = '#293c49', A = '#8bdeff';
  g = field(g, base, A, 'shop', 0, -25, 90);
  const { bar } = pen(g);
  bar(-128, -32, 256, 99, (x, y) => kat(S, 0.87 + 0.14 * sin(x * 0.08 + y * 0.18 + 8 * vn(x * 0.02, y * 0.02))));
  g.on((d, t) => {
    const { l, b, u, rod, sparks } = pen(d);
    let y = -22 + 60 * (0.5 + 0.5 * sin(t));
    l(-270, y, 270, y, K, 5);
    repeat(57, (i) => b(mod(i * 10 + t * 80, 560) - 280, y - 1, 6, 2, W));
    rod(-71, -135, -71, -52, S, 20);
    repeat(75, (i) => {
      let v = mod(i / 75 + t * 1.6), x = -71 + 13 * v * (h2(i, 6) - 0.1), Y = -49 + (y + 49) * v;
      l(x, Y, x + 1, Y + 6, B, 1, 0.76);
    });
    sparks(-68, y, t, A, 132, 48);
    u(-68, y, 36, B, 0.48);
  });
}, { kenar: 0.45 });

// metal yakın plan
T('kalay', 'Kalay', 'Havya lehimi ek yerine yayar.', 'Atölye', '#193b39', '#bce4cb', 0.5, (g) => {
  const base = '#193b39', A = '#bce4cb';
  g = field(g, base, A, 'cloth', 0, -25, 91);
  const { o, bar } = pen(g);
  repeat(9, (i) => {
    let x = i * 31 - 124;
    bar(x - 8, -115, 16, 230, M);
    o(x, 4, 14, F);
    o(x, 4, 9, K);
  });
  g.on((d, t) => {
    const { j, u, orb, rod } = pen(d);
    let x = 128 * sin(t * 0.78);
    repeat(9, (i) => {
      let X = i * 31 - 124;
      if (X < x) orb(X, 5, 13, A);
    });
    rod(x, 3, x + 92, -112, K, 23);
    rod(x, 3, x + 43, -53, S, 11);
    j(W, 3, -260, -90, x - 71, -66, x, 4);
    u(x, 3, 29, F, 0.72);
  });
}, { kenar: 0.45 });

// süzgeç
T('kagithamuru', 'Kâğıt Hamuru', 'Lifli kasnak sudan yükselir.', 'Atölye', '#24434c', '#f4dcb3', 0.5, (g) => {
  const base = '#24434c', A = '#f4dcb3';
  g = field(g, base, A, 'deep', 0, -25, 92);
  g.on((d, t) => {
    const { l, b, bar, rod, wave } = pen(d);
    let y = -23 + 38 * sin(t);
    bar(-113, y - 38, 226, 82, M);
    b(-104, y - 30, 208, 64, doku(A, 0.52));
    repeat(42, (i) => l(i * 5 - 103, y - 31, i * 5 - 103, y + 34, M, 1, 0.38));
    sides((s) => rod(s * 108, y, s * 143, y - 120, M, 7));
    repeat(65, (i) => {
      let v = mod(t * 1.1 + h2(i, 3)), x = h2(i, 2) * 204 - 102;
      l(x, y + 44 + v * 57, x, y + 52 + v * 57, B, 1, 0.8);
    });
    wave(48, 5, t * 2, base);
    wave(62, 4, t * 3, K, 0.45);
  });
}, { kenar: 0.45 });
