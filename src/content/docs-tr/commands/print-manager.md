---
title: Print Manager — Çizimi PNG, JPEG, WebP veya PDF Olarak Dışa Aktar
description: PrintManager komutu, dışa aktarılan dosyayla tam olarak eşleşen canlı bir önizleme, Kalite/DPI ayarı, format seçimi, Default/Monochrome/Blueprint baskı stili ve isteğe bağlı alan seçimiyle Print Manager'ı açar. PNG, JPEG, WebP ve PDF destekler.
keywords: [CAD PNG dışa aktar, CAD PDF dışa aktar, çizimi yazdır CAD, print manager, baskı kalitesi DPI, tek renkli dışa aktarma, blueprint baskı stili, kulmanlab]
group: file
order: 4
---

# Print Manager

`YazdırmaYöneticisi` komutu, önizleme, format seçimi (PNG / JPEG / WebP / PDF), bir Style seçici (Default / Monochrome / Blueprint) ve isteğe bağlı alan kırpmasıyla özel dışa aktarma penceresi olan **Print Manager**'ı açar. Fiziksel yazıcıya hiçbir şey gönderilmez — sonuç dosya olarak indirilir. [Isolate](../isolate/) veya [Hide](../hide/) ile gizlenen nesneler yazdırılmaz ve pencerenin tümünü sığdır alanı onları dışarıda bırakır; böylece yalıtılan bölüm sayfayı doldurur.

## Print Manager'ı Açma

