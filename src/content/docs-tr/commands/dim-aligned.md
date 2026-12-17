---
title: Dimension Aligned — Herhangi Bir Açıda Gerçek Mesafe Ölçüleri
description: Dimension Aligned komutu, iki nokta arasındaki gerçek düz çizgi mesafesini ölçer. Ölçü çizgisi, p1→p2 çizgisine paralel olarak herhangi bir açıda uzanır — yalnızca yatay veya dikeyyle sınırlı olan Dimension Linear'den farklıdır. DXF'de DIMENSION nesnesi olarak tam round-trip.
keywords: [CAD dimension aligned, dimaligned, köşegen ölçü CAD, gerçek mesafe ölçüsü, açılı ölçü CAD, kulmanlab]
group: markup
order: 5
---

# Dimension Aligned

`ÖlçüHizalı` komutu (kısaltma `dal`), iki nokta arasındaki **gerçek düz çizgi mesafesini** ölçen bir ölçü yerleştirir. Ölçü çizgisi iki noktayı birleştiren doğruya paraleldir, bu yüzden her açıda olabilir. Yalnızca yatay veya dikey olan [Dimension Linear](../dim-linear/) komutundan temel farkı budur.

## Hizalı Ölçünün Anatomisi

```
     ●  p2
    /|
   / |  (uzatma çizgisi 2, ölçü çizgisine dik)
  /  |
 /←5.00→/
/  /
●  /  (uzatma çizgisi 1, ölçü çizgisine dik)
p1
```

- **Uzatma çizgileri** — ölçü çizgisine dik, ölçülen her noktadan çizilir.
- **Ölçü çizgisi** — p1→p2'ye paralel, imleç konumuna göre bir tarafa kaydırılmış.
- **Değer** — gerçek Öklid mesafesi `|p1 – p2|`.

## Hizalı Ölçü Yerleştirme

1. Terminale `ÖlçüHizalı` (veya `dal`) yazın ya da araç çubuğundaki **Ölçü hizalı** düğmesine tıklayın.
2. **Birinci uzatma çizgisi başlangıç noktasını tıklayın** (p1) veya tam koordinat için `X,Y` yazıp **Enter** tuşuna basın.
3. **İkinci uzatma çizgisi başlangıç noktasını tıklayın** (p2). Koordinat girişi burada da çalışır.
4. **İmleci bir tarafa hareket ettirin** — ölçü çizgisinin dikey kaydırma miktarını ayarlamak için.
5. **Tıklayın** — ya da kesin yerleştirme için kaydırma mesafesi yazıp **Enter** tuşuna basın.

## Yazılan Kaydırma Mesafesi

Yerleştirme sırasında bir sayı yazarak ölçü çizgisini p1→p2 çizgisinden tam dikey mesafeye sabitleyebilirsiniz:

| Tuş | İşlem |
|-----|--------|
| `0`–`9`, `.` | Kaydırmaya rakam ekler |
| `Backspace` | Son girilen karakteri siler |
| `Enter` / `Boşluk` | Yazılan kaydırmaya yerleştirir |

İmleç tarafı, ölçü çizgisinin hangi tarafta görüneceğini belirler.

## Klavye Referansı

| Tuş | İşlem |
|-----|--------|
| `0`–`9`, `.`, `-` | X koordinatı girişini başlatır (p1/p2 aşamaları) veya kaydırma mesafesi (yerleştirme aşaması) |
| `,` | X'i kilitler ve Y girişine geçer (p1/p2 aşamaları) |
| `Backspace` | Son girilen karakteri siler |
| `Enter` / `Boşluk` | Yazılan koordinatı veya kaydırmayı onaylar |
| `Escape` | İptal eder |

## Dimension Aligned - Dimension Linear Karşılaştırması

| | Dimension Aligned | Dimension Linear |
|---|------------------|-----------------|
| Ölçü çizgisi açısı | p1→p2'ye paralel — herhangi bir açı | Her zaman yatay veya dikey |
| Ölçtüğü | Gerçek Öklid mesafesi | Yalnızca X veya Y bileşeni |
| Y/D yönlendirme kilidi | Hayır | Evet — `H` ve `V` tuşları |
| En iyi | Köşegen özellikler, açılı kesimler | Dikdörtgensel yerleşimler, ızgaraya hizalı parçalar |

## Etiketi Düzenleme — simple mode

Yerleştirilen hizalı ölçüye **çift tıklayarak** metin düzenleyiciyi **simple** modda açın. Düzenleyici, imleci konumlandırıp doğrudan düzenleyebilmeniz için geçerli görüntülenen değerle önceden doldurulmuştur.

| Özellik | Davranış |
|---------|----------|
| Bold / Italic / Font / Height | **Tüm** etikete aynı anda uygulanır |
| Karakter başına biçimlendirme | Desteklenmez |
| `Enter` | Değeri kaydeder ve düzenleyiciyi kapatır |
| Çok satırlı | Desteklenmez |

Tam referans için [Metin Düzenleyici — simple mode](../../interface/text-editor/#simple-mode) sayfasına bakın.

## Zincirleme Ölçüler

Bu ölçünün ikinci uzatma çizgisinden devam eden ölçüler eklemek için [Dimension Continue](../dim-continue/) kullanın — bu hizalı ölçüyle aynı ölçüm açısına kilitlenir.

## DXF — DIMENSION Nesnesi (hizalı tür)

Hizalı ölçüler `dimType = 1` (hizalı) ile `DIMENSION` nesnesi olarak kaydedilir. Uzatma çizgisi başlangıç noktaları, ölçü çizgisi konumu, metin konumu, ölçülen değer, döndürme, ok stili ve tüm görüntüleme bayrakları kayıpsız round-trip yapar.


## Birim biçimi ve hassasiyet

Özellikler penceresindeki **Unit Format** özelliği ölçünün nasıl yazılacağını seçer: Scientific, Decimal (varsayılan), Engineering, Architectural, Fractional veya sisteminizin sayı stilini izleyen System. **Precision**, seçeneklerini seçilen biçimin yazdığı şekilde listeler — örneğin Architectural ve Fractional'da inç kesirleri. Bir DXF'in kendi birim biçimi okunur ve yeni ölçülendirmeler her iki ayarı da geçerli [DimensionStyle](../dimension-style/)'dan alır. Kesirler üst üste değil, tek satırda yazılır.

## Ölçü stili

Yeni ölçüler; oklar, uzatma çizgileri, metin, hassasiyet, hizalama, aralık ve çerçeve dahil geçerli [ölçü stilini](../dimension-style/) kopyalar. Değerler oluşturulurken kopyalanır; sonraki stil değişiklikleri mevcut ölçüleri değiştirmez.
