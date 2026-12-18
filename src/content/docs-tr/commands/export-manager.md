---
title: Export Manager — Çizimleri DXF veya JSON Olarak Bilgisayarınıza ya da Google Drive’a Kaydedin
description: "Geçerli çizimi DXF veya JSON olarak bilgisayarınıza ya da kendi Google Drive’ınıza kaydedin; hangi nesne türlerinin ve stillerin gireceğini işaretleyin. İkisi de geometri, metin, ölçüler, açıklama çizgileri, taramalar, dolgulu katılar ve blok referanslarıyla birlikte katmanları ve çizgi tiplerini taşır."
keywords: [DXF dışa aktar, DXF’yi Google Drive’a kaydet, Google Drive’a dışa aktar, CAD dosyası dışa aktar, tarayıcıda DXF indir, DXF online kaydet, JSON CAD dışa aktar, KulmanLab dışa aktarma, CAD dosyası indir, DXF dışa aktarma, çizimi dosyaya kaydet, DXF indirme]
group: file
order: 6
---

# Export Manager

`DışaAktarmaYöneticisi` komutu geçerli çizimi, diğer CAD araçlarıyla uyum için **DXF** veya KulmanLab CAD içinde tam sadakatli kayıtlar için **JSON** olarak kaydeder. Dosya bilgisayarınıza indirme olarak ya da kendi [Google Drive](#google-drivea-kaydetme)’ınızdaki bir KulmanLab klasörüne gider. Dosyaya neyin gireceğine tek bir onay listesi karar verir.

## Nasıl dışa aktarılır

1. Dosya panelinde araç çubuğundaki **Dışa aktar** düğmesine (indirme simgesi) tıklayın veya terminale `DışaAktarmaYöneticisi` yazın.
2. **Export Manager** penceresi açılır. Solda **Biçim** ve **Kaydetme yeri** kartları, sağda **Nelerin dahil edileceğini seçin** başlığı altında çizimin nesne türlerinin bir listesi ve stillerinin bir listesi bulunur; her satırda bir onay kutusu ve sayı vardır. Bunların üstündeki bir satırda örneğin *12 nesneden 12* yazar.
3. **Biçim** altında **DXF** veya **JSON** seçin ve yanındaki **Birimler** listesine bakın.
4. **Kaydetme yeri** altında **Bu bilgisayar** veya **Google Drive** seçin.
5. Dışarıda bırakmak istediklerinizin işaretini kaldırın. Başlangıçta hepsi işaretlidir.
6. **Dışa aktar** düğmesine tıklayın. Dosya indirildiğinde veya Drive’a kaydedildiğinde pencere kapanır.

Dışa aktarmadan pencereyi kapatmak için `Escape` tuşuna basın, **İptal**’e veya ✕’e tıklayın ya da pencerenin dışına tıklayın. Hangi biçimi veya hedefi seçerseniz seçin pencere aynı boyutta kalır. **Biçim** ve **Kaydetme yeri** bir sonraki sefer için hatırlanır; ilk kez gelen ziyaretçi JSON ve Google Drive ile başlar.

## Neyin dışa aktarılacağını seçme

**Nesne** listesinde, aşağıdakilerden çizimin gerçekten barındırdığı her tür için bir satır vardır:

Lines · Circles · Arcs · Ellipses · Polylines · Splines · Points · Text · Radius Dimensions · Diameter Dimensions · Angular Dimensions · Linear Dimensions · Leaders · Hatches · Solids · Block References

**Stil** listesinde üç satır vardır: metin stilleri, kılavuz stilleri ve ölçü stilleri. Birinin işaretini kaldırmak, dosyada yalnızca `Standard` gibi yerleşik stillerini bırakır.

- **Tek seçim iki biçime de uygulanır.** İşaretini kaldırdığınız şey, biçim ister **JSON** ister **DXF** olsun, dışarıda bırakılır.
- **Listenin başlığındaki onay kutusu** tüm listeyi işaretler veya işaretini kaldırır.
- **Sayılar anlık bir görüntüdür.** Pencere açıldığında alınır. Yenilemek için kapatıp yeniden açın.
- **Entity listesi model uzayını kapsar.** Yalnızca model uzayındaki nesneleri sayar ve süzer. Bir yerleşime ya da blok tanımının içine çizilen her şey, işaretlere bakılmaksızın dosyaya girer.
- **Hiçbir şey silinmez.** İşaretin kaldırılması yalnızca dışa aktarılan dosyayı biçimlendirir; çizimin kendisine dokunulmaz.

**Linear Dimensions**, doğrusal, hizalanmış ve sürdürülmüş ölçüleri kapsar: üç farklı komutun ürettiği tek bir nesne türü. Yarıçap, çap ve açı ölçüleri ise ayrı satırlara sahiptir.

Kesim dosyası hazırlamayı kolaylaştıran budur. Text, ölçü satırları, Leaders ve Hatches işaretlerini kaldırın; **DXF** olarak dışa aktarmak model uzayında yalnızca kesim geometrisini bırakır — bkz. [lazer kesim için DXF hazırlama](/blog/prepare-dxf-for-laser-cutting/).

## Format seçimi

Sol sütunun üstündeki **Biçim** anahtarı, tek **Dışa aktar** düğmesi için dosya türünü seçer.

| Format | Uzantı | En iyi kullanım | Sınırlamalar |
|--------|--------|------------------|---------------|
| **JSON** *(yerel)* | `.json` | KulmanLab CAD'de yeniden açmak için çalışmayı kaydetme | Diğer CAD araçlarıyla uyumlu değil |
| **DXF** | `.dxf` | FreeCAD, LibreCAD vb. ile paylaşma | Ne kadarının korunacağı, açan uygulamaya bağlıdır |

**JSON ne zaman kullanılır:** çalışmanızın tam bir kopyasını kaydetmek istediğinizde her zaman. JSON, KulmanLab'ın yerel formatıdır ve ölçüler, yön çizgileri, hatch'ler ve tüm katman verileri dahil her varlığı tam olarak korur.

**DXF ne zaman kullanılır:** çizimi başka bir CAD uygulaması kullanan birine teslim etmeniz gerektiğinde. Dışa aktarılan dosya AC1032 DXF formatını kullanır ve çoğu DXF uyumlu araçta açılabilir.

## Google Drive’a kaydetme

**Kaydetme yeri** altında **Google Drive**’ı seçerseniz dosya indirilmek yerine kendi Drive’ınıza konur. Seçeneğin altındaki bir not dosyanın nereye gittiğini söyler.

- **Bir KulmanLab klasörü.** Dosya, Drive’ınızda KulmanLab adlı bir klasöre kaydedilir. KulmanLab, Google’dan yalnızca kendi kaydettiği dosyalara erişim ister (`drive.file` izni); bu yüzden Drive’ınızdaki başka hiçbir şeye ulaşamaz.
- **Yeniden kaydetmek dosyayı günceller.** Aynı çizimi aynı biçimde tekrar dışa aktarmak kopya eklemek yerine Drive’daki dosyanın üzerine yazar. Aynı çizimin DXF’i ve JSON’u iki ayrı dosyadır.
- **Oturum açma.** İlk seferde Google bu erişimi isteyen bir oturum açma penceresi açar. Sonrasında KulmanLab, geçerli olduğu sürece erişimi yeniden kullanır; böylece size daha az sorulur. Erişimini istediğiniz zaman Google hesabınızın izinlerinden kaldırabilirsiniz.
- **İş bittiğinde.** Terminal, dosya adıyla birlikte *Google Drive’a kaydedildi* bildirir.

Kaydetme başarısız olursa **Dışa aktar** düğmesinin yanında bir mesaj görünür ve yeniden deneyebilmeniz için pencere açık kalır:

| Mesaj | Ne yapmalı |
|---|---|
| Google Drive erişimine izin verilmedi | Google’ın penceresini kapattınız veya reddettiniz. Yeniden dışa aktarın ve erişime izin verin. |
| Google oturum açma penceresi engellendi | Bu site için açılır pencerelere izin verin, sonra yeniden deneyin. |
| Google Drive’a kaydedilemedi | Bağlantınızı kontrol edip yeniden deneyin. |

Bunun yerine **Bu bilgisayar**’ı seçerseniz tarayıcı dosyayı, genellikle İndirilenler klasörüne indirir ve her dışa aktarma yeni bir dosya oluşturur.

:::note Her yerde kullanılamaz
Google bazı ülkelerden erişilemez. Orada **Kaydetme yeri** kartı gizlenir ve Export Manager yalnızca indirir.
:::

## Her formatta neler dışa aktarılır

### JSON dışa aktarma

Her varlık türü dahildir:

- Lines, Circles, Arcs, Ellipses, Polylines, Splines, Points
- Text
- Ölçüler (linear, aligned, continued, radius, diameter, açı)
- Leaders (multileader'lar)
- Hatches, deseni, ölçeği, açısı ve başlangıç noktasıyla birlikte
- Layers ve Linetypes
- Görünüm pencereleriyle yerleşimler ve metin, kılavuz ve ölçü stilleri
- Dolgulu katılar ve blok referansları, çizdikleri bloklarla birlikte

### DXF dışa aktarma

Her varlık türü dahildir:

- Lines, Circles, Arcs, Ellipses, Polylines (`LWPOLYLINE` olarak dışa aktarılır), Splines, Points
- Text
- Ölçüler (linear, aligned, continued, radius, diameter, açı)
- Leaders (multileader'lar)
- Hatches, deseni, ölçeği, açısı ve başlangıç noktasıyla birlikte
- Layers ve Linetypes
- Yerleşimler; adları, kâğıt boyutu ve sekme sırası, her birine çizilen her şey ve ölçek ile kilitle birlikte görüntü pencereleri — böylece dosya yeniden açıldığında yerleşim eksiksiz geri gelir
- Dolgulu katılar `SOLID` olarak, blok referansları öznitelik değerleriyle `INSERT` olarak; blokları blok tanımı olarak yazılır

Dosya AC1032 DXF olarak yazılır; böylece KulmanLab'dan dışa aktarılan bir çizim, çıplak geometri olarak varmak yerine DXF okuyabilen diğer araçlarda açıklamaları yerinde açılır.

Alıcı uygulamanın bununla ne yapacağı yine de değişir — DXF desteği araçtan araca farklıdır ve eski bir sürüm, yeni bir sürümün okuduğu varlıkları yok sayabilir. Bir çizimin her yerde birebir aynı görünmesi gerekiyorsa, [Print Manager](../print-manager/) onu bunun yerine PDF veya görüntü olarak yakalar.

## Birimler

**Biçim** altındaki **Birimler** listesi, bir DXF’in hangi birimi bildirdiğini belirler: milimetre (varsayılan), santimetre, metre, inç, fit veya birimsiz. Sayılar tam olarak çizildiği gibi yazılır; yalnızca bildirilen birim değişir. Bir lazer kesici veya başka bir CAD aracı parçayı boyutlandırmak için bunu okur. Liste JSON için de gösterilir, ancak birimle yazılan yalnızca DXF’tir.

Liste, Export Manager her açıldığında [Seçenekler](../options/) içindeki **Birimler** satırından başlar; burada seçilen birim yalnızca o dışa aktarım içindir ve bir sonrakisi yine Seçenekler’den başlar.

## Dışa aktarılan dosyanın adı

Dosya, indirilsin ya da Drive’a kaydedilsin, geçerli çizim dosyasının adını alır (ör. `myplan.json`); uzantı seçilen biçime uyacak şekilde değiştirilir. Hiç adlandırılmamış bir çizim `drawing.dxf` veya `drawing.json` olarak dışa aktarılır.

## Export Manager ile Print Manager Arasındaki Fark

| Özellik | Export Manager | Print Manager |
|---------|-----------------|-----------------|
| Çıktı | Vektör kaynak dosyası (.dxf / .json) | Raster görüntü (.png / .jpeg / .webp / .pdf) |
| Diğer araçlarda düzenlenebilir | Evet (DXF) | Hayır |
| Layer'ları ve linetype'ları korur | Evet | Hayır (düz olarak render edilir) |
| Ölçüleri ve leader'ları yakalar | Evet | Evet |

Düzenlenebilir bir dosyaya ihtiyacınız olduğunda **Export Manager**'ı kullanın. Görsel bir anlık görüntüye ihtiyacınız olduğunda [Print Manager](../print-manager/)'ı kullanın.

## İlgili komutlar

- [Import](../import/) — bilgisayarınızdan veya Google Drive’dan bir DXF ya da JSON dosyası açın
- [Share](../share/) — çizimin bir kopyasını açan bir bağlantı oluşturun
- [Print Manager](../print-manager/) — tuvali PNG, JPEG, WebP veya PDF görüntüsü olarak dışa aktarın
- [File Manager](../file-manager/) — tarayıcı depolamasında kayıtlı çizimlere göz atın
