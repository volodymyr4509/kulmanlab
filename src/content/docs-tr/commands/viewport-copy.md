---
title: ViewportCopy Komutu — Görünüm Penceresini Kopyala
description: ViewportCopy komutu seçili görünüm penceresini aynı yerleşimde yeni bir konuma kopyalar; ölçek ve model görünümü ayarlarını korur. Kesin koordinat girişi, açı kilidi ve yazılan mesafeyi destekler.
keywords: [CAD viewport copy komutu, görünüm penceresini kopyala CAD, yerleşim viewport kopyala, kulmanlab]
group: layouts
order: 2
---

# ViewportCopy

`GörünümPenceresiKopyala` komutu, bir görünüm penceresini ölçeğini ve model merkezini koruyarak yeni bir konuma kopyalar. Yalnızca yerleşim uzayında kullanılabilir.

## Görünüm penceresi kopyalama

1. Bir kâğıt yerleşimi sekmesine geçin.
2. İsterseniz önceden seçmek için bir görünüm penceresinin kenarlığına tıklayın.
3. Terminale `GörünümPenceresiKopyala` yazın veya soldaki Viewport panelinde **Görünüm penceresini kopyala** düğmesine tıklayın.
4. Önceden pencere seçilmediyse kopyalanacak **pencerenin kenarlığına tıklayın**.
5. **Temel noktaya tıklayın** — yer değiştirmenin referansı. Ya da kesin koordinat için `X,Y` yazıp **Enter** tuşuna basın.
6. **Hedefe tıklayın** — görünüm penceresi temel→hedef kaymasına yerleştirilir. Koordinat girişi veya açı kilidi de kullanılabilir.

Yerleştirdikten sonra komut etkin kalır — aynı görünüm penceresinin bir kopyasını daha yerleştirmek için başka bir hedefe tıklayın. Bitirmek için **Enter**, **Boşluk** veya **Escape** tuşuna basın.

## Koordinat Girişi

Temel nokta ve hedef adımlarında tıklamak yerine kesin koordinat yazabilirsiniz:

1. X değerini yazın.
2. `,` tuşuna basın — terminal `[X], [Y{imleç}]` gösterir.
3. Y değerini yazın.
4. Onaylamak için **Enter** tuşuna basın.

## Açı Kilidi ve Kesin Mesafe

Temel nokta ayarlandıktan sonra imleç hizalandığında komut açı izleme adımına (varsayılan 45°) yapışır. Kilitliyken:

- Önizleme eksene yapışır.
- Kopyayı kilitli yön boyunca tam o kaymaya yerleştirmek için bir mesafe yazıp **Enter** tuşuna basın.

| Tuş | İşlem |
|-----|-------|
| `0`–`9`, `.` | Mesafe değerine rakam ekler |
| `-` | Negatif mesafe (yönü tersine çevirir; yalnızca ilk karakter) |
| `Backspace` | Son yazılan karakteri siler |
| `Enter` | Kopyayı yazılan mesafeye yerleştirir |

## Klavye Referansı

| Tuş | İşlem |
|-----|-------|
| `0`–`9`, `.`, `-` | X koordinatı girişini veya açı kilitliyken mesafeyi başlatır |
| `,` | X'i kilitler ve Y girişine geçer |
| `Enter` | Yazılan koordinatı veya mesafeyi onaylar |
| `Enter` / `Boşluk` | Bitirir (devam eden giriş yokken) |
| `Escape` | İptal eder ve sıfırlar |

## Notlar

- ViewportCopy yalnızca bir kâğıt yerleşimi sekmesi etkinken kullanılabilir.
- Kopyalanan görünüm penceresi orijinalle aynı ölçeği, model merkezini, kilit durumunu ve boyutları devralır.
- Sıfırdan yeni bir görünüm penceresi oluşturmak için [ViewportRectangle](../viewport-rectangle/) kullanın.
