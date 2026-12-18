---
title: Import — Bilgisayarınızdan veya Google Drive’dan DXF ya da JSON Dosyası Açın
description: "KulmanLab CAD’de DXF veya KulmanLab JSON dosyalarını bilgisayarınızdan ya da Google Drive’dan açmak için Import komutunu kullanın. Çizgi, daire, yay, elips, polyline, spline, nokta, metin, ölçü, açıklama çizgisi, tarama, dolgulu katı ve blok referanslarını destekler."
keywords: [DXF dosyasını içe aktar, Google Drive’dan içe aktar, tarayıcıda DXF aç, çevrimiçi CAD dosyası içe aktar, DXF dosyası aç, DXF görüntüleyici tarayıcı, JSON CAD içe aktar, KulmanLab import, ücretsiz CAD DXF görüntüleyici, çizim yükle, DXF tarayıcıya]
group: file
order: 1
---

# Import

**Import** komutu, mevcut bir çizimi KulmanLab CAD’e bilgisayarınızdan veya Google Drive’ınızdan yükler. Hem standart **DXF** formatı hem de KulmanLab’ın kendi **JSON** formatı desteklenir.

## Dosya Nasıl İçe Aktarılır

1. Ekranın üstündeki Dosya panelindeki araç çubuğunda **Import** düğmesine (klasör simgesi) tıklayın. İki öğeli küçük bir menü açılır: **Bu bilgisayardan** ve **Google Drive’dan**.
2. **Bu bilgisayardan**’ı seçin veya terminale `İçeAktar` yazın. Tarayıcınızın dosya seçici penceresi açılır. Çizim dosyanıza gidin ve seçin.
3. Çizim tuvale yüklenir ve görünüm penceresi tüm nesnelere otomatik olarak sığdırılır. Büyük dosyalarda, çizim görünene kadar araç çubuğunun altında bir ilerleme çubuğu hareket eder.

Alternatif olarak, bir dosyayı doğrudan tuvale sürükleyip bırakabilirsiniz.

## Google Drive’dan içe aktarma

Import menüsünde **Google Drive’dan**’ı seçin veya terminale `GoogleDrive’danİçeAktar` yazın.

1. İlk seferde Google erişim isteyen bir oturum açma penceresi açar. KulmanLab yalnızca kendi açtığı veya kaydettiği dosyaları ister; Drive’ınızın geri kalanını asla istemez.
2. Google’ın kendi dosya seçicisi **Drive’ım** ve **Benimle paylaşılanlar** içindeki DXF ve JSON dosyalarını gösterir. Birini seçin.
3. Dosya indirilir ve bilgisayarınızdan gelen bir dosya gibi içe aktarılır — aynı biçimler, aynı adlandırma, aynı yükleme çubuğu. Drive’daki özgün dosya yalnızca okunur, asla değiştirilmez.

Drive’ın genel bir dosya türü altında sakladığı bir DXF listelenmez; onu indirip bunun yerine **bu bilgisayardan** içe aktarın.

İçe aktarma başarısız olursa terminal nedenini söyler: *Dosya Google Drive’dan açılamadı — bağlantınızı kontrol edip yeniden deneyin* veya dosya taşınmış ya da silinmişse *Bu dosya artık Google Drive’da yok*. Google’a erişilemeyen yerlerde Import düğmesi menüyü atlar ve doğrudan dosya seçiciye gider.

## Desteklenen Dosya Formatları

| Format | Uzantı | Ne zaman kullanılır |
|--------|-----------|-------------|
| **DXF** | `.dxf` | FreeCAD, LibreCAD veya diğer CAD araçlarından çizimler |
| **JSON** *(yerel)* | `.json` | KulmanLab CAD'den daha önce kaydedilen çizimler — tam doğruluk |

## DXF'den Neler İçe Aktarılır

KulmanLab aşağıdaki DXF nesne türlerini ayrıştırır:

