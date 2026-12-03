---
title: Perintah Copy — Menduplikasi Entitas di Posisi Baru
description: Perintah Copy membuat duplikat yang diterjemahkan dari entitas yang dipilih sambil membiarkan aslinya tetap di tempat. Mendukung pra-seleksi, penguncian sudut, dan input jarak tepat. Perintah terus menempatkan salinan sampai Anda menyelesaikannya; aslinya tetap tidak berubah.
keywords: [perintah salin CAD, menduplikasi entitas CAD, menyalin objek CAD, mengkloning geometri CAD, kunci sudut salin, jarak tepat salin, kulmanlab]
group: edit
order: 2
---

# Copy

Perintah `Salin` membuat duplikat yang diterjemahkan dari entitas yang dipilih dan menempatkannya diimbangi dari titik dasar ke tujuan — aslinya tetap persis di tempatnya. Ini adalah satu perbedaan utama dari [Move](../move/): Copy menambahkan entitas baru ke gambar; Move memindahkan entitas yang sudah ada.

## Dua cara memulai

**Pra-pilih, lalu salin** — pilih entitas terlebih dahulu, kemudian aktifkan:

1. Pilih satu atau lebih entitas di kanvas.
2. Ketik `Salin` di terminal atau klik tombol toolbar **Copy**.
3. **Klik titik dasar**, atau ketik `X,Y` dan tekan **Enter** untuk koordinat tepat.
4. **Klik tujuan** — duplikat muncul pada offset dasar→tujuan. Entri koordinat juga berfungsi di sini.

**Aktifkan, lalu pilih** — mulai perintah tanpa ada yang dipilih:

1. Ketik `Salin` atau klik tombol toolbar.
2. **Pilih objek** — klik untuk mengalihkan entitas individual, atau seret untuk memilih berdasarkan area.
3. Tekan **Enter** atau **Space** untuk mengonfirmasi seleksi.
4. **Klik titik dasar**, kemudian **klik tujuan** (entri koordinat tersedia di kedua langkah).

```
  Sebelum:               Sesudah:
  [entitas A]            [entitas A]  ← asli tidak disentuh
  [entitas B]            [entitas B]
                        [salinan A] ← entitas baru
                        [salinan B]
```

Pratinjau bayangan salinan mengikuti kursor dari titik dasar ke tujuan.

## Entri koordinat

Pada langkah titik dasar atau tujuan, ketik posisi tepat alih-alih mengklik:

1. Ketik nilai X.
2. Tekan `,` — terminal menampilkan `[X], [Y{kursor}]`.
3. Ketik nilai Y.
4. Tekan **Enter** untuk konfirmasi.

## Penguncian sudut dan jarak tepat

Setelah titik dasar ditetapkan, perintah snap ke langkah pelacakan sudut (45° secara bawaan, diatur dengan **ANGL**) ketika kursor cukup jauh dan dekat dengan sumbu. Saat terkunci, ketik jarak dan tekan **Enter** untuk menempatkan salinan tepat pada offset tersebut.

| Tombol | Aksi |
|-----|--------|
| `0`–`9`, `.` | Tambahkan ke nilai jarak |
| `-` | Jarak negatif — membalik arah sepanjang sumbu (karakter pertama saja) |
| `Backspace` | Hapus karakter terakhir yang diketik |
| `Enter` | Tempatkan salinan pada jarak yang diketik |

## Referensi keyboard

| Tombol | Aksi |
|-----|--------|
| `Enter` / `Space` | Konfirmasi seleksi dan beralih ke fase titik dasar |
| `0`–`9`, `.`, `-` | Mulai entri koordinat X, atau jarak saat sudut terkunci |
| `,` | Kunci X dan pindah ke entri Y |
| `Backspace` | Hapus karakter terakhir yang diketik |
| `Enter` | Konfirmasi koordinat atau terapkan salinan pada jarak yang diketik |
| `Enter` / `Space` (tanpa mengetik apa pun) | Selesaikan setelah menempatkan salinan |
| `Escape` | Batal dan reset |

## Seleksi selama perintah

| Metode | Perilaku |
|--------|-----------|
| **Klik** | Mengalihkan entitas di bawah kursor masuk/keluar dari seleksi |
| **Seret ke kanan** (ketat) | Menambahkan entitas yang sepenuhnya berada di dalam kotak |
| **Seret ke kiri** (persilangan) | Menambahkan entitas yang berpotongan dengan batas kotak |
| **Enter** / **Space** | Mengonfirmasi seleksi |

## Menempatkan beberapa salinan

Perintah tetap aktif setelah menyalin: setiap tujuan berikutnya menempatkan satu set lagi, diukur dari titik dasar yang sama. Tekan **Enter** atau **Space** untuk selesai (saat tidak ada yang sedang diketik), yang juga menghapus seleksi, atau tekan **Escape**.

## Copy vs Move

| | Copy | Move |
|---|------|------|
| Aslinya | Tetap di tempat | Dihapus dari posisi asli |
| Jumlah hasil | Bertambah dengan jumlah entitas yang disalin | Tidak berubah |
| Setelah operasi | Perintah terus menempatkan salinan sampai selesai | Perintah berakhir, entitas yang dipindah tetap dipilih |
| Terbaik untuk | Mengulang geometri, layout simetris | Memposisikan ulang geometri |

## Entitas yang didukung

Copy bekerja pada setiap tipe entitas. Semua entitas mengimplementasikan `translate(dx, dy)` secara internal sehingga tidak ada yang dikecualikan.
