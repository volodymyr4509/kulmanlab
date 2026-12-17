---
title: Dimension Continue — Mevcut Temel Çizgiden Ölçü Zinciri Oluştur
description: Dimension Continue komutu, son yerleştirilen ölçünün ikinci uzatma çizgisinden yeni ölçüler zinciri oluşturur. Temel ölçünün açısını, kaydırmasını, ok boyutunu ve metin yüksekliğini otomatik olarak devralır. Hem doğrusal hem de hizalı temellerle çalışır.
keywords: [CAD dimension continue, dimcontinue, zincir ölçüler CAD, temel çizgi ölçüsü, ölçü serisini devam ettir, kulmanlab]
group: markup
order: 6
---

# Dimension Continue

`ÖlçüSürekli` komutu (kısaltma `dco`), mevcut bir ölçünün **ikinci uzatma çizgisinden** yeni ölçüler zincirler. Her yeni parça, temel ölçüyle aynı ölçüm ekseni üzerine ve aynı ölçü çizgisi ötelemesine yerleştirilir. Ok uçları, boyutlar, uzatma çizgisi uzunlukları, hassasiyet ve birim biçimi temel ölçüden otomatik kopyalanır; yazı tipi, kalın, italik, çerçeve ve metin boşluğu kopyalanmaz.

## Zincirleme Ölçülerin Görünümü

```
  |←— 3.00 —→|←— 2.50 —→|←— 4.00 —→|
  |           |           |           |
  ●           ●           ●           ●
  p1        p2 (temel   p3           p4
           ext2 → yeni başlangıç)
```

Her dikdörtgen ayrı bir `DIMENSION` nesnesidir. Aynı ölçü çizgisi konumunu ve ölçüm yönünü paylaşırlar.

## Zinciri Başlatma

1. Terminale `ÖlçüSürekli` (veya `dco`) yazın ya da araç çubuğundaki **Ölçü sürekli** düğmesine tıklayın.
2. **Temel sizin için seçilir** — çizimdeki son doğrusal veya hizalı ölçü; tıklama gerekmez.
3. **Yalnızca çizimde hiç yoksa** temel ölçüye tıklamanız istenir — önce doğrusal veya hizalı bir ölçü yerleştirin.
4. **Sonraki uzatma çizgisi başlangıç noktasını tıklayın** — imleci hareket ettirdikçe önizleme yeni ölçüyü gösterir. Ya da tam koordinat için `X,Y` yazıp **Enter** tuşuna basın.
5. Zinciri uzatmak için tıklamaya (veya yazmaya) devam edin. Yerleştirilen her ölçü otomatik olarak yeni temel olur.
6. Zinciri tamamlamak için **Enter**, **Boşluk** veya **Escape** tuşuna basın.

## Temel Ölçüden Miras Alınanlar

| Özellik | Temel ölçüden miras alınır |
|----------|---------------------|
| Ölçüm yönü / açısı | Evet — tüm zincir için kilitli |
| Ölçü çizgisi kaydırması (ölçülen noktalardan mesafe) | Evet |
| Ok boyutu | Evet |
| Metin yüksekliği | Evet — temel ölçünün stilindeki yükseklik, sonradan üzerinde değiştirilen değil |
| Uzatma çizgisi kaydırması ve uzatması | Evet |
| Metin hizalaması | Evet |
| Ok uçları | Evet |
| Hassasiyet ve birim biçimi | Evet |
| Yazı tipi, kalın, italik | Hayır — düz varsayılan metin |
| Çerçeve ve metin boşluğu | Hayır — çerçeve yok, varsayılan boşluk |
| Renk, çizgi türü, çizgi kalınlığı | Evet |
| Katman | Hayır — mevcut katmanı kullanır |

## Ölçüm Yönü Kilitleme

Zincirin ölçüm yönü **temel ölçünün açısına sabitlenir**:

- Doğrusal temel (Y) → tüm devamlar yatay mesafeyi (Δ X) ölçer.
- Doğrusal temel (D) → tüm devamlar dikey mesafeyi (Δ Y) ölçer.
- Herhangi bir açıdaki hizalı temel → tüm devamlar aynı açı boyunca ölçer.

Zincirin ortasında yön değiştirilemez. Farklı bir yönde ölçü almak için yeni bir [Dimension Linear](../dim-linear/) veya [Dimension Aligned](../dim-aligned/) başlatın.

## Klavye Referansı

| Tuş | İşlem |
|-----|--------|
| `0`–`9`, `.`, `-` | X koordinatı girişini başlatır |
| `,` | X'i kilitler ve Y girişine geçer |
| `Backspace` | Son girilen karakteri siler |
| `Enter` | Yazılan koordinatı onaylar veya giriş yoksa zinciri tamamlar |
| `Boşluk` / `Escape` | Zinciri tamamlar |

## Dimension Continue - Sıfırdan Başlama Karşılaştırması

| | Dimension Continue | Dimension Linear / Aligned |
|---|-------------------|--------------------------|
| Başlangıç noktası | Son temel ölçünün ext2'sinde sabit | İstediğiniz yere tıklayın |
| Açı | Temele kilitli | Serbest |
| Kaydırma | Temeldan miras alınır | İmleç veya yazıyla ayarlanır |
| Stil | Çoğunlukla temelden devralınır | Geçerli stil |
| En iyi | Bir sıra boyunca biriken ölçümler | İlk ölçü veya yön değiştirme |

## Yerleştirme Sonrası Etiketleri Düzenleme — simple mode

Zincirdeki herhangi bir ölçüye **çift tıklayarak** metin düzenleyiciyi **simple** modda açın. Her segment bağımsızdır ve ayrı ayrı düzenlenebilir.

| Özellik | Davranış |
|---------|----------|
| Bold / Italic / Font / Height | **Tüm** etikete aynı anda uygulanır |
| Karakter başına biçimlendirme | Desteklenmez |
| `Enter` | Değeri kaydeder ve düzenleyiciyi kapatır |
| Çok satırlı | Desteklenmez |

Tam referans için [Metin Düzenleyici — simple mode](../../interface/text-editor/#simple-mode) sayfasına bakın.

## DXF — DIMENSION Nesneleri

Zincirdeki her segment DXF dosyasında bağımsız bir `DIMENSION` nesnesi olarak saklanır. Dosyada birbirine bağlı değillerdir — aynı temel ölçüden oluşturulduğu için özellikleri aynıdır, ancak yerleştirme sonrasında her biri ayrı ayrı düzenlenebilir.


## Ölçü stili

Zincirdeki ilk ölçü normalde geçerli [DimensionStyle](../dimension-style/) stilini kopyalar. Her devam ölçüsü daha sonra, çalışırken geçerli stil değişse bile yukarıda listelenen özellikleri geçerli stilden değil kendi temel ölçüsünden kopyalar.
