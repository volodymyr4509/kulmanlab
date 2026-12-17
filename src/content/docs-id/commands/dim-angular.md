---
title: Dimension Angular — Sudut antara Garis, Busur, dan Lingkaran
description: Perintah DimensionAngular menempatkan anotasi dimensi sudut pada garis, busur, atau lingkaran. Mendukung mode sudut dua garis, rentang busur, dan sektor lingkaran.
keywords: [dimensi sudut CAD, dimensi sudut, mengukur sudut antara garis, DimensionAngular, dimensi busur, anotasi sudut, markup sudut CAD, kulmanlab dimensi sudut]
group: markup
order: 9
---

# Dimension Angular

Perintah `DimensiSudut` menempatkan anotasi **dimensi sudut** busur pada gambar. Perintah ini mengukur dan memberi label pada sudut antara dua garis, rentang busur, atau sektor lingkaran.

## Cara mengaktifkan

Klik tombol toolbar **Dimension Angular** di panel Anotasi, atau ketik `DimensiSudut` (atau `dan`) di terminal.

## Tiga mode input

Klik pertama menentukan mode yang digunakan:

### Dua garis

1. **Klik garis pertama.** Posisi kursor menentukan sisi garis mana yang digunakan.
2. **Klik garis kedua.** Kedua garis harus berpotongan (perpotongan dihitung secara otomatis; tidak perlu terlihat di layar).
3. **Klik untuk menempatkan** busur dimensi. Gerakkan kursor untuk memilih radius dan sektor sudut mana yang diberi label — anotasi mengikuti kursor ke sisi mana pun dari vertex yang Anda tempati.

Garis paralel tidak dapat membentuk dimensi sudut; perintah mengabaikan klik kedua jika garis tidak berpotongan.

### Busur

1. **Klik busur.** Dimensi langsung dibuat dari sudut awal ke sudut akhir busur, menggunakan pusat busur sebagai vertex.
2. **Klik untuk menempatkan** busur dimensi pada radius yang diinginkan.

### Lingkaran

1. **Klik lingkaran.** Titik akhir sudut pertama menempel ke titik terdekat pada lingkaran.
2. **Klik titik kedua** pada lingkaran untuk menentukan titik akhir sudut kedua.
3. **Klik untuk menempatkan** busur dimensi.

## Referensi keyboard

| Tombol | Aksi |
|-----|--------|
| `Escape` | Batalkan perintah |

## Detail perilaku

- Busur dimensi selalu digambar di sisi vertex tempat Anda menempatkannya — gerakkan kursor melintasi vertex untuk beralih ke sudut suplemen.
- Sudut yang diukur ditulis dalam format satuan sudut gaya aktif (derajat desimal secara default) dan diperbarui secara langsung saat Anda menggerakkan kursor selama penempatan.
- Anotasi yang dihasilkan adalah entitas `DimensiSudut` penuh yang disimpan pada layer saat ini. Properti tampilannya (ukuran panah, tinggi teks, panjang garis ekstensi) dapat disesuaikan di panel Properti.
- Dimensi sudut diekspor ke JSON maupun DXF, dan di DXF ditulis sebagai entitas `DIMENSION` standar.

## Mengedit label — mode sederhana

**Klik dua kali** dimensi sudut yang ditempatkan untuk membuka editor teks dalam mode **sederhana**. Editor diisi terlebih dahulu dengan nilai yang dirender saat ini sehingga Anda dapat memposisikan kursor dan mengeditnya langsung.

| Fitur | Perilaku |
|-------|---------|
| Bold / Italic / Font / Height | Berlaku untuk **seluruh label** sekaligus |
| Pemformatan per karakter | Tidak didukung |
| `Enter` | Mengonfirmasi nilai dan menutup editor |
| Multi-baris | Tidak didukung |

Lihat [Text Editor — mode sederhana](../../interface/text-editor/#mode-sederhana) untuk referensi lengkap.

## Perintah terkait

- [Dimension Linear](../dim-linear/) — dimensi horizontal atau vertikal
- [Dimension Aligned](../dim-aligned/) — dimensi yang sejajar dengan dua titik
- [Dimension Radius](../dim-radius/) — dimensi radius untuk busur dan lingkaran
- [Dimension Diameter](../dim-diameter/) — dimensi diameter untuk lingkaran


## Format satuan dan presisi

Properti **Unit Format** memilih cara sudut ditulis: Decimal Degrees (bawaan), Deg/Min/Sec, Gradians, atau Radians. **Precision** mengikuti format; untuk Deg/Min/Sec hanya presisi yang terbaca berbeda yang ditampilkan. **Ext Line Offset** menetapkan celah di awal setiap garis ekstensi dan diambil dari [DimensionStyle](../dimension-style/) saat dimensi digambar.

## Gaya dimensi

Dimensi baru menyalin [gaya dimensi](../dimension-style/) aktif, termasuk panah, garis ekstensi, teks, presisi, perataan, celah, dan bingkai. Nilai disalin saat dibuat, sehingga perubahan gaya berikutnya tidak mengubah dimensi yang sudah ada.
