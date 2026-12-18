---
title: Export Manager — Simpan Gambar sebagai DXF atau JSON ke Komputer atau Google Drive
description: "Simpan gambar saat ini sebagai DXF atau JSON, ke komputer Anda atau Google Drive Anda sendiri, centang jenis entitas dan gaya yang disertakan. Keduanya membawa geometri, teks, dimensi, leader, arsiran, solid, dan referensi blok, beserta layer dan jenis garis."
keywords: [ekspor DXF, simpan DXF ke Google Drive, ekspor ke Google Drive, ekspor file CAD, unduh DXF browser, simpan DXF online, ekspor JSON CAD, ekspor KulmanLab, unduh file CAD, ekspor DXF, simpan gambar ke file, unduh DXF]
group: file
order: 6
---

# Export Manager

Perintah `ManajerEkspor` menyimpan gambar saat ini sebagai **DXF** untuk kompatibilitas dengan perkakas CAD lain atau sebagai **JSON** untuk simpanan berfidelitas penuh di dalam KulmanLab CAD. Hasilnya masuk ke komputer Anda sebagai unduhan, atau ke folder KulmanLab di [Google Drive](#menyimpan-ke-google-drive) Anda sendiri. Satu daftar centang menentukan apa yang masuk ke berkas.

## Cara mengekspor

1. Klik tombol toolbar **Export** (ikon unduh) di panel file, atau ketik `ManajerEkspor` di terminal.
2. Jendela **Manajer Ekspor** terbuka. Di kiri ada kartu **Format** dan **Simpan ke**; di kanan, di bawah **Pilih apa yang disertakan**, ada daftar tipe entitas gambar dan daftar gayanya, tiap baris dengan kotak centang dan jumlah. Satu baris di atasnya berbunyi, misalnya, *12 dari 12 objek*.
3. Pilih **DXF** atau **JSON** di bawah **Format**, dan periksa daftar **Satuan** di sebelahnya.
4. Di bawah **Simpan ke**, pilih **Komputer ini** atau **Google Drive**.
5. Hilangkan centang pada yang ingin Anda tinggalkan. Semuanya tercentang di awal.
6. Klik **Ekspor**. Jendela tertutup setelah berkas diunduh atau disimpan ke Drive.

Tekan `Escape`, klik **Batal** atau ✕, atau klik di luar jendela untuk menutupnya tanpa mengekspor. Jendela selalu berukuran sama, apa pun format atau tujuan yang Anda pilih. **Format** dan **Simpan ke** diingat untuk lain kali; pengunjung baru memulai dengan JSON dan Google Drive.

## Memilih apa yang diekspor

Daftar **Objek** punya satu baris untuk tiap tipe yang benar-benar ada dalam gambar, di antara:

Garis · Lingkaran · Busur · Elips · Polyline · Spline · Titik · Teks · DimensiRadius · DimensiDiameter · DimensiSudut · DimensiLinear · Penunjuk · Arsir · Solid 2D · Referensi Blok

Daftar **Gaya** punya tiga baris: gaya teks, gaya leader, dan gaya dimensi. Menghilangkan centang salah satunya hanya menyisakan gaya bawaannya, seperti `Standard`, di dalam berkas.

- **Satu pilihan berlaku untuk kedua format.** Yang centangnya Anda hilangkan ditinggalkan, baik formatnya **JSON** maupun **DXF**.
- **Kotak centang di judul daftar** mencentang atau menghilangkan centang seluruh daftar.
- **Jumlahnya adalah cuplikan.** Diambil saat popup terbuka. Tutup dan buka lagi untuk menyegarkan.
- **Daftar Entity mencakup ruang model.** Daftar ini hanya menghitung dan menyaring entitas ruang model. Apa pun yang digambar di layout, atau di dalam definisi blok, masuk ke file apa pun yang dicentang.
- **Tidak ada yang dihapus.** Menghilangkan centang hanya membentuk berkas hasil ekspor; gambarnya sendiri tidak tersentuh.

**DimensiLinear** mencakup dimensi linear, sejajar, dan berlanjut: satu tipe entitas yang dibuat oleh tiga perintah berbeda. Dimensi radius, diameter, dan sudut masing-masing punya barisnya sendiri.

Untuk berkas potong, hilangkan centang Teks, baris-baris dimensi, Penunjuk, dan Arsir lalu mengekspor sebagai **DXF**, sehingga di ruang model hanya geometri potong yang tersisa — lihat [menyiapkan DXF untuk pemotongan laser](/id/blog/prepare-dxf-for-laser-cutting/).

## Memilih format

Sakelar **Format** di bagian atas kolom kiri menentukan jenis berkas untuk satu tombol **Ekspor**.

| Format | Ekstensi | Terbaik untuk | Batasan |
|--------|----------|---------------|---------|
| **JSON** *(native)* | `.json` | Menyimpan pekerjaan untuk dibuka kembali di KulmanLab CAD | Tidak kompatibel dengan alat CAD lain |
| **DXF** | `.dxf` | Berbagi dengan FreeCAD, LibreCAD, dll. | Seberapa banyak yang bertahan tergantung aplikasi penerima |

**Kapan menggunakan JSON:** kapan pun Anda ingin menyimpan salinan lengkap dari pekerjaan Anda. JSON adalah format native KulmanLab dan menyimpan setiap entitas secara persis — termasuk dimensi, leader, hatch, dan semua data layer.

**Kapan menggunakan DXF:** ketika Anda perlu menyerahkan gambar kepada seseorang yang menggunakan aplikasi CAD lain. File yang diekspor menggunakan format DXF AC1032 dan dapat dibuka di sebagian besar alat yang kompatibel dengan DXF.

## Menyimpan ke Google Drive

Di bawah **Simpan ke**, pilih **Google Drive** untuk menaruh berkas di Drive Anda sendiri alih-alih mengunduhnya. Catatan di bawah pilihan itu menyebutkan ke mana berkas pergi.

- **Folder KulmanLab.** Berkas masuk ke folder bernama KulmanLab di Drive Anda. KulmanLab hanya meminta Google akses ke berkas yang ia simpan sendiri (izin `drive.file`), sehingga tidak dapat menjangkau apa pun lainnya di Drive Anda.
- **Menyimpan lagi memperbarui berkas.** Mengekspor gambar yang sama dalam format yang sama lagi menimpa berkas Drive-nya, bukan menambah salinan. DXF dan JSON dari satu gambar adalah dua berkas terpisah.
- **Masuk akun.** Pertama kali, Google membuka jendela masuk yang meminta akses itu. Setelah itu KulmanLab memakai kembali akses tersebut selama masih berlaku, sehingga Anda lebih jarang ditanya. Anda dapat mencabut aksesnya kapan saja di izin akun Google Anda.
- **Setelah selesai.** Terminal melaporkan *Disimpan ke Google Drive* beserta nama berkasnya.

Jika penyimpanan gagal, sebuah pesan muncul di samping **Ekspor** dan jendela tetap terbuka agar Anda bisa mencoba lagi:

| Pesan | Yang perlu dilakukan |
|---|---|
| Akses ke Google Drive tidak diizinkan | Anda menutup atau menolak jendela Google. Ekspor lagi dan izinkan akses. |
| Jendela masuk Google diblokir | Izinkan pop-up untuk situs ini, lalu coba lagi. |
| Tidak dapat menyimpan ke Google Drive | Periksa koneksi Anda dan coba lagi. |

Pilih **Komputer ini** sebagai gantinya dan browser mengunduh berkas, biasanya ke folder Unduhan, dan setiap ekspor membuat berkas baru.

:::note Tidak tersedia di mana-mana
Google tidak dapat dijangkau dari beberapa negara. Di sana kartu **Simpan ke** disembunyikan dan Export Manager hanya mengunduh.
:::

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

## Satuan

Daftar **Satuan** di bawah **Format** menentukan satuan yang dinyatakan DXF: milimeter (bawaan), sentimeter, meter, inci, kaki, atau tanpa satuan. Angkanya ditulis persis seperti digambar; hanya satuan yang dinyatakan yang berubah, dan itulah yang dibaca pemotong laser atau perkakas CAD lain untuk menentukan ukuran benda. Daftar ini ditampilkan juga untuk JSON, tetapi hanya DXF yang ditulis dalam satuan.

Daftar ini dimulai dari baris **Satuan** di [Opsi](../options/) setiap kali Export Manager dibuka; satuan yang dipilih di sini hanya untuk ekspor itu, dan ekspor berikutnya mulai lagi dari Opsi.

## Nama file yang diekspor

Berkas dinamai sesuai file gambar saat ini (misalnya `myplan.json`), dengan ekstensi yang disesuaikan dengan format yang dipilih, baik diunduh maupun disimpan ke Drive. Gambar yang belum pernah dinamai diekspor sebagai `drawing.dxf` atau `drawing.json`.

## Perbedaan antara Export Manager dan Print Manager

| Fitur | Export Manager | Print Manager |
|-------|-----------------|-----------------|
| Output | File sumber vektor (.dxf / .json) | Gambar raster (.png / .jpeg / .webp / .pdf) |
| Dapat diedit di alat lain | Ya (DXF) | Tidak |
| Mempertahankan layers & linetypes | Ya | Tidak (dirender datar) |
| Menangkap dimensi & leader | Ya | Ya |

Gunakan **Export Manager** ketika Anda memerlukan file yang dapat diedit. Gunakan [Print Manager](../print-manager/) ketika Anda memerlukan snapshot visual.

## Perintah terkait

- [Import](../import/) — buka file DXF atau JSON, dari komputer Anda atau Google Drive
- [Share](../share/) — buat tautan yang membuka salinan gambar
- [Print Manager](../print-manager/) — ekspor kanvas sebagai gambar PNG, JPEG, WebP, atau PDF
- [File Manager](../file-manager/) — jelajahi gambar yang disimpan dalam penyimpanan browser
