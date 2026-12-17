---
title: Match Properties — KulmanLab CAD'de Nesne Özelliklerini Kopyala
description: MatchProperties komutu, renk, katman ve diğer paylaşılan özellikleri kaynak nesneden bir veya daha fazla hedef nesneye kopyalar. Masaüstü CAD araçlarıyla aynı şekilde özellikleri eşleştirir.
keywords: [match properties CAD, nesne özelliklerini kopyala, MATCHPROP, katman renk eşleştir, özellikleri aktar, kulmanlab match properties, özellikleri boyayı, katman kopyala CAD]
group: style
order: 1
---

# Match Properties

`ÖzellikleriEşleştir` komutu, **görsel ve katman özelliklerini** kaynak nesneden bir veya daha fazla hedef nesneye kopyalar. Yalnızca kaynak ve hedef nesne türleri arasında paylaşılan özellikler aktarılır — geometri hiçbir zaman değiştirilmez.

## Nasıl Etkinleştirilir

Kontur panelindeki **Match Properties** araç çubuğu düğmesine (boya rulosu simgesi) tıklayın veya terminale `ÖzellikleriEşleştir` yazın.

## İş Akışı

**Önce etkinleştir, sonra kaynak seç:**

1. Hiçbir şey önceden seçilmemişken `ÖzellikleriEşleştir` yazın veya araç çubuğu düğmesine tıklayın.
2. **Kaynak nesneyi tıklayın** — özelliklerini kopyalamak istediğiniz nesne.
3. Kaynak özelliklerini uygulamak için **her hedef nesneyi tıklayın**. Nesneleri teker teker tıklayabilirsiniz.
4. Bir gruba tek seferde uygulamak için hedeflerin çevresinde **bir seçim kutusunun iki köşesine tıklayın**.
5. Bitirmek için **Enter** veya **Escape** tuşuna basın.

**Kaynağı önceden seç, sonra etkinleştir:**

1. Tek bir nesneyi seçmek için tıklayın.
2. `ÖzellikleriEşleştir`'i etkinleştirin. Seçilen nesne otomatik olarak kaynak olarak kullanılır.
3. Hedef nesneleri tıklayın veya sürükleyerek seçin, ardından bitirmek için **Enter** veya **Escape** tuşuna basın.

## Hangi Özellikler Kopyalanır

Neyin kopyalanacağı, kaynak ile hedefin ortak yönlerine bağlıdır:

| Özellik | Şunlar arasında kopyalanır |
|----------|----------------|
| **Renk**, **Katman** | Herhangi iki nesne |
| **Çizgi kalınlığı**, **Çizgi türü**, **Çizgi türü ölçeği** | Şunlardan herhangi ikisi: çizgiler, çoklu çizgiler, daireler, yaylar, elipsler, spline'lar, ölçüler, kılavuzlar — aynı türde olmaları gerekmez |

Kaynak ve hedef aynı türdeyse (örneğin ikisi de ölçü), türe özgü özellikler de kopyalanır — metin yüksekliği, ok boyutu, uzatma çizgisi ayarları ve benzerleri ya da bir taramanın deseni, ölçeği ve açısı.

Geometri (koordinatlar, yarıçap, uzunluk vb.) hiçbir zaman etkilenmez.

## Klavye Referansı

| Tuş | İşlem |
|-----|--------|
| `Enter` / `Boşluk` | Komutu bitirir (kaynak seçildikten sonra) |
| `Escape` | Uygulamayı bitirir (kaynak ayarlanmışsa) veya iptal eder |

## Davranış Ayrıntıları

- Kaynak nesnenin kendisi hiçbir zaman değiştirilmez.
- Her tıklama veya sürükleyerek seçim kaynak özelliklerini anında uygular — onay adımı yoktur.
- Alan seçimi standart kuralları izler: **sağa** sürükleme katı seçim (tamamen içine alınmış), **sola** sürükleme çapraz seçim (herhangi bir kesişim).
- Kaynak nesneyi hedef olarak tıklamak yok sayılır.
- Metin içeren nesnelerde metnin kendisi, yazı tipi, kalın ve italik hiçbir zaman kopyalanmaz. **Metin** ve **Çoklu Göstergeler** kaynağın metin yüksekliğini alır (kendi yüksekliği olan parçalar buna göre ölçeklenir); **Ölçüler** onu diğer özelliklerle birlikte kopyalar, ancak özel metin geçersiz kılmasını kopyalamaz.

## İlgili Komutlar

- [LayerMatch](../layer-match/) — seçili nesneleri kaynakla aynı katmana taşır (yalnızca katman özelliği)
- [LayerMakeCurrent](../layer-make-current/) — tıklanan nesneden mevcut çizim katmanını ayarlar
