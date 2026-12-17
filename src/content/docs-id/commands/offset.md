---
title: Perintah Offset — Membuat Salinan Paralel pada Jarak Tetap
description: Perintah Offset membuat salinan paralel dari Line, Circle, Arc, Ellipse, Polyline, atau Spline pada jarak yang diketik. Jarak dimasukkan sekali dan digunakan ulang untuk beberapa offset. Klik sisi menentukan ke arah mana salinan muncul.
keywords: [perintah offset CAD, salinan paralel CAD, offset garis CAD, offset lingkaran CAD, offset polyline CAD, offset konsentris, kulmanlab]
group: edit
order: 11
---

# Offset

Perintah `Offset` membuat salinan paralel dari entitas pada jarak tegak lurus yang tetap, atau memindahkan entitas ke sana. Anda mengetik jarak sekali, kemudian mengklik entitas dan memilih sisi — perintah tetap siap pada jarak yang sama sehingga Anda dapat membuat offset beberapa objek dalam satu sesi.

Tipe entitas yang didukung: **Line, Circle, Arc, Ellipse, Polyline** (termasuk Rectangle), dan **Spline**.

Prompt jarak menampilkan `[Salin=aktif]`. Ketik `S` untuk mematikannya, dan setiap offset menggantikan objek yang Anda pilih alih-alih ditambahkan di sebelahnya; opsi ini aktif lagi saat Anda memulai Offset berikutnya. Jarak terakhir yang Anda pakai sudah terisi: tekan **Enter** untuk memakainya, atau langsung ketik yang baru.

Offset sebuah spline digambar sebagai spline mulus baru melalui titik-titik pada jarak yang ditentukan dari aslinya. Di tempat kurva membelok terlalu tajam untuk jarak itu, lengkung-lengkung dibuang, sehingga hasilnya bisa berupa beberapa potongan.

## Menggunakan offset

1. Ketik `Offset` di terminal atau klik tombol toolbar **Offset**.
2. **Ketik jarak offset** dan tekan **Enter** atau **Space**.
3. **Klik entitas** yang akan di-offset — jika entitasnya bukan tipe yang didukung, pesan error muncul dan Anda dapat mengklik entitas lain.
4. **Gerakkan kursor** ke sisi di mana salinan harus muncul — pratinjau langsung mengikuti.
5. **Klik** untuk menempatkan salinan offset.

Setelah setiap penempatan, perintah kembali ke langkah 3 pada **jarak yang sama**, siap untuk offset berikutnya. Tekan **Enter** atau **Space** saat menunggu untuk menyelesaikan perintah, atau **Escape** untuk membatalkannya.

```
  Jarak: 10

  ─────────────────    ← garis asli
  ─────────────────    ← salinan offset (10 satuan di bawah)
```

## Perilaku offset per entitas

| Entitas | Cara offset dihitung |
|--------|---------------------------|
| **Line** | Garis paralel yang digeser tegak lurus ke arah asli |
| **Circle** | Lingkaran konsentris; klik di luar → radius lebih besar, di dalam → radius lebih kecil |
| **Arc** | Busur konsentris pada radius baru; rentang sudut yang sama dipertahankan |
| **Ellipse** | Kedua semi-sumbu ditingkatkan atau dikurangi sebesar jarak yang sama |
| **Polyline** | Setiap segmen di-offset secara independen; segmen offset yang berdekatan dipertemukan di sudut. Jika polyline lebih sempit daripada jaraknya, hasilnya bisa berupa beberapa potongan, atau tidak ada sama sekali |
| **Spline** | Kurva yang berjalan sejajar dengan aslinya pada jarak offset |

Untuk **Circle**, **Arc**, dan **Ellipse**: jika offset ke dalam mengurangi radius atau semi-sumbu apa pun menjadi nol atau di bawahnya, offset tidak diterapkan.

## Referensi keyboard

| Tombol | Aksi |
|-----|--------|
| `0`–`9`, `.` | Tambahkan digit ke nilai jarak |
| `S` | Aktifkan atau nonaktifkan Salin (prompt jarak) |
| `Backspace` | Hapus karakter terakhir yang diketik |
| `Enter` / `Space` (saat mengetik jarak) | Konfirmasi jarak yang diketik dan beralih ke seleksi entitas |
| `Enter` / `Space` (saat menunggu entitas berikutnya) | Selesaikan perintah Offset |
| `Escape` | Batalkan perintah |

## Catatan alur kerja

Jarak tetap diatur selama perintah berjalan, dan ditawarkan lagi saat Anda memulainya berikutnya. Ini membuat efisien untuk membuat offset banyak entitas pada jarak yang sama — ketik jarak sekali, kemudian klik dan pilih sisi untuk setiap entitas secara bergiliran.

## Offset vs Copy

| | Offset | Copy |
|---|--------|------|
| Perpindahan | Tegak lurus terhadap geometri entitas | Vektor arbitrer (dasar → tujuan) |
| Entitas yang didukung | Line, Circle, Arc, Ellipse, Polyline, Spline | Semua tipe entitas |
| Input jarak | Diketik sebelum memilih entitas | Diketik atau diklik setelah memilih |
| Terbaik untuk | Garis paralel, lingkaran konsentris, jalur masuk/keluar | Menempatkan duplikat di posisi arbitrer |
