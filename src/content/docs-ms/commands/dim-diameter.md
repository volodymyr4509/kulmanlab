---
title: "Dimension Diameter — Anotasi Diameter Penuh Bulatan dan Lengkok"
description: "Arahan Dimension Diameter meletakkan dimensi diameter (berprefiks simbol diameter) merentasi lengkok atau bulatan melalui pusat. Gerakkan kursor untuk memutar garis dimensi ke mana-mana sudut. Pusingan penuh DXF sebagai entiti DIMENSION diameter."
keywords: [CAD dimensi diameter, dimdiameter, anotasi diameter bulatan, dimensi diameter lengkok, simbol diameter CAD, kulmanlab]
group: markup
order: 8
---

# Dimension Diameter

Arahan `DimensionDiameter` (alias `ddi`) meletakkan dimensi diameter pada lengkok atau bulatan. Dengan kursor di dalam bulatan, garis dimensi merentang diameter penuh — melalui pusat antara dua titik lengkok yang berlawanan secara diametrik. Dengan kursor di luar, ia menjadi penunjuk dari titik lengkok hampir ke label. Label berbunyi `⌀<nilai>`. Untuk menganotasi hanya jejari dari pusat ke satu tepi, gunakan [Dimension Radius](../dim-radius/).

## Anatomi dimensi diameter

```
  ●──────────── ⌀10.00 ─────────────●
  (titik lengkok jauh)              (titik lengkok hampir / sisi teks)
```

- **Garis dimensi** — dengan label di dalam, merentang diameter penuh dengan kepala anak panah di kedua-dua titik lengkok; dengan label di luar, penunjuk dengan satu kepala anak panah di titik lengkok hampir.
- **Titik lengkok hampir** — titik lilitan di sisi kursor (di mana label teks duduk).
- **Titik lengkok jauh** — titik yang berlawanan secara diametrik.
- **Label** — `⌀` diikuti dengan nilai diameter.

## Meletakkan dimensi diameter

1. Taip `DimensionDiameter` (atau `ddi`) dalam terminal atau klik butang bar alat **Dimension Diameter**.
2. **Klik lengkok atau bulatan** untuk memilihnya.
3. **Gerakkan kursor** untuk memutar garis dimensi ke sudut yang dikehendaki.
4. **Klik** untuk meletakkan dimensi.

Hanya entiti **Arc** dan **Circle** yang boleh dipilih.

## Rujukan papan kekunci

| Kekunci | Tindakan |
|---------|---------|
| `Escape` | Batal |

## Dimension Diameter berbanding Dimension Radius

| | Dimension Diameter | Dimension Radius |
|---|-------------------|-----------------|
| Mengukur | Diameter penuh (2 × jejari) | Jejari (pusat ke tepi) |
| Garis dimensi | Tepi → tepi melalui pusat, atau penunjuk dari lengkok apabila label berada di luar | Penunjuk jejarian dari lengkok ke label |
| Prefiks label | `⌀` | `R` |
| Kepala anak panah | Dua dengan label di dalam, satu dengan label di luar | Satu (di titik lengkok) |
| Terbaik untuk | Dimensi lubang bulatan atau aci penuh | Menganotasi satu sisi ciri melengkung |

## Mengedit label — mod mudah

**Klik dua kali** dimensi diameter yang diletakkan untuk membuka editor teks dalam mod **mudah**. Editor diisi terlebih dahulu dengan nilai yang dirender semasa (mis. `⌀10.00`) supaya anda boleh meletakkan kursor dan mengeditnya terus.

| Ciri | Perilaku |
|------|---------|
| Bold / Italic / Font / Height | Berlaku pada **keseluruhan label** sekaligus |
| Pemformatan setiap aksara | Tidak disokong |
| `Enter` | Mengkomit nilai dan menutup editor |
| Berbilang baris | Tidak disokong |

Lihat [Text Editor — mod mudah](../../interface/text-editor/#mod-mudah) untuk rujukan penuh.

## DXF — entiti DIMENSION diameter

Dimensi diameter disimpan sebagai entiti `DIMENSION` dengan geometri jenis diameter, menyimpan kedua-dua kedudukan titik lengkok dan nilai diameter yang diukur (2 × jejari). Semua sifat pusingan penuh tanpa kehilangan.


## Format unit dan ketepatan

Sifat **Unit Format** dalam tetingkap sifat memilih cara ukuran ditulis: Scientific, Decimal (lalai), Engineering, Architectural, Fractional atau System, yang mengikut gaya nombor sistem anda. **Precision** menyenaraikan pilihannya seperti yang ditulis oleh format yang dipilih — contohnya pecahan inci untuk Architectural dan Fractional. Format unit sesuatu DXF dibaca, dan dimensi baharu mengambil kedua-dua tetapan daripada [DimensionStyle](../dimension-style/) semasa. Pecahan ditulis dalam satu baris, tidak ditindan.

## Gaya dimensi

Dimensi baharu menyalin [gaya dimensi](../dimension-style/) semasa termasuk anak panah, garis sambungan, teks, ketepatan, penjajaran, jurang dan bingkai. Nilai disalin ketika dicipta, jadi perubahan gaya kemudian tidak mengubah dimensi sedia ada.
