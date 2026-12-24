# 610 Tema

Kare kare çizilen 610 hareketli arka plan, üç galeride. V1: 200 tema. V2: 210 tema (81 il + 129 farklı stil). V3: GPT'nin yazdığı 200 tema (on aile, her birinde 20). Sayfada V1 / V2 / V3 düğmesi ya da V tuşu geçiş yapar; `#v2-17`, `#v3-17` gibi bağlantılar doğrudan o galeriyi açar. Canlı: https://raltap.github.io/200-tema/

| Dosya | İçinde ne var |
|---|---|
| `index.html` | Tek dosyalık gösterim sayfası. İnternetsiz de açılır; küçük resimler `kucuk/` klasöründen gelir. |
| `src/motor.js` | Çizim motoru. Dış kütüphane yok. |
| `src/s01-gok.js` … `src/s10-soyut.js` | V1: on aile, her birinde 20 sahne |
| `src/i1.js` … `src/i5.js` | V2: 81 il |
| `src/j1.js` … `src/j6.js` | V2: sanat (30), ekran ve bilim (29), mekân (20), canlılar (20), lezzet ve eşya (20), karma (10) |
| `src/kit.js` | V2'nin ortak parçaları: yürüyenler, kuşlar, tekneler, atlar, balonlar, izometrik oda |
| `src/g01.js` … `src/g10.js`, `src/g-kit.js` | V3: atölye, oyun alanı, ses bahçesi, botanik, taş ve su, iletim, ışık deneyleri, yol işaretleri, küçük evren, düş mantığı |
| `temalar.css` | Her tema için `html[data-tema="…"]` renk bloğu |
| `temalar.json` | Galeri (1, 2 ya da 3), numara, anahtar, ad, açıklama, aile, yüzey ve vurgu rengi |

## Bir temayı siteye almak

Her sahne aynı biçimde çalışır: ızgara boyutunu verirsin, saniyeyi verirsin, piksel dizisini doldurur.

```js
import { TEMALAR } from './src/hepsi.js'; // V1
import './src/v2.js';                     // V2 de gerekiyorsa aynı diziye eklenir
import './src/v3.js';                     // V3 için, V2'den sonra

const tema = TEMALAR.find(t => t.key === 'ejderha');
const sahne = tema.yap(cols, rows, { compact: cols < rows, vista: rows });
sahne.draw(px, saniye);   // px: Uint8ClampedArray, RGBA, cols × rows × 4
```

1. Tuvali `cols × rows` boyutunda aç, CSS ile kare boyu kadar büyüt (`image-rendering: pixelated`). Örnekte bir kare 5 pikseldir.
2. Üstüne yuvarlak köşeli kare deseni koy; rengi temanın `--c-zemin` değeri olsun.
3. `temalar.css` içinden o temanın bloğunu al ve `<html data-tema="ejderha">` yaz.

Yalnız birkaç tema gerekiyorsa `motor.js` ile o temanın bulunduğu aile dosyasını almak yeter; dosyadan kullanmadığın `T('…')` bloklarını silebilirsin.

## Yeniden derlemek

```bash
npx esbuild src/main.js --bundle --minify --format=iife --charset=utf8 --outfile=paket.js
```

Çıkan kodu `src/sablon.html` içindeki `/*KOD*/` yerine koy. `/*YAZI*/` yerine `src/yazi/` içindeki dört dosyayı `Serif1` ve `Sans1` adlarıyla `@font-face` olarak göm.

## Site görünümü

`src/ornek.js` iki örnek sayfa çizer: 1 ana sayfa, 2 profil. Afişler bu temaların kendi küçük resimleridir.

Yazı tipleri: EB Garamond ve Plus Jakarta Sans (SIL Open Font License 1.1), kullanılan harflere indirildi.
