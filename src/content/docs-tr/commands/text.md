---
title: Text Komutu — KulmanLab CAD'de MTEXT Etiketleri Yerleştir
description: Text komutu, çok satırlı, zengin biçimli MTEXT etiketi yerleştirir. Bir konum tıklayın, açılır düzenleyiciye yazın ve kaydetmek için Escape tuşuna basın. Düzenleyiciyi yeniden açmak için mevcut herhangi bir etikete çift tıklayın.
keywords: [CAD text komutu, MTEXT, metin etiketi yerleştir CAD, metin ek açıklaması CAD, kalın italik CAD, çok satırlı metin CAD, kulmanlab]
group: markup
order: 0
---

# Text

`Metin` komutu, çok satırlı metin etiketi yerleştirir. Tuvalde bir konum tıkladıktan sonra **rich** modda bir açılır düzenleyici açılır — içerik yazabilir, karakter başına kalın/italik/altı çizili/üstü çizili uygulayabilir, yazı tiplerini ve yükseklikleri değiştirebilir ve satır sonları ekleyebilirsiniz. Düzenleyiciyi kaydetmek ve kapatmak için **Escape** tuşuna basın.

**rich** ve **simple** modların karşılaştırması dahil tam düzenleyici referansı için [Metin Düzenleyici](../../interface/text-editor/) sayfasına bakın.

## Metin Etiketi Yerleştirme

1. Terminale `Metin` yazın veya araç çubuğundaki **Text** düğmesine tıklayın.
2. Tuvalde **çıpa konumunu tıklayın**. Ya da tam koordinat için `X,Y` yazıp **Enter** tuşuna basın.
3. Yeni etiketin üzerinde **metin düzenleyici açılır penceresi** açılır. İçeriğinizi yazın.
4. Etiketi kaydetmek ve düzenleyiciyi kapatmak için **Escape** tuşuna basın.

Yeni metin yazı tipi, yükseklik, kalın, italik, satır aralığı, yatay hizalama ve çerçeveyi geçerli [MetinStili](../text-style/) üzerinden kopyalar. Yerleşik `Standard` stili **1 çizim birimi** yükseklik ve sol hizalama kullanır.

## Mevcut Etiketi Düzenleme

O etiket için düzenleyiciyi yeniden açmak üzere tuvaldeki herhangi bir metin etiketine **çift tıklayın**.

## Çıpa için Koordinat Girişi

Tıklamak yerine tam konum yazın:

1. X değerini yazın.
2. `,` tuşuna basın — terminal `[X], [Y{imleç}]` gösterir.
3. Y değerini yazın.
4. Çıpayı yerleştirmek ve düzenleyiciyi açmak için **Enter** tuşuna basın.

## Klavye Referansı

**Çıpa aşaması**

| Tuş | İşlem |
|-----|--------|
| `0`–`9`, `.`, `-` | X koordinatı girişini başlatır |
| `,` | X'i kilitler ve Y girişine geçer |
| `Backspace` | Son girilen karakteri siler |
| `Enter` | Yazılan koordinatı onaylar |

