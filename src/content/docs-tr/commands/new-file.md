---
title: New File — KulmanLab CAD'de Boş Çizim Başlat
description: New File komutu, tuvali temizler ve yeni boş çizim açar. Bir dosya adı otomatik oluşturulur ve tarayıcı deposuna kaydedilir.
keywords: [yeni CAD dosyası, yeni çizim, boş tuval CAD, çevrimiçi yeni çizim oluştur, yeni DXF başlat, KulmanLab new file, tuvali sıfırla, çizimi temizle]
group: file
order: 2
---

# New File

**New File** komutu, tuvali temizler ve yeni boş çizim başlatır. Benzersiz bir dosya adı otomatik oluşturulur.

## Yeni Dosya Nasıl Oluşturulur

Dosya panelindeki **New File** araç çubuğu düğmesine (yeni sayfa simgesi) tıklayın. Tuval anında temizlenir — istem veya onay iletişim kutusu yoktur.

## Yeni Dosyanın İçeriği

Yeni oluşturulan bir dosya şunlarla başlar:

- Tuvalde **nesne yok**.
- Rengi beyaz ve çizgi türü `Continuous` olan `0` adında **bir varsayılan katman**.
- A4 sayfa ve bir görünüm penceresi içeren **bir yerleşim sekmesi**, `layout1`.
- **Oluşturulmuş bir dosya adı**, `kulman.dxf` — veya bu ad zaten kullanılıyorsa `kulman (2).dxf`, `kulman (3).dxf`, …

Geçerli katman, renk, çizgi türü, çizgi kalınlığı ve stiller, son çizim ne kullanmış olursa olsun varsayılanlarına döner.

Dosya tarayıcı deposuna otomatik olarak kaydedilir, [File Manager](../file-manager/)'da görünür ve istediğiniz zaman [yeniden adlandırılabilir](../file-manager/#bir-dosyayı-yeniden-adlandırma).

## Önceki çizim korunur

**New File** düğmesine tıklamak tuvali sormadan temizler, ama hiçbir şey kaybolmaz: açık olan çizim tarayıcı depolamasında zaten kayıtlıdır ve [File Manager](../file-manager/) üzerinden yeniden açılabilir. Tarayıcı dışında bir kopya saklamak için onu [dışa aktarın](../export-manager/).

## New File - Import Karşılaştırması

| Durum | Önerilen işlem |
|-----------|-------------------|
| Sıfırdan çizim başlatma | **New File** |
| Mevcut DXF veya JSON dosyası açma | [Import](../import/) |
| Bir varyant üzerinde çalışmak için çizimi kopyalama | Mevcut dosyayı [Export Manager](../export-manager/) edin, ardından kopyayı [Import](../import/) edin |

## İlgili Komutlar

- [Import](../import/) — mevcut DXF veya JSON çizimini açar
- [Export Manager](../export-manager/) — sıfırdan başlamadan önce çizimi indirir
- [File Manager](../file-manager/) — tarayıcı deposundan önceki çizimi geri yükler
