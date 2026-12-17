---
title: Export Manager — Unduh Gambar sebagai DXF atau JSON
description: "Unduh gambar saat ini sebagai DXF atau JSON, centang jenis entitas dan gaya yang disertakan. Keduanya membawa geometri, teks, dimensi, leader, arsiran, solid, dan referensi blok, beserta layer dan jenis garis."
keywords: [ekspor DXF, ekspor file CAD, unduh DXF browser, simpan DXF online, ekspor JSON CAD, ekspor KulmanLab, unduh file CAD, ekspor DXF, simpan gambar ke file, unduh DXF]
group: file
order: 6
---

# Export Manager

Perintah `ManajerEkspor` mengunduh gambar saat ini ke sistem berkas Anda, sebagai **DXF** untuk kompatibilitas dengan perkakas CAD lain atau sebagai **JSON** untuk simpanan berfidelitas penuh di dalam KulmanLab CAD. Satu daftar centang menentukan apa yang masuk ke berkas.

## Cara mengekspor

1. Klik tombol toolbar **Export** (ikon unduh) di panel file, atau ketik `ManajerEkspor` di terminal.
2. Popup **Manajer Ekspor** terbuka dengan daftar tipe entitas gambar dan daftar gayanya, tiap baris dengan kotak centang dan jumlah.
3. Hilangkan centang pada yang ingin Anda tinggalkan. Semuanya tercentang di awal.
4. Klik **Ekspor JSON** atau **Ekspor DXF**. Berkas terunduh ke folder unduhan bawaan dan popup tertutup.

Tekan `Escape` untuk menutup popup tanpa mengekspor.

## Memilih apa yang diekspor

Daftar **Objek** punya satu baris untuk tiap tipe yang benar-benar ada dalam gambar, di antara:

Garis · Lingkaran · Busur · Elips · Polyline · Spline · Titik · Teks · DimensiRadius · DimensiDiameter · DimensiSudut · DimensiLinear · Penunjuk · Arsir · Solid 2D · Referensi Blok

Daftar **Gaya** punya tiga baris: gaya teks, gaya leader, dan gaya dimensi. Menghilangkan centang salah satunya hanya menyisakan gaya bawaannya, seperti `Standard`, di dalam berkas.

- **Satu pilihan berlaku untuk kedua format.** Yang centangnya Anda hilangkan ditinggalkan, baik Anda mengklik **Ekspor JSON** maupun **Ekspor DXF**.
- **Kotak centang di judul daftar** mencentang atau menghilangkan centang seluruh daftar.
- **Jumlahnya adalah cuplikan.** Diambil saat popup terbuka. Tutup dan buka lagi untuk menyegarkan.
- **Daftar Entity mencakup ruang model.** Daftar ini hanya menghitung dan menyaring entitas ruang model. Apa pun yang digambar di layout, atau di dalam definisi blok, masuk ke file apa pun yang dicentang.
- **Tidak ada yang dihapus.** Menghilangkan centang hanya membentuk berkas hasil ekspor; gambarnya sendiri tidak tersentuh.

**DimensiLinear** mencakup dimensi linear, sejajar, dan berlanjut: satu tipe entitas yang dibuat oleh tiga perintah berbeda. Dimensi radius, diameter, dan sudut masing-masing punya barisnya sendiri.

Untuk berkas potong, hilangkan centang Teks, baris-baris dimensi, Penunjuk, dan Arsir lalu klik **Ekspor DXF**, sehingga di ruang model hanya geometri potong yang tersisa — lihat [menyiapkan DXF untuk pemotongan laser](/id/blog/prepare-dxf-for-laser-cutting/).

## Memilih format

| Format | Ekstensi | Terbaik untuk | Batasan |
|--------|----------|---------------|---------|
| **JSON** *(native)* | `.json` | Menyimpan pekerjaan untuk dibuka kembali di KulmanLab CAD | Tidak kompatibel dengan alat CAD lain |
| **DXF** | `.dxf` | Berbagi dengan FreeCAD, LibreCAD, dll. | Seberapa banyak yang bertahan tergantung aplikasi penerima |

**Kapan menggunakan JSON:** kapan pun Anda ingin menyimpan salinan lengkap dari pekerjaan Anda. JSON adalah format native KulmanLab dan menyimpan setiap entitas secara persis — termasuk dimensi, leader, hatch, dan semua data layer.

