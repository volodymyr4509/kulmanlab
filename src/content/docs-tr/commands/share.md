---
title: Share — Google Drive ile Çiziminizin Kopyasını Açan Bir Bağlantı Gönderin
description: "Share penceresi çizimi Google Drive’ınıza kaydeder ve bir bağlantı oluşturur. Bağlantıya sahip herkes oturum açmadan KulmanLab’de kendi kopyasını açar ve çiziminiz asla değişmez."
keywords: [CAD çizimi paylaş, DXF bağlantısı paylaş, çizimi çevrimiçi paylaş, Google Drive ile CAD paylaşımı, CAD dosyası bağlantısı gönder, KulmanLab paylaş, bağlantıyla CAD çizimi görüntüle, bağlantıyla paylaşım]
group: file
order: 5
---

# Share

`Paylaş` komutu geçerli çizime bir bağlantı oluşturur. **Bağlantıyla paylaşım**ı açın; KulmanLab çizimi Google Drive’ınıza kaydeder ve size bir bağlantı verir. Onu açan herkes tarayıcısında, oturum açmadan **kendi kopyasını** alır. Yaptıkları hiçbir değişiklik çiziminize ulaşmaz.

## Bir çizim nasıl paylaşılır

1. Ekranın sağ üstündeki **Google Drive ile paylaş** düğmesine tıklayın veya terminale `Paylaş` yazın. **Paylaş** penceresi açılır.
2. **Bağlantıyla paylaşım**ı açın. İlk seferde Google, KulmanLab’in Drive’ınıza kaydettiği dosyalara erişim isteyen bir oturum açma penceresi açar.
3. KulmanLab çizimi kaydeder ve bağlantıyı gösterir. **Kopyala**’ya tıklayın ve çizimi görmesi gereken kişiye gönderin.

Pencereyi ✕ ile, dışına tıklayarak veya `Escape` ile kapatın. Bağlantı, pencere kapatıldıktan sonra da çalışmaya devam eder.

## Pencere neyi gösterir

- **Çizim.** Dosya adı; **Nesneler**, **Katmanlar** ve **Yerleşimler** sayıları ile **Boyut**, böylece neyin paylaşıldığını görürsünüz.
- **Bağlantıyla paylaşım.** Anahtar. Kapalıyken çizim paylaşılmaz. Açıkken bağlantıya sahip herkes bir kopya açabilir.
- **Kısa bir açıklama.** Çizim, Google Drive’ınızdaki KulmanLab klasörüne dosya olarak kaydedilir ve KulmanLab yalnızca oraya kendi kaydettiği dosyaları görür. İnsanlar bağlantıyı KulmanLab’de oturum açmadan açar, herkes kendi kopyasını alır; paylaşımı kapatmak veya dosyayı silmek bağlantının çizimi açmasını durdurur.
- **Eşitleme durumu ve bağlantı,** paylaşım açıldıktan sonra (aşağıda).

## Bağlantıyı güncel tutma

Bağlantı çizimi, şu anki hâliyle değil, **en son eşitlediğiniz hâliyle** açar. Paylaşım açıldığında pencere saatle birlikte *Google Drive ile eşitlendi* der ve dosyayı çiziminizle içeriğine göre karşılaştırır:

| Mesaj | Anlamı |
|---|---|
| Bağlantı çizimi şu anki hâliyle açar. | Son eşitlemeden beri hiçbir şey değişmedi. |
| Çizim o zamandan beri değişti. Değişiklikleri paylaşmak için eşitleyin. | Çizimi düzenlediniz. **Şimdi eşitle** düğmesi vurgulu düğme olur. |

Çizimi aynı Drive dosyasına yeniden kaydetmek için **Şimdi eşitle**’ye tıklayın. Bağlantının kendisi asla değişmez.

Dosya, çizimin JSON’udur; o çizimi JSON olarak dışa aktardığınızda [Export Manager](../export-manager/)’ın Drive’a yazdığı dosyanın aynısıdır, bu yüzden orada dışa aktarmak da bağlantının açtığını günceller.

## Diğer kişi ne görür

Bağlantıyı açmak KulmanLab’i yükler, dosyayı Drive’dan okur ve onu **kendi tarayıcısında yeni bir çizim** olarak saklar. Terminal ona şunu söyler: *Sizinle paylaşılan <file> açıldı: bu, bu tarayıcıdaki kendi kopyanız; asıl dosya değişmez.* Adres çubuğu uygulamanın kendi adresine döner ve çizim, diğerleri gibi onun [File Manager](../file-manager/)’ına kaydedilir.

KulmanLab’in zaten açık olduğu bir sekmeye yapıştırılan bağlantı da çizimi orada açar. Bağlantı kapatılmışsa veya dosya silinmişse bir uyarı alır, *Paylaşılan çizim artık açılamıyor*, ve en son çizimi her zamanki gibi açılır. Bağlantısı koparsa uyarı, bağlantısını kontrol edip bağlantıyı yeniden açmasını söyler.

## Paylaşımı durdurma

**Bağlantıyla paylaşım**ı kapatın veya dosyayı Google Drive’ınızdan silin. Bağlantı çizimi açmayı bırakır. İnsanların daha önce aldığı kopyalar kendilerinde kalır.

## Paylaşım başarısız olduğunda

| Mesaj | Ne yapmalı |
|---|---|
| Google bu dosya için herkese açık bağlantıya izin vermedi | İş ve okul hesapları kuruluş dışında paylaşımı sıklıkla engeller. Kişisel bir hesap kullanın veya dosyayı [dışa aktarıp](../export-manager/) onu gönderin. |
| Google Drive erişimine izin verilmedi | Google’ın penceresini kapattınız veya reddettiniz. Anahtarı yeniden açın ve erişime izin verin. |
| Google oturum açma penceresi engellendi | Bu site için açılır pencerelere izin verin, sonra yeniden deneyin. |

## Bilinmesi gerekenler

- Drive’daki dosya **bağlantıya sahip herkes görüntüleyebilir** olarak ayarlanır. Bağlantıyı yalnızca çizimi görmesi gereken kişilerle paylaşın.
- Paylaşım Google gerektirir. Google’a erişilemeyen ülkelerde Share düğmesi ve `Paylaş` komutu gösterilmez.

## İlgili komutlar

- [Export Manager](../export-manager/) — DXF veya JSON’u bilgisayarınıza ya da Google Drive’a kaydedin
- [Import](../import/) — bilgisayarınızdan veya Google Drive’dan bir çizim açın
- [File Manager](../file-manager/) — tarayıcınızda kayıtlı çizimler, açtığınız paylaşılan kopyalar dahil
