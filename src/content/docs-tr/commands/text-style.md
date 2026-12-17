---
title: "MetinStili komutu — adlandırılmış metin stilleri oluşturma ve yönetme"
description: "Yazı tipi, yükseklik, kalın, italik, satır aralığı, hizalama ve metin çerçevesi varsayılanlarıyla adlandırılmış CAD metin stilleri oluşturun ve yönetin. Yeni Text geçerli stili kullanır."
keywords: [CAD metin stili, CAD yazı tipi stili, adlandırılmış metin stili, metin stili yöneticisi, kalın italik CAD, metin çerçevesi, satır aralığı, metin hizalaması, DXF metin stili, kulmanlab]
group: style
order: 6
---

# MetinStili

`MetinStili` komutu, çizimdeki tüm adlandırılmış metin stillerini listeleyen bir pencere açar. Stil oluşturun, biçimlendirme varsayılanlarını düzenleyin ve hangisinin *geçerli* olacağını seçin. Yeni [Metin](../text/), oluşturulurken geçerli stilin ayarlarını kopyalar.

## Metin stili penceresini açma

- Terminale `MetinStili` yazın, **veya**
- Ayarlarını açmak için **Açıklama** panel etiketine, ardından **Metin stili** düğmesine tıklayın.

Pencere yüzen bir pencere olarak açılır: solda tüm stiller, sağda seçili olanın özellikleri bulunur.

## Stil listesi

Her satır stilin adını gösterir. Onay işareti *geçerli* stili — yeni Text'in kullandığını — belirtir.

| İşaret | Anlamı |
|--------|---------|
| ✓ | Bu *geçerli* stildir — yeni Text biçimlendirme varsayılanlarını kopyalar |

Düzenlemek için bir satıra tıklayın; tek adımda seçmek **ve** geçerli yapmak için çift tıklayın. Satır içinde yeniden adlandırmak için stil adının yanındaki kalemi kullanın. `Standard` yeniden adlandırılamaz.

## Stil düzenleme

Bir stil seçiliyken özellikleri sağda yer alır:

| Alan | Neyi denetler |
|-------|-------------------|
| Yazı tipi | [YazıTipiYöneticisi](../font-manager/) tarafından yönetilen aynı listeden seçilir — orada yüklediğiniz özel yazı tipi burada da görünür. |
| Yükseklik | Zorunlu pozitif metin yüksekliği. Yüksekliği sıfır veya negatif olan yeni ve eski stiller `1` kullanır; yönetici `0`'dan büyük değerleri kabul eder. |
| Kalın / İtalik | Her biri ayrı açılıp kapatılır; üstteki canlı örnek kutusu anında güncellenir. |
| Satır aralığı | Metin satırları arasına uygulanan çarpan. `1` normal aralıktır; büyük değerler satırları uzaklaştırır. |
| Yatay hizalama | Yeni Text için varsayılan paragraf hizalaması: Sol, Orta, Sağ veya İki yana. |
| Çerçeve | Bu stille oluşturulan yeni Text'in çevresine dikdörtgen çerçeve çizer. |

Önizleme, tuval Text'iyle aynı çiziciyle iki satırlık, tüm harfleri içeren bir cümle çizer. Yazı tipi, yükseklik, kalın, italik, çerçeve, satır aralığı ve yatay hizalama anında güncellenir; yakınlaştırma göstergesi önizlemeyi sığdırmak için kullanılan ölçeği gösterir. Yeni stiller varsayılan olarak **Sol** hizalıdır.

DXF'ten içe aktarılan annotative stiller, annotative ölçekleme henüz çizilmediği için şu anda gizlidir. Kayıtları korunur ancak bu pencerede seçilemez veya düzenlenemez.

Boş, başka bir stilde kullanılan veya DXF dosyasının tutamayacağı bir karakter (`` < > / \ " : ; ? * | , = ` ``) içeren ad satır içi hatayla reddedilir ve her stilin adı geçerli olana kadar **OK** devre dışı kalır.

## Stil oluşturma ve silme

- **Çoğalt**, seçili stili tüm biçimlendirme varsayılanlarıyla sıradaki boş adla (`Style1`, `Style2`, …) kopyalar ve düzenlemek için seçer.
- **Sil**, seçili stili yalnızca `Standard` veya geçerli stil değilse kaldırır; aksi halde düğme devre dışıdır.

## Geçerli stili ayarlama

**Geçerli yap**, seçili stili yeni Text'in oluşturulduğu stil yapar ve stil zaten geçerliyse devre dışıdır. Aynı geçiş pencereyi açmadan da yapılabilir: Açıklama panelinin ayarlarındaki **Metin stili** yanındaki açılır liste görünür tüm stilleri listeler.

Stil *oluşturma anındaki bir şablondur*. Yazı tipi, yükseklik, kalın, italik, satır aralığı, hizalama ve çerçeve yeni Text nesnesine kopyalanır; nesne stile canlı bağlı kalmaz. Stili sonradan düzenlemek veya silmek mevcut Text'leri değiştirmez.

## Değişiklikleri kaydetme

İptal yoktur: düzenlemeler çalışırken kaydedilir — stil değiştirdiğinizde, çoğalttığınızda, sildiğinizde, geçerli stili ayarladığınızda veya pencereyi kapattığınızda. **OK**, **✕** düğmesi, arka plana tıklamak ve `Escape` pencereyi kapatır ve değişiklikleri korur. Herhangi bir stil adı geçersizken hiçbir şey kaydedilmez; kapatmadan önce düzeltin.

## Klavye başvurusu

| Tuş | İşlem |
|-----|--------|
| `↑` / `↓` | Stil listesinde seçimi yukarı veya aşağı taşır |
| `Escape` | Değişiklikleri koruyarak pencereyi kapatır |

## İlgili komutlar

| Komut | Ne yapar |
|---------|-------------|
| [Metin](../text/) | Metin etiketi çizer — yazı tipi, kalınlık ve yüksekliği geçerli metin stilinden alır |
| [YazıTipiYöneticisi](../font-manager/) | Stilin Yazı tipi alanının kullandığı özel yazı tiplerine göz atın, önizleyin ve yükleyin |
| [ÖzellikleriEşleştir](../match-properties/) | Bir metin nesnesinin yüksekliğini diğerlerine kopyalar — yazı tipi, kalın veya italiği değil |

## DXF uyumluluğu

Ad, yazı tipi dosyaları, kalın, italik ve annotative bayrağı DXF metin stili kayıtlarına aittir ve içe ve dışa aktarımda korunur. KulmanLab, STYLE `40` grubunu `0` (değişken yükseklik) olarak yazar ve stilin son kullanılan yüksekliğini `42` grubunda saklar; bu, sabit bir STYLE yüksekliğinin diğer CAD uygulamalarında ölçü stilinin metin yüksekliğini ezmesini önler. Çerçeve, satır aralığı ve yatay hizalama DXF STYLE tablosu alanları değil, KulmanLab'da Text başına varsayılanlardır; bu yüzden DXF gidiş dönüşünde adlandırılmış stilde saklanmaz.
