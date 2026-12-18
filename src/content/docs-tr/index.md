---
title: KulmanLab CAD — Komut Referansı
description: KulmanLab CAD komut referansı — KulmanLab CAD'deki tüm çizim, düzenleme, açıklama, katman, ölçüm ve dosya komutları için eksiksiz kılavuz.
keywords: [KulmanLab, KulmanLab CAD, CAD komutları, ücretsiz tarayıcı CAD, çevrimiçi DXF düzenleyici, çizim komutları, kulmanlab komutları]
group: overview
order: 1
---

# KulmanLab CAD — Komut Referansı

**KulmanLab CAD** komut referansına hoş geldiniz. [KulmanLab CAD](https://kulmanlab.com), kurulum gerektirmeden DXF dosyaları çizmek, düzenlemek ve dışa aktarmak için ücretsiz bir tarayıcı tabanlı CAD aracıdır. Mevcut tüm komutlara bölümlere göre gruplandırılmış olarak göz atmak için kenar çubuğunu kullanın.

## Şekiller

| Komut | Ne yapar |
|-------|----------|
| [Line](./commands/line/) | İki nokta arasında düz çizgi çizer |
| [Polyline](./commands/polyline/) | Çok segmentli yol çizer |
| [Rectangle](./commands/rectangle/) | Eksenlere paralel dikdörtgen çizer |
| [Polygon](./commands/polygon/) | Merkezden veya kenardan düzgün çokgen çizin |
| [Circle](./commands/circle/) | Merkez ve yarıçap ya da çaptan veya iki ya da üç noktadan daire çizer |
| [Arc](./commands/arc/) | Üç noktadan ya da başlangıç, merkez, bitiş, açı, uzunluk, yön veya yarıçaptan yay çizer |
| [Ellipse](./commands/ellipse/) | Merkez ve iki eksen üzerinden elips çizer |
| [Hatch](./commands/hatch/) | Tıklanan bir noktayı çevreleyen bölgeyi bir desenle doldurur |
| [Spline CV](./commands/spline-cv/) | Kontrol noktaları yerleştirerek spline çizer |
| [Spline Fit](./commands/spline-fit/) | Tıklanan noktalardan geçen spline çizer |
| [Point](./commands/point/) | Tıklanan veya yazılan konumlara nokta yerleştirir |
| [Point Divide](./commands/point-divide/) | Bir nesneyi eşit uzunluklara bölen noktalar yerleştirin |
| [Point Interval](./commands/point-interval/) | Bir nesne boyunca sabit aralıklarla noktalar yerleştirin |

## Düzenle

| Komut | Ne yapar |
|-------|----------|
| [Move](./commands/move/) | Seçili nesneleri yeni konuma taşır |
| [Copy](./commands/copy/) | Seçili nesneleri yeni konuma kopyalar |
| [Rotate](./commands/rotate/) | Seçili nesneleri temel nokta etrafında döndürür |
| [Mirror](./commands/mirror/) | Seçili nesneleri bir çizgi boyunca aynalar |
| [Scale](./commands/scale/) | Seçili nesneleri temel nokta etrafında ölçekler |
| [Align](./commands/align/) | Nokta çiftleri kullanarak nesneleri taşır, döndürür ve isteğe bağlı ölçekler |
| [Stretch](./commands/stretch/) | Seçim penceresinin içindeki noktaları taşı, gerisini yerinde bırak |
| [Delete](./commands/delete/) | Seçili nesneleri çizimden siler |
| [Trim](./commands/trim/) | Çizgiyi, yayı, daireyi, elipsi, polyline'ı veya spline'ı kesişimlerde kırpar |
| [Extend](./commands/extend/) | Çizgiyi, yayı, elipsi veya açık polyline'ı en yakın sınıra kadar uzatır |
| [Offset](./commands/offset/) | Belirli bir mesafede nesnenin paralel kopyasını oluşturur |
| [Fillet](./commands/fillet/) | İki çizgi, yay veya çoklu çizgi segmenti arasındaki köşeyi teğet yayla yuvarlar |
| [Chamfer](./commands/chamfer/) | İki çizgi veya çoklu çizgi arasına düz köşegen pah kesar |
| [Explode](./commands/explode/) | Bir polyline'ı çizgi ve yaylara, bir bloğu da çizdiği parçalara ayırın |
| [Clipboard Copy](./commands/clipboard-copy/) | Seçimi sistem panosuna kopyalar |
| [Clipboard Paste](./commands/clipboard-paste/) | Sistem panosundaki nesneleri yapıştırır |
| [Undo](./commands/undo/) | Son işlemi geri alır |
| [Redo](./commands/redo/) | Son geri alınan işlemi yineler |
| [Array Grid](./commands/array-grid/) | Nesneleri satır ve sütunlardan oluşan dikdörtgen bir ızgarada tekrarlar |
| [Array Polar](./commands/array-polar/) | Nesneleri bir merkez noktası etrafında tekrarlayın |

## Açıklama

| Komut | Ne yapar |
|-------|----------|
| [Text](./commands/text/) | Tuvale metin etiketi yerleştirin |
| [Leader](./commands/leader/) | Ok ve metinle çok segmentli gösterge çizer |
| [LeaderAdd](./commands/leader-add/) | Mevcut göstergeye ek dal ekler |
| [LeaderRemove](./commands/leader-remove/) | Mevcut göstergeden dal kaldırır |
| [Dimension Linear](./commands/dim-linear/) | Yatay veya dikey ölçü ekler |
| [Dimension Aligned](./commands/dim-aligned/) | İki noktaya hizalanmış ölçü ekler |
| [Dimension Continue](./commands/dim-continue/) | Önceki ölçüye zincir ölçü ekler |
| [Dimension Radius](./commands/dim-radius/) | Daire veya yay için yarıçap ölçüsü ekler |
| [Dimension Diameter](./commands/dim-diameter/) | Daireye veya yaya çap ölçüsü ekleyin |
| [Dimension Angular](./commands/dim-angular/) | İki çizgi, yay veya daire için açısal ölçü ekler |

## Katman

| Komut | Ne yapar |
|-------|----------|
| [LayerManager](./commands/layer-manager/) | Katman ekleyin ve her biri için dondurma, kilitleme, yazdırma, renk, kalınlık ve çizgi türünü düzenleyin |
| [LayerMakeCurrent](./commands/layer-make-current/) | Tıklanan nesneye göre geçerli katmanı ayarlar |
| [LayerMatch](./commands/layer-match/) | Seçili nesneleri kaynak nesnenin katmanına yeniden atar |
| [LayerIsolate](./commands/layer-isolate/) | Seçili nesnelerin katmanları dışındaki tüm katmanları dondurur |
| [LayerUnfreezeAll](./commands/layer-unfreeze-all/) | Tüm katmanları tek adımda çözer |
| [Isolate](./commands/isolate/) | Seçtiğiniz nesneler dışındaki her şeyi gizler |
| [Hide](./commands/hide/) | Seçtiğiniz nesneleri gizler |
| [Unisolate](./commands/unisolate/) | Isolate ve Hide ile gizlenen her şeyi gösterir |

## Yerleşim

| Komut | Ne yapar |
|-------|----------|
| [ViewportRectangle](./commands/viewport-rectangle/) | İki köşe seçerek kağıt yerleşiminde görünüm penceresi oluşturur |
| [ViewportCopy](./commands/viewport-copy/) | Görünüm penceresini yeni konuma kopyalar |
| [PageManager](./commands/page-manager/) | Aktif yerleşimin kağıt boyutunu ve ölçeğini düzenler |

## Bloklar

| Komut | Ne yapar |
|-------|----------|
| [Block Create](./commands/block-create/) | Nesnelerden blok oluştur |
| [Block Insert](./commands/block-insert/) | Çizimin blok önizlemelerinden seçilen bir bloğu yerleştir |

## Gezinme

| Komut | Ne yapar |
|-------|----------|
| [Pan](./commands/pan/) | Görünümü taşımak için tıklayıp sürükler |
| [Zoom In](./commands/zoom-in/) | Görünümü yakınlaştırır |
| [Zoom Out](./commands/zoom-out/) | Görünümü uzaklaştırır |
| [Fit](./commands/fit/) | Tüm nesneleri görünüm penceresine sığdırır |
| [Object Snap Settings](./commands/object-snap-settings/) | Çizim ayarları: nesne yakalama, izleme, ızgara ve giriş tek pencerede |
| [Options](./commands/options/) | Tema, vurgu rengi, üzerine gelince parlama, dil ve DXF birimi |
| [Help](./commands/help/) | İletişim adresi ve hata bildiriminin gerektirdiği teknik ayrıntılar |

## Ölçüm

| Komut | Ne yapar |
|-------|----------|
| [Measure](./commands/measure/) | İmlecin çevresindeki mesafeleri, uzunlukları, açıları ve alanları okur |
| [Distance](./commands/distance/) | İki nokta arasındaki mesafeyi ölçer |
| [Angle](./commands/angle/) | Üç nokta arasındaki açıyı ölçer |
| [Area](./commands/area/) | Bir çokgenin alanını ve çevresini ölçer |

## Stiller

| Komut | Ne yapar |
|-------|----------|
| [Match Properties](./commands/match-properties/) | Renk, katman ve diğer özellikleri bir nesneden diğerlerine kopyalar |
| [Font Manager](./commands/font-manager/) | Yazı tiplerine göz atın, seçin ve özel TTF dosyaları yükleyin |
| [FontAdd](./commands/font-add/) | Terminalden doğrudan özel bir TTF yazı tipi yükleyin |
| [Hatch Manager](./commands/hatch-manager/) | Hatch desen kitaplığına göz atın ve .pat dosyaları yükleyin |
| [HatchAdd](./commands/hatch-add/) | Terminalden bir .pat desen dosyası yükleyin |
| [MetinStili](./commands/text-style/) | Yeni metin için adlandırılmış metin stilleri oluşturun ve yönetin |
| [LiderStili](./commands/leader-style/) | Adlandırılmış çoklu lider stilleri oluşturun ve yönetin |
| [ÖlçüStili](./commands/dimension-style/) | Yeni ölçüler için adlandırılmış stiller oluşturur ve yönetir |

## Dosya

| Komut | Ne yapar |
|-------|----------|
| [Import](./commands/import/) | Bilgisayarınızdan veya Google Drive’dan DXF ya da JSON çizim dosyası açar |
| [New File](./commands/new-file/) | Yeni boş çizim başlatır |
| [File Manager](./commands/file-manager/) | Tarayıcınızda kayıtlı çizimlere göz atın, adlarını değiştirin veya silin |
| [Print Manager](./commands/print-manager/) | Çizim alanını resim veya PDF olarak dışa aktarır |
| [Share](./commands/share/) | Çizimin bir kopyasını açan bir bağlantı oluşturur, Google Drive üzerinden |
| [Export Manager](./commands/export-manager/) | Çizimi DXF veya JSON olarak bilgisayarınıza ya da Google Drive’a kaydeder |
| [Wipe Storage](./commands/wipestorage/) | Tarayıcı deposundan tüm çizimleri temizler |

## Kurtarma

Uygulama her başlatmada çöküyorsa (örneğin çok büyük koordinatlarla çalışmadan sonra), URL'ye `?resetKulmanLocalStorage` ekleyerek tüm yerel olarak kaydedilen verileri temizleyebilirsiniz:

```
https://kulmanlab.com/?resetKulmanLocalStorage
```

Bu, tarayıcının yerel veritabanındaki her şeyi siler ve uygulamanın başlangıçtaki örnek çizimini açar. `?resetKulmanLocalStorage` parametresi URL'den kendiliğinden kaldırılır. Uygulama hiç yüklenmediği için [WipeStorage](./commands/wipestorage/) erişilemezse son çare olarak kullanın.

## Komutlar Nasıl Çalışır

Her komut aynı kalıbı izler:

1. **Etkinleştir** — araç çubuğundaki düğmeye basın veya ekranın altındaki terminale komut adını yazın.
2. **İstemi takip et** — terminal bir sonraki beklenen girişi gösterir.
3. **Tamamla veya iptal et** — çoğu komut son girişten sonra otomatik olarak tamamlanır. İptal etmek için istediğiniz zaman **Escape** tuşuna basın.

Yazılan komutlar standart kısa takma adları da kabul eder; örneğin Line için `L`, Circle için `C`, Trim için `TR` ve Explode için `X`.

## Nesne Seçimi

Birkaç düzenleme komutu (Move, Copy, Rotate, Mirror, Scale, Delete) aynı seçim davranışını paylaşır:

- Seçmek veya seçimi kaldırmak için nesneye **tıklayın**.
- Katı seçim için **sağa doğru kutu** (boş bir yere tıklayın, soldan sağa hareket edip tekrar tıklayın) — yalnızca tamamen kutunun içindeki nesneler seçilir.
- Kesen seçim için **sola doğru kutu** (sağdan sola) — kutuyu kesen her nesne seçilir.
- Seçimi onaylamak ve sonraki adıma geçmek için **Enter** veya **Boşluk** tuşuna basın.

Çalışan bir komut yokken **kement** ile de seçebilirsiniz: boş bir noktaya basıp istediğiniz şeyin çevresinden sürükleyin. Saat yönünde çizildiğinde yalnızca tamamen içinde kalanı, saat yönünün tersine çizildiğinde dokunduğunu da alır. Varsayılan olarak kapalıdır: kontrol çubuğundaki **Lasso** düğmesiyle açın.
