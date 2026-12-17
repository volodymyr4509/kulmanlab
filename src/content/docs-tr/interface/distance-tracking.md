---
title: Mesafe takibi — Sabitlenmiş bir noktadan tam uzunluk yazma
description: Nesne yakalama izleme açıkken en son iğnelenen nokta, açı izlemenin ölçtüğü çıpa olabilir; böylece kesin bir uzunluk yazıp mevcut bir noktadan kesin mesafe ve açıda nokta yerleştirebilirsiniz — şeklin ilk noktası dahil.
keywords: [mesafe izleme CAD, kesin mesafe yazma CAD, nesne yakalama izleme, iğneden mesafe izleme, kutupsal izleme CAD, kesin uzunluk girişi, doğrudan mesafe girişi, kulmanlab]
group: interface
order: 3
---

# Mesafe takibi

**Distance Tracking**, tıklamak yerine kesin bir uzunluk yazarak nokta yerleştirmenizi sağlar. Kendi düğmesi yoktur: **varsayılan olarak açık** olan ve ayarı oturumlar arasında korunan [Nesne yakalama izleme](../vector-pins/) özelliğinin parçasıdır.

Eklediği şey küçük ama yararlıdır: **en son iğnelenen nokta**, açı izlemenin ölçtüğü çıpa olur. O olmadan komut yalnızca kendi topladığı bir noktadan ölçebilir — yani şeklin *ilk* noktasının ölçüleceği hiçbir şey yoktur.

## İki anahtar birlikte çalışır

| Düğme | Görevi |
|-------|--------|
| **Nesne yakalama izleme** (`OTRACK`) | Referans noktasını sağlar. İğnelemek için bir yakalama noktasında 500 ms bekleyin — bkz. [Nesne yakalama izleme](../vector-pins/). |
| **ANGL** | Açıyı sağlar. İmleç açıya kilitlendikten sonra uzunluk yazabilirsiniz; bu yüzden ANGL'yi Off yerine bir adıma (10°, 20°, 30°, 45°, 90° veya özel) ayarlayın. |

ANGL **Off** iken kilitlenecek açı adımı yoktur, dolayısıyla iğneden uzunluk ölçülecek kilitli bir yön de yoktur.

## Tam mesafede bir nokta yerleştirme

1. **Nesne yakalama izlemeyi** açın ve **ANGL**'yi bir açı adımına ayarlayın.
2. Nokta isteyen bir komut başlatın — [Line](../../commands/line/), [Circle](../../commands/circle/), [Rectangle](../../commands/rectangle/) ve benzeri.
3. **Referans noktası iğneleyin**: üzerinde yeşil bir artı görünene kadar mevcut bir yakalama noktasında bekleyin.
4. İmleci iğneden, kabaca istediğiniz açıda uzaklaştırın. ANGL adımlarından birine yaklaştığında yön **kilitlenir** — iğneden bir takip göstergesi belirir.
5. **Uzunluğu yazın** ve **Enter** ya da **Space** tuşuna basın. Nokta, kilitli açı boyunca iğneden tam o kadar uzağa yerleştirilir.

Terminaldeki istem, ne zaman yazabileceğinizi söyler. Kilitliyken şöyle görünür:

```
Başlangıç noktasını seçin veya uzunluk girin:
```

ve yazdığınız değer ardından görünür.

## İlk nokta neden önemli

Aksi hâlde imkânsız olacak durum budur. Diyelim ki bir çizginin, mevcut bir köşeden tam 250 birim sağda başlaması gerekiyor:

1. [Line](../../commands/line/) komutunu başlatın.
2. Mevcut köşeyi iğneleyin.
3. Yön 0°'de kilitlenene kadar sağa doğru ilerleyin.
4. `250` yazıp **Enter** tuşuna basın.

Çizgi artık köşeden 250 birim uzaktaki bir noktada başlar; yapım geometrisi de hesap da gerekmez. İğne olmadan Line komutu henüz nokta toplamamıştır, bu yüzden yazılan uzunluğun ölçüleceği bir yer yoktur — ancak yaklaşık tıklayabilir veya bir yapım çizgisi çizip sonra silebilirdiniz.

**İkinci ve sonraki** noktalarda komutun zaten kendi çıpası (önceki nokta) vardır ve önce o kullanılır. İğneye yalnızca kendi çıpanız kilitli değilken bir seçenek olarak başvurulur; yani bir şeyi iğnelemek, hâlihazırda sahip olduğunuz kilidi gasp etmez.

## Yazmak kilidi dondurur

Rakam yazmaya başladığınız anda çıpa değişmeyi bırakır. İlk rakam geldiğinde hangi nokta kilitliyse, onaylayana veya alanı temizleyene kadar çıpa o kalır — yazarken fareyi oynatmak, ölçümü sessizce başka bir iğneye ya da komutun kendi noktasına kaydırmaz.

## Klavye başvurusu

| Tuş | İşlem |
|-----|-------|
| `0`–`9`, `.` | Uzunluğa ekler |
| `-` | Negatif uzunluk — kilitli açı boyunca yönü ters çevirir (yalnızca ilk karakter olarak) |
| `Backspace` | Son karakteri siler |
| `Enter` / `Space` | Noktayı yazılan uzunlukta yerleştirir |
| `Escape` | Komutu iptal eder; kilit ve yazılan değer temizlenir |

Uzunluk yazmak isteğe bağlıdır. Yön kilitliyken yine de tıklayabilirsiniz; nokta kilitli açıya izdüşürülür.

## Nerede çalışır

Mesafe izleme, nokta seçmenizi isteyen komutların çoğunda kullanılabilir; bunlar arasında:

[Line](../../commands/line/), [Polyline](../../commands/polyline/), [Arc](../../commands/arc/), [Circle](../../commands/circle/), [Ellipse](../../commands/ellipse/), [Rectangle](../../commands/rectangle/), [Spline Cv](../../commands/spline-cv/), [Spline Fit](../../commands/spline-fit/), [Leader](../../commands/leader/), [Area](../../commands/area/), [Move](../../commands/move/), [Copy](../../commands/copy/) ve [ViewportCopy](../../commands/viewport-copy/).

## Ayrıca bakınız

- [Nesne yakalama izleme](../vector-pins/) — noktaları iğneleme ve referans çizgileri boyunca izleme
- [Grid & Snap](../grid-snap/) — kontrol çubuğundaki diğer hassasiyet yardımcıları
- [Distance](../../commands/distance/) — yeni bir uzunluk yazmak yerine mevcut bir mesafeyi ölçme
