---
title: Import — Membuka File DXF atau JSON di KulmanLab CAD
description: "Gunakan perintah Import untuk membuka file DXF atau JSON KulmanLab di KulmanLab CAD. Mendukung garis, lingkaran, busur, elips, polyline, spline, titik, teks, dimensi, leader, arsiran, solid, dan referensi blok."
keywords: [impor file DXF, buka DXF di browser, impor file CAD online, buka file DXF, penampil DXF browser, impor JSON CAD, KulmanLab import, penampil DXF CAD gratis, muat gambar, DXF ke browser, kulmanlab]
group: file
order: 1
---

# Import

Perintah **Import** memuat gambar yang ada dari sistem file lokal Anda ke dalam KulmanLab CAD. Baik format **DXF** standar maupun format **JSON** milik KulmanLab didukung.

## Cara mengimpor file

1. Klik tombol toolbar **Import** (ikon folder) di panel File di bagian atas layar.
2. Pemilih file browser Anda terbuka. Navigasikan ke file gambar Anda dan pilih.
3. Gambar dimuat ke kanvas dan viewport menyesuaikan semua entitas secara otomatis. Untuk file besar, sebuah bilah bergerak di bawah toolbar sampai gambar muncul.

Sebagai alternatif, Anda dapat menyeret dan menjatuhkan file langsung ke kanvas.

## Format file yang didukung

| Format | Ekstensi | Kapan digunakan |
|--------|-----------|-------------|
| **DXF** | `.dxf` | Gambar dari FreeCAD, LibreCAD, atau alat CAD lainnya |
| **JSON** *(asli)* | `.json` | Gambar yang sebelumnya disimpan dari KulmanLab CAD — fidelitas penuh |

## Apa yang diimpor dari DXF

KulmanLab mengurai tipe entitas DXF berikut:

| Tipe entitas | Kode DXF | Catatan |
|-------------|----------|-------|
| Line | `LINE` | |
| Circle | `CIRCLE` | |
| Arc | `ARC` | |
| Ellipse | `ELLIPSE` | |
| Polyline | `LWPOLYLINE`, `POLYLINE` | Mesh poligon dan polyface dilewati |
| Spline | `SPLINE` | |
| Titik | `POINT` | |
| Text | `TEXT`, `MTEXT` | |
| Dimension | `DIMENSION` | |
| Multileader | `MULTILEADER` | |
| Leader | `LEADER` | Dibaca sebagai multileader tanpa teks sendiri; anotasi di sebelahnya dibaca sebagai teks |
| Hatch | `HATCH` | Nama, skala, dan sudut pola dibaca; nama yang tidak ada di pustaka pola Anda kembali ke ANSI31. Lihat [Hatch](../hatch/) |
| Block Reference | `INSERT` | Digambar seperti yang disimpan file: nilai atribut ditampilkan, entitas yang disembunyikan keadaan blok dinamis ditinggalkan |
| Solid | `SOLID` | Isian datar dengan tiga atau empat sudut, seperti ruas hitam pada skala batang |

Definisi layer, tabel tipe garis, serta gaya teks, penunjuk, dan dimensi juga diimpor dari file DXF jika ada.

Layout ikut diimpor, masing-masing dengan ukuran kertas, viewport, dan entitasnya sendiri, dan tabnya terbuka sesuai urutan di file. Apa pun yang digambar di layout — blok judul, bingkai, catatan — tetap di layout itu alih-alih masuk ke model space.

Entitas yang menggunakan tipe DXF yang tidak didukung dilewati — sisa gambar masih dimuat, dan terminal mencantumkan setiap tipe yang dilewati beserta jumlahnya.

## Penamaan file dan penyimpanan

File yang diimpor mempertahankan nama aslinya. Jika nama tersebut sudah digunakan oleh gambar tersimpan lainnya, akhiran bergaya Finder/Explorer ditambahkan secara otomatis (`myplan (2)`, `myplan (3)`, …) sehingga entri yang ada tidak pernah tertimpa. Anda dapat mengganti nama file nanti dari [File Manager](../file-manager/#mengganti-nama-file).

Gambar secara otomatis disimpan ke penyimpanan browser (IndexedDB) setelah diimpor, sehingga muncul di panel [File Manager](../file-manager/) dan bertahan setelah halaman dimuat ulang.

## Apa yang terjadi pada gambar saat ini

Mengimpor menggantikan kanvas saat ini. Tidak ada penggabungan atau penambahan. Gambar yang tadinya terbuka sudah tersimpan di penyimpanan browser dan bisa dibuka lagi dari [File Manager](../file-manager/).

## Saat startup

KulmanLab secara otomatis membuka kembali file yang terakhir diedit ketika halaman dimuat. Jika tidak ada file yang tersimpan, gambar contoh default dimuat.

## Pemecahan masalah

| Masalah | Kemungkinan penyebab | Perbaikan |
|---------|-------------|-----|
| Kanvas kosong setelah impor | File hanya berisi tipe entitas yang tidak dibaca | Entitas itu dilewati — terminal mencantumkan setiap tipe yang dilewati beserta jumlahnya, misalnya `Could not read 3DFACE: 12`. File yang sama sekali bukan gambar valid melaporkan `Could not read <file>: not a valid drawing file` |
| Tombol Import tidak melakukan apa-apa | Browser memblokir pemilih file | Klik tombol sekali lagi; beberapa browser memerlukan gerakan pengguna baru |
| Dimensi terlihat salah | DXF dari alat yang menulis geometri dimensi non-standar | Ekspor ulang dari aplikasi sumber menggunakan versi DXF terkini |

## Perintah terkait

- [Export Manager](../export-manager/) — unduh gambar saat ini sebagai DXF atau JSON
- [File Manager](../file-manager/) — jelajahi dan pulihkan gambar yang tersimpan di browser
- [New File](../new-file/) — mulai gambar kosong
