---
title: Dimension Radius Komutu — Yay ve Daire Yarıçaplarını İşaretle
description: Dimension Radius komutu, bir yay veya daire üzerine R önekli yarıçap ölçüsü yerleştirir. Nesneyi tıklayın, ardından ölçü çizgisini merkezden çevreye yönlendirmek için imleci hareket ettirin. DXF'de DIMENSION radius nesneleri olarak tam round-trip.
keywords: [CAD radius dimension, dimradius, daire yarıçapını işaretle, yay yarıçap ölçüsü, R öneki ölçüsü, kulmanlab]
group: markup
order: 7
---

# Dimension Radius

`ÖlçüYarıçap` komutu (kısaltma `dra`), bir yay veya daireye yarıçap ölçüsü yerleştirir. Ok ucu, merkezden imleç yönünde çevrenin üzerinde durur ve radyal bir kılavuz onu dairenin içindeki veya dışındaki etikete bağlar. Etiket `R<değer>` şeklindedir. Çapın tamamını ölçmek için [Dimension Diameter](../dim-diameter/) kullanın.

## Yarıçap Ölçüsünün Anatomisi

```
  ● (merkez)
   \
    \  R5.00
     \
      ●────── metin (imleç tarafı)
   (yay noktası)
```

- **Ölçü çizgisi** — radyal yönde, yaydaki ok ucundan imlece uzanan ve etiketi taşıyan kısa yatay bir uca sahip kılavuz.
- **Etiket** — `R` sembolü ardından yarıçap değeri.

## Yarıçap Ölçüsü Yerleştirme

1. Terminale `ÖlçüYarıçap` (veya `dra`) yazın ya da araç çubuğundaki **Ölçü yarıçap** düğmesine tıklayın.
2. Seçmek için **bir yay veya daireyi tıklayın**.
3. **İmleci hareket ettirerek** ölçü çizgisini yönlendirin — yay noktası imleç yönünü merkezden takip eder.
4. Ölçüyü yerleştirmek için **tıklayın**.

Yalnızca **Yay** ve **Daire** nesneleri seçilebilir. Başka bir nesne türünü tıklamak herhangi bir şey yapmaz.

## Klavye Referansı

| Tuş | İşlem |
|-----|--------|
| `Escape` | İptal eder |

## Dimension Radius - Dimension Diameter Karşılaştırması

| | Dimension Radius | Dimension Diameter |
|---|-----------------|-------------------|
| Ölçtüğü | Yarıçap (merkez ile kenar arası) | Çap (merkez üzerinden kenar ile kenar arası) |
| Ölçü çizgisi | Yaydan etikete radyal kılavuz | Merkezden geçerek daire boyunca, veya etiket dışarıdayken yaydan kılavuz |
| Etiket öneki | `R` | `⌀` |
| Ok uçları | Bir (yay noktasında) | Etiket içerideyken iki, dışarıdayken bir |
| En iyi | Eğrisel bir özelliğin bir tarafını işaretleme | Tam dairesel ölçüleri işaretleme |

## Etiketi Düzenleme — simple mode

Yerleştirilmiş bir yarıçap ölçüsüne **çift tıklayarak** metin düzenleyiciyi **basit** modda açın. Düzenleyici gösterilen güncel değerle (örn. `R5.00`) önceden doldurulur; imleci yerleştirip doğrudan düzenleyebilirsiniz.

| Özellik | Davranış |
|---------|----------|
| Bold / Italic / Font / Height | **Tüm** etikete aynı anda uygulanır |
| Karakter başına biçimlendirme | Desteklenmez |
| `Enter` | Değeri kaydeder ve düzenleyiciyi kapatır |
| Çok satırlı | Desteklenmez |

Tam referans için [Metin Düzenleyici — simple mode](../../interface/text-editor/#simple-mode) sayfasına bakın.

## DXF — DIMENSION radius nesnesi

Yarıçap ölçüleri, merkez koordinatlarını, yay noktası konumunu ve ölçülen yarıçap değerini saklayan, yarıçap türü geometrisiyle `DIMENSION` nesnesi olarak kaydedilir. Tüm özellikler kayıpsız round-trip yapar.


## Birim biçimi ve hassasiyet

Özellikler penceresindeki **Unit Format** özelliği ölçünün nasıl yazılacağını seçer: Scientific, Decimal (varsayılan), Engineering, Architectural, Fractional veya sisteminizin sayı stilini izleyen System. **Precision**, seçeneklerini seçilen biçimin yazdığı şekilde listeler — örneğin Architectural ve Fractional'da inç kesirleri. Bir DXF'in kendi birim biçimi okunur ve yeni ölçülendirmeler her iki ayarı da geçerli [DimensionStyle](../dimension-style/)'dan alır. Kesirler üst üste değil, tek satırda yazılır.

## Ölçü stili

Yeni ölçüler; oklar, uzatma çizgileri, metin, hassasiyet, hizalama, aralık ve çerçeve dahil geçerli [ölçü stilini](../dimension-style/) kopyalar. Değerler oluşturulurken kopyalanır; sonraki stil değişiklikleri mevcut ölçüleri değiştirmez.