| Nesne türü | DXF kodu | Notlar |
|-------------|----------|-------|
| Çizgi | `LINE` | |
| Daire | `CIRCLE` | |
| Yay | `ARC` | |
| Elips | `ELLIPSE` | |
| Polyline | `LWPOLYLINE`, `POLYLINE` | Çokgen ve çok yüzlü ağlar atlanır |
| Spline | `SPLINE` | |
| Nokta | `POINT` | |
| Metin | `TEXT`, `MTEXT` | |
| Ölçü | `DIMENSION` | |
| Çoklu Gösterge | `MULTILEADER` | |
| Leader | `LEADER` | Kendi metni olmayan çoklu çıkma çizgisi olarak okunur; yanındaki açıklama metin olarak okunur |
| Hatch | `HATCH` | Desenin adı, ölçeği ve açısı okunur; desen kitaplığınızda olmayan bir ad ANSI31'e geri döner. [Hatch](../hatch/)'e bakın |
| Block Reference | `INSERT` | Dosyanın kaydettiği gibi çizilir: öznitelik değerleri gösterilir, dinamik bir bloğun durumunun gizlediği nesneler dışarıda kalır |
| Solid | `SOLID` | Bir ölçek çubuğunun siyah bölümleri gibi üç ya da dört köşeli düz dolgu |

Varsa katman tanımları, çizgi türü tabloları ve metin, kılavuz ve ölçü stilleri de DXF dosyasından içe aktarılır.

Yerleşimler de içe aktarılır; her biri kendi kâğıt boyutu, görüntü pencereleri ve nesneleriyle gelir ve sekmeleri dosyanın kendi sırasıyla açılır. Bir yerleşime çizilen her şey — antet, çerçeve, notlar — model alanına düşmek yerine o yerleşimde kalır.

Desteklenmeyen DXF türlerini kullanan nesneler atlanır — çizimin geri kalanı yine de yüklenir ve terminal atlanan her türü sayısıyla listeler.

## Dosya Adlandırma ve Depolama

İçe aktarılan dosya orijinal adını korur. Bu ad zaten başka bir kaydedilmiş çizim tarafından kullanılıyorsa, mevcut girişin asla üzerine yazılmaması için otomatik olarak bir Finder/Explorer tarzı ek eklenir (`myplan (2)`, `myplan (3)`, …). Dosyayı daha sonra [File Manager](../file-manager/#bir-dosyayı-yeniden-adlandırma) üzerinden yeniden adlandırabilirsiniz.

Çizim içe aktarma sonrasında tarayıcı deposuna (IndexedDB) otomatik olarak kaydedilir, böylece [File Manager](../file-manager/) panelinde görünür ve sayfa yeniden yüklemelerinde de kaybolmaz. Tarayıcı onu depolayamazsa (deposu doludur veya engellenmiştir), terminal bir kez, sekme kapandığında değişikliklerinizin kaybolacağı konusunda uyarır ve çalışmanızı korumak için çizimi dışa aktarmanızı söyler.

## Geçerli Çizime Ne Olur

İçe aktarma geçerli tuvalin yerini alır. Birleştirme veya ekleme yoktur. Açık olan çizim tarayıcı depolamasında zaten kayıtlıdır ve [File Manager](../file-manager/) üzerinden yeniden açılabilir.

## Başlangıçta

KulmanLab, sayfa yüklendiğinde en son düzenlenen dosyayı otomatik olarak yeniden açar. Kayıtlı dosya yoksa varsayılan örnek çizim yüklenir.

## Sorun Giderme

| Sorun | Olası neden | Çözüm |
|---------|-------------|-----|
| İçe aktarma sonrası tuval boş | Dosyada yalnızca okunmayan nesne türleri var | Bunlar atlanır — terminal atlanan her türü sayısıyla listeler, örneğin `3DFACE okunamadı: 12`. Geçerli bir çizim olmayan bir dosya `<file> okunamadı: geçerli bir çizim dosyası değil` bildirir |
| Import düğmesi hiçbir şey yapmıyor | Tarayıcı dosya seçiciyi engelledi | Düğmeye bir kez daha tıklayın; bazı tarayıcılar yeni bir kullanıcı hareketi gerektirir |
| Ölçüler yanlış görünüyor | DXF, standart dışı ölçü geometrisi yazan bir araçtan | Kaynak uygulamadan güncel DXF sürümü kullanarak yeniden dışa aktarın |

## İlgili Komutlar

- [Export Manager](../export-manager/) — mevcut çizimi DXF veya JSON olarak bilgisayarınıza ya da Google Drive’a kaydeder
- [Share](../share/) — çizimin bir kopyasını açan bağlantı gönderir
- [File Manager](../file-manager/) — tarayıcıda kaydedilen çizimlere göz atar ve geri yükler
- [New File](../new-file/) — boş çizim başlatır
