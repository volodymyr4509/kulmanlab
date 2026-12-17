---
title: Fit Komutu — Tüm Nesneleri Tek Tıkla Pencereye Sığdırın
description: Sığdır komutu tüm nesnelerin sınırlayıcı kutusunu hesaplar ve her nesne küçük bir kenar boşluğuyla görünecek şekilde yakınlaştırmayı ve konumu ayarlar. Orta fare düğmesine çift tıklamak komutu etkinleştirmeden Fit'i çalıştırır.
keywords: [CAD fit komutu, tüm çizimi sığdır, hepsini göster CAD, sınırlayıcı kutu yakınlaştırma, kulmanlab]
group: navigate
order: 4
---

# Fit

`Sığdır` komutu, çizimdeki tüm nesnelerin sınırlayıcı kutusunu hesaplar ve her nesne küçük bir kenar boşluğuyla görünecek şekilde yakınlaştırma düzeyini ve kaydırma konumunu ayarlar. [Isolate](../isolate/) veya [Hide](../hide/) ile gizlenen nesneler dışarıda bırakılır, böylece yalıtılan bölüm görünümü doldurur. Kaybolan bir görünümü geri getirmenin veya DXF içe aktardıktan sonra yön bulmanın en hızlı yoludur.

## Görünümü sığdırma

Araç çubuğundaki **Fit** düğmesine tıklayın veya terminale `Sığdır` yazın. Görünüm hemen ayarlanır ve komut sona erer — etkileşim gerekmez.

**Orta fare düğmesine çift tıklamak**, herhangi bir komutu etkinleştirmeden aynı Fit işlemini her an başlatır — çizim ortasında kaybolan görünümü sıfırlamanın en hızlı kısayoludur.

## Fit neyi çerçeveler

- **Model uzayı:** tüm nesneler — veya nesne seçiliyse yalnızca seçim.
- **Yerleşim:** sayfanın tamamı.
- **Görünüm penceresi seçili yerleşim:** o pencerenin içinde modelin tamamı.

## Sınırlayıcı kutuya sığdırma nasıl çalışır

1. Model uzayında Fit, nesneleri saran eksenlere hizalı sınırlayıcı kutuyu bulur (min X, maks X, min Y, maks Y).
2. Yakınlaştırma düzeyi, uzun veya geniş olan boyut tuvali bir kenar boşluğuyla dolduracak şekilde ayarlanır.
3. Görünüm, sınırlayıcı kutunun orta noktasında ortalanır.

| Çizim durumu | Sonuç |
|--------------|--------|
| Yüksekliğinden geniş | Yakınlaştırma genişlikle sınırlanır |
| Genişliğinden yüksek | Yakınlaştırma yükseklikle sınırlanır |
| Tek nesne | Yalnızca o nesnenin çevresine sığar |
| Boş çizim | Görünüm değişmez |

## Fit ve elle yakınlaştırma denetimleri

| | Fit | Zoom In / Zoom Out | Fare tekerleği |
|---|-----|--------------------|-------------|
| Merkez | Tüm nesneler | Görünüm orta noktası | İmleç |
| Adım boyutu | Otomatik (tek seferde) | Adım başına 1,5× | Tipik bir fare için tık başına ~1,03× |
| En uygun | Kayıp görünümü geri getirme, içe aktarma sonrası yön bulma | Merkezden adım adım yaklaşma/uzaklaşma | İmlece göre hassas yakınlaştırma |

## Klavye başvurusu

Bu komutun klavye kısayolu yoktur. Bunun yerine **orta fare düğmesine çift tıklama** kısayolunu kullanın.

## İlgili görünüm komutları

| Komut | Ne yapar |
|---------|-------------|
| [Pan](../pan/) | Yakınlaştırmadan görünümü kaydırır |
| [Zoom In](../zoom-in/) | Yakınlaştırmayı adım başına 1,5× çarpar |
| [Zoom Out](../zoom-out/) | Yakınlaştırmayı adım başına 1,5× böler |
