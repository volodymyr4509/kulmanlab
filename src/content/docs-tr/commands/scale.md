---
title: Scale Komutu — Nesneleri Temel Noktaya Göre Eşit Ölçekle
description: Scale komutu seçili nesneleri sabit bir temel nokta etrafında yazılan çarpanla eşit ölçekler. Çarpanı yazın veya imleci hareket ettirerek canlı önizlemeyle belirleyin. 1'den büyük çarpan büyütür, küçük olan küçültür. Her nesne türü desteklenir.
keywords: [CAD scale komutu, nesneleri ölçekle CAD, ölçek faktörü, eşit ölçekleme CAD, büyüt küçült, kulmanlab]
group: edit
order: 5
---

# Scale

`Ölçekle` komutu, seçili nesneleri temel noktaya göre eşit şekilde büyütür veya küçültür — temel noktadan olan tüm mesafeler aynı faktörle çarpılır. Temel nokta yerinde kalır; diğer her şey orantılı olarak hareket eder ve yeniden boyutlandırılır.

## İki Başlatma Yöntemi

**Önce seç, sonra ölçekle** — nesneleri seçin, ardından etkinleştirin:

1. Tuvalde bir veya daha fazla nesne seçin.
2. Terminale `Ölçekle` yazın veya araç çubuğundaki **Scale** düğmesine basın.
3. **Temel noktayı tıklayın** veya kesin koordinat için `X,Y` yazıp **Enter** tuşuna basın.
4. Faktörü belirlemek için **imleci hareket ettirip tıklayın** ya da **yazıp** **Enter** tuşuna basın.

**Etkinleştir, sonra seç** — seçim olmadan komutu başlatın:

1. `Ölçekle` yazın veya araç çubuğu düğmesine basın.
2. **Nesneleri seçin** — tıklayın veya sürükleyin.
3. Seçimi onaylamak için **Enter** veya **Boşluk** tuşuna basın.
4. **Temel noktayı tıklayın** (koordinat girişi kullanılabilir), ardından faktörü belirtin.

```
  Önce:          Sonra (2×):      Sonra (0.5×):
  ● [■■■]  →  ● [████████]  →  ● [■]
```

Temel noktayı ayarladıktan sonra canlı önizleme hayaleti imleç faktörünü takip eder.

## Ölçek Faktörü Girişi

Temel nokta yerleştirildikten sonra terminal `Ölçek çarpanını girin veya [Kopya=kapalı]:` gösterir ve klavye girişini bekler:

| Tuş | İşlem |
|-----|-------|
| `0`–`9`, `.` | Faktöre rakam ekler |
| `Backspace` | Son yazılan karakteri siler |
| `K` | Kopya seçeneğini açar veya kapatır |
| `Enter` / `Boşluk` | Yazılan faktörle ölçeklemeyi uygular |

Faktör pozitif bir sayı olmalıdır; eksi işareti yok sayılır. Yaygın değerler:

| Faktör | Etki |
|-------|-------|
| `2` | Tüm boyutları iki katına çıkarır |
| `0.5` | Tüm boyutları yarıya indirir |
| `1.5` | %50 büyütür |

İmleci hareket ettirirken veya yazarken seçim yeni boyutuyla önizlenir. Sürüklerken, imleç temel noktadan seçimin uzun kenarının yarısı kadar uzaktayken faktör 1, bu mesafenin iki katında 2'dir ve istem bunu gösterir.

## Kopya seçeneği

Faktör isteminde `[Kopya=kapalı]` seçeneğini `[Kopya=açık]` yapmak için `K` yazın: ölçeklenen nesneler kopya olarak eklenir, orijinaller olduğu gibi kalır. Her Scale, Kopya kapalı olarak başlar.

## Klavye Referansı

| Tuş | İşlem |
|-----|-------|
| `Enter` / `Boşluk` | Seçimi onaylar |
| `0`–`9`, `.`, `-` | X koordinatı girişini başlatır (temel nokta aşaması) |
| `0`–`9`, `.` | Ölçek faktörünü yazar (faktör aşaması) |
| `,` | X'i kilitler ve Y girişine geçer (temel nokta aşaması) |
| `K` | Kopya seçeneğini açar veya kapatır (faktör aşaması) |
| `Backspace` | Son girilen karakteri siler |
| `Enter` | Koordinatı onaylar veya ölçeği uygular |
| `Escape` | İptal eder ve sıfırlar |

## Komut Sırasında Nesne Seçimi

| Yöntem | Davranış |
|--------|----------|
| **Tıklama** | İmlecin altındaki nesneyi değiştirir |
| **Sağa sürükleme** (katı) | Tamamen çerçeve içindeki nesneleri ekler |
| **Sola sürükleme** (çapraz) | Çerçeve sınırını kesen nesneleri ekler |
| **Enter** / **Boşluk** | Seçimi onaylar |

## Ne Ölçeklenir

| Nesne | Ne değişir |
|-------|-----------|
| Çizgi | Her iki uç nokta tabana göre ölçeklenir |
| Daire | Merkez ölçeklenir; yarıçap faktörle çarpılır |
| Yay | Merkez ölçeklenir; yarıçap faktörle çarpılır; açılar değişmez |
| Elips | Merkez ölçeklenir; her iki yarıçap faktörle çarpılır |
| Çoklu çizgi / Dikdörtgen | Her köşe tabana göre ölçeklenir |
| Metin | Ekleme noktası ölçeklenir; metin yüksekliği faktörle çarpılır |
| Spline | Tüm kontrol köşeleri / uyum noktaları tabana göre ölçeklenir |