**Metin düzenleyici aşaması** (tam referans için [Metin Düzenleyici](../../interface/text-editor/)'ye bakın)

| Tuş | İşlem |
|-----|--------|
| Herhangi bir yazdırılabilir karakter | İmlece ekler |
| `Backspace` / `Delete` | Komşu karakteri veya seçimi siler |
| `Enter` | Satır sonu ekler |
| `←` / `→` | Giriş noktasını taşır |
| `Home` / `End` | Sabit satırın başına/sonuna atlar |
| `Escape` | Kaydeder ve düzenleyiciyi kapatır |

## Tutamaç Düzenleme — Yeniden Konumlandırma

Seçili bir metin etiketi, çıpa noktasında bir tutamaç ve kutusunun sol ve sağ kenarlarında tutamaçlar gösterir (çıpayla çakışacak kenar tutamacı gösterilmez):

| Tutamaç | Konum | Ne yapar |
|------|----------|--------------|
| **Çıpa** | Bağlantı noktası — yeni metinde sol üst | Etiketi taşımak için sürükleyin |
| **Sol / sağ kenar** | Kutunun her yanının ortası | Sözcük kaydırmada kullanılan referans genişliğini ayarlamak için sürükleyin |

## Metin Seçimi

| Yöntem | Davranış |
|--------|-----------|
| **Tıklama** | Tıklama metnin döndürülmüş sınırlayıcı kutusu içine denk gelirse seçer |
| **Sağa sürükleme** (katı) | Sınırlayıcı kutunun dört köşesinin tamamı seçim alanının içinde olmalıdır |
| **Sola sürükleme** (çapraz) | Metin sınırlayıcı kutusu ile seçim alanı arasındaki herhangi bir örtüşme seçer |

## Desteklenen Düzenleme Komutları

| Komut | Metne ne olur |
|---------|--------------------------|
| [Move](../move/) | Çıpa noktasını taşır |
| [Copy](../copy/) | Yeni konumda özdeş etiket oluşturur |
| [Rotate](../rotate/) | Çıpa konumunu döndürür ve Dönüş Derecesine açı ekler |
| [Mirror](../mirror/) | Çıpa noktasını yansıtma ekseni üzerinden yansıtır (metin dizisi ters çevrilmez) |
| [Scale](../scale/) | Çıpa konumunu ölçekler ve yüksekliği ölçek faktörüyle çarpar |
| [Delete](../delete/) | Etiketi kaldırır |

Metin **Offset**, **Trim** veya **Extend**'i desteklemez.

## Özellikler

Bir metin etiketi seçildiğinde özellikler paneli şunları gösterir:

**Genel**

| Özellik | Varsayılan | Anlam |
|----------|---------|---------|
| Renk | 256 (Katmana Göre) | ACI renk dizini |
| Katman | `0` | Katman ataması |

**Geometri**

| Özellik | Anlam |
|----------|---------|
| Konum X / Konum Y | Çıpa noktası koordinatları |
| Yükseklik | Oluşturulurken geçerli MetinStili üzerinden kopyalanan temel metin yüksekliği |
| Dönüş Derecesi | Derece cinsinden saat yönünün tersine dönüş |

**Özellikler**

| Özellik | Anlam |
|----------|---------|
| Ek Açıklama Noktası | Metin kutusunun hangi noktasının konumda durduğu: Sol Üst … Sağ Alt |
| Yatay hizalama | Referans genişliği içinde Sol, Orta, Sağ veya İki yana |
| Referans genişliği | Kaydırma ve paragraf hizalaması için kullanılan genişlik; `0` belirli genişlik yok demektir |
| Satır aralığı | Metin satırları arasına uygulanan çarpan |
| Çerçeve | Metnin çevresine dikdörtgen çerçeve çizer |

Metnin Çizgi Türü, Çizgi Türü Ölçeği veya Kalınlık özellikleri yoktur.

## DXF — MTEXT nesnesi

Metin etiketleri DXF dosyasında **MTEXT** nesneleri olarak saklanır. Kalın ve italik satır içi yazı tipi değiştirme kodları (`\f`), altı çizili `\L`/`\l`, üstü çizili `\K`/`\k`, alt ve üst simge `\S` yığınları, karakter başına yükseklik ise `\H` kullanır. Referans genişliği, satır aralığı, paragraf hizalaması, dönüş ve ek noktası da korunur. Metin çerçevesi, MTEXT çerçeve bayrağı ve kenarlık ölçeğiyle dışa aktarılır.

## İlgili komutlar

| Komut | Ne yapar |
|---|---|
| [MetinStili](../text-style/) | Yeni oluşturulan Text'in kopyaladığı biçimlendirme varsayılanlarını belirler |
| [YazıTipiYöneticisi](../font-manager/) | Text ve MetinStili için kullanılabilen yazı tiplerini yönetir |