**Kapan menggunakan DXF:** ketika Anda perlu menyerahkan gambar kepada seseorang yang menggunakan aplikasi CAD lain. File yang diekspor menggunakan format DXF AC1032 dan dapat dibuka di sebagian besar alat yang kompatibel dengan DXF.

## Apa yang diekspor per format

### Ekspor JSON

Setiap jenis entitas disertakan:

- Lines, Circles, Arcs, Ellipses, Polylines, Splines, Points
- Text
- Dimensi (linear, aligned, continued, radius, diameter, sudut)
- Leaders (multileaders)
- Hatches, termasuk pola, skala, sudut, dan titik asalnya
- Layers dan Linetypes
- Layout beserta viewport-nya, serta gaya teks, penunjuk, dan dimensi
- Solid dan referensi blok, beserta blok yang digambarnya

### Ekspor DXF

Setiap jenis entitas disertakan:

- Lines, Circles, Arcs, Ellipses, Polylines (diekspor sebagai `LWPOLYLINE`), Splines, Points
- Text
- Dimensi (linear, aligned, continued, radius, diameter, sudut)
- Leaders (multileaders)
- Hatches, termasuk pola, skala, sudut, dan titik asalnya
- Layers dan Linetypes
- Layout, dengan nama, ukuran kertas, dan urutan tabnya, semua yang digambar di masing-masing, serta viewport-nya beserta skala dan kuncinya — sehingga layout kembali utuh saat file dibuka lagi
- Solid sebagai `SOLID`, dan referensi blok sebagai `INSERT` dengan nilai atributnya; bloknya ditulis sebagai definisi blok

Berkas ditulis sebagai DXF AC1032, jadi gambar yang diekspor dari KulmanLab terbuka dengan anotasinya utuh di perkakas lain yang mendukung DXF, bukan tiba sebagai geometri telanjang.

Apa yang kemudian dilakukan tiap aplikasi penerima terhadapnya tetap berbeda-beda — dukungan DXF tidak sama antar perkakas, dan yang lebih lama bisa mengabaikan entitas yang dibaca yang lebih baru. Kalau sebuah gambar harus tampak identik di mana pun, [Print Manager](../print-manager/) justru menangkapnya sebagai PDF atau gambar.

## Satuan DXF

Daftar **Satuan DXF** di bawah daftar-daftar tersebut menentukan satuan yang dinyatakan berkas: Milimeter (bawaan), Sentimeter, Meter, Inci, Kaki, atau Tanpa satuan. Angkanya ditulis persis seperti digambar; hanya satuan yang dinyatakan yang berubah, dan itulah yang dibaca pemotong laser atau perkakas CAD lain untuk menentukan ukuran benda. Daftar ini dimulai dari baris **Satuan** di [Opsi](../options/) setiap kali Export Manager dibuka; satuan yang dipilih di sini hanya untuk ekspor itu, dan ekspor berikutnya mulai lagi dari Opsi.

## Nama file yang diekspor

File yang diunduh dinamai sesuai file gambar saat ini (misalnya `myplan.json`). Ekstensi berubah sesuai format yang dipilih. Gambar yang belum pernah dinamai diekspor sebagai `drawing.dxf` atau `drawing.json`.

## Perbedaan antara Export Manager dan Print Manager

| Fitur | Export Manager | Print Manager |
|-------|-----------------|-----------------|
| Output | File sumber vektor (.dxf / .json) | Gambar raster (.png / .jpeg / .webp / .pdf) |
| Dapat diedit di alat lain | Ya (DXF) | Tidak |
| Mempertahankan layers & linetypes | Ya | Tidak (dirender datar) |
| Menangkap dimensi & leader | Ya | Ya |

Gunakan **Export Manager** ketika Anda memerlukan file yang dapat diedit. Gunakan [Print Manager](../print-manager/) ketika Anda memerlukan snapshot visual.

## Perintah terkait

- [Import](../import/) — buka file DXF atau JSON
- [Print Manager](../print-manager/) — ekspor kanvas sebagai gambar PNG, JPEG, WebP, atau PDF
- [File Manager](../file-manager/) — jelajahi gambar yang disimpan dalam penyimpanan browser
