---
title: "Dimension Diameter — Anotasi Diameter Lingkaran dan Busur Penuh"
description: "Perintah Dimension Diameter menempatkan dimensi diameter (diberi awalan simbol diameter) melintasi busur atau lingkaran melalui pusat. Gerakkan kursor untuk memutar garis dimensi ke sudut mana saja. Dukungan penuh DXF sebagai entitas DIMENSION diameter."
keywords: [dimensi diameter CAD, dimdiameter, menganotasi diameter lingkaran, dimensi diameter busur, simbol diameter CAD, kulmanlab]
group: markup
order: 8
---

# Dimension Diameter

Perintah `DimensiDiameter` (alias `ddi`) menempatkan dimensi diameter pada busur atau lingkaran. Dengan kursor di dalam lingkaran, garis dimensi merentang diameter penuh — melewati pusat antara dua titik busur yang berdiametral berlawanan. Dengan kursor di luar, garisnya menjadi penunjuk dari titik busur terdekat ke label. Labelnya berbunyi `⌀<nilai>`. Untuk menganotasi hanya radius dari pusat ke satu tepi, gunakan [Dimension Radius](../dim-radius/).

## Anatomi dimensi diameter

```
  ●──────────── ⌀10.00 ─────────────●
  (titik busur jauh)              (titik busur dekat / sisi teks)
```

- **Garis dimensi** — jika label di dalam, merentang diameter penuh dengan kepala panah di kedua titik busur; jika label di luar, sebuah penunjuk dengan satu kepala panah di titik busur terdekat.
- **Titik busur dekat** — titik lingkar di sisi kursor (tempat label teks berada).
- **Titik busur jauh** — titik yang berdiametral berlawanan.
- **Label** — `⌀` diikuti nilai diameter.

## Menempatkan dimensi diameter

1. Ketik `DimensiDiameter` (atau `ddi`) di terminal atau klik tombol toolbar **Dimension Diameter**.
2. **Klik busur atau lingkaran** untuk memilihnya.
3. **Gerakkan kursor** untuk memutar garis dimensi ke sudut yang diinginkan.
4. **Klik** untuk menempatkan dimensi.

Hanya entitas **Arc** dan **Circle** yang dapat dipilih.

## Referensi keyboard

| Tombol | Aksi |
|-----|--------|
| `Escape` | Batal |

## Dimension Diameter vs Dimension Radius

| | Dimension Diameter | Dimension Radius |
|---|-------------------|-----------------|
| Mengukur | Diameter penuh (2 × radius) | Radius (pusat ke tepi) |
| Garis dimensi | Tepi → tepi melalui pusat, atau penunjuk dari busur jika label di luar | Penunjuk radial dari busur ke label |
| Awalan label | `⌀` | `R` |
| Kepala panah | Dua jika label di dalam, satu jika di luar | Satu (di titik busur) |
| Terbaik untuk | Dimensi lubang atau poros melingkar penuh | Menganotasi satu sisi fitur melengkung |

## Mengedit label — mode sederhana

**Klik dua kali** dimensi diameter yang ditempatkan untuk membuka editor teks dalam mode **sederhana**. Editor diisi terlebih dahulu dengan nilai yang dirender saat ini (mis. `⌀10.00`) sehingga Anda dapat memposisikan kursor dan mengeditnya langsung.

| Fitur | Perilaku |
|-------|---------|
| Bold / Italic / Font / Height | Berlaku untuk **seluruh label** sekaligus |
| Pemformatan per karakter | Tidak didukung |
| `Enter` | Mengonfirmasi nilai dan menutup editor |
| Multi-baris | Tidak didukung |

Lihat [Text Editor — mode sederhana](../../interface/text-editor/#mode-sederhana) untuk referensi lengkap.

## DXF — entitas DIMENSION diameter

Dimensi diameter disimpan sebagai entitas `DIMENSION` dengan geometri tipe diameter, menyimpan kedua posisi titik busur dan nilai diameter yang diukur (2 × radius). Semua properti dapat dipertukarkan tanpa kehilangan data.


## Format satuan dan presisi

Properti **Unit Format** di jendela properti memilih cara pengukuran ditulis: Scientific, Decimal (bawaan), Engineering, Architectural, Fractional, atau System, yang mengikuti gaya angka sistem Anda. **Precision** menampilkan pilihannya seperti yang ditulis format terpilih — misalnya pecahan inci untuk Architectural dan Fractional. Format satuan milik DXF dibaca, dan dimensi baru mengambil kedua pengaturan dari [DimensionStyle](../dimension-style/) saat ini. Pecahan ditulis dalam satu baris, tidak ditumpuk.

## Gaya dimensi

Dimensi baru menyalin [gaya dimensi](../dimension-style/) aktif, termasuk panah, garis ekstensi, teks, presisi, perataan, celah, dan bingkai. Nilai disalin saat dibuat, sehingga perubahan gaya berikutnya tidak mengubah dimensi yang sudah ada.
