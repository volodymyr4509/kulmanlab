---
title: Arahan Circle — Pusat, Diameter, 2 Titik dan 3 Titik
description: Arahan Circle melukis bulatan daripada pusat dan jejari atau diameter, daripada dua hujung diameter, atau melalui tiga titik. Grip mengubah saiznya dengan seretan, dan ia pusingan penuh DXF sebagai entiti CIRCLE.
keywords: [arahan bulatan CAD, lukis bulatan CAD, input jejari bulatan, grip ubah saiz bulatan, entiti DXF CIRCLE, dimradius bulatan, kulmanlab]
group: shapes
order: 4
---

# Circle

Arahan `Bulatan` melukis bulatan dengan salah satu daripada empat cara; pusat dan jejari ialah cara permulaan. Selepas pusat diklik, anda boleh menetapkan jejari sama ada dengan mengklik titik kedua pada kanvas atau dengan menaip nombor tepat — kedua-dua pilihan aktif pada masa yang sama.

## Melukis bulatan

1. Taip `Bulatan` dalam terminal atau klik butang bar alat **Circle**.
2. **Klik titik pusat**, atau taip `X,Y` dan tekan **Enter** untuk koordinat tepat.
3. Tetapkan jejari — sama ada:
   - **Klik mana-mana titik** pada kanvas — jarak dari pusat menjadi jejari, atau
   - **Taip jejari** dan tekan **Enter** untuk nilai tepat.

Bulatan diletakkan serta-merta dan arahan keluar.

```
  pusat ●
          \  pratonton garis jejari
           \
            ● ← klik di sini, atau taip nombor
```

Semasa dalam fasa jejari, pratonton langsung menunjukkan bulatan pada jarak kursor semasa dan juga melukis garis jejari dari pusat ke titik semasa.

## Kemasukan koordinat pusat

Daripada mengklik, anda boleh menaip kedudukan pusat:

1. Taip nilai X.
2. Tekan `,` — terminal menunjukkan `[X], [Y{cursor}]`.
3. Taip nilai Y.
4. Tekan **Enter** untuk meletakkan pusat dan meneruskan ke input jejari.

## Input jejari bertaip

Selepas pusat diletakkan, menaip serta-merta membina nilai jejari:

| Kekunci | Tindakan |
|---------|---------|
| `0`–`9`, `.` | Tambah digit pada nilai jejari |
| `Backspace` | Padam aksara terakhir yang ditaip |
| `Enter` | Letakkan bulatan pada jejari yang ditaip |

Nilai yang terkumpul ditunjukkan dalam gesaan terminal (selepas `Taip jejari atau [Diameter=tidak aktif]:`). Pratonton dikemas kini untuk menunjukkan jejari yang ditaip semasa kursor mengawal arah penanda garis jejari.

## Cara lain melukis bulatan

| Cara | Bagaimana | Kemudian pilih |
|---|---|---|
| Pusat, jejari | lalai | pusat, kemudian jejari |
| Pusat, diameter | tekan `D` pada gesaan jejari | pusat, kemudian diameter |
| 2 titik | taip `2P` pada gesaan pertama | dua hujung satu diameter |
| 3 titik | taip `3P` pada gesaan pertama | tiga titik pada bulatan |

Anda juga boleh memilih cara daripada anak panah pada butang **Circle**, atau dengan menahan butang. Arahan bermula mengikut cara bulatan terakhir dilukis, sehingga halaman dimuat semula. Tiga titik pada satu garis tidak membentuk bulatan, jadi anda boleh memilih titik ketiga semula. Huruf pilihan mengikut bahasa antara muka.

## Rujukan papan kekunci

| Kekunci | Tindakan |
|---------|---------|
| `0`–`9`, `.`, `-` | Mula kemasukan koordinat X (pemilihan titik), atau digit jejari (gesaan jejari; tiada `-`) |
| `,` | Kunci X dan beralih ke kemasukan Y (fasa pusat) |
| `2P`, `3P` | Tukar ke cara 2 titik atau 3 titik (gesaan pertama) |
| `D` | Berikan diameter dan bukannya jejari (gesaan jejari) |
| `Backspace` | Padam aksara terakhir yang ditaip |
| `Enter` / `Space` | Sahkan koordinat atau jejari yang ditaip |
| `Escape` | Batal dan tetapkan semula |

