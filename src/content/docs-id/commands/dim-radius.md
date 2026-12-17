---
title: Dimension Radius — Menganotasi Radius Busur dan Lingkaran
description: Perintah Dimension Radius menempatkan dimensi radial dengan awalan R pada busur atau lingkaran. Klik entitas, kemudian gerakkan kursor untuk mengorientasikan garis dimensi dari pusat ke lingkar. Dukungan penuh DXF sebagai entitas DIMENSION radius.
keywords: [dimensi radius CAD, dimradius, menganotasi radius lingkaran, dimensi radius busur, dimensi awalan R, kulmanlab]
group: markup
order: 7
---

# Dimension Radius

Perintah `DimensiRadius` (alias `dra`) menempatkan dimensi radius pada busur atau lingkaran. Kepala panah berada pada lingkar dalam arah kursor dari pusat, dan penunjuk radial menghubungkannya ke label, di dalam atau di luar lingkaran. Labelnya berbunyi `R<nilai>`. Untuk mengukur diameter penuh sebagai gantinya, gunakan [Dimension Diameter](../dim-diameter/).

## Anatomi dimensi radius

```
  ● (pusat)
   \
    \  R5.00
     \
      ●────── teks (sisi kursor)
   (titik busur)
```

- **Garis dimensi** — penunjuk sepanjang arah radial, dari kepala panah pada busur ke kursor, dengan garis horizontal pendek yang membawa label.
- **Label** — `R` diikuti nilai radius.

## Menempatkan dimensi radius

1. Ketik `DimensiRadius` (atau `dra`) di terminal atau klik tombol toolbar **Dimension Radius**.
2. **Klik busur atau lingkaran** untuk memilihnya.
3. **Gerakkan kursor** untuk mengorientasikan garis dimensi — titik busur mengikuti arah kursor dari pusat.
4. **Klik** untuk menempatkan dimensi.

Hanya entitas **Arc** dan **Circle** yang dapat dipilih. Mengklik tipe entitas lain tidak melakukan apa-apa.

## Referensi keyboard

| Tombol | Aksi |
|-----|--------|
| `Escape` | Batal |

## Dimension Radius vs Dimension Diameter

| | Dimension Radius | Dimension Diameter |
|---|-----------------|-------------------|
| Mengukur | Radius (pusat ke tepi) | Diameter (tepi ke tepi melalui pusat) |
| Garis dimensi | Penunjuk radial dari busur ke label | Melintasi lingkaran melalui pusat, atau penunjuk dari busur jika label di luar |
| Awalan label | `R` | `⌀` |
| Kepala panah | Satu (di titik busur) | Dua jika label di dalam, satu jika di luar |
| Terbaik untuk | Menganotasi satu sisi fitur melengkung | Menganotasi dimensi lingkaran penuh |

## Mengedit label — mode sederhana

**Klik dua kali** dimensi radius yang ditempatkan untuk membuka editor teks dalam mode **sederhana**. Editor diisi terlebih dahulu dengan nilai yang dirender saat ini (mis. `R5.00`) sehingga Anda dapat memposisikan kursor dan mengeditnya langsung.

| Fitur | Perilaku |
|-------|---------|
| Bold / Italic / Font / Height | Berlaku untuk **seluruh label** sekaligus |
| Pemformatan per karakter | Tidak didukung |
| `Enter` | Mengonfirmasi nilai dan menutup editor |
| Multi-baris | Tidak didukung |

Lihat [Text Editor — mode sederhana](../../interface/text-editor/#mode-sederhana) untuk referensi lengkap.

## DXF — entitas DIMENSION radius

Dimensi radius disimpan sebagai entitas `DIMENSION` dengan geometri tipe radius, menyimpan koordinat pusat, posisi titik busur, dan nilai radius yang diukur. Semua properti dapat dipertukarkan tanpa kehilangan data.


## Format satuan dan presisi

Properti **Unit Format** di jendela properti memilih cara pengukuran ditulis: Scientific, Decimal (bawaan), Engineering, Architectural, Fractional, atau System, yang mengikuti gaya angka sistem Anda. **Precision** menampilkan pilihannya seperti yang ditulis format terpilih — misalnya pecahan inci untuk Architectural dan Fractional. Format satuan milik DXF dibaca, dan dimensi baru mengambil kedua pengaturan dari [DimensionStyle](../dimension-style/) saat ini. Pecahan ditulis dalam satu baris, tidak ditumpuk.

## Gaya dimensi

Dimensi baru menyalin [gaya dimensi](../dimension-style/) aktif, termasuk panah, garis ekstensi, teks, presisi, perataan, celah, dan bingkai. Nilai disalin saat dibuat, sehingga perubahan gaya berikutnya tidak mengubah dimensi yang sudah ada.
