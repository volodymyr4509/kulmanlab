---
title: "Perintah ObjectSnapSettings — Tetapan lukisan dalam satu tetingkap"
description: "Perintah ObjectSnapSettings membuka tetingkap Tetapan lukisan — snap objek, penjejakan sudut, penjejakan snap objek, grid, input taipan, laso dan paparan — setiap satu diterangkan di sebelah senarai dengan lukisan kecil."
keywords: ["tetapan snap objek CAD", "snap tangen CAD", "snap serenjang CAD", "tetapan lukisan", "object snap", "kulmanlab"]
group: interface
order: 9
---


# Object Snap Settings

Perintah `TetapanSnap` membuka tetingkap **Tetapan lukisan** yang memuatkan tetapan lukisan bar kawalan. Setiap tetapan diterangkan di sebelah senarai, dengan lukisan kecil yang dilukis seperti kanvas melukisnya. Bukanya dengan butang gear di bar kawalan, atau taip `TetapanSnap`. Menukar tetapan di sini sama seperti menogol butangnya di bar. Perubahan kelihatan serta-merta; **OK** mengekalkannya, manakala **Batal** atau menutup tetingkap memulihkan keadaan asal.

## Tetapan

Tetingkap ini mempunyai empat kumpulan. Di bawah **Snap objek**, setiap snap berada berinden di bawah suis **OSNAP** dan pudar apabila suis itu mati, sambil mengekalkan tandanya supaya ia kembali seperti asal.

### Snap objek

| Tetapan | Fungsinya |
|---|---|
| `OSNAP` | Menghidupkan atau mematikan sekali gus semua snap ke lukisan: titik, persilangan, tangen, serenjang, selari, lanjutan dan titik terdekat. Setiap satu menyimpan tetapannya sendiri. Snap ke grid, penjejakan snap objek dan penjejakan sudut tidak terjejas. Ditogol juga dengan **F3**. Hidup secara lalai. |
| `INT` | Kursor melekap di tempat dua garisan, lengkok, bulatan atau bentuk lain bersilang. Semasa kursor ditahan pada satu sudut, ia juga melekap di tempat arah itu bersilang dengan sesuatu yang dilukis. Hidup secara lalai. |
| `TANG` | Semasa garis dilukis dari satu titik, bawa kursor dekat tempat garis itu tepat menyentuh bulatan, lengkok, elips atau spline, dan ia akan snap di situ. Berfungsi dalam Garis, Polilin dan arahan lain, serta semasa menyeret hujung garis atau polilin. Mati secara lalai. |
| `PERP` | Semasa garisan dilukis dari satu titik, dekatkan kursor ke garisan, lengkok, bulatan, elips, spline atau polyline, dan ia melekap di tempat garisan baharu bertemu dengannya pada sudut tegak, ditandakan dengan sudut tegak hijau. Berfungsi dalam Line, Polyline dan arahan lain, semasa menyeret hujung garisan atau polyline, dan melalui viewport reka letak. Mati secara lalai. |
| `PAR` | Semasa garisan dilukis dari satu titik, rehatkan kursor seketika pada garisan lurus untuk menandakannya dengan tanda tambah. Apabila garisan baharu kemudian selari dengannya, kursor ditahan pada sinar putus-putus yang berlabel sudutnya, dan panjang yang ditaip meletakkan titik sejauh itu. Tanda kekal sehingga arahan tamat. Berfungsi dengan penjejakan sudut mati. Mati secara lalai. |
| `EXT` | Garisan lurus, atau segmen polyline lurus, yang berakhir di titik arahan melukis dari atau di titik yang disemat bersambung melepasi hujung itu. Apabila bergerak keluar menyusurinya, kursor ditahan pada lanjutan bertitik yang berlabel sudutnya, dan melekap di tempat ia bertemu apa yang dilukis, di tempat dua lanjutan bertemu, dan di tempat sinar kunci sudut bersilang dengannya. Panjang yang ditaip semasa berada padanya meletakkan titik sejauh itu melepasi hujung garisan. Mati secara lalai. |
| `NEAR` | Apabila tiada snap lain berhampiran, kursor mendarat pada titik terdekat bagi apa sahaja di bawahnya: garisan, lengkok, bulatan, elips, spline atau polyline, atau garisan blok, dimensi atau pemimpin. Berfungsi dalam setiap arahan dan semasa menyeret grip. Mati secara lalai. |

Polyline tertutup juga melekap di tengah kawasan yang dilingkunginya, dengan lengkoknya diambil kira supaya bentuk bulat mendapat pusat sebenarnya.

