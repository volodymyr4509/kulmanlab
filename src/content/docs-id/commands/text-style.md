---
title: Perintah GayaTeks — Mengelola gaya teks
description: Buat gaya teks CAD dengan font, tinggi, tebal, miring, spasi baris, perataan, dan bingkai.
keywords: [gaya teks CAD, font CAD, bingkai teks, perataan teks, gaya DXF, kulmanlab]
group: style
order: 6
---

# TextStyle

Perintah `GayaTeks` membuka dialog yang mencantumkan setiap gaya teks bernama di dalam gambar. Buat gaya, ubah default pemformatannya, dan pilih mana yang *aktif*. [Teks](../text/) baru menyalin pengaturan gaya aktif saat dibuat.

## Membuka dialog Gaya Teks

- Ketik `GayaTeks` di terminal, **atau**
- Klik label panel **Anotasi** untuk membuka pengaturannya, lalu tombol **Gaya teks**.

Dialog terbuka sebagai jendela mengambang: setiap gaya tercantum di sisi kiri, properti gaya terpilih di sisi kanan.

## Daftar gaya

Setiap baris menampilkan nama gaya. Tanda centang menunjukkan gaya *aktif* — yang dipakai Teks baru.

| Penanda | Arti |
|--------|---------|
| ✓ | Ini gaya *aktif* — Teks baru menyalin default pemformatannya |

Klik sebuah baris untuk memilihnya guna diedit; klik ganda untuk memilih **dan** menjadikannya aktif sekaligus. Gunakan pensil di samping nama gaya untuk mengganti namanya di tempat. `Standard` tidak dapat diganti namanya.

## Mengedit gaya

Dengan sebuah gaya terpilih, propertinya berada di sebelah kanan:

| Bidang | Yang diatur |
|-------|-------------------|
| Font | Jenis huruf, dipilih dari daftar yang sama dengan yang dikelola [Manajer Font](../font-manager/) — unggah font kustom di sana dan ia muncul di sini juga. |
| Tinggi | Tinggi teks positif wajib. Gaya baru dan lama dengan tinggi nol atau negatif memakai `1`; pengelola menerima nilai di atas `0`. |
| Tebal / Miring | Alihkan masing-masing secara terpisah; kotak contoh langsung diperbarui seketika. |
| Spasi Baris | Pengali yang diterapkan di antara baris teks. `1` berarti jarak normal; nilai lebih besar merenggangkan baris. |
| Perataan Horizontal | Perataan paragraf default untuk Teks baru: Left, Center, Right, atau Justify. |
| Bingkai | Menggambar bingkai persegi panjang di sekeliling Teks baru yang dibuat dengan gaya ini. |

Pratinjau menggambar pangram dua baris melalui perender yang sama dengan Teks di kanvas. Font, tinggi, tebal, miring, bingkai, spasi baris, dan perataan horizontal langsung diperbarui; angka zoom menunjukkan skala yang dipakai agar pratinjau muat. Gaya baru memakai perataan **Left** secara default.

Gaya anotatif yang diimpor dari DXF saat ini disembunyikan karena penskalaan anotatif belum dirender. Rekamannya dipertahankan, tetapi tidak dapat dipilih atau diedit di dialog ini.

Nama yang kosong, sudah dipakai gaya lain, atau berisi karakter yang tidak bisa disimpan file DXF (`` < > / \ " : ; ? * | , = ` ``) ditolak dengan kesalahan inline, dan **OK** tetap nonaktif sampai nama setiap gaya valid.

## Membuat dan menghapus gaya

- **Duplikat** menyalin gaya terpilih — semua default pemformatannya — dengan nama bebas berikutnya (`Style1`, `Style2`, …), lalu memilihnya untuk diedit.
- **Hapus** menghapus gaya terpilih, tetapi hanya jika bukan `Standard` dan bukan gaya aktif; selain itu tombolnya nonaktif.

## Menetapkan gaya aktif

**Jadikan aktif** menjadikan gaya terpilih sebagai gaya untuk Teks baru, dan nonaktif jika gaya itu sudah aktif. Peralihan yang sama tersedia tanpa membuka dialog: dropdown di samping **Gaya teks** pada pengaturan panel Anotasi mencantumkan setiap gaya yang terlihat.

Gaya adalah *templat pada saat pembuatan*. Font, tinggi, tebal, miring, spasi baris, perataan, dan bingkai disalin ke entitas Teks baru; entitas tidak tetap tertaut ke gaya. Mengedit atau menghapus gaya sesudahnya tidak mengubah Teks yang sudah ada.

## Menyimpan perubahan

Tidak ada pembatalan: perubahan disimpan sambil Anda bekerja — saat Anda berpindah gaya, menduplikasi, menghapus, menetapkan gaya aktif, atau menutup dialog. **OK**, tombol **✕**, klik latar, dan `Escape` semuanya menutup dialog dan mempertahankan perubahan. Tidak ada yang disimpan selama ada nama gaya yang tidak valid, jadi perbaiki dulu sebelum menutup.

## Referensi keyboard

| Tombol | Aksi |
|-----|--------|
| `↑` / `↓` | Pindahkan pilihan ke atas atau bawah dalam daftar gaya |
| `Escape` | Tutup dialog, perubahan dipertahankan |

## Perintah terkait

| Perintah | Fungsi |
|---------|-------------|
| [Text](../text/) | Menggambar label teks — mengambil font, ketebalan, dan tinggi dari gaya teks aktif |
| [Manajer Font](../font-manager/) | Jelajahi, pratinjau, dan unggah font kustom yang dipakai bidang Font sebuah gaya teks |
| [MatchProperties](../match-properties/) | Menyalin tinggi sebuah teks ke teks lain — bukan font, tebal, atau miringnya |

## Kompatibilitas DXF

Nama, berkas font, tebal, miring, dan penanda anotatif termasuk rekaman gaya teks DXF dan dipertahankan saat impor dan ekspor. KulmanLab menulis grup `40` STYLE sebagai `0` (tinggi variabel) dan menyimpan tinggi terakhir gaya di grup `42`; ini mencegah tinggi STYLE tetap menimpa tinggi teks milik gaya dimensi di aplikasi CAD lain. Bingkai, spasi baris, dan perataan horizontal adalah default per Teks di KulmanLab, bukan bidang tabel STYLE DXF, sehingga tidak disimpan pada gaya bernama saat pulang-pergi DXF.
