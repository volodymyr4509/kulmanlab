---
title: "Perintah GayaDimensi — cipta dan urus gaya dimensi bernama"
description: "Cipta dan urus gaya dimensi CAD untuk anak panah, garis sambungan, tanda pusat, teks, ketepatan, penjajaran dan DXF DIMSTYLE."
keywords: [DimensionStyle, DIMSTYLE, CAD, DXF, KulmanLab]
group: style
order: 8
---

# GayaDimensi

Arahan `GayaDimensi` membuka dialog untuk mencipta, mengedit, pratonton dan memilih gaya dimensi bernama. Setiap dimensi linear, sejajar, jejari, diameter atau sudut yang baharu menyalin gaya *semasa* ketika dicipta. Dimensi sedia ada tidak kekal terpaut kepada gaya.

## Membuka dialog Gaya Dimensi

- Taip `GayaDimensi` dalam terminal, **atau**
- Klik label panel **Anotasi** untuk membuka tetapannya, kemudian butang **Gaya Dimensi**.

Senarai di sebelah kiri mengandungi setiap gaya dimensi yang kelihatan. Tanda semak menunjukkan gaya semasa. Klik gaya untuk mengeditnya; gunakan pensel di sebelah namanya untuk menamakannya semula.

## Garisan dan anak panah

| Medan | Apa yang dikawal |
|---|---|
| Anak Panah 1 / Anak Panah 2 | Dua simbol kepala anak panah. Kedua-duanya boleh dipilih secara berasingan. |
| Saiz Anak Panah | Saiz kepala anak panah dalam unit lukisan. |
| Offset Garis Sambungan | Jurang antara geometri yang diukur dan permulaan setiap garis sambungan. |
| Lanjutan Garis Sambungan | Jarak setiap garis sambungan melepasi garis dimensi. |
| Tanda Pusat / Saiz Tanda Pusat | `Tiada`, `Tanda` di tengah, atau `Garis` pusat untuk dimensi jejari dan diameter, serta saiznya. |

## Teks

| Medan | Apa yang dikawal |
|---|---|
| Gaya teks | Isian pantas sekali sahaja untuk Fon, Tinggi Teks, Tebal, Condong dan Teks Berbingkai daripada [TextStyle](../text-style/) bernama. |
| Fon / Tinggi Teks | Rupa taip dan tinggi label bagi dimensi baharu. |
| Tebal / Condong / Teks Berbingkai | Pemformatan label dan bingkai segi empat tepat pilihan. |
| Jurang Teks | Ruang antara garis dimensi dan label. |
| Penjajaran Teks | Satu daripada sembilan kedudukan di sekeliling garis dimensi. |
| Teks Sejajar | Memutar label mengikut garis dimensi dan bukannya mengekalkannya mendatar. |
| Format Unit | Cara panjang ditulis: Scientific, Decimal, Engineering, Architectural, Fractional atau System. |
| Ketepatan | Ketepatan nilai linear, sejajar, jejari dan diameter, dibaca seperti yang ditulis oleh format unit panjang. |
| Format unit sudut | Cara sudut ditulis: Decimal Degrees, Deg/Min/Sec, Gradians atau Radians. |
| Ketepatan sudut | Ketepatan nilai sudut, dibaca seperti yang ditulis oleh format unit sudut. |

Gaya teks ialah isian pantas, bukan pautan langsung. Mengubah medan yang disalin tidak mengubah gaya teks sumber, dan suntingan gaya teks kemudian tidak mengemas kini gaya dimensi.

Pratonton menggunakan pemapar yang sama seperti kanvas. Tukar antara sampel linear, jejari, diameter dan sudut untuk menyemak anak panah, tanda pusat, kedudukan teks, ketepatan dan bingkai sebelum menyimpan.

## Mencipta, menamakan semula dan memadam gaya

- **Duplikat** menyalin gaya dipilih dengan nama bebas seterusnya (`DimStyle1`, `DimStyle2`, …).
- Gunakan pensel pada baris gaya untuk menamakannya semula. `Standard` tidak boleh dinamakan semula.
- **Padam** membuang gaya dipilih hanya apabila ia bukan `Standard` dan bukan gaya semasa.

Nama mesti tidak kosong, unik walaupun dalam kalangan gaya tersembunyi, dan sah untuk DXF. Nama yang mengandungi `` < > / \ " : ; ? * | , = ` `` ditolak, dan **OK** kekal dinyahdayakan sehingga setiap gaya yang kelihatan mempunyai nama yang sah.

Gaya anotatif yang diimport daripada DXF disembunyikan kerana penskalaan anotatif belum dipaparkan. Rekodnya kekal dalam lukisan dan dipelihara semasa eksport.

## Menetapkan gaya semasa

**Jadikan semasa** menjadikan gaya dipilih lalai untuk dimensi akan datang. Senarai juntai bawah di sebelah **Gaya Dimensi** dalam tetapan panel Anotasi memberikan pilihan yang sama tanpa membuka dialog.

Gaya dimensi disalin semasa penciptaan. Dimensi sedia ada tidak berubah apabila gaya sumber diedit, dinamakan semula atau dipadam. [Dimension Continue](../dim-continue/) sebaliknya menyalin kebanyakan rupanya daripada dimensi asasnya.

## Menyimpan perubahan

Tiada batal: suntingan disimpan semasa anda bekerja — apabila anda menukar gaya, menduplikasi, memadam, menetapkan gaya semasa atau menutup dialog. **OK**, butang **✕**, klik pada latar belakang dan `Escape` semuanya menutupnya dan mengekalkan perubahan. Tiada apa disimpan selagi ada nama gaya yang tidak sah, jadi betulkannya sebelum menutup.

## Keserasian DXF

KulmanLab mengimport dan mengeksport rekod jadual `DIMSTYLE` bernama, termasuk kepala anak panah berasingan, saiz anak panah, ofset dan lanjutan garis sambungan, tinggi dan jurang teks, lekatan dan penjajaran teks, format dan ketepatan unit linear dan sudut, jenis dan saiz tanda pusat, bingkai, rujukan gaya teks dan bendera anotatif. Tindanan `DSTYLE` setiap entiti diberi keutamaan berbanding gaya bernama apabila DXF diimport. Fon, tebal dan condong bukan medan `DIMSTYLE`: ia kembali hanya melalui gaya teks dirujuk selain `Standard` yang sepadan dengannya.

Semasa eksport, rekod `STYLE` yang dirujuk menggunakan tinggi berubah (`40 = 0`) dan menyimpan tinggi terakhir digunakan dalam kumpulan `42`. Ini menghalang tinggi gaya teks tetap daripada menindan tinggi teks gaya dimensi itu sendiri dalam aplikasi CAD lain.

## Perintah berkaitan

- [Dimension Linear](../dim-linear/)
- [Dimension Aligned](../dim-aligned/)
- [Dimension Continue](../dim-continue/)
- [Dimension Radius](../dim-radius/)
- [Dimension Diameter](../dim-diameter/)
- [Dimension Angular](../dim-angular/)
- [TextStyle](../text-style/)
