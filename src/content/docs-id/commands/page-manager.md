---
title: Perintah PageManager — Mengedit Ukuran Kertas dan Skala Layout
description: Perintah PageManager membuka panel pengaturan halaman untuk sebuah layout, di mana Anda dapat mengubah format kertas, orientasi, dan skala satuan gambar.
keywords: [page manager, pengaturan layout, ukuran kertas, skala gambar, layout space, kulmanlab]
group: layouts
order: 3
---

# PageManager

Perintah `ManajerHalaman` membuka dialog pengaturan halaman untuk sebuah layout, memungkinkan Anda mengubah format kertas, orientasi, dan skala antara satuan gambar dan kertas.

## Membuka Page Manager

- Ketik `ManajerHalaman` di terminal, **atau**
- Klik kanan tab layout di bagian bawah (atau kanvas saat berada di layout tersebut) dan pilih **Pengaturan Halaman**.

## Pengaturan

| Pengaturan | Deskripsi |
|---------|-------------|
| **Tata Letak** | Layout mana yang dikenai pengaturan |
| **Ukuran Halaman** | Ukuran lembar standar (A4, A3, A2, Letter, dll.) |
| **Orientasi** | Potret atau Lanskap |
| **Skala** | Cara satuan gambar dipetakan ke kertas: pilih dari daftar, atau ketik sendiri sebagai sekian mm atau inci = sekian satuan |

Klik **OK** atau tekan `Enter` untuk menerapkan; **Batal**, `Escape`, atau klik di luar jendela menutupnya tanpa perubahan.

Mengubah skala akan menskalakan ulang semua viewport yang ada di layout secara proporsional sehingga tetap di tempat yang sama pada lembar. Mengubah ukuran halaman saja tidak mengubah viewport.

## Catatan

- PageManager hanya berlaku untuk layout kertas. Jika dijalankan dari ruang Model, dialog terbuka pada layout pertama; pilih yang lain di baris **Tata Letak**.
- Berpindah antara Model dan layout mengakhiri perintah yang sedang berjalan, seperti Escape, karena titik-titiknya milik ruang tempat perintah itu dimulai.
- Untuk menambahkan layout baru, klik tombol **+** di bar tab di bagian bawah.
- Untuk mengubah nama atau menghapus layout, klik kanan tab-nya.
- Untuk mengurutkan ulang layout, seret tab di sepanjang bilah tab dan lepaskan di tempat seharusnya; Model tetap pertama. Urutan baru disimpan, dapat dibatalkan, dan ditulis ke DXF.
