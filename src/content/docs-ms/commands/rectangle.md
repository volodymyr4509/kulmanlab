---
title: Arahan Rectangle — Lukis Segi Empat Tepat Sejajar Paksi
description: Arahan Rectangle mencipta segi empat tepat sejajar paksi daripada dua sudut bertentangan. Hasilnya adalah LWPOLYLINE tertutup dengan empat bucu — sama seperti mana-mana poliline lain selepas dicipta, jadi setiap arahan edit poliline terpakai padanya.
keywords: [arahan segi empat tepat CAD, lukis segi empat tepat CAD, segi empat tepat sejajar paksi, poliline tertutup CAD, DXF LWPOLYLINE, pengeditan grip segi empat tepat, kulmanlab]
group: shapes
order: 3
---

# Rectangle

Arahan `SegiEmpatTepat` melukis segi empat tepat sejajar paksi yang ditakrifkan oleh dua klik sudut bertentangan. Hasilnya disimpan sebagai **`LWPOLYLINE` tertutup** dengan empat bucu — satu di setiap sudut. Tiada jenis entiti segi empat tepat khusus: selepas dicipta, bentuk berkelakuan persis seperti mana-mana [Polyline](../polyline/) lain dan setiap edit poliline terpakai padanya.

## Melukis segi empat tepat

