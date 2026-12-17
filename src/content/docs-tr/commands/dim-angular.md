---
title: Dimension Angular — Çizgi, Yay ve Daireler Arasındaki Açıları Ölç
description: DimensionAngular komutu, çizgiler, yaylar veya daireler üzerine açısal ölçü ek açıklaması yerleştirir. İki çizgi açısı, yay kapsamı ve daire sektörü modlarını destekler.
keywords: [açısal ölçü CAD, açı ölçüsü, çizgiler arasındaki açıyı ölç, DimensionAngular, yay ölçüsü, açı ek açıklaması, CAD açı işareti, kulmanlab açısal ölçü]
group: markup
order: 9
---

# Dimension Angular

`ÖlçüAçı` komutu, çizime **açısal ölçü** yay ek açıklaması yerleştirir. İki çizgi arasındaki açıyı, bir yayın kapsamını veya bir dairenin sektörünü ölçer ve etiketler.

## Nasıl Etkinleştirilir

Açıklama panelindeki **Ölçü açı** araç çubuğu düğmesine tıklayın veya terminale `ÖlçüAçı` (veya `dan`) yazın.

## Üç Giriş Modu

İlk tıklama hangi modun kullanılacağını belirler:

### İki Çizgi

1. **Birinci çizgiyi tıklayın.** İmleç konumu çizginin hangi tarafının kullanıldığını belirler.
2. **İkinci çizgiyi tıklayın.** İki çizgi kesişmelidir (kesişim otomatik olarak hesaplanır; ekranda görünmesi gerekmez).
3. **Ölçü yayını yerleştirmek için tıklayın.** İmleci hareket ettirerek yarıçapı ve hangi açısal sektörün etiketleneceğini seçin — ek açıklama, köşenin hangi tarafında olduğunuza bağlı olarak imleci takip eder.

Paralel çizgiler açısal ölçü oluşturamaz; çizgiler kesişmiyorsa komut ikinci tıklamayı yoksayar.

### Yay

1. **Bir yayı tıklayın.** Ölçü, yayın başlangıç açısından bitiş açısına kadar, yayın merkezini köşe olarak kullanarak hemen oluşturulur.
2. **İstenen yarıçapta ölçü yayını yerleştirmek için tıklayın.**

### Daire

1. **Bir daireyi tıklayın.** Birinci açı uç noktası daire üzerindeki en yakın noktaya yakalanır.
2. **Daire üzerinde ikinci noktayı tıklayın** — ikinci açı uç noktasını tanımlamak için.
3. **Ölçü yayını yerleştirmek için tıklayın.**

## Klavye Referansı

| Tuş | İşlem |
|-----|--------|
| `Escape` | Komutu iptal eder |

## Davranış Ayrıntıları

- Ölçü yayı her zaman yerleştirdiğiniz köşenin tarafında çizilir — imleci köşe üzerinden geçirerek tamamlayıcı açıya geçin.
- Ölçülen açı, geçerli stilin açı birimi biçiminde yazılır (varsayılan ondalık derece) ve yerleştirme sırasında imleci hareket ettirdikçe canlı güncellenir.
- Elde edilen ek açıklama, mevcut katmanda saklanan tam bir `ÖlçüAçı` nesnesidir. Görünüm özellikleri (ok boyutu, metin yüksekliği, uzatma çizgisi uzunluğu) Özellikler panelinden ayarlanabilir.
- Açısal ölçüler hem JSON'a hem DXF'e aktarılır ve DXF'te standart `DIMENSION` varlıkları olarak yazılır.

## Etiketi Düzenleme — simple mode

Yerleştirilen açısal ölçüye **çift tıklayarak** metin düzenleyiciyi **simple** modda açın. Düzenleyici, imleci konumlandırıp doğrudan düzenleyebilmeniz için geçerli görüntülenen değerle önceden doldurulmuştur.

| Özellik | Davranış |
|---------|----------|
| Bold / Italic / Font / Height | **Tüm** etikete aynı anda uygulanır |
| Karakter başına biçimlendirme | Desteklenmez |
| `Enter` | Değeri kaydeder ve düzenleyiciyi kapatır |
| Çok satırlı | Desteklenmez |

Tam referans için [Metin Düzenleyici — simple mode](../../interface/text-editor/#simple-mode) sayfasına bakın.

## İlgili Komutlar

- [Dimension Linear](../dim-linear/) — yatay veya dikey ölçü
- [Dimension Aligned](../dim-aligned/) — iki noktaya hizalı ölçü
- [Dimension Radius](../dim-radius/) — yay ve daireler için yarıçap ölçüsü
- [Dimension Diameter](../dim-diameter/) — daireler için çap ölçüsü


## Birim biçimi ve hassasiyet

**Unit Format** özelliği açının nasıl yazılacağını seçer: Decimal Degrees (varsayılan), Deg/Min/Sec, Gradians veya Radians. **Precision** biçimi izler; Deg/Min/Sec için yalnızca farklı okunan hassasiyetleri listeler. **Ext Line Offset** her uzatma çizgisinin başındaki boşluğu belirler ve ölçülendirme çizilirken [DimensionStyle](../dimension-style/)'dan alınır.

## Ölçü stili

Yeni ölçüler; oklar, uzatma çizgileri, metin, hassasiyet, hizalama, aralık ve çerçeve dahil geçerli [ölçü stilini](../dimension-style/) kopyalar. Değerler oluşturulurken kopyalanır; sonraki stil değişiklikleri mevcut ölçüleri değiştirmez.
