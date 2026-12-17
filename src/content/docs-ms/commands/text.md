---
title: Arahan Text — Letak Label MTEXT dalam KulmanLab CAD
description: Arahan Text meletakkan label MTEXT berbilang baris dengan pemformatan kaya. Klik kedudukan, taip dalam editor popup, dan tekan Escape untuk komit. Klik dua kali mana-mana label sedia ada untuk membuka semula editor.
keywords: [arahan teks CAD, MTEXT, letak label teks CAD, anotasi teks CAD, tebal italik CAD, teks berbilang baris CAD, kulmanlab]
group: markup
order: 0
---

# Text

Arahan `Teks` meletakkan label teks berbilang baris. Selepas anda mengklik kedudukan pada kanvas, editor popup dibuka dalam mod **kaya** — anda boleh menaip kandungan, menggunakan tebal/condong/garis bawah/garis lorek bagi setiap aksara, menukar fon dan tinggi, serta memasukkan pemisah baris. Tekan **Escape** untuk komit dan menutup editor.

Lihat halaman [Editor Teks](../../interface/text-editor/) untuk rujukan penuh editor, termasuk perbandingan mod **kaya** dan **ringkas**.

## Meletakkan label teks

1. Taip `Teks` dalam terminal atau klik butang bar alat **Teks**.
2. **Klik kedudukan sauh** pada kanvas. Atau taip `X,Y` dan tekan **Enter** untuk koordinat tepat.
3. **Popup editor teks** dibuka di atas label baharu. Taip kandungan anda.
4. Tekan **Escape** untuk komit label dan menutup editor.

Teks baharu menyalin fon, tinggi, tebal, condong, jarak baris, penjajaran mendatar dan bingkai daripada [TextStyle](../text-style/) semasa. Gaya terbina `Standard` menggunakan tinggi **1 unit lukisan** dan penjajaran Kiri.

## Mengedit label sedia ada

**Klik dua kali** mana-mana label teks pada kanvas untuk membuka semula editor bagi label itu.

## Kemasukan koordinat untuk sauh

Daripada mengklik, taip kedudukan tepat:

1. Taip nilai X.
2. Tekan `,` — terminal menunjukkan `[X], [Y{cursor}]`.
3. Taip nilai Y.
4. Tekan **Enter** untuk meletakkan sauh dan membuka editor.

## Rujukan papan kekunci

**Fasa sauh**

| Kekunci | Tindakan |
|---|---|
| `0`–`9`, `.`, `-` | Mulakan kemasukan koordinat X |
| `,` | Kunci X dan beralih ke kemasukan Y |
| `Backspace` | Padam aksara terakhir ditaip |
| `Enter` | Sahkan koordinat yang ditaip |

**Fasa editor teks** (lihat [Editor Teks](../../interface/text-editor/) untuk rujukan penuh)

| Kekunci | Tindakan |
|---|---|
| Sebarang aksara boleh cetak | Sisip pada kursor |
| `Backspace` / `Delete` | Padam aksara bersebelahan atau pilihan |
| `Enter` | Sisip pemisah baris |
| `←` / `→` | Gerakkan karet |
| `Home` / `End` | Lompat ke permulaan / penghujung baris keras |
| `Escape` | Komit dan tutup editor |

## Pengeditan grip — menukar kedudukan

Label teks yang dipilih menunjukkan grip pada titik sauhnya dan grip pada tepi kiri dan kanan kotaknya (grip tepi yang akan bertindih dengan sauh ditinggalkan):

| Grip | Kedudukan | Apa yang dilakukan |
|---|---|---|
| **Anchor** | Titik lekatan — kiri atas pada teks baharu | Seret untuk menukar kedudukan label |
| **Tepi kiri / kanan** | Tengah setiap sisi kotak | Seret untuk menetapkan lebar rujukan bagi lipatan perkataan |

## Memilih teks

| Kaedah | Tingkah laku |
|---|---|
| **Klik** | Memilih jika klik berada dalam kotak sempadan berputar teks |
| **Seret ke kanan** (ketat) | Keempat-empat sudut kotak sempadan mesti berada dalam kawasan pemilihan |
| **Seret ke kiri** (silang) | Mana-mana pertindihan antara kotak sempadan teks dan kawasan pemilihan memilihnya |

## Arahan edit yang disokong

| Arahan | Apa yang berlaku pada teks |
|---|---|
| [Move](../move/) | Menggerakkan titik sauh |
| [Copy](../copy/) | Mencipta label serupa pada kedudukan baharu |
| [Rotate](../rotate/) | Memutar kedudukan sauh dan menambah sudut pada Sudut Putaran |
| [Mirror](../mirror/) | Memantulkan titik sauh merentasi paksi cermin (rentetan teks tidak diterbalikkan) |
| [Scale](../scale/) | Menskala kedudukan sauh dan mendarab tinggi dengan faktor skala |
| [Delete](../delete/) | Membuang label |

Teks tidak menyokong **Offset**, **Trim** atau **Extend**.

## Sifat

Apabila label teks dipilih, panel sifat menunjukkan:

**Umum**

| Sifat | Lalai | Maksud |
|---|---|---|
| Warna | 256 (ByLayer) | Indeks warna ACI |
| Lapisan | `0` | Penetapan lapisan |

**Geometri**

| Sifat | Maksud |
|---|---|
| Kedudukan X / Kedudukan Y | Koordinat titik sauh |
| Tinggi | Tinggi teks asas dalam unit lukisan, disalin daripada TextStyle semasa ketika dicipta |
| Sudut Putaran | Putaran lawan arah jam dalam darjah |

**Sifat**

| Sifat | Maksud |
|---|---|
| Titik Lekatan | Titik kotak teks yang berada pada kedudukan: Top Left … Bottom Right |
| Penjajaran Mendatar | Kiri, Tengah, Kanan atau Penuh dalam lebar rujukan |
| Lebar Rujukan | Lebar untuk lipatan dan penjajaran perenggan; `0` bermakna tiada lebar jelas |
| Jarak Baris | Pengganda antara baris teks |
| Bingkai | Melukis bingkai segi empat tepat di sekeliling teks |

Teks tidak mempunyai sifat Jenis Garis, Skala Jenis Garis atau lineweight.

## DXF — entiti MTEXT

Label teks disimpan sebagai entiti **MTEXT** dalam fail DXF. Tebal dan condong menggunakan kod pertukaran fon sebaris (`\f`), garis bawah menggunakan `\L`/`\l`, garis lorek menggunakan `\K`/`\k`, subskrip dan superskrip menggunakan tindanan `\S`, dan tindanan tinggi setiap aksara menggunakan `\H`. Lebar rujukan, jarak baris, penjajaran perenggan, putaran dan lekatan turut dikekalkan. Bingkai Teks dieksport dengan bendera bingkai MTEXT dan skala sempadan.

## Perintah berkaitan

| Arahan | Fungsinya |
|---|---|
| [TextStyle](../text-style/) | Menetapkan lalai pemformatan yang disalin oleh Teks yang baharu dicipta |
| [FontManager](../font-manager/) | Mengurus fon yang tersedia kepada Teks dan TextStyle |
