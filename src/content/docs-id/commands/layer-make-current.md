---
title: LayerMakeCurrent — Mengatur Layer Entitas sebagai Saat Ini
description: Perintah LayerMakeCurrent mengatur layer gambar saat ini agar sesuai dengan layer entitas yang diklik.
keywords: [layer make current, mengatur layer saat ini CAD, manajemen layer kulmanlab]
group: layer
order: 2
---

# LayerMakeCurrent

Perintah `LapisanJadikanAktif` mengatur **layer gambar saat ini** ke layer mana pun yang dimiliki oleh entitas yang diklik. Entitas baru kemudian akan digambar pada layer tersebut secara otomatis.

## Penggunaan

1. Ketik `LapisanJadikanAktif` di terminal atau klik tombol **Jadikan lapisan aktif** (ikon tumpukan layer bercentang) di panel Layer.
2. **Klik entitas mana saja** di kanvas.
3. Layer saat ini diperbarui agar sesuai dengan layer entitas tersebut. Perintah selesai segera.

Jika Anda sudah punya objek terpilih dan semuanya berada di satu layer, menjalankan perintah langsung menjadikan layer itu aktif, tanpa klik.

## Detail perilaku

- Jika Anda mengklik kanvas kosong (tidak ada entitas yang terkena), terminal menampilkan `Tidak ada objek` dan perintah tetap aktif sehingga Anda dapat mencoba lagi.
- Hanya pengaturan layer saat ini yang diubah — tidak ada entitas yang dimodifikasi.
- Layer yang diperbarui tercermin dalam pemilih layer di toolbar.
