---
title: Circle Komutu — Merkez, Çap, 2 ve 3 Noktalı Daireler
description: Circle komutu merkez ve yarıçap ya da çaptan, bir çapın iki ucundan veya üç noktadan daire çizer. Tutamaçlar sürükleyerek yeniden boyutlandırır ve DXF'te CIRCLE nesnesi olarak round-trip yapar.
keywords: [CAD circle komutu, CAD daire çiz, daire yarıçap girişi, tutamaçla daire yeniden boyutlandır, DXF CIRCLE nesnesi, daire yarıçap ölçüsü, kulmanlab]
group: shapes
order: 4
---

# Circle

`Daire` komutu daireyi dört yoldan biriyle çizer; başlangıçtaki yol merkez ve yarıçaptır. Merkezi tıkladıktan sonra yarıçapı ya tuvalde ikinci bir noktayı tıklayarak ya da kesin bir sayı girerek ayarlayabilirsiniz — her iki seçenek de aynı anda kullanılabilir.

## Daire Çizimi

1. Terminale `Daire` yazın veya araç çubuğundaki **Circle** düğmesine basın.
2. **Merkez noktasını tıklayın** veya kesin koordinat için `X,Y` yazıp **Enter** tuşuna basın.
3. Yarıçapı ayarlayın — ya:
   - Tuvalde **herhangi bir noktayı tıklayın** — merkezden olan mesafe yarıçap olur, ya da
   - **Yarıçapı girin** ve kesin değer için **Enter** tuşuna basın.

Daire hemen yerleştirilir ve komut tamamlanır.

```
  merkez ●
         \  yarıçap çizgisi (önizleme)
          \
           ● ← buraya tıklayın veya sayı girin
```

Yarıçap aşamasında canlı önizleme, imlecin geçerli mesafesinde daireyi gösterir ve merkezden geçerli noktaya bir yarıçap çizgisi çizer.

## Merkez Koordinatı Girişi

Tıklamak yerine merkez konumunu girebilirsiniz:

1. X değerini yazın.
2. `,` tuşuna basın — terminal `[X], [Y{imleç}]` gösterir.
3. Y değerini yazın.
4. Merkezi yerleştirmek ve yarıçap girişine geçmek için **Enter** tuşuna basın.

## Klavyeden Yarıçap Girişi

Merkezi yerleştirdikten sonra giriş hemen yarıçap değerini oluşturur:

| Tuş | İşlem |
|-----|-------|
| `0`–`9`, `.` | Yarıçap değerine rakam ekler |
| `Backspace` | Son girilen karakteri siler |
| `Enter` | Dairey girilen yarıçapla yerleştirir |

Biriken değer terminal isteminde gösterilir (`Yarıçap girin veya [Çap (D)=kapalı]:` sonrasında). Önizleme yazılan yarıçapı gösterecek şekilde güncellenir; imleç yarıçap çizgisi işaretinin yönünü belirler.

## Daire çizmenin diğer yolları

| Yol | Nasıl | Sonra seçin |
|---|---|---|
| Merkez, yarıçap | varsayılan | merkez, sonra yarıçap |
| Merkez, çap | yarıçap isteminde `D` tuşuna basın | merkez, sonra çap |
| 2 nokta | ilk istemde `2P` yazın | bir çapın iki ucu |
| 3 nokta | ilk istemde `3P` yazın | daire üzerinde üç nokta |

Yolu **Circle** düğmesindeki oktan veya düğmeyi basılı tutarak da seçebilirsiniz. Komut, sayfa yeniden yüklenene kadar son dairenin çizildiği yolla başlar. Tek bir doğru üzerindeki üç nokta daire oluşturmaz, bu yüzden üçüncüyü yeniden seçebilirsiniz. Seçenek harfleri arayüz diline uyar.

## Klavye Referansı

| Tuş | İşlem |
|-----|-------|
| `0`–`9`, `.`, `-` | X koordinatı girişini başlatır (nokta seçimi) veya yarıçap rakamı (yarıçap istemi; `-` yok) |
| `,` | X'i kilitler ve Y girişine geçer (merkez aşaması) |
| `2P`, `3P` | 2 nokta veya 3 nokta çizim yoluna geçer (ilk istem) |
| `D` | Yarıçap yerine çap verir (yarıçap istemi) |
| `Backspace` | Son girilen karakteri siler |
| `Enter` / `Boşluk` | Yazılan koordinatı veya yarıçapı onaylar |
| `Escape` | İptal eder ve sıfırlar |

## Tutamaç Düzenleme — Yarıçapı Değiştirme

