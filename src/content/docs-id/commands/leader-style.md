---
title: Perintah GayaPetunjuk — Mengelola gaya garis petunjuk
description: Buat gaya garis petunjuk CAD dengan mata panah, lekatan, jarak, rotasi, font, tinggi, dan bingkai teks.
keywords: [gaya garis petunjuk CAD, gaya multileader, MLEADERSTYLE, mata panah CAD, lekat teks, gaya DXF, kulmanlab]
group: style
order: 7
---

# LeaderStyle

Perintah `GayaPetunjuk` membuka dialog untuk membuat, mengedit, dan memilih gaya garis petunjuk bernama. Setiap [Penunjuk](../leader/) baru menyalin pengaturan penunjuk dan teks dari gaya *aktif* saat dibuat.

## Membuka dialog Gaya Garis Petunjuk

- Ketik `GayaPetunjuk` di terminal, **atau**
- Klik label panel **Anotasi** untuk membuka pengaturannya, lalu tombol **Gaya Garis Petunjuk**.

Daftar di kiri memuat setiap gaya penunjuk yang terlihat. Tanda centang menunjukkan gaya aktif. Klik sebuah gaya untuk mengeditnya; gunakan pensil di samping namanya untuk menggantinya.

## Pengaturan penunjuk

| Bidang | Yang diatur |
|---|---|
| Lekat Teks | Tempat landasan bertemu label: Atas, Tengah, Bawah, atau Garis Bawah |
| Mata Panah | Simbol di ujung setiap lengan, dipilih dari pemilih mata panah visual |
| Ukuran Panah | Ukuran mata panah dalam unit gambar |
| Jarak Landasan | Ruang antara ujung landasan dan teks |
| Rotasi Teks | Rotasi label dalam derajat; mengosongkan bidang mengembalikannya ke `0` |

## Pengaturan teks

| Bidang | Yang diatur |
|---|---|
| Gaya teks | Mengisi cepat Font, Tinggi Teks, Tebal, dan Miring dari [GayaTeks](../text-style/) bernama |
| Font | Jenis huruf label penunjuk baru |
| Tinggi Teks | Tinggi label dalam unit gambar |
| Tebal / Miring | Default pemformatan yang terpisah |
| Teks Berbingkai | Menggambar bingkai persegi panjang di sekeliling label |

Gaya teks adalah isian cepat sekali pakai, bukan tautan langsung. Mengedit nilai yang disalin tidak mengubah gaya teks sumber, dan perubahan gaya teks sesudahnya tidak memperbarui gaya penunjuk.

Pratinjau memakai perender multileader yang sama dengan kanvas dan langsung diperbarui. Nilai zoomnya menunjukkan skala yang dipakai agar seluruh panah, landasan, dan teks muat dalam pratinjau.

## Membuat, mengganti nama, dan menghapus gaya

- **Duplikat** menyalin gaya terpilih dengan nama bebas berikutnya (`Leader1`, `Leader2`, …).
- Gunakan pensil pada baris gaya untuk mengganti namanya. `Standard` tidak dapat diganti namanya.
- **Hapus** menghapus gaya terpilih hanya jika bukan `Standard` dan bukan gaya aktif.

Nama harus tidak kosong, unik bahkan di antara gaya tersembunyi, dan valid untuk DXF. Nama yang berisi `` < > / \ " : ; ? * | , = ` `` ditolak, dan **OK** tetap nonaktif sampai setiap gaya yang terlihat memiliki nama yang valid.

Gaya anotatif yang diimpor dari DXF saat ini disembunyikan karena penskalaan anotatif belum dirender. Rekamannya tetap ada di gambar dan dipertahankan.

## Menetapkan gaya aktif

**Jadikan aktif** menjadikan gaya terpilih sebagai default untuk penunjuk berikutnya. Dropdown di samping **Gaya Garis Petunjuk** pada pengaturan panel Anotasi menyediakan pilihan yang sama tanpa membuka dialog.

Gaya penunjuk disalin saat pembuatan. Penunjuk yang sudah ada tidak tertaut dan tidak berubah ketika sebuah gaya diedit, diganti nama, atau dihapus.

## Menyimpan perubahan

Tidak ada pembatalan: perubahan disimpan sambil Anda bekerja — saat Anda berpindah gaya, menduplikasi, menghapus, menetapkan gaya aktif, atau menutup dialog. **OK**, tombol **✕**, klik latar, dan `Escape` semuanya menutup dialog dan mempertahankan perubahan. Tidak ada yang disimpan selama ada nama gaya yang tidak valid, jadi perbaiki dulu sebelum menutup.

| Tombol | Aksi |
|---|---|
| `↑` / `↓` | Berpindah dalam daftar gaya saat fokus tidak berada di kolom input |
| `Escape` | Tutup dialog, perubahan dipertahankan |

## Kompatibilitas DXF

KulmanLab mengimpor dan mengekspor rekaman `MLEADERSTYLE`. Nama, mata panah, ukuran panah, jarak landasan, tinggi teks, lekatan teks, bingkai, dan penanda anotatif dipertahankan sebagai bidang gaya bernama. Saat ekspor, grup `342` menunjuk GayaTeks yang font, tebal, miring, dan tingginya cocok dengan gaya penunjuk, atau `Standard` jika tidak ada. Referensi DXF ini tidak mengubah isian cepat di aplikasi menjadi tautan langsung. Rotasi Teks tidak disimpan dalam rekaman gaya. Satu pengaturan Lekat Teks ditulis ke bidang lampiran kiri dan kanan sehingga tetap benar saat penunjuk berpindah sisi.

## Perintah terkait

| Perintah | Fungsi |
|---|---|
| [Leader](../leader/) | Menggambar multileader dengan gaya penunjuk aktif |
| [LeaderAdd](../leader-add/) | Menambahkan lengan bermata panah ke penunjuk yang ada |
| [LeaderRemove](../leader-remove/) | Menghapus lengan dari penunjuk berlengan banyak |
| [GayaTeks](../text-style/) | Menyediakan pengaturan teks lewat pemilih isian cepat |
