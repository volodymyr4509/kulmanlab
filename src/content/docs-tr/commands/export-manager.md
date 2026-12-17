---
title: Export Manager — Çizimleri DXF veya JSON Olarak İndirin
description: "Geçerli çizimi DXF veya JSON olarak indirin; hangi nesne türlerinin ve stillerin gireceğini işaretleyin. İkisi de geometri, metin, ölçüler, açıklama çizgileri, taramalar, dolgulu katılar ve blok referanslarıyla birlikte katmanları ve çizgi tiplerini taşır."
keywords: [DXF dışa aktar, CAD dosyası dışa aktar, tarayıcıda DXF indir, DXF online kaydet, JSON CAD dışa aktar, KulmanLab dışa aktarma, CAD dosyası indir, DXF dışa aktarma, çizimi dosyaya kaydet, DXF indirme]
group: file
order: 6
---

# Export Manager

`DışaAktarmaYöneticisi` komutu geçerli çizimi, diğer CAD araçlarıyla uyum için **DXF** veya KulmanLab CAD içinde tam sadakatli kayıtlar için **JSON** olarak dosya sisteminize indirir. Dosyaya neyin gireceğine tek bir onay listesi karar verir.

## Nasıl dışa aktarılır

1. Dosya panelinde araç çubuğundaki **Export** düğmesine (indirme simgesi) tıklayın veya terminale `DışaAktarmaYöneticisi` yazın.
2. **Export Manager** penceresi, çizimin nesne türlerinin bir listesi ve stillerinin bir listesiyle açılır; her satırda bir onay kutusu ve sayı bulunur.
3. Dışarıda bırakmak istediklerinizin işaretini kaldırın. Başlangıçta hepsi işaretlidir.
4. **Export JSON** ya da **Export DXF** düğmesine tıklayın. Dosya varsayılan indirme klasörünüze iner ve pencere kapanır.

Dışa aktarmadan açılır pencereyi kapatmak için `Escape` tuşuna basın.

## Neyin dışa aktarılacağını seçme

**Nesne** listesinde, aşağıdakilerden çizimin gerçekten barındırdığı her tür için bir satır vardır:

Lines · Circles · Arcs · Ellipses · Polylines · Splines · Points · Text · Radius Dimensions · Diameter Dimensions · Angular Dimensions · Linear Dimensions · Leaders · Hatches · Solids · Block References

**Stil** listesinde üç satır vardır: metin stilleri, kılavuz stilleri ve ölçü stilleri. Birinin işaretini kaldırmak, dosyada yalnızca `Standard` gibi yerleşik stillerini bırakır.

- **Tek seçim iki biçime de uygulanır.** İşaretini kaldırdığınız şey, ister **Export JSON** ister **Export DXF** düğmesine tıklayın, dışarıda bırakılır.
- **Listenin başlığındaki onay kutusu** tüm listeyi işaretler veya işaretini kaldırır.
- **Sayılar anlık bir görüntüdür.** Pencere açıldığında alınır. Yenilemek için kapatıp yeniden açın.
- **Entity listesi model uzayını kapsar.** Yalnızca model uzayındaki nesneleri sayar ve süzer. Bir yerleşime ya da blok tanımının içine çizilen her şey, işaretlere bakılmaksızın dosyaya girer.
- **Hiçbir şey silinmez.** İşaretin kaldırılması yalnızca dışa aktarılan dosyayı biçimlendirir; çizimin kendisine dokunulmaz.

**Linear Dimensions**, doğrusal, hizalanmış ve sürdürülmüş ölçüleri kapsar: üç farklı komutun ürettiği tek bir nesne türü. Yarıçap, çap ve açı ölçüleri ise ayrı satırlara sahiptir.

Kesim dosyası hazırlamayı kolaylaştıran budur. Text, ölçü satırları, Leaders ve Hatches işaretlerini kaldırın; **DXF olarak dışa aktar** model uzayında yalnızca kesim geometrisini bırakır — bkz. [lazer kesim için DXF hazırlama](/blog/prepare-dxf-for-laser-cutting/).

## Format seçimi

| Format | Uzantı | En iyi kullanım | Sınırlamalar |
|--------|--------|------------------|---------------|
| **JSON** *(yerel)* | `.json` | KulmanLab CAD'de yeniden açmak için çalışmayı kaydetme | Diğer CAD araçlarıyla uyumlu değil |
| **DXF** | `.dxf` | FreeCAD, LibreCAD vb. ile paylaşma | Ne kadarının korunacağı, açan uygulamaya bağlıdır |

**JSON ne zaman kullanılır:** çalışmanızın tam bir kopyasını kaydetmek istediğinizde her zaman. JSON, KulmanLab'ın yerel formatıdır ve ölçüler, yön çizgileri, hatch'ler ve tüm katman verileri dahil her varlığı tam olarak korur.

**DXF ne zaman kullanılır:** çizimi başka bir CAD uygulaması kullanan birine teslim etmeniz gerektiğinde. Dışa aktarılan dosya AC1032 DXF formatını kullanır ve çoğu DXF uyumlu araçta açılabilir.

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

## DXF birimleri

Listelerin altındaki **DXF birimleri** listesi dosyanın hangi birimi bildirdiğini belirler: milimetre (varsayılan), santimetre, metre, inç, fit veya birimsiz. Sayılar tam olarak çizildiği gibi yazılır; yalnızca bildirilen birim değişir. Bir lazer kesici veya başka bir CAD aracı parçayı boyutlandırmak için bunu okur. Liste, Export Manager her açıldığında [Seçenekler](../options/) içindeki **Birimler** satırından başlar; burada seçilen birim yalnızca o dışa aktarım içindir ve bir sonrakisi yine Seçenekler'den başlar.

## Dışa aktarılan dosyanın adı

İndirilen dosya, geçerli çizim dosyasının adını alır (örn. `myplan.json`). Uzantı, seçilen formata uyacak şekilde değişir. Hiç adlandırılmamış bir çizim `drawing.dxf` veya `drawing.json` olarak dışa aktarılır.

## Export Manager ile Print Manager Arasındaki Fark

| Özellik | Export Manager | Print Manager |
|---------|-----------------|-----------------|
| Çıktı | Vektör kaynak dosyası (.dxf / .json) | Raster görüntü (.png / .jpeg / .webp / .pdf) |
| Diğer araçlarda düzenlenebilir | Evet (DXF) | Hayır |
| Layer'ları ve linetype'ları korur | Evet | Hayır (düz olarak render edilir) |
| Ölçüleri ve leader'ları yakalar | Evet | Evet |

Düzenlenebilir bir dosyaya ihtiyacınız olduğunda **Export Manager**'ı kullanın. Görsel bir anlık görüntüye ihtiyacınız olduğunda [Print Manager](../print-manager/)'ı kullanın.

## İlgili komutlar

- [Import](../import/) — bir DXF veya JSON dosyası açın
- [Print Manager](../print-manager/) — tuvali PNG, JPEG, WebP veya PDF görüntüsü olarak dışa aktarın
- [File Manager](../file-manager/) — tarayıcı depolamasında kayıtlı çizimlere göz atın
