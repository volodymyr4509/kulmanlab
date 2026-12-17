---
title: Nesne yakalama izleme — İğnelenmiş Noktalardan Geçen Referans Çizgileri
description: Nesne yakalama izleme, bir yakalama noktasının üzerinde yarım saniye durarak onu iğnelemenizi, ardından imleci o noktadan geçen kesikli yatay ve dikey referans çizgileri boyunca izlemenizi sağlar — yapım çizgileri olmadan yeni geometriyi mevcut noktalarla hizalayın.
keywords: [vector pins, nesne yakalama izleme, referans çizgileri, hizalama izleme, yakalama izleme CAD, yapım çizgileri, kulmanlab]
group: interface
order: 2
---

# Nesne yakalama izleme

**Nesne yakalama izleme**, yapım çizgisi çizmeden yeni geometriyi mevcut noktalarla hizalamanızı sağlayan bir çizim yardımcısıdır. Bir yakalama noktasının üzerinde yarım saniye durarak onu *iğneleyin* — iğne görünmez yatay ve dikey referans çizgileri yansıtır ve imleç yaklaştığında bunlara yakalanır.

Özellik, kontrol çubuğundaki **Nesne yakalama izleme** (`OTRACK`) düğmesiyle yönetilir. **Varsayılan olarak açıktır** ve ayar oturumlar arasında korunur. [Drafting Settings](../../commands/object-snap-settings/) penceresinde **Tracking** altında da listelenir.

## Bir noktayı sabitleme

1. Nokta isteyen bir komut başlatın — [Line](../../commands/line/), [Circle](../../commands/circle/), [Move](../../commands/move/) vb.
2. İmleci mevcut geometrinin bir yakalama noktasının üzerine getirin — uç nokta, orta nokta veya merkez işareti.
3. **İmleci 500 ms kımıldatmadan tutun.** İşaretin üzerinde yeşil bir **artı** belirir — nokta iğnelenmiştir.
4. İhtiyacınız kadar noktayı sabitlemek için tekrarlayın. Her pin, referans çizgilerini yansıtmaya devam eder.

İğneleme komut dışında da çalışır: seçili bir nesnenin **tutamacı** üzerinde beklemek onu aynı şekilde iğneler. Komut sırasında iğneleme için **Nesne yakalama** açık olmalıdır, çünkü imleci yakalama noktalarına götüren odur.

## Referans çizgileri boyunca izleme

Her sabitlenmiş nokta, tam koordinatlarından geçen iki görünmez referans çizgisi yansıtır — biri **yatay**, biri **dikey**. İmleci hareket ettirdikçe:

- Bir pinin dikey çizgisine **12 px** mesafede imleç ona yakalanır: pinin içinden tüm görünüm boyunca kesikli vurgu renkli bir çizgi çizilir ve **X işareti** yakalanan konumu gösterir. X koordinatınız artık *tam olarak* pinin X'idir.
- Aynısı, pinin Y koordinatı için yatay çizgiye de uygulanır.
- Her iki yönelimden birer çizginin yakınında — hatta **iki farklı pinden** bile — imleç bunların **kesişimine** yakalanır ve her iki kesikli çizgi de gösterilir. Bu, bir noktayı tam olarak (A pininin X'i, B pininin Y'si) konumuna yerleştirir.

```
                    ┆ (kesikli, ■ pininin dikey çizgisi)
                    ┆
   ■ pin A ┄┄┄┄┄┄┄┄ ✕ ← imleç kesişime yakalandı:
                    ┆    X pin B'den, Y pin A'dan
                    ┆
                    ■ pin B
```

Yakalanan koordinatlar doğrudan pinden alınır, bu nedenle hizalama tamdır — yuvarlama veya kayan nokta sapması yoktur.

## Yakalama önceliği

Geometri yakalamaları — uç, orta nokta, merkez, kesişim, teğet ve dik — iğne referans çizgilerinden **önceliklidir**. İmleç bir nokta yakalamasına referans çizgisinden daha yakınsa nokta yakalaması kazanır. İğne izleme geometri arasındaki boşlukları doldurur, geometrinin kendisine yakalanmayı asla engellemez.

## Açı kilidiyle birleştirme

Nesne yakalama izleme, açı izlemeyle (kontrol çubuğundaki **ANGL** anahtarı) birlikte çalışır. Bir komut imleci açı izleme ışınına kilitlediğinde:

- İmleç kilitli yönle sınırlı kalır.
- Pin yakalama, **kilitli ışının pin referans çizgileriyle kesişimlerini** hedeflemeye geçer (yalnızca ışın başlangıcının önünde).

Bu, *"son noktamdan 45° yönü şu dairenin merkez yüksekliğini nerede keser?"* gibi soruları yanıtlar — açıyı kilitleyin, imleç kesişime oturur. Işın yakalama, Line, Polyline, Arc, Circle, Move, Copy, Area, Leader ve ViewportCopy gibi açı kilitleyen komutlarda çalışır.

## Pin yaşam döngüsü

Pinler kalıcı işaretler için değil, eldeki işlem için tasarlanmıştır. Tüm pinler şu durumlarda temizlenir:

| Olay | Neden |
|------|-------|
| **Yeni bir komut** başlatıldığında | Her işlem temiz bir referans kümesiyle başlar |
| Çalışan komut **biter** | Referanslarına artık gerek yoktur |
| **Escape** tuşuna basıldığında | Standart her-şeyi-iptal-et davranışı |
| **Nesne yakalama izleme** kapatılır | Özelliği kapatmak durumunu siler |
| **Model ve kağıt alanı** arasında geçişte | Pin koordinatları tek bir alana özgüdür |

Tek bir komut içinde sabitleyebilir, çizebilir, tekrar sabitleyebilir ve devam edebilirsiniz — pinler, Polyline gibi çok noktalı bir komutun her tıklamasında hayatta kalır.

## Tipik iş akışı

Bir dairenin merkezinin tam altından başlayan bir çizgi çizmek:

1. `line` yazın (veya Line düğmesine tıklayın).
2. Dairenin **merkez işaretinin** üzerinde yarım saniye durun — yeşil bir artıya dönüşür.
3. İmleci aşağı hareket ettirin: dairenin dikeyinin yakınında imleç kesikli referans çizgisine kilitlenir.
4. Tıklayın — çizgi tam olarak dairenin X koordinatında başlar.
5. Çizgiye her zamanki gibi devam edin; pin sonraki noktalar için kullanılabilir kalır.

## Notlar

- 500 ms bekleme, komut sırasında çizilenler dahil uç, orta nokta ve merkez gibi geometri yakalama noktalarında çalışır. Kesişim, teğet, dik, en yakın veya ızgara yakalamalarını iğnelemez.
- Zaten iğnelenmiş bir noktada beklemek hiçbir şey yapmaz; bekleyerek iğne kaldırılmaz. İğneleri **Escape** ile veya **Nesne yakalama izlemeyi** kapatarak temizleyin.
- Referans çizgileri için yakalama mesafesi, normal nokta yakalamanın kullandığı aynı 12 ekran pikselidir; bu nedenle his her yakınlaştırma düzeyinde tutarlıdır.
- İğnelenen noktalar yeşil artılarla işaretlenir. İmleç birinin üzerinde durduğunda artının çevresinde yakalama karesi görünür.
- **Uzantı** yakalaması açıkken, sabitlenmiş bir noktada biten düz bir çizgi, imlecin izleyebileceği noktalı bir uzantı olarak o noktanın ötesine devam eder.
