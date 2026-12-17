---
title: Perintah GayaTeks — Mengurus gaya teks
description: Cipta gaya teks CAD dengan fon, tinggi, tebal, condong, jarak baris, penjajaran dan bingkai.
keywords: [gaya teks CAD, fon CAD, bingkai teks, penjajaran teks, gaya DXF, kulmanlab]
group: style
order: 6
---

# TextStyle

Arahan `GayaTeks` membuka dialog yang menyenaraikan setiap gaya teks bernama dalam lukisan. Cipta gaya, edit lalai pemformatannya, dan pilih yang mana *semasa*. [Teks](../text/) baharu menyalin tetapan gaya semasa ketika dicipta.

## Membuka dialog Gaya teks

- Taip `GayaTeks` dalam terminal, **atau**
- Klik label panel **Anotasi** untuk membuka tetapannya, kemudian butang **Gaya teks**.

Dialog dibuka sebagai tetingkap terapung: setiap gaya disenaraikan di sebelah kiri, sifat gaya yang dipilih di sebelah kanan.

## Senarai gaya

Setiap baris menunjukkan nama gaya. Tanda semak menunjukkan gaya *semasa* — yang digunakan oleh Teks baharu.

| Penanda | Maksud |
|--------|---------|
| ✓ | Ini gaya *semasa* — Teks baharu menyalin lalai pemformatannya |

Klik baris untuk memilihnya bagi pengeditan; klik dua kali untuk memilih **dan** menjadikannya semasa dalam satu langkah. Gunakan pensel di sebelah nama gaya untuk menamakannya semula. `Standard` tidak boleh dinamakan semula.

## Mengedit gaya

Dengan gaya dipilih, sifatnya berada di sebelah kanan:

| Medan | Apa yang dikawal |
|-------|-------------------|
| Fon | Rupa taip, dipilih daripada senarai yang sama diurus oleh [FontManager](../font-manager/) — muat naik fon tersuai di sana dan ia muncul di sini juga. |
| Tinggi | Tinggi teks positif yang wajib. Gaya baharu dan lama dengan tinggi sifar atau negatif menggunakan `1`; pengurus menerima nilai lebih besar daripada `0`. |
| Tebal / Condong | Togol setiap satu secara berasingan; kotak contoh di atas dikemas kini serta-merta. |
| Jarak Baris | Pengganda antara baris teks. `1` ialah jarak biasa; nilai lebih besar menjarakkan baris. |
| Penjajaran Mendatar | Penjajaran perenggan lalai bagi Teks baharu: Kiri, Tengah, Kanan atau Penuh. |
| Bingkai | Melukis bingkai segi empat tepat di sekeliling Teks baharu yang dicipta dengan gaya ini. |

Pratonton melukis pangram dua baris melalui pemapar yang sama seperti Teks pada kanvas. Fon, tinggi, tebal, condong, bingkai, jarak baris dan penjajaran mendatar semuanya dikemas kini serta-merta; bacaan zum menunjukkan skala untuk memuatkan pratonton. Gaya baharu lalai kepada penjajaran **Kiri**.

Gaya anotatif yang diimport daripada DXF kini disembunyikan kerana penskalaan anotatif belum dipaparkan. Rekodnya dipelihara, tetapi tidak boleh dipilih atau diedit dalam dialog ini.

Nama yang kosong, sudah digunakan oleh gaya lain, atau mengandungi aksara yang tidak boleh disimpan dalam fail DXF (`` < > / \ " : ; ? * | , = ` ``) ditolak dengan ralat sebaris, dan **OK** kekal dinyahdayakan sehingga nama setiap gaya sah.

## Mencipta dan memadam gaya

- **Duplikat** menyalin gaya dipilih — semua lalai pemformatannya — dengan nama bebas seterusnya (`Style1`, `Style2`, …), dan memilihnya untuk pengeditan.
- **Padam** membuang gaya dipilih, tetapi hanya apabila ia bukan `Standard` dan bukan gaya semasa; jika tidak butang dinyahdayakan.

## Menetapkan gaya semasa

**Jadikan semasa** menjadikan gaya dipilih gaya yang digunakan untuk mencipta Teks baharu, dan dinyahdayakan apabila gaya itu sudah semasa. Pertukaran yang sama tersedia tanpa membuka dialog: senarai juntai bawah di sebelah **Gaya teks** dalam tetapan panel Anotasi menyenaraikan setiap gaya yang kelihatan.

Gaya ialah *templat pada saat penciptaan*. Fon, tinggi, tebal, condong, jarak baris, penjajaran dan bingkai disalin ke entiti Teks baharu; entiti tidak kekal terpaut kepada gaya. Mengedit atau memadam gaya kemudian tidak mengubah Teks sedia ada.

## Menyimpan perubahan

Tiada batal: suntingan disimpan semasa anda bekerja — apabila anda menukar gaya, menduplikasi, memadam, menetapkan gaya semasa atau menutup dialog. **OK**, butang **✕**, klik pada latar belakang dan `Escape` semuanya menutupnya dan mengekalkan perubahan. Tiada apa disimpan selagi ada nama gaya yang tidak sah, jadi betulkannya sebelum menutup.

## Rujukan papan kekunci

| Kekunci | Tindakan |
|-----|--------|
| `↑` / `↓` | Gerakkan pilihan ke atas atau ke bawah senarai gaya |
| `Escape` | Tutup dialog, mengekalkan perubahan |

## Perintah berkaitan

| Arahan | Fungsinya |
|---------|-------------|
| [Text](../text/) | Melukis label teks — mengambil fon, ketebalan dan tinggi daripada gaya teks semasa |
| [FontManager](../font-manager/) | Semak, pratonton dan muat naik fon tersuai yang digunakan oleh medan Fon gaya teks |
| [MatchProperties](../match-properties/) | Menyalin tinggi entiti teks kepada yang lain — bukan fon, tebal atau condongnya |

## Keserasian DXF

Nama, fail fon, tebal, condong dan bendera anotatif tergolong dalam rekod gaya teks DXF dan dipelihara semasa import dan eksport. KulmanLab menulis kumpulan STYLE `40` sebagai `0` (tinggi berubah) dan menyimpan tinggi terakhir digunakan gaya dalam kumpulan `42`; ini menghalang tinggi STYLE tetap daripada menindan tinggi teks gaya dimensi dalam aplikasi CAD lain. Bingkai, jarak baris dan penjajaran mendatar ialah lalai setiap Teks dalam KulmanLab, bukan medan jadual STYLE DXF, jadi ia tidak disimpan pada gaya bernama semasa pergi balik DXF.
