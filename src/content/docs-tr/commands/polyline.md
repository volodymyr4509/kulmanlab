---
title: Polyline Komutu — Çok Segmentli Yolları Tek Nesne Olarak Çiz
description: Polyline komutu, tek bir LWPOLYLINE nesnesi olarak saklanan herhangi sayıda bağlantılı düz veya yay segmenti çizer. Teğet devamlı yay segmentleri için Y ile Yay modunu açın. Köşe ve segment orta noktası tutamaçları, düz veya eğri her bölümü sonradan yeniden şekillendirir.
keywords: [CAD polyline komutu, çoklu çizgi çiz CAD, çok segmentli yol CAD, çoklu çizgi yay segmenti, LWPOLYLINE bulge, LWPOLYLINE DXF, çoklu çizgiyi yeniden şekillendir, köşe tutamacı CAD, çoklu çizgi ofseti, kulmanlab]
group: shapes
order: 2
---

# Polyline

`ÇokluÇizgi` komutu, tek bir `LWPOLYLINE` nesnesi olarak saklanan herhangi sayıda düz veya yay segmentinden oluşan bağlantılı yol çizer. Tüm yol tek bir nesne olduğundan, seçmek her segmenti aynı anda seçer — tüm şekli tek bir işlemle taşıyın, döndürün veya ölçeklendirin. Bu, her segmentin bağımsız nesne olduğu zincirleme [Lines](../line/) komutundan temel farktır.

Çoklu çizgiler ayrıca **kapatılabilir**: [Rectangle](../rectangle/) komutu kapatma bayrağı ayarlanmış aynı `LWPOLYLINE` nesnesini kullanır.

## Çoklu Çizgi Çizimi

1. Terminale `ÇokluÇizgi` yazın veya araç çubuğundaki **Polyline** düğmesine basın.
2. **Birinci noktayı tıklayın** veya kesin koordinat için `X,Y` yazıp **Enter** tuşuna basın.
3. **Her sonraki noktayı tıklayın** — her tıklama bir segment ekler. Her adımda koordinat girişi çalışır.
4. Tamamlamak için **Enter** veya **Boşluk** tuşuna basın (en az 2 yerleştirilen nokta gerekir).

```
  ●──────●
  1.    2.
          \
           \  3. segment (devam ediyor — imleç burada)
            ●  ← eklemek için tıkla, tamamlamak için Enter/Boşluk
```

Herhangi bir zamanda **Escape** tuşuna basmak tüm yerleştirilen noktaları iptal eder ve komuttan çıkar.

## Kapatma ve Geri Alma

- **Geri al** (`G`), ilk segmentten itibaren, son segmenti geri alır ve ondan önceki köşeden devam eder.
- **Kapat** (`K`), ikinci segmentten itibaren, ilk köşeye dönen bir segment daha çizer ve kapalı bir çoklu çizgiyi bitirir. Yay modunda kapatma segmenti, sonuncuya teğet bir yaydır.

Harfler arayüz diline uyar.

## Yay segmenti çizme

Yay modunu değiştirmek için ilk köşe noktasından sonra herhangi bir noktada **Y** tuşuna basın — bu, [Rotate](../rotate/)'in `Kopya` seçeneğinin kullandığı aynı satır içi seçenek desenidir. İstem geçerli durumu `[Yay=açık]` / `[Yay=kapalı]` olarak gösterir; **Y** tuşuna tekrar basmak onu geri çevirir, böylece düz ve yay segmentleri bir çoklu çizgide serbestçe karıştırılabilir.

Yay modu açıkken, her yeni segment teğet-devam yayıdır — hemen öncesinde gelen şeye teğet olarak başlar (önceki çizgi segmentinin yönü veya önceki yayın bitiş teğeti); ilk segment, teğet olacağı hiçbir şey olmadığından varsayılan olarak doğuya yönelir.

## Koordinat Girişi

Tıklamak yerine herhangi bir köşe için kesin konum girin:

1. X değerini yazın.
2. `,` tuşuna basın — terminal `[X], [Y{imleç}]` gösterir.
3. Y değerini yazın.
4. Köşeyi yerleştirmek için **Enter** tuşuna basın.

## Açı Kilidi ve Kesin Segment Uzunluğu

Herhangi iki ardışık nokta arasında [Line](../line/) komutundakiyle aynı açı kilitleme mantığı uygulanır. Bir eksene kilitlendiğinde:

| Tuş | İşlem |
|-----|-------|
| `0`–`9`, `.` | Segment uzunluğuna rakam ekler |
| `-` | Negatif uzunluk — eksen boyunca yönü değiştirir (yalnızca ilk karakter) |
| `Backspace` | Son girilen karakteri siler |
| `Enter` | Sonraki noktayı girilen mesafeye yerleştirir |

Geçerli biriktirilen uzunluk terminal isteminde gerçek zamanlı görüntülenir. Kilitliyken tıklama eksene yansıtılır, bu nedenle yeni köşe tam olarak eksen üzerinde yer alır.

## Klavye Referansı

| Tuş | İşlem |
|-----|-------|
| `0`–`9`, `.`, `-` | X koordinatı girişini veya açı kilitliyken segment uzunluğunu başlatır |
| `,` | X'i kilitler ve Y girişine geçer |
| `Y` | Sonraki segment için Yay modunu değiştirir (ilk köşe noktasından sonra, devam eden giriş yokken) |
| `G` | Son segmenti geri alır (ilk segmentten itibaren, devam eden giriş yokken) |
| `K` | Çoklu çizgiyi kapatır ve bitirir (ikinci segmentten itibaren, devam eden giriş yokken) |
| `Backspace` | Son girilen karakteri siler |
| `Enter` | Girilen koordinatı veya uzunluğu onaylar ya da giriş yoksa ve ≥ 2 nokta varsa çoklu çizgiyi tamamlar |
| `Boşluk` | Çoklu çizgiyi tamamlar (giriş devam etmiyorken Enter ile aynı) |
| `Escape` | Tüm noktaları iptal eder ve çıkar |

## Tutamaç Düzenleme — Köşeler ve Segment Orta Noktaları

Seçili çoklu çizgi iki tür tutamaç gösterir:

| Tutamaç | Konum | Ne yapar |
|---------|-------|----------|
| **Köşe** | Her yerleştirilen noktada | Sürükleyerek köşeyi taşıyın; tüm bağlı segmentler uzar |
| **Segment ortası** | Her segmentin merkezi | Sürükleyerek segmentin **her iki** uç noktasını birlikte taşıyın, uzunluğunu ve açısını koruyarak |

Segment orta nokta tutamacı çoklu çizgilere özgüdür — tek bir segmentin uzunluğunu değiştirmeden yatay olarak kaydırmanızı sağlar. [Line](../line/) komutunda orta nokta tutamacı bunun yerine tüm nesne için Move komutunu etkinleştirir.

Bir **yay segmenti** de düz segment gibi tutulur — uç köşelerden birini veya segment orta noktası tutamacını sürüklemek yayı yeniden şekillendirir; bulge değeri (kapsanan açı) sabit tutulur ve yay yeni konumdan geçecek şekilde yeniden uydurulur; [Arc](../arc/) nesnesinin kendi tutamaçlarıyla aynı davranış.

Tüm çoklu çizgiyi taşımak için ayrı bir tutamaç yoktur. Tüm yolu taşımak için [Move](../move/) komutunu kullanın.

## Çoklu Çizgi Seçimi

| Yöntem | Davranış |
|--------|----------|
| **Tıklama** | Tıklama herhangi bir segmentin algılama alanı içindeyse seçer |
| **Sağa sürükleme** (katı) | Tüm köşelerin çerçeve içinde olması gerekir |
| **Sola sürükleme** (çapraz) | Çerçeve sınırını kesen herhangi bir segment tüm çoklu çizgiyi seçer |

Çoklu çizgi tek bir nesne olduğundan, herhangi bir segmente dokunan çapraz seçim tüm segmentleri seçer.

## Desteklenen Düzenleme Komutları

Çoklu çizgiler her genel dönüşümü, ayrıca ofset, kırpma, uzatma, fillet ve pah kırmayı destekler — Chamfer dışında hepsi yay segmentlerini tam destekler; Chamfer yalnızca **düz** segment seçer (yay segmentine pah kırılamaz — bunun yerine [Fillet](../fillet/) kullanın veya önce onu kırpın):