Snap ini bersaing mengikut jarak: yang paling dekat dengan kursor menang. Titik serenjang di bawah kursor menang berbanding kunci selari, kecuali panjang sedang ditaip sepanjang sinar.

### Penjejakan

| Tetapan | Fungsinya |
|---|---|
| `ANGL` | Apabila kursor menghampiri salah satu sudut ini dari titik terakhir, ia terkunci ke arah itu, ditunjukkan sebagai sinar putus-putus. Semasa terkunci, taip panjang dan tekan Enter untuk meletakkan titik sejauh itu. Apabila beberapa sinar berada dalam capaian — langkah sudut, garisan yang ditanda, lanjutan — yang paling dekat dengan kursor menang. |
| `OTRACK` | **Penjejakan snap objek.** Biarkan kursor seketika pada titik snap untuk menyematnya, ditandakan dengan tanda tambah hijau. Titik yang disemat memancarkan garis panduan mendatar dan menegak, dan kursor snap padanya dan pada persilangannya. Titik yang terakhir disemat juga boleh menjadi titik mula: apabila kursor terkunci pada sudut daripadanya, taip panjang dan tekan Enter untuk meletakkan titik sejauh itu daripadanya. |

### Grid

| Tetapan | Fungsinya |
|---|---|
| `GRID` | Memaparkan grid latar. Jaraknya berubah apabila zum. Mematikannya tidak menghentikan snap ke grid. |
| `SNAP` | Kursor melompat ke titik grid terdekat, ditandakan dengan tanda tambah warna aksen, jadi titik yang anda pilih jatuh pada koordinat bulat. Snap ke objek berhampiran kursor masih didahulukan. Jarak grid mengikut zum. |

### Input dan paparan

| Tetapan | Fungsinya |
|---|---|
| `REL` | Titik X,Y yang ditaip diukur dari titik terakhir yang dipilih, seolah-olah bermula dengan @. Backspace membuang @ untuk titik dalam koordinat lukisan itu sendiri. Apabila mati, taip @ sendiri untuk ofset. |
| `LASSO` | Tekan dan seret di ruang kosong untuk melukis laso bebas di sekeliling yang anda mahu, bukannya segi empat tepat. Apa yang dirangkumi laso dipilih. |
| `LWT` | Melukis garis dengan ketebalannya, jadi garis yang lebih berat kelihatan lebih tebal. Apabila mati, setiap garis dilukis nipis, yang boleh menjadikan lukisan padat lebih mudah dibaca. |

**ANGL** mempunyai baris sendiri untuk langkahnya: pilih 10°, 20°, 30°, 45° atau 90°, atau pilih **Tersuai** dan taip sebarang sudut dari 1° hingga 180°.

## Dalam bar kawalan

`LWT`, `GRID`, `SNAP`, `ANGL`, `REL`, `LASSO` dan `OTRACK` ialah butang pada bar, dilukis sebagai tanda dan bukan perkataan: kelabu semasa mati, warna aksen semasa hidup. Layangkan tetikus pada satu butang untuk melihat namanya, dan bagi `ANGL` sudut yang digunakan. Tag dalam tetingkap ini menamakan butang yang sama. Dalam susun atur dengan viewport dipilih, kunci dan skala viewport itu muncul dahulu pada bar. Snap objek terletak dalam senarai di sebalik butang dengan segi empat sama dan grip kecil di sudutnya, sebelum butang pengasingan objek dan gear; ia menyala semasa snap objek hidup. Setiap baris senarai menunjukkan tanda yang digunakan kanvas untuknya, namanya dan satu tanda semak. Pembahagi mengasingkan **Snap objek**, dan baris di bawahnya pudar apabila ia mati. Baris yang sekadar tidak ditanda tidak pudar; hanya baris yang suis di atasnya mati yang pudar. Tekan **F3** pada bila-bila masa, malah di tengah arahan atau semasa menaip, untuk menghidupkan dan mematikan snap objek.

Lalai: snap objek, persilangan, paparan grid, penjejakan snap objek dan ketebalan garis dihidupkan; penjejakan sudut bermula pada 45°. Snap ke grid, tangen, serenjang, selari, lanjutan, terdekat, input relatif dan laso dimatikan. **Set semula ke lalai** mengembalikan setiap tetapan kepada keadaan asal.

---

*Berkaitan: [Penjejakan snap objek](../../interface/vector-pins/), [Penjejakan jarak](../../interface/distance-tracking/), [Grid & Snap](../../interface/grid-snap/), [Kemasukan koordinat](../../interface/coordinate-entry/)*