Seçili daire beş tutamaç gösterir:

| Tutamaç | Konum | Ne yapar |
|---------|-------|----------|
| **Merkez** | Merkez noktası | Tüm daireyi taşır; yarıçap değişmez |
| **Sol** | En sol nokta (merkez − yarıçap) | Yeni yarıçap = merkezden mesafe olarak ayarlamak için sürükleyin |
| **Sağ** | En sağ nokta (merkez + yarıçap) | Yeni yarıçap = merkezden mesafe olarak ayarlamak için sürükleyin |
| **Üst** | En yüksek nokta | Yeni yarıçap = merkezden mesafe olarak ayarlamak için sürükleyin |
| **Alt** | En alçak nokta | Yeni yarıçap = merkezden mesafe olarak ayarlamak için sürükleyin |

Dört kardinal tutamacın tamamı aynı şekilde davranır — yeni yarıçap, merkezden sürükleme konumuna olan mesafedir. Merkez sabit kalır.

## Daire Seçimi

| Yöntem | Davranış |
|--------|----------|
| **Tıklama** | Tıklama dairenin yakınına denk gelirse seçer |
| **Sağa sürükleme** (katı) | Tüm sınırlayıcı kare (merkez ± yarıçap) çerçevenin içinde olmalıdır |
| **Sola sürükleme** (çapraz) | Çerçeve sınırını kesen veya ona değen dairesel herhangi bir parça seçer |

## Desteklenen Düzenleme Komutları

| Komut | Daireye ne olur |
|-------|----------------|
| [Move](../move/) | Merkezi taşır; yarıçap değişmez |
| [Copy](../copy/) | Yeni merkezde özdeş daire oluşturur |
| [Rotate](../rotate/) | Merkezi temel nokta etrafında döndürür; yarıçap değişmez |
| [Mirror](../mirror/) | Merkezi ayna ekseni boyunca yansıtır; yarıçap değişmez |
| [Scale](../scale/) | Merkez konumunu ölçekler ve yarıçapı ölçek faktörüyle çarpar |
| [Offset](../offset/) | Daha büyük veya daha küçük yarıçaplı eşmerkezli daire oluşturur |
| [Trim](../trim/) | Dairenin kesişimler arasındaki kısmını keser ve geriye yay bırakır |
| [Fillet](../fillet/) | Daireyi teğet bir yayla başka bir nesneye bağlar |
| [Delete](../delete/) | Daireyi siler |

## Özellikler

**Genel**

| Özellik | Varsayılan | Değer |
|---------|-----------|-------|
| Renk | 256 (ByLayer) | ACI renk indeksi |
| Katman | `0` | Katman ataması |
| Çizgi türü | ByLayer | Adlandırılmış çizgi türü deseni |
| Çizgi türü ölçeği | 1 | Çizgi türü deseni ölçek faktörü |
| Lineweight | ByLayer | Ekranda ve baskıda çizgi kalınlığı |

**Geometri**

| Özellik | Değer |
|---------|-------|
| Merkez X / Merkez Y | Merkez noktasının koordinatları |
| Yarıçap | Çizim birimlerinde daire yarıçapı |

## Circle - Arc Karşılaştırması — Ne Zaman Ne Kullanılır

| | Circle | Arc |
|---|--------|-----|
| Kapsam | Tam 360° | Kısmi — başlangıç ve bitiş açısıyla tanımlanır |
| Nasıl çizilir | Merkez + yarıçap | Eğri üzerinde üç nokta veya [diğer yollar](../arc/) |
| Klavye girişi | Yarıçap veya çap | Yönteme göre açı, kiriş uzunluğu, yarıçap veya yön |
| Yeniden boyutlandırma tutamacı | 4 kardinal nokta | Başlangıç ve bitiş noktaları (açı + yarıçap) |
| Ölçülendirme | Yarıçap: [Dim Radius](../dim-radius/) · Çap: [Dim Diameter](../dim-diameter/) | [Dim Radius](../dim-radius/) · [Dim Diameter](../dim-diameter/) |
| En iyi | Tam delikler, cıvata delikleri, dairesel özellikler | Yuvarlamalar, kısmi eğriler, yay yolları |

## DXF — CIRCLE Nesnesi

Daireler DXF dosyasında `CIRCLE` nesnesi olarak kaydedilir. Merkez koordinatları, yarıçap, renk, katman, çizgi türü, çizgi türü ölçeği ve çizgi kalınlığı kayıpsız gidip gelir. DXF uyumlu her uygulama bunları standart daire olarak okur.