| Komut | Çoklu çizgiye ne olur |
|-------|----------------------|
| [Move](../move/) | Tüm köşeleri eşit kaymaya taşır |
| [Copy](../copy/) | Yeni konumda özdeş çoklu çizgi oluşturur |
| [Rotate](../rotate/) | Tüm köşeleri seçilen temel nokta etrafında döndürür |
| [Mirror](../mirror/) | Tüm köşeleri ayna ekseni boyunca yansıtır |
| [Scale](../scale/) | Tüm köşeleri temel noktadan eşit ölçekler |
| [Offset](../offset/) | Sabit dik mesafede paralel çoklu çizgi oluşturur — yay segmentleri bağımsız bir [Arc](../arc/) gibi yeni bir yarıçapa ofsetlenir |
| [Trim](../trim/) | İki kesişim noktası arasındaki bölümü, düz veya yay segmentlerinde aynı şekilde kaldırır |
| [Extend](../extend/) | İlk veya son segmenti bir sonraki sınıra kadar uzatır — uçtaki yay segmenti kendi dairesi boyunca uzar |
| [Fillet](../fillet/) | İki **komşu** segment arasındaki köşeyi, düz veya yay, çoklu çizgiye yeni bir bulge segmenti olarak eklenen bir teğet yayla yuvarlar |
| [Chamfer](../chamfer/) | Yalnızca iki **komşu düz** segment arasındaki köşeyi pahlar; o köşedeki yay segmenti seçimde atlanır |
| [Explode](../explode/) | Çoklu çizgiyi segment başına bir tane olmak üzere bağımsız çizgi ve yay varlıklarına ayırır |
| [Delete](../delete/) | Çoklu çizgiyi çizimden siler |

Bir çoklu çizgi segmentini kendi komşu segmenti dışında bir şeye karşı filletlemek, yerinde basit bir düzenleme olarak kalmaz — sonucu görmek için (fillet yayıyla birleştirilmiş tek bir yeni çoklu çizgi) [Fillet](../fillet/) sayfasına bakın.

## Özellikler

**Genel**

| Özellik | Varsayılan | Değer |
|---------|-----------|-------|
| Renk | 256 (ByLayer) | ACI renk indeksi |
| Katman | `0` | Katman ataması |
| Çizgi türü | ByLayer | Adlandırılmış çizgi türü deseni |
| Çizgi türü ölçeği | 1 | Çizgi türü deseni ölçek faktörü |
| Kalınlık | 0 | Ekstrüzyon kalınlığı |

**Geometri**

| Özellik | Değer |
|---------|-------|
| Kapalı | Son köşenin birinciye bağlanıp bağlanmadığı |
| Köşe sayısı | Toplam köşe sayısı |
| Köşeler | Tüm köşe koordinatlarının listesi |

## Polyline - Line Karşılaştırması — Ne Zaman Ne Kullanılır

| | Polyline | Line |
|---|---------|------|
| Nesne sayısı | Tüm yol için bir `LWPOLYLINE` | Segment başına bir `LINE` |
| Kapalı şekil | Evet (kapatma bayrağı) | Hayır |
| Yay segmentleri | Evet, `Yay` seçeneğiyle segment bazında | Hayır — eğri bir segment ayrı bir [Arc](../arc/) nesnesi gerektirir |
| Trim / Extend | Evet | Evet — segment bazında |
| Orta nokta tutamacı | Tüm segmenti taşır | Nesne için Move'u etkinleştirir |
| En iyi | Bütün kalan kontürler, ana hatlar, şekiller | İnşaat çizgileri, kırpılacak geometri |

## DXF — LWPOLYLINE Nesnesi

Çoklu çizgiler DXF dosyasında `LWPOLYLINE` nesneleri olarak saklanır. Köşe koordinatları, kapatma bayrağı, renk, katman, çizgi türü, çizgi türü ölçeği ve kalınlık dahil tüm özellikler kayıpsız round-trip yapar. [Rectangle](../rectangle/) komutuyla çizilen dikdörtgenler de `LWPOLYLINE` (kapalı, dört köşe) olarak saklanır ve DXF seviyesinde ayırt edilemez.

Her köşe ayrıca bir **bulge** (DXF grup kodu 42) taşır — sonraki köşeye düz segment için 0, eğri segment için işaretli çeyrek açı tanjantı değeri (pozitif değer saat yönünün tersine, negatif saat yönünde döner). Bulge değerleri kayıpsız round-trip yapar; böylece başka bir CAD uygulamasının DXF'inden içe aktarılan yay segmentli bir çoklu çizgi, burada Yay seçeneğiyle çizilmiş gibi görüntülenir, seçilir, tutamaçla düzenlenir, kırpılır, uzatılır ve taranır.

Herhangi bir DXF uyumlu uygulamadan (LibreCAD, FreeCAD vb.) gelen `LWPOLYLINE` nesneleri düzenleyicide tam olarak düzenlenebilir çoklu çizgiler olarak döner.
