---
title: Wipe Storage Komutu — Tarayıcı Deposundan Tüm Çizimleri Temizle
description: Wipe Storage komutu tarayıcıda kayıtlı tüm dosyaları, katmanları, çizgi türlerini ve geri alma geçmişini kalıcı olarak siler. Onaylamak için EVET yazmak gerekir. İşlem geri alınamaz.
keywords: [CAD wipestorage komutu, tarayıcı deposunu temizle CAD, tüm çizimleri sil, CAD verilerini sıfırla, kulmanlab]
group: file
order: 7
---

# Wipe Storage

`DepolamayıTemizle` komutu, KulmanLab CAD için **tarayıcıda saklanan tüm verileri** kalıcı olarak siler — kayıtlı her dosya, katman ve çizgi türü tablosu ve geri alma geçmişi. Ardından sayfa otomatik olarak yeniden yüklenir. İşlem **geri alınamaz** — kullanmadan önce saklamak istediğiniz çizimleri [Export Manager](../export-manager/) ile `.json` veya `.dxf` olarak kaydedin.

## Depoyu Temizleme

1. Terminale `DepolamayıTemizle` yazın ve **Enter** tuşuna basın.
2. Terminal şunu sorar: *Tarayıcının tüm yerel depolaması temizlensin mi? Onaylamak için EVET yazın:*
3. `EVET` yazın (büyük/küçük harf fark etmez) ve **Enter** tuşuna basın.

Uygulama veritabanını siler ve sayfayı yeniden yükler. `EVET` dışında bir şey yazıp **Enter** tuşuna basarsanız veya **Escape** tuşuna basarsanız komut iptal edilir ve hiçbir şey silinmez.

## Ne Zaman Kullanılır

- Tarayıcı deposu doldu ve uygulama uyarı veriyor.
- Cihazı başka bir kullanıcıya devretmek için durumu tamamen sıfırlamanız gerekiyor.
- Bozuk veri sorunlarını giderme.

> **Acil durum alternatifi**: Uygulama her başlatmada çöküyorsa (örneğin çok büyük koordinatlar nedeniyle) ve Wipe Storage kullanılamıyorsa — düzenleyiciyi başlatmadan sıfırlamak için `https://kulmanlab.com/?resetKulmanLocalStorage` adresini açın.

## Wipe Storage - New File Karşılaştırması

| | Wipe Storage | New File |
|---|-------------|----------|
| Ne siler | Depodan tüm çizimleri | Hiçbir şey — sadece boş tuval açar |
| Geçerli çizim | Silinir | Depoda korunur |
| Geri alınabilir | Hayır | Silme yapmaz |
