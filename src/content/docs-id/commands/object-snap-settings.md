---
title: "Perintah ObjectSnapSettings — Pengaturan gambar dalam satu jendela"
description: "Perintah ObjectSnapSettings membuka jendela Pengaturan gambar — snap objek, pelacakan sudut, pelacakan snap objek, grid, input ketikan, laso, dan tampilan — masing-masing dijelaskan di samping daftar dengan gambar kecil."
keywords: ["pengaturan snap objek CAD", "snap tangen CAD", "snap tegak lurus CAD", "pengaturan gambar", "object snap", "kulmanlab"]
group: interface
order: 9
---


# Object Snap Settings

Perintah `PengaturanSnap` membuka jendela **Pengaturan gambar** yang memuat pengaturan menggambar dari bilah kontrol. Setiap pengaturan dijelaskan di samping daftar, dengan gambar kecil yang digambar seperti kanvas menggambarnya. Buka dengan tombol roda gigi di bilah kontrol, atau ketik `PengaturanSnap`. Mengubah pengaturan di sini sama dengan menekan tombolnya di bilah, dan langsung terlihat; **OK** menyimpan perubahan, sedangkan **Batal** atau menutup jendela mengembalikan keadaan sebelumnya.

## Pengaturan

Jendela ini punya empat grup. Di bawah **Snap objek**, setiap snap menjorok di bawah sakelar **OSNAP** dan memudar saat sakelar itu mati, tetapi tetap mempertahankan centangnya sehingga kembali seperti semula.

### Snap objek

| Pengaturan | Fungsinya |
|---|---|
| `OSNAP` | Menyalakan atau mematikan sekaligus semua snap ke gambar: titik, perpotongan, garis singgung, tegak lurus, sejajar, perpanjangan, dan titik terdekat. Masing-masing menyimpan pengaturannya sendiri. Snap ke grid, pelacakan snap objek, dan pelacakan sudut tidak terpengaruh. Juga dialihkan dengan **F3**. Aktif secara default. |
| `INT` | Kursor menempel di tempat dua garis, busur, lingkaran, atau bentuk lain berpotongan. Saat kursor ditahan pada suatu sudut, kursor juga menempel di tempat arah itu memotong sesuatu yang digambar. Aktif secara default. |
| `TANG` | Saat garis digambar dari sebuah titik, bawa kursor ke dekat tempat garis itu tepat menyentuh lingkaran, busur, elips, atau spline, dan kursor akan snap di sana. Berlaku di Garis, Polilin, dan perintah lain, serta saat menyeret ujung garis atau polilin. Mati secara default. |
| `PERP` | Saat garis digambar dari sebuah titik, dekatkan kursor ke garis, busur, lingkaran, elips, spline, atau polilin, dan kursor akan menempel di tempat garis baru bertemu dengannya secara tegak lurus, ditandai dengan siku-siku hijau. Berfungsi di Garis, Polilin, dan perintah lain, saat menyeret ujung garis atau polilin, dan melalui viewport tata letak. Mati secara default. |
| `PAR` | Saat garis digambar dari sebuah titik, diamkan kursor sejenak di atas garis lurus untuk menandainya dengan plus. Lalu, ketika garis baru sejajar dengannya, kursor ditahan pada sinar putus-putus yang berlabel sudutnya, dan panjang yang diketik menempatkan titik sejauh itu. Tanda bertahan sampai perintah selesai. Berfungsi dengan pelacakan sudut mati. Mati secara default. |
| `EXT` | Garis lurus, atau segmen lurus polilin, yang berakhir di titik asal perintah menggambar atau di titik yang disematkan, berlanjut melewati ujung itu. Saat bergerak keluar menyusurinya, kursor ditahan pada perpanjangan bertitik yang berlabel sudutnya, dan snap di tempat perpanjangan itu bertemu dengan yang digambar, di tempat dua perpanjangan bertemu, dan di tempat sinar kunci sudut memotong salah satunya. Panjang yang diketik saat berada di atasnya menempatkan titik sejauh itu melewati ujung garis. Mati secara default. |
| `NEAR` | Saat tidak ada titik snap lain di dekatnya, kursor jatuh di titik terdekat dari apa pun di bawahnya: garis, busur, lingkaran, elips, spline, atau polilin, atau garis-garis blok, dimensi, atau leader. Berlaku di semua perintah dan saat menyeret grip. Mati secara default. |

Polilin tertutup juga snap di tengah area yang dilingkupinya, dengan busurnya diperhitungkan sehingga bentuk membulat mendapat titik pusat yang sebenarnya.

