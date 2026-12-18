---
title: KulmanLab CAD — Referensi Perintah
description: Referensi perintah KulmanLab CAD — panduan lengkap untuk setiap perintah menggambar, mengedit, anotasi, layer, pengukuran, dan file di KulmanLab CAD.
keywords: [KulmanLab, KulmanLab CAD, perintah CAD, CAD browser gratis, editor DXF online, perintah menggambar, kulmanlab]
group: overview
order: 1
---

# KulmanLab CAD — Referensi Perintah

Selamat datang di referensi perintah **KulmanLab CAD**. [KulmanLab CAD](https://kulmanlab.com) adalah alat CAD berbasis browser gratis untuk menggambar, mengedit, dan mengekspor file DXF — tanpa instalasi. Gunakan sidebar untuk menjelajahi semua perintah yang dikelompokkan berdasarkan panel.

## Bentuk

| Perintah | Fungsi |
|---------|-------------|
| [Line](./commands/line/) | Menggambar garis lurus antara dua titik |
| [Polyline](./commands/polyline/) | Menggambar jalur terbuka multi-segmen |
| [Rectangle](./commands/rectangle/) | Menggambar persegi panjang sejajar sumbu |
| [Polygon](./commands/polygon/) | Gambar poligon beraturan dari pusat atau sisi |
| [Circle](./commands/circle/) | Menggambar lingkaran dari pusat dan radius atau diameter, atau melalui dua atau tiga titik |
| [Arc](./commands/arc/) | Menggambar busur melalui tiga titik, atau dari awal, pusat, akhir, sudut, panjang, arah, atau radiusnya |
| [Ellipse](./commands/ellipse/) | Menggambar elips berdasarkan pusat dan dua sumbu |
| [Hatch](./commands/hatch/) | Mengisi wilayah yang mengelilingi titik yang diklik dengan pola |
| [Spline CV](./commands/spline-cv/) | Menggambar spline dengan menempatkan control vertex |
| [Spline Fit](./commands/spline-fit/) | Menggambar spline yang melewati titik-titik yang diklik |
| [Point](./commands/point/) | Letakkan titik pada posisi yang diklik atau diketik |
| [Point Divide](./commands/point-divide/) | Letakkan titik yang membagi objek menjadi panjang yang sama |
| [Point Interval](./commands/point-interval/) | Letakkan titik berjarak tetap di sepanjang objek |

## Edit

| Perintah | Fungsi |
|---------|-------------|
| [Move](./commands/move/) | Memindahkan entitas yang dipilih ke posisi baru |
| [Copy](./commands/copy/) | Menyalin entitas yang dipilih ke posisi baru |
| [Rotate](./commands/rotate/) | Memutar entitas yang dipilih di sekitar titik dasar |
| [Mirror](./commands/mirror/) | Mencerminkan entitas yang dipilih melintasi garis |
| [Scale](./commands/scale/) | Mengubah skala entitas yang dipilih di sekitar titik dasar |
| [Align](./commands/align/) | Menerjemahkan, memutar, dan menskala opsional entitas menggunakan pasangan titik |
| [Stretch](./commands/stretch/) | Memindahkan titik di dalam jendela seleksi dan membiarkan sisanya di tempat |
| [Delete](./commands/delete/) | Menghapus entitas yang dipilih dari gambar |
| [Trim](./commands/trim/) | Memotong garis, busur, lingkaran, elips, polyline, atau spline pada perpotongannya |
| [Extend](./commands/extend/) | Memperpanjang garis, busur, elips, atau polyline terbuka ke batas terdekat |
| [Offset](./commands/offset/) | Membuat salinan paralel dari entitas pada jarak tertentu |
| [Fillet](./commands/fillet/) | Membulatkan sudut antara dua garis, busur, lingkaran, atau segmen polyline dengan busur tangen |
| [Chamfer](./commands/chamfer/) | Memotong sudut diagonal lurus antara dua garis atau polyline |
| [Explode](./commands/explode/) | Pecah polyline menjadi garis dan busur, atau blok menjadi apa yang digambarnya |
| [Clipboard Copy](./commands/clipboard-copy/) | Salin pilihan ke papan klip sistem |
| [Clipboard Paste](./commands/clipboard-paste/) | Tempel entitas dari papan klip sistem |
| [Undo](./commands/undo/) | Membatalkan aksi terakhir |
| [Redo](./commands/redo/) | Mengulangi aksi yang dibatalkan |
| [Array Grid](./commands/array-grid/) | Mengulang entitas dalam kisi persegi panjang berisi baris dan kolom |
| [Array Polar](./commands/array-polar/) | Ulangi objek mengelilingi titik pusat |

## Anotasi

| Perintah | Fungsi |
|---------|-------------|
| [Text](./commands/text/) | Menempatkan label teks pada kanvas |
| [Leader](./commands/leader/) | Menggambar anotasi multileader dengan kepala panah dan teks |
| [LeaderAdd](./commands/leader-add/) | Menambahkan lengan tambahan ke multileader yang ada |
| [LeaderRemove](./commands/leader-remove/) | Menghapus lengan dari multileader yang ada |
| [Dimension Linear](./commands/dim-linear/) | Menambahkan dimensi horizontal atau vertikal |
| [Dimension Aligned](./commands/dim-aligned/) | Menambahkan dimensi yang sejajar dengan dua titik |
| [Dimension Continue](./commands/dim-continue/) | Merantai dimensi baru dari dimensi terakhir |
| [Dimension Radius](./commands/dim-radius/) | Menambahkan dimensi radius ke lingkaran atau busur |
| [Dimension Diameter](./commands/dim-diameter/) | Menambahkan dimensi diameter ke lingkaran atau busur |
| [Dimension Angular](./commands/dim-angular/) | Menambahkan dimensi sudut ke dua garis, busur, atau lingkaran |

## Layer

| Perintah | Fungsi |
|---------|-------------|
| [LayerManager](./commands/layer-manager/) | Tambah layer dan edit status beku, kunci, plot, warna, ketebalan, dan tipe garis untuk masing-masing |
| [LayerMakeCurrent](./commands/layer-make-current/) | Mengatur layer saat ini agar sesuai dengan layer entitas yang diklik |
| [LayerMatch](./commands/layer-match/) | Menetapkan ulang entitas yang dipilih agar sesuai dengan layer entitas sumber |
| [LayerIsolate](./commands/layer-isolate/) | Membekukan semua layer kecuali layer entitas yang dipilih |
| [LayerUnfreezeAll](./commands/layer-unfreeze-all/) | Mencairkan semua layer dalam satu langkah |
| [Isolate](./commands/isolate/) | Menyembunyikan semuanya kecuali objek yang Anda pilih |
| [Hide](./commands/hide/) | Menyembunyikan objek yang Anda pilih |
| [Unisolate](./commands/unisolate/) | Menampilkan lagi semua yang disembunyikan Isolate dan Hide |

## Layout

| Perintah | Fungsi |
|---------|-------------|
| [ViewportRectangle](./commands/viewport-rectangle/) | Membuat viewport di layout kertas dengan memilih dua sudut |
| [ViewportCopy](./commands/viewport-copy/) | Menduplikasi viewport ke posisi baru |
| [PageManager](./commands/page-manager/) | Mengedit ukuran kertas dan skala untuk sebuah layout |

## Blok

| Perintah | Fungsi |
|---------|-------------|
| [Block Create](./commands/block-create/) | Buat blok dari objek |
| [Block Insert](./commands/block-insert/) | Tempatkan blok yang dipilih dari pratinjau blok gambar |

## Navigasi

| Perintah | Fungsi |
|---------|-------------|
| [Pan](./commands/pan/) | Klik dan seret untuk memindahkan viewport |
| [Zoom In](./commands/zoom-in/) | Memperbesar tampilan viewport |
| [Zoom Out](./commands/zoom-out/) | Memperkecil tampilan viewport |
| [Fit](./commands/fit/) | Menampilkan semua entitas dalam viewport |
| [Object Snap Settings](./commands/object-snap-settings/) | Pengaturan gambar: snap objek, pelacakan, grid, dan input dalam satu jendela |
| [Options](./commands/options/) | Tema, warna aksen, cahaya saat diarahkan, bahasa, dan satuan DXF |
| [Help](./commands/help/) | Alamat kontak dan detail teknis yang dibutuhkan laporan bug |

## Ukur

| Perintah | Fungsi |
|---------|-------------|
| [Measure](./commands/measure/) | Baca jarak, panjang, sudut, dan luas di sekitar kursor |
| [Distance](./commands/distance/) | Mengukur jarak antara dua titik |
| [Angle](./commands/angle/) | Mengukur sudut antara tiga titik |
| [Area](./commands/area/) | Mengukur luas dan keliling poligon |

## Gaya

| Perintah | Fungsi |
|---------|-------------|
| [Match Properties](./commands/match-properties/) | Menyalin warna, layer, dan properti lain dari satu entitas ke entitas lainnya |
| [Font Manager](./commands/font-manager/) | Jelajahi, pilih, dan unggah font TTF khusus |
| [FontAdd](./commands/font-add/) | Unggah font TTF kustom langsung dari terminal |
| [Hatch Manager](./commands/hatch-manager/) | Jelajahi pustaka pola hatch dan unggah file .pat |
| [HatchAdd](./commands/hatch-add/) | Unggah file pola .pat dari terminal |
| [GayaTeks](./commands/text-style/) | Buat dan kelola gaya teks bernama untuk teks baru |
| [GayaPetunjuk](./commands/leader-style/) | Buat dan kelola gaya multileader bernama |
| [GayaDimensi](./commands/dimension-style/) | Membuat dan mengelola gaya bernama untuk dimensi baru |

## File

| Perintah | Fungsi |
|---------|-------------|
| [Import](./commands/import/) | Membuka file gambar DXF atau JSON, dari komputer Anda atau Google Drive |
| [New File](./commands/new-file/) | Memulai gambar kosong yang baru |
| [File Manager](./commands/file-manager/) | Menjelajahi, mengganti nama, atau menghapus gambar yang tersimpan di browser Anda |
| [Print Manager](./commands/print-manager/) | Mengekspor area gambar sebagai gambar atau PDF |
| [Share](./commands/share/) | Membuat tautan yang membuka salinan gambar, lewat Google Drive |
| [Export Manager](./commands/export-manager/) | Menyimpan gambar sebagai DXF atau JSON, ke komputer Anda atau Google Drive |
| [WipeStorage](./commands/wipestorage/) | Menghapus semua gambar dari penyimpanan browser |

## Pemulihan

Jika aplikasi mengalami crash setiap kali dijalankan (misalnya, setelah bekerja dengan koordinat yang sangat besar), Anda dapat menghapus semua data yang tersimpan secara lokal dengan menambahkan `?resetKulmanLocalStorage` ke URL:

```
https://kulmanlab.com/?resetKulmanLocalStorage
```

Ini menghapus semua data dari database lokal browser dan membuka gambar contoh yang dipakai aplikasi saat pertama kali dijalankan. Parameter `?resetKulmanLocalStorage` akan menghapus dirinya sendiri dari URL secara otomatis. Gunakan ini sebagai upaya terakhir ketika [WipeStorage](./commands/wipestorage/) tidak dapat dijangkau karena aplikasi tidak dapat dimuat sama sekali.

## Cara kerja perintah

Setiap perintah mengikuti pola yang sama:

1. **Aktifkan** — klik tombol toolbar atau ketik nama perintah di terminal di bagian bawah layar.
2. **Ikuti prompt** — terminal menampilkan input apa yang diharapkan selanjutnya.
3. **Selesai atau batal** — sebagian besar perintah selesai secara otomatis setelah input terakhir. Tekan **Escape** kapan saja untuk membatalkan.

Perintah yang diketik juga menerima alias pendek standar, seperti `L` untuk Line, `C` untuk Circle, `TR` untuk Trim, dan `X` untuk Explode.

## Memilih objek

Beberapa perintah edit (Move, Copy, Rotate, Mirror, Scale, Delete) memiliki perilaku seleksi yang sama:

- **Klik** entitas untuk memilih atau membatalkan pilihan.
- **Kotak ke kanan** (klik titik kosong, gerakkan dari kiri ke kanan, lalu klik lagi) untuk seleksi ketat — hanya entitas yang sepenuhnya berada di dalam kotak yang dipilih.
- **Kotak ke kiri** (kanan ke kiri) untuk seleksi persilangan — entitas mana pun yang berpotongan dengan kotak dipilih.
- Tekan **Enter** atau **Space** untuk mengonfirmasi seleksi dan melanjutkan ke langkah berikutnya.

Saat tidak ada perintah yang berjalan, Anda juga bisa memilih dengan **laso**: tekan di titik kosong lalu seret mengelilingi yang Anda inginkan. Digambar searah jarum jam, ia hanya mengambil yang sepenuhnya di dalam; berlawanan arah jarum jam, ia juga mengambil yang disentuhnya. Secara bawaan fitur ini mati: nyalakan dengan tombol **Lasso** di bilah kontrol.
