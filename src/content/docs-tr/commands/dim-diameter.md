---
title: Dimension Diameter Komutu — Daire ve Yay Çaplarını İşaretle
description: Dimension Diameter komutu, bir yay veya daire üzerine çap ölçüsü (çap sembolü önekiyle) yerleştirir. İmleci hareket ettirerek ölçü çizgisini herhangi bir açıya döndürün. DXF'de DIMENSION diameter nesneleri olarak tam round-trip.
keywords: [CAD diameter dimension, dimdiameter, daire çapını işaretle, yay çap ölçüsü, çap sembolü CAD, kulmanlab]
group: markup
order: 8
---

# Dimension Diameter

`ÖlçüÇap` komutu (kısaltma `ddi`), bir yay veya daireye çap ölçüsü yerleştirir. İmleç dairenin içindeyken ölçü çizgisi çapın tamamını kaplar — merkezden geçerek yayın karşılıklı iki noktası arasında uzanır. İmleç dışarıdayken yakın yay noktasından etikete giden bir kılavuza dönüşür. Etiket `⌀<değer>` şeklindedir. Yalnızca merkezden bir kenara yarıçapı belirtmek için [Dimension Radius](../dim-radius/) kullanın.

## Çap Ölçüsünün Anatomisi

```
  ●──────────── ⌀10.00 ─────────────●
  (uzak yay noktası)              (yakın yay noktası / metin tarafı)
```

- **Ölçü çizgisi** — etiket içerideyken iki yay noktasında ok uçlarıyla çapın tamamını kaplar; etiket dışarıdayken yakın yay noktasında tek ok uçlu bir kılavuzdur.
- **Yakın yay noktası** — imleç tarafındaki çevre noktası (metin etiketinin bulunduğu yer).
- **Uzak yay noktası** — diametrically karşıt nokta.
- **Etiket** — `⌀` sembolü ardından çap değeri.

## Çap Ölçüsü Yerleştirme

1. Terminale `ÖlçüÇap` (veya `ddi`) yazın ya da araç çubuğundaki **Ölçü çap** düğmesine tıklayın.
2. Seçmek için **bir yay veya daireyi tıklayın**.
3. **İmleci hareket ettirerek** ölçü çizgisini istenen açıya döndürün.
4. Ölçüyü yerleştirmek için **tıklayın**.

Yalnızca **Yay** ve **Daire** nesneleri seçilebilir.

## Klavye Referansı

| Tuş | İşlem |
|-----|--------|
| `Escape` | İptal eder |

## Dimension Diameter - Dimension Radius Karşılaştırması

| | Dimension Diameter | Dimension Radius |
|---|-------------------|-----------------|
| Ölçtüğü | Tam çap (2 × yarıçap) | Yarıçap (merkez ile kenar arası) |
| Ölçü çizgisi | Merkezden geçerek kenardan kenara, veya etiket dışarıdayken yaydan kılavuz | Yaydan etikete radyal kılavuz |
| Etiket öneki | `⌀` | `R` |
| Ok uçları | Etiket içerideyken iki, dışarıdayken bir | Bir (yay noktasında) |
| En iyi | Tam dairesel delik veya mil ölçüleri | Eğrisel bir özelliğin bir tarafını işaretleme |

## Etiketi Düzenleme — simple mode

Yerleştirilmiş bir çap ölçüsüne **çift tıklayarak** metin düzenleyiciyi **basit** modda açın. Düzenleyici gösterilen güncel değerle (örn. `⌀10.00`) önceden doldurulur; imleci yerleştirip doğrudan düzenleyebilirsiniz.

| Özellik | Davranış |
|---------|----------|
| Bold / Italic / Font / Height | **Tüm** etikete aynı anda uygulanır |
| Karakter başına biçimlendirme | Desteklenmez |
| `Enter` | Değeri kaydeder ve düzenleyiciyi kapatır |
| Çok satırlı | Desteklenmez |

Tam referans için [Metin Düzenleyici — simple mode](../../interface/text-editor/#simple-mode) sayfasına bakın.

## DXF — DIMENSION diameter nesnesi

Çap ölçüleri, her iki yay noktası konumunu ve ölçülen çap değerini (2 × yarıçap) saklayan, çap türü geometrisiyle `DIMENSION` nesnesi olarak kaydedilir. Tüm özellikler kayıpsız round-trip yapar.


## Birim biçimi ve hassasiyet

Özellikler penceresindeki **Unit Format** özelliği ölçünün nasıl yazılacağını seçer: Scientific, Decimal (varsayılan), Engineering, Architectural, Fractional veya sisteminizin sayı stilini izleyen System. **Precision**, seçeneklerini seçilen biçimin yazdığı şekilde listeler — örneğin Architectural ve Fractional'da inç kesirleri. Bir DXF'in kendi birim biçimi okunur ve yeni ölçülendirmeler her iki ayarı da geçerli [DimensionStyle](../dimension-style/)'dan alır. Kesirler üst üste değil, tek satırda yazılır.

## Ölçü stili

Yeni ölçüler; oklar, uzatma çizgileri, metin, hassasiyet, hizalama, aralık ve çerçeve dahil geçerli [ölçü stilini](../dimension-style/) kopyalar. Değerler oluşturulurken kopyalanır; sonraki stil değişiklikleri mevcut ölçüleri değiştirmez.
