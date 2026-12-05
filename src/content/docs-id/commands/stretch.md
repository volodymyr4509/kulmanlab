---
title: "Perintah Stretch — Pindahkan Sebagian Bentuk dan Biarkan Sisanya di Tempat"
description: "Perintah Stretch memindahkan titik-titik objek terpilih yang berada di dalam jendela seleksi dan membiarkan yang lain di tempatnya, sehingga garis, polyline, persegi panjang, busur, spline, atau arsiran berubah bentuk."
keywords: ["perintah stretch CAD", "meregangkan objek CAD", "regang jendela persilangan", "regang verteks polyline", "melebarkan persegi panjang CAD", "kulmanlab"]
group: edit
order: 7
---

# Stretch

Perintah `Regangkan` memindahkan titik-titik objek terpilih yang berada **di dalam jendela yang Anda gunakan untuk memilihnya**, dan membiarkan sisanya di tempat. Gunakan untuk memanjangkan suatu bagian, melebarkan persegi panjang, atau menggeser salah satu ujung gambar tanpa menggambarnya ulang.

## Meregangkan objek

1. Ketik `Regangkan` (atau cukup `s`) di terminal, atau pilih **Stretch** dari dropdown di panel Edit.
2. **Pilih dengan jendela yang diseret ke kiri** (seleksi persilangan) di sekitar titik yang ingin dipindahkan. Anda dapat menambah jendela; tekan **Enter** atau **Space** untuk mengonfirmasi.
3. **Klik titik dasar**, atau ketik `X,Y` lalu tekan **Enter**.
4. **Klik tujuan**. Titik di dalam jendela berpindah sejauh jarak dari titik dasar ke tujuan, dan pratinjau menampilkan hasilnya sebelum Anda mengklik.

Objek yang seluruhnya berada di dalam jendela berpindah secara utuh, seperti dengan [Move](../move/). Begitu pula objek yang Anda pilih dengan mengkliknya. Untuk mengubah bentuk, jendela harus mengambil sebagian titiknya dan membiarkan yang lain di luar.

## Memilih terlebih dahulu

Jika Anda memilih objek dengan jendela atau laso lalu menjalankan `Regangkan`, perintah memakai area tersebut dan langsung menuju titik dasar. Jika seleksi berisi sesuatu yang tidak berasal dari jendela atau klik — setelah Pilih Semua, atau setelah pengeditan — seleksi dikosongkan dan Anda diminta memilih lagi.

## Apa yang berpindah

| Objek | Yang dilakukan Stretch |
|--------|-------------------|
| [Line](../line/) | Memindahkan setiap ujung yang berada di dalam |
| [Polyline](../polyline/) dan [Rectangle](../rectangle/) | Memindahkan verteks di dalam; segmen busur mempertahankan bulge-nya, sehingga segmen di antara verteks yang dipindah dan yang tidak berubah bentuk |
| [Arc](../arc/) dan busur eliptis | Jika satu ujung di dalam, memindahkan ujung itu dan mempertahankan sudut putar busur; jika keduanya di dalam, memindahkan seluruh busur. Busur eliptis juga mempertahankan arah dan rasio sumbunya |
| Spline | Memindahkan titik fit di dalam, atau titik kontrol jika spline tidak memiliki titik fit |
| Isian solid | Memindahkan sudut di dalam |
| [Hatch](../hatch/) | Memindahkan sudut batas di dalam, atau mengikuti bentuk yang diregangkan bersamanya — lihat di bawah |
| [Circle](../circle/) dan [Ellipse](../ellipse/) penuh | Berpindah utuh jika pusatnya di dalam |
| [Text](../text/), [Point](../point/), dan referensi blok | Berpindah utuh jika titik sisipnya di dalam |
| Dimensi [linear](../dim-linear/) dan [sejajar](../dim-aligned/) | Memindahkan titik ukur di dalam dan menampilkan nilai baru. Garis dimensi berpindah jika salah satu ujungnya di dalam. Teks yang berada di luar jendela mempertahankan posisinya terhadap tengah garis |
| Dimensi [radius](../dim-radius/), [diameter](../dim-diameter/), dan [sudut](../dim-angular/) | Memindahkan setiap titik definisi dan teks yang berada di dalam, lalu mengukur ulang |
| [Leaders](../leader/) | Memindahkan ujung panah di dalam. Teks dan garis landasannya berpindah bersama jika salah satunya di dalam |

## Meregangkan arsiran bersama bentuknya

Pilih arsiran bersama objek yang membentuk batasnya, dan tepi-tepinya akan mengikuti:

- Tepi yang terletak pada objek yang diregangkan mengikuti objek tersebut. Dua tepi seperti itu bertemu di tempat objeknya sekarang berpotongan.
- Tepi yang objeknya tetap di tempat tidak dibengkokkan: sudutnya bergerak menyusuri objek itu, sehingga sisi pada lingkaran tetap berada pada lingkaran.
- Tepi yang tidak terletak pada objek yang diregangkan berpindah menurut sudutnya sendiri.

Pola hanya berpindah jika seluruh batas berada di dalam jendela.

Objek pada layer yang dibekukan atau dikunci tidak dapat dipilih, sehingga tidak diubah.

## Arah dan jarak

Pada langkah tujuan, arah terkunci ke langkah pelacakan sudut yang diatur dengan **ANGL**, seperti pada [Move](../move/). Saat terkunci, ketik jarak lalu tekan **Enter** untuk meregangkan tepat sejauh itu.

## Referensi keyboard

| Tombol | Aksi |
|-----|--------|
| `Enter` / `Space` | Konfirmasi seleksi |
| `0`–`9`, `.`, `-` | Ketik koordinat X, atau jarak saat arah terkunci |
| `,` | Kunci X dan pindah ke entri Y |
| `Backspace` | Hapus karakter terakhir yang diketik |
| `Enter` | Konfirmasi koordinat atau jarak yang diketik |
| `Escape` | Batal |

Objek tetap dipilih setelah diregangkan. [Undo](../undo/) membatalkan seluruh peregangan.

---

*Terkait: [Move](../move/) untuk memindahkan objek utuh, [Scale](../scale/) untuk mengubah ukurannya, dan [Extend](../extend/) untuk memanjangkan garis sampai ke batas.*
