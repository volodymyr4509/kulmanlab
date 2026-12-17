---
title: Pan Komutu — KulmanLab CAD'de Tıklayıp Sürükleyerek Görünümü Kaydırın
description: Pan komutu kalıcı bir sürükle-kaydır moduna girer. Yakınlaştırmayı değiştirmeden görünümü kaydırmak için tuvalde herhangi bir yere tıklayıp sürükleyin. Orta tuşla sürükleme, Pan etkinleştirilmeden her zaman çalışır.
keywords: [CAD pan komutu, görünümü kaydır CAD, tuvali sürükle CAD, orta fare düğmesi pan, kulmanlab]
group: navigate
order: 1
---

# Pan

`Kaydır` komutu kalıcı bir sürükle-kaydır moduna girer — görünümü kaydırmak için tuvalde herhangi bir yere tıklayıp sürükleyin. Yakınlaştırma düzeyi değişmez. Siz `Escape` tuşuna basana kadar mod etkin kalır; böylece tek etkinleştirmede defalarca sürükleyebilirsiniz.

## Görünümü kaydırma

1. Terminale `Kaydır` yazın veya araç çubuğundaki **Pan** düğmesine tıklayın.
2. Görünümü kaydırmak için tuvalde herhangi bir yere **tıklayıp sürükleyin**.
3. Bırakın ve gerektiği kadar tekrar sürükleyin.
4. Pan modundan çıkmak için `Escape` tuşuna basın.

## Orta tuşla sürükleme — komutu etkinleştirmeden kaydırma

Kaydırmanın en hızlı yolu: başka bir komut etkinken bile, istediğiniz an **orta fare düğmesini basılı tutup sürükleyin**. Komut etkinleştirmek gerekmez. Düğmeyi bırakınca önceki durumunuza dönersiniz.

Bir yerleşimde, seçili ve kilitsiz bir görünüm penceresinin içinde başlayan orta tuş sürüklemesi sayfayı değil, o pencerenin içindeki modeli kaydırır.

## Çizim alanının kenarı

Görünüm hiçbir yönde başlangıç noktasından 10.000.000.000 (10¹⁰) çizim biriminden öteye gidemez. Bu kenara karşı kaydırmak veya yakınlaştırmak görünümü durdurur ve itilen kenar boyunca kırmızı bir çizgi gösterir; çizgi son itmeden iki saniye sonra solar.

Kaydırma, fare düğmesini bıraktığınız yerde biter; terminalin üzerinde ya da tarayıcı penceresinin dışında olsa bile.

## Pan ve yakınlaştırma denetimleri

| İşlem | Etki | Pan modu gerekir mi? |
|--------|--------|-------------------|
| Sol tuşla sürükleme (Pan modu) | Görünümü kaydırır | Evet |
| Orta tuşla sürükleme | Görünümü kaydırır | Hayır — her zaman çalışır |
| Fare tekerleği | İmlece doğru yakınlaştırır | Hayır — her zaman çalışır |
| Orta tuşa çift tıklama | Tüm nesneleri sığdırır | Hayır — her zaman çalışır |
| [Zoom In](../zoom-in/) / [Zoom Out](../zoom-out/) | 1,5× adımlarla yakınlaştırır | Hayır |
| [Fit](../fit/) | Tüm nesneleri görünüme sığdırır | Hayır |

## Klavye başvurusu

| Tuş | İşlem |
|-----|--------|
| `Escape` | Pan modundan çıkar |

## İpuçları

- Hedef alana yaklaşmak için fare tekerleğini kullanın, ardından konumu ince ayarlamak için kaydırın.
- **Orta fare düğmesine çift tıklamak** [Fit](../fit/) komutunu anında çalıştırır — kaybolan görünümü sıfırlamanın en hızlı yolu.
- Bir komutun ortasındaysanız (örneğin çizgi ucu yerleştirirken), komutu iptal etmeden kaydırmak için orta tuşla sürükleyin.
