---
title: Arahan Dimension Radius — Anotasi Jejari Lengkok dan Bulatan
description: Arahan Dimension Radius meletakkan dimensi radial berprefiks R pada lengkok atau bulatan. Klik entiti, kemudian gerakkan kursor untuk mengorientasikan garis dimensi dari pusat ke lilitan. Pusingan penuh DXF sebagai entiti DIMENSION jejari.
keywords: [CAD dimensi jejari, dimradius, anotasi jejari bulatan, dimensi jejari lengkok, dimensi prefiks R, kulmanlab]
group: markup
order: 7
---

# Dimension Radius

Arahan `DimensionRadius` (alias `dra`) meletakkan dimensi jejari pada lengkok atau bulatan. Kepala anak panah berada pada lilitan dalam arah kursor dari pusat, dan penunjuk jejarian menyambungkannya ke label, di dalam atau di luar bulatan. Label berbunyi `R<nilai>`. Untuk mendimensikan diameter penuh sebaliknya, gunakan [Dimension Diameter](../dim-diameter/).

## Anatomi dimensi jejari

```
  ● (pusat)
   \
    \  R5.00
     \
      ●────── teks (sisi kursor)
   (titik lengkok)
```

- **Garis dimensi** — penunjuk di sepanjang arah jejarian, dari kepala anak panah pada lengkok ke kursor, dengan puntung mendatar pendek yang membawa label.
- **Label** — `R` diikuti dengan nilai jejari.

## Meletakkan dimensi jejari

1. Taip `DimensionRadius` (atau `dra`) dalam terminal atau klik butang bar alat **Dimension Radius**.
2. **Klik lengkok atau bulatan** untuk memilihnya.
3. **Gerakkan kursor** untuk mengorientasikan garis dimensi — titik lengkok mengikuti arah kursor dari pusat.
4. **Klik** untuk meletakkan dimensi.

Hanya entiti **Arc** dan **Circle** yang boleh dipilih. Mengklik mana-mana jenis entiti lain tidak membuat apa-apa.

## Rujukan papan kekunci

| Kekunci | Tindakan |
|---------|---------|
| `Escape` | Batal |

## Dimension Radius berbanding Dimension Diameter

| | Dimension Radius | Dimension Diameter |
|---|-----------------|-------------------|
| Mengukur | Jejari (pusat ke tepi) | Diameter (tepi ke tepi melalui pusat) |
| Garis dimensi | Penunjuk jejarian dari lengkok ke label | Merentasi bulatan melalui pusat, atau penunjuk dari lengkok apabila label berada di luar |
| Prefiks label | `R` | `⌀` |
| Kepala anak panah | Satu (di titik lengkok) | Dua dengan label di dalam, satu dengan label di luar |
| Terbaik untuk | Menganotasi satu sisi ciri melengkung | Menganotasi dimensi bulatan penuh |

## Mengedit label — mod mudah

**Klik dua kali** dimensi jejari yang diletakkan untuk membuka editor teks dalam mod **mudah**. Editor diisi terlebih dahulu dengan nilai yang dirender semasa (mis. `R5.00`) supaya anda boleh meletakkan kursor dan mengeditnya terus.

| Ciri | Perilaku |
|------|---------|
| Bold / Italic / Font / Height | Berlaku pada **keseluruhan label** sekaligus |
| Pemformatan setiap aksara | Tidak disokong |
| `Enter` | Mengkomit nilai dan menutup editor |
| Berbilang baris | Tidak disokong |

Lihat [Text Editor — mod mudah](../../interface/text-editor/#mod-mudah) untuk rujukan penuh.

## DXF — entiti DIMENSION jejari

Dimensi jejari disimpan sebagai entiti `DIMENSION` dengan geometri jenis jejari, menyimpan koordinat pusat, kedudukan titik lengkok, dan nilai jejari yang diukur. Semua sifat pusingan penuh tanpa kehilangan.


## Format unit dan ketepatan

Sifat **Unit Format** dalam tetingkap sifat memilih cara ukuran ditulis: Scientific, Decimal (lalai), Engineering, Architectural, Fractional atau System, yang mengikut gaya nombor sistem anda. **Precision** menyenaraikan pilihannya seperti yang ditulis oleh format yang dipilih — contohnya pecahan inci untuk Architectural dan Fractional. Format unit sesuatu DXF dibaca, dan dimensi baharu mengambil kedua-dua tetapan daripada [DimensionStyle](../dimension-style/) semasa. Pecahan ditulis dalam satu baris, tidak ditindan.

## Gaya dimensi

Dimensi baharu menyalin [gaya dimensi](../dimension-style/) semasa termasuk anak panah, garis sambungan, teks, ketepatan, penjajaran, jurang dan bingkai. Nilai disalin ketika dicipta, jadi perubahan gaya kemudian tidak mengubah dimensi sedia ada.