Araç çubuğundaki **Yazdırma yöneticisi** düğmesine tıklayın, terminale `YazdırmaYöneticisi` yazın veya `Ctrl`+`P` (macOS'ta `Cmd`+`P`) tuşlarına basın. Print Manager, [dışa aktarma alanının](#selecting-a-custom-export-area) önizlemesiyle hemen açılır.

Önizleme, sonunda dışa aktaracağınız dosyayla tamamen aynı kod yolundan, tamamen aynı piksel çözünürlüğünde render edilir — Quality, Style veya dışa aktarma alanını değiştirmek önizlemeyi hemen yeniden render eder, böylece gördüğünüz şey yaklaşık bir tahmin değil, indirilecek olanın ta kendisidir.

## Print Manager Düzeni

Pencere iki bölmeden oluşur:
- **Sol kenar çubuğu** — tüm dışa aktarma kontrolleri.
- **Sağ panel** — ayarları değiştirdikçe güncellenen canlı önizleme tuvali. Yakınlaştırmak için üzerinde kaydırın, kaydırmak için sürükleyin; bu yalnızca önizlemeyi değiştirir, dışa aktarımı değil.

### Kenar Çubuğu Kontrolleri

| Öğe | Açıklama |
|-----|---------|
| **Change Area** | Tuvalde isteğe bağlı dikdörtgene kırpın (aşağıya bakın) — kağıt alanı olan bir düzende bile, yalnızca ekrandaki önizlemeyi değil, dışa aktarılan görüntüyü gerçekten kırpar |
| **Quality** açılır menüsü | Dışa aktarma çözünürlüğünü ayarlar (aşağıya bakın) |
| **Style** açılır menüsü | Default, Monochrome veya Blueprint — aşağıdaki *Baskı stilleri* bölümüne bakın. Temiz baskı çıktısı için varsayılan olarak Monochrome |
| **Format** listesi | PNG, JPEG, WebP veya PDF |
| **Export** düğmesi | Dosyayı oluşturur ve indirir |
| **İptal** düğmesi | Print Manager'ı kapatır |

## Baskı stilleri

**Style** açılır menüsü hem varlıkların çizildiği mürekkep rengini hem de sayfa arka planını kontrol eder:

| Stil | Mürekkep | Sayfa arka planı |
|------|----------|-------------------|
| **Default** | Her varlığın kendi rengi | Beyaz |
| **Monochrome** *(varsayılan)* | Varlık/katman rengi ne olursa olsun düz siyah | Beyaz |
| **Blueprint** | Varlık/katman rengi ne olursa olsun düz beyaz | Derin Prusya mavisi, hafif bir referans ızgarasıyla |

Blueprint, geleneksel bir siyanotip mimari baskının görünümünü yeniden üretir — koyu mavi bir sayfa üzerinde beyaz çizgiler. Referans ızgarası DPI yerine sayfa boyutuna göre boyutlandırılır, bu nedenle çözünürlük arttıkça yoğunlaşmak yerine herhangi bir Quality ayarında aynı yoğunlukta görünür.

## Kalite ve çözünürlük

**Quality** açılır menüsü, dışa aktarmanın hangi DPI'da render edileceğini belirler:

| Quality | DPI |
|---------|-----|
| Draft | 72 |
| Normal *(varsayılan)* | 150 |
| Presentation | 300 |
| Max | 600 |

Büyük kâğıtta DPI, sayfa tek bir tarayıcı tuvaline sığacak kadar düşürülür; böylece çıktı asla boş çıkmaz: Max kalitesinde A1 568 DPI'da, A0 401'de çizdirilir. Quality açılır menüsünün yanında gösterilen DPI gerçekte kullanılandır; çizgi kalınlıkları ve PDF sayfa boyutu ondan hesaplanır.

Daha yüksek Kalite, aynı fiziksel boyutta daha büyük ve keskin bir görüntü üretir — çizgi kalınlıkları çözünürlükle birlikte büyür, böylece çizgi DPI arttıkça incelmek yerine her Kalite ayarında kağıtta aynı *fiziksel* kalınlığı korur. Kıl çizgiler (kalınlık `0`) ve Varsayılan kalınlıktaki çizgiler de aynı şekilde ölçeklenir. Kontrol çubuğunda **Çizgi kalınlıklarını göster** kapalıyken çizgiler Kalite ile ölçeklenmeyen sabit ince bir piksel genişliğinde çizilir.

Kaliteyi değiştirmek önizlemeyi hemen yeniden render eder, böylece dışa aktarmadan önce gerçek netliği (ve dosya boyutu ödünleşimini) görürsünüz.

## İsteğe Bağlı Dışa Aktarma Alanı Seçimi

Varsayılan olarak önizleme, Model uzayındaki tüm varlıkların sınırlayıcı kutusunu — [Fit](../fit/) komutunun yakınlaştırdığı aynı kapsamı — ya da bir düzende sayfanın tamamını gösterir. Belirli bir bölgeyi dışa aktarmak için:

1. **Change Area**'ya tıklayın — Print Manager gizlenir ve tuval etkileşimli hale gelir.
2. Dışa aktarma dikdörtgeninin **birinci köşesini tıklayın**.
3. **Karşı köşeyi tıklayın** — Print Manager seçilen alanı önizlemede göstererek yeniden açılır.

Alan seçimini iptal etmek ve önceki alana dönmek için `Escape` tuşuna basın.

Önizleme tuvali seçilen alanın **tam en-boy oranına** göre dinamik olarak yeniden boyutlandırılır, bu nedenle önizleme piksel düzeyinde doğrudur.

Seçilen alan, başka bir çizim açana veya sayfayı yenileyene kadar Model uzayı ve her yerleşim için ayrı hatırlanır.

## Dışa Aktarma Formatları

| Format | En iyi | Notlar |
|--------|--------|-------|
| **PNG** | Kayıpsız, keskin çizgiler | Style'ın sayfa arka planı gömülü, şeffaflık yok |
| **JPEG** | Göndermek için daha küçük dosya | %95 kalite, hafif sıkıştırma |
| **WebP** | Web için en küçük dosya | Aynı %95 kalite, JPEG'den daha iyi sıkıştırma |
| **PDF** | Baskıya hazır belgeler | Seçilen Quality'nin DPI'ında PDF kapsayıcısına gömülü, sayfanın gerçek fiziksel ölçekte basılmasını sağlayacak boyutta görüntü |

Dışa aktarılan dosya `kulman-<sayı>.<uzantı>` adını taşır — sayı, dışa aktarma zamanının milisaniye cinsinden değeridir ve JPEG dosyaları `.jpg` ile biter — ve hemen indirilir.

## Çözünürlük ve Arka Plan

- **Model uzayı dışa aktarımı**: varsayılan Normal (150 DPI) Kalitede seçilen alanın uzun kenarı 2000 pikseldir, diğer kenar oranını izler. Bu, Kalite ile ölçeklenir — Draft'ta 960, Presentation'da 4000, Max'ta 8000.
- **Yerleşim (kağıt uzayı) dışa aktarımı**: doğrudan yerleşimin kağıt boyutlarından seçilen DPI'da hesaplanır — örn. A4 sayfa (210 × 297 mm) Normal kalitede yaklaşık 1240 × 1754 px olur — bu yüzden Model uzayının piksel boyutu uygulanmaz.
- Arka plan, seçilen baskı **Style**'ını izler — Default ve Monochrome için beyaz, Blueprint için derin Prusya mavisi (yukarıdaki *Baskı stilleri* bölümüne bakın).
- **Yazdırılmaz** işaretli katmanlar dışa aktarıma dahil edilmez; yerleşimin görünüm penceresinden görülen model nesneleri hariç.

## Klavye Referansı

| Tuş | İşlem |
|-----|-------|
| `Escape` (alan seçimi sırasında) | Alan seçimini iptal eder, öncekine döner |
| `Escape` (Print Manager'da) | Print Manager'ı kapatır |
