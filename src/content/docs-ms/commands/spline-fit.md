---
title: Spline Fit — Lukis Spline Interpolasi Melalui Titik yang Diklik
description: Arahan Spline Fit melukis spline kubik yang melalui setiap titik yang diklik dengan tepat. Secara dalaman kelengkungan disimpan dengan titik fit dan bucu kawalan yang dikira. Menyeret grip titik fit menginterpolasi semula keseluruhan kelengkungan. Pusingan penuh DXF sebagai entiti SPLINE.
keywords: [arahan spline fit CAD, spline interpolasi CAD, spline melalui titik, lukis kelengkungan halus CAD, titik fit DXF SPLINE, pengeditan grip spline, kulmanlab]
group: shapes
order: 9
---

# Spline Fit

Arahan `SplineTitik` melukis spline kubik yang melalui setiap titik yang anda klik — kelengkungan interpolasi. Tidak seperti [Spline CV](../spline-cv/), di mana kelengkungan hanya tertarik ke arah bucu kawalan, di sini kelengkungan dipaksa untuk menyentuh setiap koordinat yang diklik dengan tepat. Secara dalaman editor memasang bucu kawalan untuk mencapai ini, dan CV tersebut disimpan bersama titik fit dalam fail DXF.

## Melukis spline melalui titik fit

1. Taip `SplineTitik` dalam terminal atau klik butang bar alat **Spline Fit**.
2. **Klik untuk meletakkan titik fit** — kelengkungan akan melalui setiap satunya. Atau taip `X,Y` dan tekan **Enter** untuk koordinat tepat.
3. Tekan **Enter** atau **Space** untuk selesai (sekurang-kurangnya 2 titik diperlukan).

```
  ●──────●──────●──────●  ← kelengkungan melalui tepat setiap klik
  p1     p2     p3     p4
```

Pratonton langsung menunjukkan kelengkungan interpolasi semasa semasa anda menggerakkan kursor, termasuk titik seterusnya yang berpotensi pada kedudukan kursor. Tekan **Escape** untuk membuang semua titik yang diletakkan dan keluar.

## Kemasukan koordinat

Daripada mengklik, taip kedudukan tepat untuk mana-mana titik fit:

1. Taip nilai X.
2. Tekan `,` — terminal menunjukkan `[X], [Y{cursor}]`.
3. Taip nilai Y.
4. Tekan **Enter** untuk meletakkan titik fit.

## Rujukan papan kekunci

| Kekunci | Tindakan |
|---------|---------|
| `0`–`9`, `.`, `-` | Mula kemasukan koordinat X |
| `,` atau `Space` | Kunci X dan beralih ke kemasukan Y |
| `Backspace` | Padam aksara terakhir yang ditaip |
| `Enter` / `Space` | Sahkan koordinat yang ditaip, atau selesaikan spline jika tiada input sedang berjalan dan ≥ 2 titik wujud |
| `Escape` | Buang semua titik dan keluar |

## Pengeditan grip — membentuk semula melalui titik fit

Fit spline yang dipilih mendedahkan satu grip setiap titik fit:

| Grip | Kedudukan | Fungsinya |
|------|-----------|-----------|
| **Titik fit** | Di setiap kedudukan yang diklik | Seret untuk menggerakkan titik fit itu — keseluruhan kelengkungan diinterpolasi semula untuk melalui kedudukan baru |

Menyeret satu grip menginterpolasi semula keseluruhan kelengkungan, bukan hanya segmen bersebelahan. Ini berbeza daripada pengeditan grip poliline, di mana menggerakkan bucu hanya membentuk semula dua segmen bersebelahan.

Tiada grip "gerakkan keseluruhan spline". Untuk menterjemahkan keseluruhan spline, gunakan arahan [Move](../move/).

## Memilih fit spline

| Kaedah | Tingkah laku |
|--------|-------------|
| **Klik** | Memilih jika klik jatuh berhampiran mana-mana titik pada kelengkungan |
| **Seret kanan** (ketat) | Semua titik sampel sepanjang kelengkungan mesti berada di dalam kotak pemilihan |
| **Seret kiri** (silang) | Mana-mana bahagian kelengkungan yang menyilang sempadan kotak pemilihan memilihnya |

## Arahan edit yang disokong

| Arahan | Apa yang berlaku pada spline |
|--------|------------------------------|
| [Move](../move/) | Menterjemahkan semua titik fit dan CV dengan anjakan yang sama |
| [Copy](../copy/) | Mencipta spline yang sama di kedudukan baru |
| [Rotate](../rotate/) | Memutar semua titik fit di sekitar titik asas yang dipilih |
| [Mirror](../mirror/) | Mencerminkan semua titik fit merentasi paksi cermin |
| [Scale](../scale/) | Mengskala semua titik fit secara seragam dari titik asas |
| [Trim](../trim/) | Memotong spline pada persilangannya — setiap kepingan ialah lengkung yang sama pada bahagian yang lebih kecil, dan merupakan spline bucu kawalan tanpa titik fit |
| [Offset](../offset/) | Mencipta spline pada jarak tetap dari yang ini |
| [Delete](../delete/) | Membuang spline |

Spline menyokong **Trim** dan **Offset**, tetapi tidak menyokong **Extend**.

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
| Degree | Darjah polinomial — 3 (kubik) untuk spline yang dilukis dengan arahan ini; spline yang diimport mengekalkan darjahnya sendiri |
| Fit Points | Koordinat semua titik lulus yang diklik |
| Control Vertices | CV yang dikira secara dalaman untuk merender kelengkungan |

## Spline Fit berbanding Spline CV — yang mana digunakan

| | Spline Fit | Spline CV |
|---|------------|-----------|
| Kelengkungan melalui titik | Setiap titik yang diklik dengan tepat | Pertama dan terakhir sahaja (dijepit) |
| Kesan edit grip | Titik fit bergerak → keseluruhan kelengkungan diinterpolasi semula | CV bergerak → kelengkungan tertarik ke kedudukan baru |
| Kebolehramalan bentuk | Tinggi — kelengkungan mengikuti klik | Rendah — kelengkungan ketinggalan di belakang CV |
| Terbaik untuk | Kelengkungan yang mesti menyentuh koordinat tertentu | Kelengkungan estetik halus, laluan bebas |

## DXF — entiti SPLINE (bentuk titik fit)

Fit spline disimpan sebagai entiti `SPLINE` dalam fail DXF, menyimpan kedua-dua koordinat titik fit dan bucu kawalan yang dikira. Titik fit dikekalkan semasa dimuat semula, jadi ia kekal sebagai grip yang boleh diedit. Semua sifat — warna, lapisan, linetype, skala linetype, dan lineweight — pusingan penuh tanpa kehilangan. Aplikasi DXF yang menyokong spline titik fit (LibreCAD, FreeCAD) akan memaparkan titik fit sebagai data boleh edit utama.