Snap-snap ini bersaing berdasarkan jarak: yang paling dekat dengan kursor menang. Titik tegak lurus di bawah kursor menang atas kunci sejajar, kecuali panjang sedang diketik sepanjang sinar.

### Pelacakan

| Pengaturan | Fungsinya |
|---|---|
| `ANGL` | Saat kursor mendekati salah satu sudut ini dari titik terakhir, kursor terkunci ke arah itu, ditunjukkan dengan sinar putus-putus. Selama terkunci, ketik panjang lalu tekan Enter untuk menaruh titik sejauh itu. Bila beberapa sinar terjangkau — langkah sudut, garis yang ditandai, perpanjangan — yang terdekat dengan kursor menang. |
| `OTRACK` | **Pelacakan snap objek.** Diamkan kursor sejenak di atas titik snap untuk menyematkannya, ditandai dengan plus hijau. Titik yang disematkan memancarkan garis panduan horizontal dan vertikal, dan kursor snap ke garis itu dan ke titik silangnya. Titik yang terakhir disematkan juga bisa menjadi titik awal: saat kursor terkunci pada sudut darinya, ketik panjang lalu tekan Enter untuk menaruh titik sejauh itu darinya. |

### Grid

| Pengaturan | Fungsinya |
|---|---|
| `GRID` | Menampilkan grid latar. Jaraknya berubah saat zoom. Mematikannya tidak menghentikan snap ke grid. |
| `SNAP` | Kursor melompat ke titik grid terdekat, yang ditandai dengan plus berwarna aksen, sehingga titik yang Anda pilih jatuh di koordinat bulat. Snap ke objek di dekat kursor tetap didahulukan. Jarak grid mengikuti zoom. |

### Input dan tampilan

| Pengaturan | Fungsinya |
|---|---|
| `REL` | Titik X,Y yang diketik diukur dari titik terakhir yang dipilih, seolah diawali @. Backspace menghapus @ untuk titik di koordinat gambar itu sendiri. Saat mati, ketik @ sendiri untuk offset. |
| `LASSO` | Tekan dan seret di area kosong untuk menggambar laso bebas di sekitar yang Anda inginkan, alih-alih persegi panjang. Yang tercakup laso akan terpilih. |
| `LWT` | Menggambar garis dengan ketebalannya, sehingga garis yang lebih berat tampak lebih tebal. Saat mati, setiap garis digambar tipis, yang bisa membuat gambar padat lebih mudah dibaca. |

**ANGL** punya barisnya sendiri untuk langkah sudut: pilih 10°, 20°, 30°, 45°, atau 90°, atau pilih **Kustom** dan ketik sudut apa pun dari 1° sampai 180°.

## Di bilah kontrol

`LWT`, `GRID`, `SNAP`, `ANGL`, `REL`, `LASSO`, dan `OTRACK` adalah tombol di bilah, digambar sebagai tanda, bukan kata: abu-abu saat mati, berwarna aksen saat aktif. Arahkan kursor ke salah satunya untuk melihat namanya, dan untuk `ANGL` sudut yang dipakai. Label di jendela ini menamai tombol yang sama. Di layout dengan viewport terpilih, kunci dan skala viewport muncul paling depan di bilah. Snap objek berada di daftar di balik tombol dengan persegi dan grip kecil di sudutnya, sebelum tombol isolasi objek dan roda gigi; tombol itu menyala saat snap objek aktif. Setiap baris daftar menampilkan tanda yang dipakai kanvas untuknya, namanya, dan sebuah centang. Pembatas memisahkan **Snap objek**, dan baris di bawahnya memudar saat snap objek mati. Baris yang hanya tidak dicentang tidak memudar; hanya baris yang sakelar di atasnya mati yang memudar. Tekan **F3** kapan saja, bahkan di tengah perintah atau saat mengetik, untuk menyalakan dan mematikan snap objek.

Pengaturan bawaan: snap objek, perpotongan, tampilan grid, pelacakan snap objek, dan ketebalan garis aktif; pelacakan sudut dimulai pada 45°. Snap ke grid, tangen, tegak lurus, sejajar, perpanjangan, terdekat, input relatif, dan laso mati. **Kembalikan ke bawaan** mengembalikan setiap pengaturan ke keadaan awalnya.

---

*Terkait: [Pelacakan snap objek](../../interface/vector-pins/), [Pelacakan jarak](../../interface/distance-tracking/), [Grid & Snap](../../interface/grid-snap/), [Entri koordinat](../../interface/coordinate-entry/)*
