---
title: "ÖlçüStili komutu — adlandırılmış ölçü stilleri oluşturma ve yönetme"
description: "Oklar, uzatma çizgileri, merkez işaretleri, metin, hassasiyet, hizalama ve DXF DIMSTYLE uyumluluğu için adlandırılmış CAD ölçü stilleri oluşturun ve yönetin."
keywords: [CAD ölçü stili, DIMSTYLE, CAD ölçü yöneticisi, ölçü okları, ölçü hassasiyeti, merkez işaretleri, DXF ölçü stili, kulmanlab]
group: style
order: 8
---

# ÖlçüStili

`ÖlçüStili` komutu, adlandırılmış ölçü stillerini oluşturmak, düzenlemek, önizlemek ve seçmek için bir pencere açar. Her yeni doğrusal, hizalı, yarıçap, çap veya açı ölçüsü oluşturulurken *geçerli* stili kopyalar. Mevcut ölçüler stile canlı bağlı değildir.

## Ölçü Stili penceresini açma

- Terminale `ÖlçüStili` yazın, **veya**
- Ayarlarını açmak için **Açıklama** panel etiketine, ardından **Ölçü Stili** düğmesine tıklayın.

Soldaki liste görünür tüm ölçü stillerini içerir. Onay işareti geçerli stili belirtir. Düzenlemek için bir stile tıklayın; yeniden adlandırmak için adının yanındaki kalemi kullanın.

## Çizgiler ve oklar

| Alan | Neyi denetler |
|---|---|
| Ok 1 / Ok 2 | İki ok ucu simgesi. Bağımsız seçilebilirler. |
| Ok boyutu | Çizim birimi cinsinden ok ucu boyutu. |
| Uzatma çizgisi ötelemesi | Ölçülen geometri ile her uzatma çizgisinin başlangıcı arasındaki boşluk. |
| Uzatma çizgisi taşması | Her uzatma çizgisinin ölçü çizgisini aştığı mesafe. |
| Merkez işareti / Merkez işareti boyutu | `None`, ortada bir `Mark` veya yarıçap ve çap ölçüleri için merkez `Lines`, ve boyutları. |

## Metin

| Alan | Neyi denetler |
|---|---|
| Metin stili | Yazı tipi, Metin yüksekliği, Kalın, İtalik ve Çerçeve alanlarını adlandırılmış bir [MetinStili](../text-style/) üzerinden bir kez doldurur. |
| Yazı tipi / Metin yüksekliği | Yeni ölçülerin yazı tipi ve etiket yüksekliği. |
| Kalın / İtalik / Çerçeve | Etiket biçimlendirmesi ve isteğe bağlı dikdörtgen çerçeve. |
| Metin boşluğu | Ölçü çizgisi ile etiket arasındaki boşluk. |
| Metin hizalaması | Ölçü çizgisi çevresindeki dokuz konumdan biri. |
| Metin çizgiye hizalı | Etiketi yatay tutmak yerine ölçü çizgisiyle birlikte döndürür. |
| Birim biçimi | Uzunlukların yazılışı: Scientific, Decimal, Engineering, Architectural, Fractional veya System. |
| Hassasiyet | Doğrusal, hizalı, yarıçap ve çap değerlerinin hassasiyeti; uzunluk birimi biçiminin yazdığı şekilde okunur. |
| Açı birimi biçimi | Açıların yazılışı: Decimal Degrees, Deg/Min/Sec, Gradians veya Radians. |
| Açı hassasiyeti | Açı değerlerinin hassasiyeti; açı birimi biçiminin yazdığı şekilde okunur. |

Metin stili canlı bir bağlantı değil, hızlı doldurmadır. Kopyalanan bir alanı değiştirmek kaynak metin stilini değiştirmez; metin stilinde sonradan yapılan düzenlemeler de ölçü stilini güncellemez.

Önizleme tuvalle aynı çizicileri kullanır. Kaydetmeden önce okları, merkez işaretlerini, metin yerleşimini, hassasiyeti ve çerçeveyi denetlemek için doğrusal, yarıçap, çap ve açı örnekleri arasında geçiş yapın.

## Stil oluşturma, yeniden adlandırma ve silme

- **Çoğalt**, seçili stili sıradaki boş adla kopyalar (`DimStyle1`, `DimStyle2`, …).
- Yeniden adlandırmak için stil satırındaki kalemi kullanın. `Standard` yeniden adlandırılamaz.
- **Sil**, seçili stili yalnızca `Standard` veya geçerli stil değilse kaldırır.

Adlar boş olmamalı, gizli stiller arasında bile benzersiz ve DXF için geçerli olmalıdır. `` < > / \ " : ; ? * | , = ` `` içeren adlar reddedilir ve görünür her stilin adı geçerli olana kadar **OK** devre dışı kalır.

DXF'ten içe aktarılan annotative stiller, annotative ölçekleme henüz çizilmediği için gizlidir. Kayıtları çizimde kalır ve dışa aktarımda korunur.

## Geçerli stili ayarlama

**Geçerli yap**, seçili stili sonraki ölçülerin varsayılanı yapar. Açıklama panelinin ayarlarındaki **Ölçü Stili** yanındaki açılır liste, pencereyi açmadan aynı seçimi sunar.

Ölçü stili oluşturma anında kopyalanır. Kaynak stil düzenlendiğinde, yeniden adlandırıldığında veya silindiğinde mevcut ölçüler değişmez. [Ölçü sürekli](../dim-continue/) ise görünümünün çoğunu temel ölçüsünden kopyalar.

## Değişiklikleri kaydetme

İptal yoktur: düzenlemeler çalışırken kaydedilir — stil değiştirdiğinizde, çoğalttığınızda, sildiğinizde, geçerli stili ayarladığınızda veya pencereyi kapattığınızda. **OK**, **✕** düğmesi, arka plana tıklamak ve `Escape` pencereyi kapatır ve değişiklikleri korur. Herhangi bir stil adı geçersizken hiçbir şey kaydedilmez; kapatmadan önce düzeltin.

## DXF uyumluluğu

KulmanLab, adlandırılmış `DIMSTYLE` tablo kayıtlarını içe ve dışa aktarır: ayrı ok uçları, ok boyutu, uzatma çizgisi ötelemesi ve taşması, metin yüksekliği ve boşluğu, metin bağlantısı ve hizalaması, uzunluk ve açı birimi biçimi ve hassasiyeti, merkez işareti türü ve boyutu, çerçeve, metin stili başvuruları ve annotative bayrağı. DXF içe aktarılırken nesne başına `DSTYLE` geçersiz kılmaları adlandırılmış stilden önceliklidir. Yazı tipi, kalın ve italik `DIMSTYLE` alanı değildir: yalnızca bunlarla eşleşen, `Standard` dışındaki başvurulan bir metin stili üzerinden geri gelir.

Dışa aktarımda başvurulan `STYLE` kayıtları değişken yükseklik (`40 = 0`) kullanır ve son kullanılan yüksekliği `42` grubunda tutar. Bu, sabit bir metin stili yüksekliğinin diğer CAD uygulamalarında ölçü stilinin kendi metin yüksekliğini ezmesini önler.

## İlgili komutlar

- [Ölçü doğrusal](../dim-linear/)
- [Ölçü hizalı](../dim-aligned/)
- [Ölçü sürekli](../dim-continue/)
- [Ölçü yarıçap](../dim-radius/)
- [Ölçü çap](../dim-diameter/)
- [Ölçü açı](../dim-angular/)
- [MetinStili](../text-style/)