1. Taip `SegiEmpatTepat` dalam terminal atau klik butang bar alat **Rectangle**.
2. **Klik sudut pertama**, atau taip `X,Y` dan tekan **Enter** untuk koordinat tepat.
3. **Klik sudut bertentangan** — segi empat tepat diletakkan serta-merta dan arahan keluar. Kemasukan koordinat juga berfungsi di sini. Atau tekan `D` sebaliknya untuk menaip lebar dan tinggi yang tepat — lihat [Kemasukan Dimensi](#kemasukan-dimensi) di bawah.

```
  ● (klik pertama)────────────┐
  |                           |
  |   pratonton langsung      |
  |   mengikuti kursor        |
  └───────────────────────────● (klik kedua)
```

Dua klik boleh menjadi mana-mana pasangan sudut pepenjuru bertentangan — atas kiri + bawah kanan, atau bawah kiri + atas kanan, dll. Urutan tidak penting.

## Kemasukan koordinat

Pada mana-mana langkah sudut anda boleh menaip kedudukan tepat:

1. Taip nilai X.
2. Tekan `,` — terminal menunjukkan `[X], [Y{cursor}]`.
3. Taip nilai Y.
4. Tekan **Enter** untuk meletakkan sudut.

## Kemasukan Dimensi

Selain mengklik sudut kedua, tekan `D` sejurus selepas sudut pertama untuk beralih kepada kemasukan lebar × tinggi yang ditaip:

1. **Taip lebar** dan tekan **Enter**.
2. **Taip tinggi** dan tekan **Enter** — gesaan kini meminta anda memilih arah untuk segi empat tepat.
3. **Gerakkan kursor** di sekeliling sudut pertama — segi empat tepat dipratonton secara langsung dalam kuadran (atas-kiri, atas-kanan, bawah-kiri, bawah-kanan) yang sedang dituding oleh kursor.
4. **Klik** untuk meletakkannya pada arah tersebut.

Tekan `D` pada langkah pemilihan arah untuk mematikan Kemasukan Dimensi dan kembali memilih sudut bertentangan; tekan `D` sekali lagi untuk menaip semula lebar dan tinggi, sudah diisi terlebih dahulu dengan apa yang baru anda taip.

Lebar dan tinggi diingati daripada segi empat tepat terakhir yang anda tetapkan dimensinya: pada kedua-dua gesaan, nilai sebelumnya kelihatan diisi terlebih dahulu dan sedia disahkan dengan **Enter**, atau anda boleh terus menaip untuk menggantikannya dengan nombor baharu.

## Rujukan papan kekunci

| Kekunci | Tindakan |
|---------|---------|
| `0`–`9`, `.`, `-` | Mula kemasukan koordinat X, atau (dalam mod Kemasukan Dimensi) medan lebar/tinggi |
| `,` | Kunci X dan beralih ke kemasukan Y |
| `D` | Selepas sudut pertama, hidupkan Kemasukan Dimensi; tekan sekali lagi untuk mematikannya |
| `Enter` / `Space` | Sahkan koordinat, lebar, atau tinggi yang ditaip |
| `Escape` | Batal |

Sisi sentiasa mendatar dan menegak — tiada penguncian sudut untuk arahan segi empat tepat.

## Pengeditan grip — membentuk semula selepas penciptaan

Segi empat tepat yang dipilih menunjukkan grip di setiap bucu dan di titik tengah setiap sisi:

| Grip | Kedudukan | Fungsinya |
|------|-----------|-----------|
| **Sudut** | Setiap daripada 4 bucu | Seret untuk menggerakkan bucu itu; dua sisi bersebelahan meregang untuk mengikuti — sudut bertentangan kekal tetap |
| **Tengah sisi** | Pusat setiap daripada 4 sisi | Seret untuk menterjemahkan kedua-dua titik akhir sisi tersebut bersama-sama, mengekalkan panjang dan sudut sisi |

Menyeret grip sudut mengubah segi empat tepat menjadi sisi empat bukan segi empat tepat. Untuk mengubah saiz segi empat tepat dan mengekalkan bentuknya, seret titik tengah sisi terus ke luar, atau gunakan [Stretch](../stretch/).

## Memilih segi empat tepat

Kerana segi empat tepat adalah poliline, pemilihan berfungsi dengan cara yang sama:

| Kaedah | Tingkah laku |
|--------|-------------|
| **Klik** | Memilih jika klik jatuh pada mana-mana daripada empat sisi |
| **Seret kanan** (ketat) | Keempat-empat bucu mesti berada di dalam kotak pemilihan |
| **Seret kiri** (silang) | Mana-mana sisi yang menyilang sempadan kotak memilih keseluruhan segi empat tepat |

## Arahan edit yang disokong

Semua arahan edit poliline terpakai. Segi empat tepat ialah poliline tertutup, jadi [Trim](../trim/) boleh memotongnya tetapi [Extend](../extend/) tiada hujung untuk dipanjangkan:

| Arahan | Apa yang berlaku pada segi empat tepat |
|--------|-----------------------------------------|
| [Move](../move/) | Menterjemahkan keempat-empat bucu dengan anjakan yang sama |
| [Copy](../copy/) | Mencipta segi empat tepat yang sama di kedudukan baru |
| [Rotate](../rotate/) | Memutar keempat-empat bucu di sekitar titik asas yang dipilih |
| [Mirror](../mirror/) | Mencerminkan keempat-empat bucu merentasi paksi cermin |
| [Scale](../scale/) | Mengskala keempat-empat bucu secara seragam dari titik asas |
| [Offset](../offset/) | Mencipta segi empat tepat selari (masuk atau keluar) pada jarak tetap |
| [Trim](../trim/) | Membuang satu bahagian antara dua persilangan, meninggalkan poliline terbuka |
| [Fillet](../fillet/) | Membundarkan sudut dengan lengkok tangen |
| [Chamfer](../chamfer/) | Membevel sudut |
| [Explode](../explode/) | Memecahkan segi empat tepat kepada empat garisan berasingan |
| [Delete](../delete/) | Membuang segi empat tepat daripada lukisan |

## Sifat

Apabila segi empat tepat dipilih, panel sifat menunjukkan medan yang sama seperti mana-mana poliline:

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
| Closed | `true` untuk segi empat tepat yang baru dilukis |
| Vertices | Koordinat keempat-empat sudut |

## Rectangle berbanding Polyline berbanding Line

| | Rectangle | Polyline | Line |
|---|-----------|---------|------|
| Cara melukis | 2 klik (sudut) | Klik setiap bucu | Klik setiap titik akhir |
| Jenis entiti | `LWPOLYLINE` tertutup | `LWPOLYLINE` terbuka atau tertutup | `LINE` setiap segmen |
| Sisi sentiasa ortogon | Ya (semasa penciptaan) | Tidak | Tidak |
| Trim / Extend | Trim sahaja | Trim; Extend apabila terbuka | Ya |
| Terbaik untuk | Kotak, bingkai, kawasan segi empat tepat | Garis luar dan laluan sewenang-wenangnya | Segmen individu, garis pembinaan |

## DXF — entiti LWPOLYLINE

Segi empat tepat disimpan sebagai entiti `LWPOLYLINE` tertutup dengan empat bucu. Semua sifat — koordinat bucu, warna, lapisan, linetype, skala linetype, dan lineweight — pusingan penuh tanpa kehilangan.

Tiada jenis `RECTANGLE` khusus dalam DXF. Apabila fail dibuka semula, bentuk muncul sebagai poliline empat bucu tertutup dan bukannya segi empat tepat. Mana-mana penampil atau editor DXF yang menyokong `LWPOLYLINE` (LibreCAD, FreeCAD, dll.) akan memaparkannya dengan betul.
