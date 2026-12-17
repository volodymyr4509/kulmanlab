---
title: "Polygon Komutu — merkezden veya kenardan düzgün çokgen çizme"
description: "Polygon komutu, merkezinden ve bir yarıçaptan ya da tek bir kenardan 3 ile 1024 kenarlı düzgün bir çokgen çizer. Sonuç kapalı bir LWPOLYLINE olduğundan tüm polyline düzenleme komutları uygulanır."
keywords: ["CAD çokgen komutu", "düzgün çokgen çizme CAD", "altıgen sekizgen beşgen CAD", "LWPOLYLINE DXF", "kulmanlab"]
group: shapes
order: 10
---

# Polygon

`Çokgen` komutu 3 ile 1024 kenarlı düzgün bir çokgen çizer — tüm kenarlar ve açılar eşittir. Terminale `Çokgen` yazın veya Şekiller panelinde **Çokgen**'e tıklayın. Sonuç **kapalı bir `LWPOLYLINE`** olduğundan, yerleştirildikten sonra diğer [Polyline](../polyline/) nesneleri gibi davranır ve tüm çoklu çizgi düzenlemeleri uygulanır.

## Çokgen çizme

1. `Çokgen` komutunu başlatın ve **kenar sayısını** girin — 3 ile 1024 arasında bir tam sayı — ardından **Enter** veya **Boşluk** tuşuna basın. İstem son kullandığınız sayıyla (ilk seferde 4) dolu gelir; değiştirmek için yazmaya başlayın. Başka her şey reddedilir ve düzeltmeniz için istemde kalır.
2. **Merkeze tıklayın** ya da kesin koordinat için `X,Y` yazıp **Enter** tuşuna basın. Bunun yerine bir kenardan başlamak için önce `K` tuşuna basın (aşağıya bakın).
3. **Yarıçapa tıklayın** — çokgen canlı önizlenir — ya da yarıçapı yazıp **Enter** veya **Space** tuşuna basın.
4. Çokgen yerleştirilir ve komut sona erer.

## Seçenekler

| Seçenek | Tuş | Etki |
|---|---|---|
| Kenar | `K` | İlk nokta, merkez yerine bir kenarın bir ucu olur. İkinci ucu seçin; kalan köşeler saat yönünün tersine, ilk uçtan ikinciye giden kenarın solunda oluşturulur. Merkeze dönmek için `K` tuşuna tekrar basın. |
| İç | `İ` | Varsayılan olarak açıktır ve bir çokgenden diğerine korunur. Açık: köşeler verilen yarıçaplı daire üzerindedir. Kapalı: çokgen o dairenin dışındadır ve her kenarın ortası daire üzerindedir. |

- Tıklama, bir köşeyi (İç açık) ya da bir kenarın ortasını (İç kapalı) tam imlecin olduğu yere koyar; yani imleç yönelimi de belirler.
- Yazılan yarıçapın nişan alacağı bir yön yoktur, bu yüzden çokgen en alt kenarı yatay olacak şekilde durur — açı kilidi açıksa kilitli açıyı izler.
- Her seçenek kendi adımında sunulur ve bir sayı yazılırken bile değiştirilebilir.

## Klavye başvurusu

| Tuş | İşlem |
|---|---|
| `0`–`9`, `.` | Kenar sayısını, yarıçapı, bir koordinatı veya uzunluğu yazma |
| `K` | Kenar seçeneğini açma veya kapatma (ilk nokta adımı) |
| `İ` | İç seçeneğini açma veya kapatma (yarıçap adımı) |
| `Enter` / `Space` | Kenar sayısını veya yarıçapı onaylama |
| `Escape` | İptal |

## DXF — LWPOLYLINE nesnesi

Çokgen, her köşe için bir tepe noktası olan kapalı bir `LWPOLYLINE` olarak kaydedilir; DXF'te özel bir çokgen türü yoktur. Tüm özellikler — tepe noktası koordinatları, renk, katman, çizgi türü, çizgi türü ölçeği ve kalınlık — kayıpsız aktarılır ve her DXF görüntüleyici onu kapalı bir polyline olarak okur.