## Pengeditan grip — mengubah saiz jejari

Bulatan yang dipilih mendedahkan lima grip:

| Grip | Kedudukan | Fungsinya |
|------|-----------|-----------|
| **Pusat** | Titik pusat | Menggerakkan keseluruhan bulatan; jejari kekal tidak berubah |
| **Kiri** | Titik paling kiri (pusat − jejari) | Seret untuk menetapkan jejari baru = jarak ke pusat |
| **Kanan** | Titik paling kanan (pusat + jejari) | Seret untuk menetapkan jejari baru = jarak ke pusat |
| **Atas** | Titik paling atas | Seret untuk menetapkan jejari baru = jarak ke pusat |
| **Bawah** | Titik paling bawah | Seret untuk menetapkan jejari baru = jarak ke pusat |

Keempat-empat grip kardinal berkelakuan sama — jejari baru bersamaan jarak dari pusat ke kedudukan seret. Pusat kekal tetap.

## Memilih bulatan

| Kaedah | Tingkah laku |
|--------|-------------|
| **Klik** | Memilih jika klik jatuh berhampiran lilitan |
| **Seret kanan** (ketat) | Keseluruhan kotak sempadan (pusat ± jejari) mesti berada di dalam kotak |
| **Seret kiri** (silang) | Mana-mana bahagian lilitan yang menyilang atau menyentuh sempadan kotak memilih bulatan |

## Arahan edit yang disokong

| Arahan | Apa yang berlaku pada bulatan |
|--------|-----------------------------|
| [Move](../move/) | Menterjemahkan pusat; jejari tidak berubah |
| [Copy](../copy/) | Mencipta bulatan yang sama di pusat baru |
| [Rotate](../rotate/) | Memutar pusat di sekitar titik asas; jejari tidak berubah |
| [Mirror](../mirror/) | Mencerminkan pusat merentasi paksi cermin; jejari tidak berubah |
| [Scale](../scale/) | Mengskala kedudukan pusat dan mendarab jejari dengan faktor skala |
| [Offset](../offset/) | Mencipta bulatan konsentrik pada jejari lebih besar atau lebih kecil |
| [Trim](../trim/) | Memotong sebahagian bulatan antara persilangan, meninggalkan lengkok |
| [Fillet](../fillet/) | Menyambung bulatan kepada objek lain dengan lengkok tangen |
| [Delete](../delete/) | Membuang bulatan |

## Sifat

**Umum**

| Sifat | Lalai | Maksud |
|-------|-------|--------|
| Color | 256 (ByLayer) | Indeks warna ACI |
| Layer | `0` | Tugasan lapisan |
| Linetype | ByLayer | Corak linetype bernama |
| Linetype Scale | 1 | Faktor skala pada corak linetype |
| Lineweight | ByLayer | Lebar garis pada skrin dan cetakan |

**Geometri**

| Sifat | Maksud |
|-------|--------|
| Center X / Center Y | Koordinat titik pusat |
| Radius | Jejari bulatan dalam unit lukisan |

## Circle berbanding Arc — bila menggunakan yang mana

| | Circle | Arc |
|---|--------|-----|
| Rentang | Penuh 360° | Separa — ditakrifkan oleh sudut mula dan akhir |
| Cara melukis | Pusat + jejari | Tiga titik pada kelengkungan, atau [cara lain](../arc/) |
| Input bertaip | Jejari atau diameter | Sudut, panjang perentas, jejari atau arah, bergantung pada cara |
| Grip ubah saiz | 4 titik kardinal | Titik mula dan akhir (sudut + jejari) |
| Pendimensian | Jejari: [Dim Radius](../dim-radius/) · Diameter: [Dim Diameter](../dim-diameter/) | [Dim Radius](../dim-radius/) · [Dim Diameter](../dim-diameter/) |
| Terbaik untuk | Lubang penuh, bulatan bolt, ciri bulat | Fillet, lengkung separa, laluan melengkung |

## DXF — entiti CIRCLE

Bulatan disimpan sebagai entiti `CIRCLE` dalam fail DXF. Koordinat pusat, jejari, warna, lapisan, linetype, skala linetype, dan lineweight semua pusingan penuh tanpa kehilangan. Mana-mana aplikasi serasi DXF membaca ini sebagai bulatan standard.
