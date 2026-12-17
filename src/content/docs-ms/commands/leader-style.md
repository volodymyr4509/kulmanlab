---
title: Perintah GayaPetunjuk — Mengurus gaya garis petunjuk
description: Cipta gaya garis petunjuk CAD dengan mata anak panah, lekatan, jurang, putaran, fon, tinggi dan bingkai teks.
keywords: [gaya garis petunjuk CAD, gaya multileader, MLEADERSTYLE, mata anak panah CAD, lekatan teks, gaya DXF, kulmanlab]
group: style
order: 7
---

# LeaderStyle

Arahan `GayaPetunjuk` membuka dialog untuk mencipta, mengedit dan memilih gaya garis petunjuk bernama. Setiap [Penunjuk](../leader/) baharu menyalin tetapan penunjuk dan teks gaya *semasa* ketika dicipta.

## Membuka dialog Gaya Garis Petunjuk

- Taip `GayaPetunjuk` dalam terminal, **atau**
- Klik label panel **Anotasi** untuk membuka tetapannya, kemudian butang **Gaya Garis Petunjuk**.

Senarai di sebelah kiri mengandungi setiap gaya yang kelihatan. Tanda semak menunjukkan gaya semasa. Klik gaya untuk mengeditnya; gunakan pensel di sebelah namanya untuk menamakannya semula.

## Tetapan penunjuk

| Medan | Apa yang dikawal |
|---|---|
| Lekatan Teks | Tempat pendaratan bertemu label: Atas, Tengah, Bawah atau Garis Bawah |
| Mata Anak Panah | Simbol pada hujung setiap lengan, dipilih daripada pemilih visual |
| Saiz Anak Panah | Saiz kepala anak panah dalam unit lukisan |
| Jurang Pendaratan | Ruang antara titik akhir pendaratan dan teks |
| Putaran Teks | Putaran label dalam darjah; mengosongkan medan menetapkannya semula kepada `0` |

## Tetapan teks

| Medan | Apa yang dikawal |
|---|---|
| Gaya teks | Mengisi pantas Fon, Tinggi Teks, Tebal dan Condong daripada [TextStyle](../text-style/) bernama |
| Fon | Rupa taip label penunjuk baharu |
| Tinggi Teks | Tinggi label dalam unit lukisan |
| Tebal / Condong | Lalai pemformatan berasingan |
| Teks Berbingkai | Melukis bingkai segi empat tepat di sekeliling label |

Gaya teks ialah isian pantas sekali sahaja, bukan pautan langsung. Mengedit nilai yang disalin tidak mengubah gaya teks sumber, dan perubahan kemudian pada gaya teks itu tidak mengemas kini gaya penunjuk.

Pratonton menggunakan pemapar multileader yang sama seperti kanvas dan dikemas kini serta-merta. Nilai zumnya menunjukkan skala yang digunakan untuk memuatkan anak panah, pendaratan dan teks ke dalam pratonton.

## Mencipta, menamakan semula dan memadam gaya

- **Duplikat** menyalin gaya dipilih dengan nama bebas seterusnya (`Leader1`, `Leader2`, …).
- Gunakan pensel pada baris gaya untuk menamakannya semula. `Standard` tidak boleh dinamakan semula.
- **Padam** membuang gaya dipilih hanya apabila ia bukan `Standard` dan bukan gaya semasa.

Nama mesti tidak kosong, unik walaupun dalam kalangan gaya tersembunyi, dan sah untuk DXF. Nama yang mengandungi `` < > / \ " : ; ? * | , = ` `` ditolak, dan **OK** kekal dinyahdayakan sehingga setiap gaya yang kelihatan mempunyai nama yang sah.

Gaya anotatif yang diimport daripada DXF kini disembunyikan kerana penskalaan anotatif belum dipaparkan. Rekodnya kekal dalam lukisan dan dipelihara.

## Menetapkan gaya semasa

**Jadikan semasa** menjadikan gaya dipilih lalai untuk penunjuk akan datang. Senarai juntai bawah di sebelah **Gaya Garis Petunjuk** dalam tetapan panel Anotasi memberikan pilihan yang sama tanpa membuka dialog.

Gaya penunjuk disalin semasa penciptaan. Penunjuk sedia ada tidak terpaut secara langsung dan tidak berubah apabila gaya diedit, dinamakan semula atau dipadam.

## Menyimpan perubahan

Tiada batal: suntingan disimpan semasa anda bekerja — apabila anda menukar gaya, menduplikasi, memadam, menetapkan gaya semasa atau menutup dialog. **OK**, butang **✕**, klik pada latar belakang dan `Escape` semuanya menutupnya dan mengekalkan perubahan. Tiada apa disimpan selagi ada nama gaya yang tidak sah, jadi betulkannya sebelum menutup.

| Kekunci | Tindakan |
|---|---|
| `↑` / `↓` | Bergerak dalam senarai gaya apabila fokus bukan pada input |
| `Escape` | Tutup dialog, mengekalkan perubahan |

## Keserasian DXF

KulmanLab mengimport dan mengeksport rekod `MLEADERSTYLE`. Nama, kepala anak panah, saiz anak panah, jurang pendaratan, tinggi teks, lekatan teks, bingkai dan bendera anotatif dikekalkan sebagai medan gaya bernama. Semasa eksport, kumpulan `342` menunjuk kepada TextStyle yang fon, tebal, condong dan tingginya sepadan dengan LeaderStyle, atau `Standard` jika tiada gaya sepadan. Rujukan DXF ini tidak menjadikan isian pantas dalam aplikasi sebagai pautan langsung. Putaran Teks tidak disimpan dalam rekod gaya. Satu tetapan Lekatan Teks ditulis ke kedua-dua medan lekatan kiri dan kanan supaya kekal betul apabila penunjuk bertukar sisi.

## Perintah berkaitan

| Arahan | Fungsinya |
|---|---|
| [Leader](../leader/) | Melukis multileader menggunakan gaya penunjuk semasa |
| [LeaderAdd](../leader-add/) | Menambah lengan anak panah pada penunjuk sedia ada |
| [LeaderRemove](../leader-remove/) | Membuang lengan daripada penunjuk berbilang lengan |
| [TextStyle](../text-style/) | Membekalkan tetapan teks melalui pemilih isian pantas |
