---
title: Penjejakan jarak — Menaip panjang tepat dari titik yang disemat
description: "Dengan penjejakan snap objek dihidupkan, titik yang paling baru disemat boleh bertindak sebagai sauh yang diukur oleh penjejakan sudut, supaya anda boleh menaip panjang yang tepat dan meletakkan titik pada jarak dan sudut yang jitu daripada titik sedia ada — termasuk titik pertama sesuatu bentuk."
keywords: [input jarak CAD, menaip jarak tepat CAD, penjejakan snap objek, penjejakan jarak dari pin, penjejakan polar CAD, input jarak terus, kulmanlab]
group: interface
order: 3
---

# Distance Tracking

**Penjejakan jarak** membolehkan anda meletakkan titik dengan menaip panjang yang tepat dan bukan dengan mengklik. Ia tiada butang sendiri: ia sebahagian daripada [Penjejakan snap objek](../vector-pins/), yang **hidup secara lalai** dengan tetapannya kekal antara sesi.

Apa yang ditambahnya sempit tetapi berguna: **titik yang paling baru disemat** bertindak sebagai sauh yang diukur oleh penjejakan sudut. Tanpanya, sesuatu perintah hanya boleh mengukur daripada titik yang telah dikumpulkannya sendiri — bermakna titik *pertama* sesuatu bentuk langsung tiada apa-apa untuk diukur daripadanya.

## Kedua-dua togol bekerja bersama

| Togol | Peranan |
|---|---|
| **Penjejakan snap objek** (`OTRACK`) | Membekalkan titik rujukan. Tuding pada titik snap selama 500 ms untuk menyematnya — lihat [Penjejakan snap objek](../vector-pins/). |
| **ANGL** | Membekalkan sudut. Anda boleh menaip panjang setelah kursor terkunci pada sudut, jadi tetapkan ANGL pada satu langkah (10°, 20°, 30°, 45°, 90° atau tersuai) dan bukan Off. |

Dengan ANGL pada **Off**, tiada langkah sudut untuk dikunci, jadi tiada arah terkunci untuk mengukur panjang daripada pin.

## Meletakkan titik pada jarak yang tepat

1. Hidupkan **Penjejakan snap objek** dan tetapkan **ANGL** pada satu langkah sudut.
2. Mulakan perintah yang meminta titik — [Line](../../commands/line/), [Circle](../../commands/circle/), [Rectangle](../../commands/rectangle/) dan seterusnya.
3. **Sematkan titik rujukan**: tuding pada titik snap sedia ada sehingga tanda tambah hijau muncul padanya.
4. Jauhkan kursor daripada pin, lebih kurang pada sudut yang anda mahu. Apabila ia menghampiri salah satu langkah ANGL, arah itu **terkunci** — penunjuk penjejakan muncul daripada pin.
5. **Taip panjangnya** dan tekan **Enter** atau **Space**. Titik itu diletakkan tepat sejauh itu daripada pin, sepanjang sudut yang terkunci.

Gesaan terminal memberitahu bila anda boleh menaip. Semasa terkunci ia berbunyi:

```
Pilih titik mula atau taip panjang:
```

dan nilai yang anda taip muncul selepasnya.

## Mengapa titik pertama penting

Inilah kes yang jika tidak, mustahil dilakukan. Katakan satu garis perlu bermula tepat 250 unit di sebelah kanan sudut sedia ada:

1. Mulakan [Line](../../commands/line/).
2. Sematkan sudut sedia ada itu.
3. Gerak ke kanan sehingga arah terkunci pada 0°.
4. Taip `250`, tekan **Enter**.

Garis itu kini bermula 250 unit daripada sudut tersebut, tanpa geometri bantuan dan tanpa mengira. Tanpa pin, perintah Line belum mengumpul sebarang titik, jadi tiada apa-apa untuk *diukur* daripadanya bagi panjang yang ditaip — anda hanya boleh mengklik secara anggaran, atau melukis garis bantuan dan memadamkannya kemudian.

Bagi titik **kedua dan seterusnya**, perintah sudah mempunyai sauhnya sendiri (titik sebelumnya) dan itulah yang digunakan dahulu. Pin dirujuk sebagai pilihan lain hanya apabila sauh anda sendiri tidak terkunci, jadi menyemat sesuatu tidak merampas kuncian yang sudah anda ada.

## Menaip membekukan kuncian

Sebaik sahaja anda mula menaip digit, sauh berhenti berubah. Titik mana pun yang terkunci ketika digit pertama masuk kekal menjadi sauh sehingga anda mengesahkan atau mengosongkan medan — menggerakkan tetikus di pertengahan taipan tidak akan senyap-senyap memindahkan ukuran ke pin lain atau ke titik milik perintah itu.

## Rujukan papan kekunci

| Kekunci | Tindakan |
|---|---|
| `0`–`9`, `.` | Menambah pada panjang |
| `-` | Panjang negatif — membalikkan arah sepanjang sudut terkunci (sebagai aksara pertama sahaja) |
| `Backspace` | Memadam aksara terakhir |
| `Enter` / `Space` | Meletakkan titik pada panjang yang ditaip |
| `Escape` | Membatalkan perintah; kuncian dan nilai yang ditaip dikosongkan |

Menaip panjang adalah pilihan. Dengan arah terkunci anda masih boleh mengklik, dan titik itu diunjurkan ke sudut yang terkunci.

## Di mana ia berfungsi

Penjejakan jarak tersedia dalam kebanyakan perintah yang meminta anda memilih titik, antaranya:

[Line](../../commands/line/), [Polyline](../../commands/polyline/), [Arc](../../commands/arc/), [Circle](../../commands/circle/), [Ellipse](../../commands/ellipse/), [Rectangle](../../commands/rectangle/), [Spline Cv](../../commands/spline-cv/), [Spline Fit](../../commands/spline-fit/), [Leader](../../commands/leader/), [Area](../../commands/area/), [Move](../../commands/move/), [Copy](../../commands/copy/) dan [ViewportCopy](../../commands/viewport-copy/).

## Lihat juga

- [Penjejakan snap objek](../vector-pins/) — menyemat titik dan menjejak sepanjang garis rujukannya
- [Grid & Snap](../grid-snap/) — alat bantu kejituan lain pada bar kawalan
- [Distance](../../commands/distance/) — mengukur jarak sedia ada dan bukan menaip yang baharu
