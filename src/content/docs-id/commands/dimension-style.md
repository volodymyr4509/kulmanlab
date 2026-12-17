---
title: "Perintah GayaDimensi — membuat dan mengelola gaya dimensi bernama"
description: "Buat dan kelola gaya dimensi CAD untuk panah, garis ekstensi, tanda pusat, teks, presisi, perataan, dan kompatibilitas DXF DIMSTYLE."
keywords: [DimensionStyle, DIMSTYLE, CAD, DXF, KulmanLab]
group: style
order: 8
---

# GayaDimensi

Perintah `GayaDimensi` membuka dialog untuk membuat, mengedit, mempratinjau, dan memilih gaya dimensi bernama. Setiap dimensi linear, sejajar, radius, diameter, atau sudut yang baru menyalin gaya *aktif* saat dibuat. Dimensi yang sudah ada tidak tetap tertaut ke gaya.

## Membuka dialog Gaya Dimensi

- Ketik `GayaDimensi` di terminal, **atau**
- Klik label panel **Anotasi** untuk membuka pengaturannya, lalu tombol **Gaya Dimensi**.

Daftar di kiri memuat setiap gaya dimensi yang terlihat. Tanda centang menunjukkan gaya aktif. Klik sebuah gaya untuk mengeditnya; gunakan pensil di samping namanya untuk menggantinya.

## Garis dan panah

| Bidang | Yang diatur |
|---|---|
| Panah 1 / Panah 2 | Dua simbol kepala panah, yang dapat dipilih terpisah. |
| Ukuran Panah | Ukuran kepala panah dalam unit gambar. |
| Offset Garis Bantu | Celah antara geometri yang diukur dan awal setiap garis ekstensi. |
| Perpanjangan Garis Bantu | Jarak setiap garis ekstensi berlanjut melewati garis dimensi. |
| Tanda Pusat / Ukuran Tanda Pusat | `Tidak ada`, `Tanda` di tengah, atau `Garis` pusat untuk dimensi radius dan diameter, beserta ukurannya. |

## Teks

| Bidang | Yang diatur |
|---|---|
| Gaya teks | Sekali mengisi cepat Font, Tinggi Teks, Tebal, Miring, dan Teks Berbingkai dari [GayaTeks](../text-style/) bernama. |
| Font / Tinggi Teks | Jenis huruf dan tinggi label untuk dimensi baru. |
| Tebal / Miring / Teks Berbingkai | Pemformatan label dan bingkai persegi panjang opsional. |
| Jarak Teks | Ruang antara garis dimensi dan label. |
| Perataan Teks | Satu dari sembilan posisi di sekitar garis dimensi. |
| Teks Sejajar | Memutar label mengikuti garis dimensi alih-alih tetap horizontal. |
| Unit Format | Cara panjang ditulis: Scientific, Decimal, Engineering, Architectural, Fractional, atau System. |
| Presisi | Presisi nilai linear, sejajar, radius, dan diameter, dibaca seperti yang ditulis format satuan panjang. |
| Angular Unit Format | Cara sudut ditulis: Decimal Degrees, Deg/Min/Sec, Gradians, atau Radians. |
| Presisi sudut | Presisi nilai sudut, dibaca seperti yang ditulis format satuan sudut. |

Gaya teks adalah isian cepat, bukan tautan langsung. Mengubah bidang yang sudah disalin tidak mengubah gaya teks sumber, dan perubahan gaya teks sesudahnya tidak memperbarui gaya dimensi.

Pratinjau memakai perender yang sama dengan kanvas. Beralihlah antara contoh linear, radius, diameter, dan sudut untuk memeriksa panah, tanda pusat, posisi teks, presisi, dan bingkai sebelum menyimpan.

## Membuat, mengganti nama, dan menghapus gaya

- **Duplikat** menyalin gaya terpilih dengan nama bebas berikutnya (`DimStyle1`, `DimStyle2`, …).
- Gunakan pensil pada baris gaya untuk mengganti namanya. `Standard` tidak dapat diganti namanya.
- **Hapus** menghapus gaya terpilih hanya jika bukan `Standard` dan bukan gaya aktif.

Nama harus tidak kosong, unik bahkan di antara gaya tersembunyi, dan valid untuk DXF. Nama yang berisi `` < > / \ " : ; ? * | , = ` `` ditolak, dan **OK** tetap nonaktif sampai setiap gaya yang terlihat memiliki nama yang valid.

Gaya anotatif yang diimpor dari DXF disembunyikan karena penskalaan anotatif belum dirender. Rekamannya tetap ada di gambar dan dipertahankan saat ekspor.

## Menetapkan gaya aktif

**Jadikan aktif** menjadikan gaya terpilih sebagai default untuk dimensi berikutnya. Dropdown di samping **Gaya Dimensi** pada pengaturan panel Anotasi menyediakan pilihan yang sama tanpa membuka dialog.

Gaya dimensi disalin saat pembuatan. Dimensi yang sudah ada tidak berubah ketika gaya sumbernya diedit, diganti nama, atau dihapus. [Dimension Continue](../dim-continue/) justru menyalin sebagian besar tampilannya dari dimensi dasarnya.

## Menyimpan perubahan

Tidak ada pembatalan: perubahan disimpan sambil Anda bekerja — saat Anda berpindah gaya, menduplikasi, menghapus, menetapkan gaya aktif, atau menutup dialog. **OK**, tombol **✕**, klik latar, dan `Escape` semuanya menutup dialog dan mempertahankan perubahan. Tidak ada yang disimpan selama ada nama gaya yang tidak valid, jadi perbaiki dulu sebelum menutup.

## Kompatibilitas DXF

KulmanLab mengimpor dan mengekspor rekaman tabel `DIMSTYLE` bernama, termasuk kepala panah terpisah, ukuran panah, offset dan perpanjangan garis ekstensi, tinggi dan jarak teks, lampiran dan perataan teks, format satuan dan presisi linear serta sudut, jenis dan ukuran tanda pusat, bingkai, referensi gaya teks, dan penanda anotatif. Override `DSTYLE` per entitas lebih diutamakan daripada gaya bernama saat DXF diimpor. Font, tebal, dan miring bukan bidang `DIMSTYLE`: nilainya hanya kembali lewat gaya teks rujukan selain `Standard` yang cocok dengannya.

Saat ekspor, rekaman `STYLE` rujukan menggunakan tinggi variabel (`40 = 0`) dan menyimpan tinggi terakhir pada grup `42`. Ini mencegah tinggi gaya teks tetap menimpa tinggi teks milik gaya dimensi di aplikasi CAD lain.

## Perintah terkait

- [Dimension Linear](../dim-linear/)
- [Dimension Aligned](../dim-aligned/)
- [Dimension Continue](../dim-continue/)
- [Dimension Radius](../dim-radius/)
- [Dimension Diameter](../dim-diameter/)
- [Dimension Angular](../dim-angular/)
- [GayaTeks](../text-style/)
