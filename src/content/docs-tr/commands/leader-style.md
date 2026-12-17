---
title: "LiderStili komutu — adlandırılmış kılavuz stilleri oluşturma ve yönetme"
description: "Ok ucu, ok boyutu, iniş boşluğu, metin bağlantısı, dönüş, yazı tipi, yükseklik, biçimlendirme ve çerçeve varsayılanlarıyla adlandırılmış CAD kılavuz stilleri oluşturun ve yönetin."
keywords: [CAD kılavuz stili, multileader stili, MLEADERSTYLE, CAD ok ucu stili, kılavuz metin bağlantısı, iniş boşluğu, DXF kılavuz stili, kulmanlab]
group: style
order: 7
---

# LiderStili

`LiderStili` komutu, adlandırılmış kılavuz stillerini oluşturmak, düzenlemek ve seçmek için bir pencere açar. Her yeni [Kılavuz](../leader/), oluşturulurken *geçerli* stilin kılavuz ve metin ayarlarını kopyalar.

## Lider Stili penceresini açma

- Terminale `LiderStili` yazın, **veya**
- Ayarlarını açmak için **Açıklama** panel etiketine, ardından **Lider Stili** düğmesine tıklayın.

Soldaki liste görünür tüm kılavuz stillerini içerir. Onay işareti geçerli stili belirtir. Düzenlemek için bir stile tıklayın; yeniden adlandırmak için adının yanındaki kalemi kullanın.

## Kılavuz ayarları

| Alan | Neyi denetler |
|---|---|
| Metin bağlantısı | İnişin etikete bağlandığı yer: Üst, Orta, Alt veya Altı çizili |
| Ok ucu | Her kolun ucundaki simge; görsel ok ucu seçiciden seçilir |
| Ok boyutu | Çizim birimi cinsinden ok ucu boyutu |
| İniş boşluğu | İniş bitiş noktası ile metin arasındaki boşluk |
| Metin dönüşü | Derece cinsinden etiket dönüşü; alanı temizlemek `0` yapar |

## Metin ayarları

| Alan | Neyi denetler |
|---|---|
| Metin stili | Yazı tipi, Metin yüksekliği, Kalın ve İtalik alanlarını adlandırılmış bir [MetinStili](../text-style/) üzerinden hızlıca doldurur |
| Yazı tipi | Yeni kılavuz etiketinin yazı tipi |
| Metin yüksekliği | Çizim birimi cinsinden etiket yüksekliği |
| Kalın / İtalik | Bağımsız biçimlendirme varsayılanları |
| Çerçeve | Etiketin çevresine dikdörtgen çerçeve çizer |

Metin stili canlı bir bağlantı değil, tek seferlik hızlı doldurmadır. Kopyalanan bir değeri düzenlemek kaynak metin stilini değiştirmez; o metin stilinde sonradan yapılan değişiklikler de kılavuz stilini güncellemez.

Önizleme tuvalle aynı multileader çizicisini kullanır ve anında güncellenir. Yakınlaştırma değeri, okun, inişin ve metnin tamamını önizlemeye sığdırmak için kullanılan ölçeği gösterir.

## Stil oluşturma, yeniden adlandırma ve silme

- **Çoğalt**, seçili stili sıradaki boş adla kopyalar (`Leader1`, `Leader2`, …).
- Yeniden adlandırmak için stil satırındaki kalemi kullanın. `Standard` yeniden adlandırılamaz.
- **Sil**, seçili stili yalnızca `Standard` veya geçerli stil değilse kaldırır.

Adlar boş olmamalı, gizli stiller arasında bile benzersiz ve DXF için geçerli olmalıdır. `` < > / \ " : ; ? * | , = ` `` içeren adlar reddedilir ve görünür her stilin adı geçerli olana kadar **OK** devre dışı kalır.

DXF'ten içe aktarılan annotative stiller, annotative ölçekleme henüz çizilmediği için şu anda gizlidir. Kayıtları çizimde kalır ve korunur.

## Geçerli stili ayarlama

**Geçerli yap**, seçili stili sonraki kılavuzların varsayılanı yapar. Açıklama panelinin ayarlarındaki **Lider Stili** yanındaki açılır liste, pencereyi açmadan aynı seçimi sunar.

Kılavuz stili oluşturma anında kopyalanır. Mevcut kılavuzlar canlı bağlı değildir ve stil düzenlendiğinde, yeniden adlandırıldığında veya silindiğinde değişmez.

## Değişiklikleri kaydetme

İptal yoktur: düzenlemeler çalışırken kaydedilir — stil değiştirdiğinizde, çoğalttığınızda, sildiğinizde, geçerli stili ayarladığınızda veya pencereyi kapattığınızda. **OK**, **✕** düğmesi, arka plana tıklamak ve `Escape` pencereyi kapatır ve değişiklikleri korur. Herhangi bir stil adı geçersizken hiçbir şey kaydedilmez; kapatmadan önce düzeltin.

| Tuş | İşlem |
|---|---|
| `↑` / `↓` | Odak bir giriş alanında değilken stil listesinde gezinir |
| `Escape` | Değişiklikleri koruyarak pencereyi kapatır |

## DXF uyumluluğu

KulmanLab `MLEADERSTYLE` kayıtlarını içe ve dışa aktarır. Ad, ok ucu, ok boyutu, iniş boşluğu, metin yüksekliği, metin bağlantısı, çerçeve ve annotative bayrağı adlandırılmış stil alanları olarak gidip gelir. Dışa aktarımda `342` grubu, yazı tipi, kalın, italik ve yüksekliği LeaderStyle ile eşleşen TextStyle'ı gösterir; eşleşen yoksa `Standard` kullanılır. Bu DXF başvurusu uygulama içindeki hızlı doldurmayı canlı bağlantıya dönüştürmez. Metin dönüşü stil kaydında saklanmaz. Tek Metin bağlantısı ayarı, kılavuz taraf değiştirdiğinde doğru kalması için hem sol hem sağ bağlantı alanına yazılır.

## İlgili komutlar

| Komut | Ne yapar |
|---|---|
| [Kılavuz](../leader/) | Geçerli kılavuz stiliyle bir multileader çizer |
| [KılavuzKoluEkle](../leader-add/) | Mevcut kılavuza ok uçlu bir kol ekler |
| [KılavuzKolunuSil](../leader-remove/) | Birden çok kollu kılavuzdan bir kol kaldırır |
| [MetinStili](../text-style/) | Hızlı doldurma seçicisiyle metin ayarlarını sağlar |
