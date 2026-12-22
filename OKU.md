# 200 Tema

Kare kare çizilen 200 hareketli arka plan. Canlı: https://raltap.github.io/200-tema/

| Dosya | İçinde ne var |
|---|---|
| `index.html` | Tek dosyalık gösterim sayfası. İnternetsiz de açılır; küçük resimler `kucuk/` klasöründen gelir. |
| `src/motor.js` | Çizim motoru. Dış kütüphane yok. |
| `src/s01-gok.js` … `src/s10-soyut.js` | On aile, her birinde 20 sahne |
| `temalar.css` | Her tema için `html[data-tema="…"]` renk bloğu |
| `temalar.json` | Numara, anahtar, ad, açıklama, aile, yüzey ve vurgu rengi |

## Bir temayı siteye almak

Her sahne aynı biçimde çalışır: ızgara boyutunu verirsin, saniyeyi verirsin, piksel dizisini doldurur.

```js
import { TEMALAR } from './src/hepsi.js';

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
