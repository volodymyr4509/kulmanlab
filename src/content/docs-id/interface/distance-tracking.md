---
title: Pelacakan jarak — Mengetik panjang persis dari titik yang disematkan
description: Dengan pelacakan snap objek aktif, titik yang terakhir disematkan dapat berperan sebagai jangkar tempat pelacakan sudut mengukur, sehingga Anda bisa mengetik panjang persis dan menempatkan titik pada jarak dan sudut yang tepat dari titik yang sudah ada — termasuk titik pertama sebuah bentuk.
keywords: [masukan jarak CAD, mengetik jarak persis CAD, pelacakan snap objek, pelacakan jarak dari pin, pelacakan polar CAD, masukan jarak langsung, kulmanlab]
group: interface
order: 3
---

# Pelacakan jarak

**Pelacakan jarak** memungkinkan Anda menempatkan titik dengan mengetik panjang persis alih-alih mengeklik. Ia tidak punya tombol sendiri: ia bagian dari [Pelacakan snap objek](../vector-pins/), yang **aktif secara bawaan**, dengan pengaturannya bertahan antar sesi.

Yang ditambahkannya sempit tetapi berguna: **titik yang terakhir disematkan** berperan sebagai jangkar tempat pelacakan sudut mengukur. Tanpa itu, sebuah perintah hanya bisa mengukur dari titik yang sudah dikumpulkannya sendiri — artinya titik *pertama* sebuah bentuk sama sekali tidak punya acuan untuk diukur.

## Kedua tombol bekerja bersama

| Tombol | Peran |
|--------|-------|
| **Pelacakan snap objek** (`OTRACK`) | Menyediakan titik acuan. Arahkan kursor ke titik snap selama 500 ms untuk menyematkannya — lihat [Pelacakan snap objek](../vector-pins/). |
| **ANGL** | Menyediakan sudut. Anda bisa mengetik panjang setelah kursor terkunci pada sudut, jadi setel ANGL ke sebuah langkah (10°, 20°, 30°, 45°, 90°, atau kustom) dan bukan Off. |

Dengan ANGL pada **Off**, tidak ada langkah sudut untuk dikunci, sehingga tidak ada arah terkunci untuk mengukur panjang dari pin.

## Menempatkan titik pada jarak persis

1. Nyalakan **Pelacakan snap objek** dan setel **ANGL** ke sebuah langkah sudut.
2. Mulai perintah yang meminta titik — [Line](../../commands/line/), [Circle](../../commands/circle/), [Rectangle](../../commands/rectangle/), dan seterusnya.
3. **Sematkan titik acuan**: arahkan kursor ke titik snap yang ada sampai plus hijau muncul di atasnya.
4. Jauhkan kursor dari pin, kira-kira pada sudut yang Anda inginkan. Ketika mendekati salah satu langkah ANGL, arahnya **terkunci** — indikator pelacakan muncul dari pin.
5. **Ketik panjangnya** lalu tekan **Enter** atau **Space**. Titik ditempatkan tepat sejauh itu dari pin, sepanjang sudut yang terkunci.

Prompt di terminal memberi tahu kapan Anda bisa mengetik. Saat terkunci, isinya:

```
Pilih titik awal atau ketik panjang:
```

dan nilai yang Anda ketik muncul setelahnya.

## Mengapa titik pertama penting

Inilah kasus yang tanpa fitur ini mustahil. Misalkan sebuah garis harus dimulai tepat 250 satuan di sebelah kanan sudut yang sudah ada:

1. Mulai [Line](../../commands/line/).
2. Sematkan sudut yang sudah ada itu.
3. Bergeraklah ke kanan sampai arahnya terkunci pada 0°.
4. Ketik `250`, tekan **Enter**.

Garisnya kini dimulai 250 satuan dari sudut tersebut, tanpa geometri bantu dan tanpa hitung-hitungan. Tanpa pin, perintah Line belum mengumpulkan titik apa pun, jadi tak ada apa-apa yang bisa dijadikan *acuan pengukuran* bagi panjang yang diketik — Anda hanya bisa mengeklik kira-kira, atau menarik garis bantu lalu menghapusnya kemudian.

Untuk titik **kedua dan seterusnya**, perintah sudah punya jangkarnya sendiri (titik sebelumnya), dan itulah yang dipakai lebih dulu. Pin baru dipertimbangkan sebagai alternatif ketika jangkar Anda sendiri tidak terkunci, jadi menyematkan sesuatu tidak membajak kuncian yang sudah Anda miliki.

## Mengetik membekukan kuncian

Begitu Anda mulai mengetik angka, jangkarnya berhenti berubah. Titik mana pun yang terkunci saat angka pertama masuk tetap menjadi jangkar sampai Anda mengonfirmasi atau mengosongkan isian — menggerakkan tetikus di tengah pengetikan tidak akan diam-diam memindahkan pengukuran ke pin lain atau ke titik milik perintah itu sendiri.

## Rujukan papan ketik

| Tombol | Tindakan |
|--------|----------|
| `0`–`9`, `.` | Menambah ke panjang |
| `-` | Panjang negatif — membalik arah sepanjang sudut terkunci (hanya sebagai karakter pertama) |
| `Backspace` | Menghapus karakter terakhir |
| `Enter` / `Space` | Menempatkan titik pada panjang yang diketik |
| `Escape` | Membatalkan perintah; kuncian dan nilai yang diketik dibersihkan |

Mengetik panjang bersifat opsional. Dengan arah terkunci Anda tetap bisa mengeklik, dan titiknya diproyeksikan ke sudut yang terkunci.

## Di mana berlakunya

Pelacakan jarak tersedia di sebagian besar perintah yang meminta Anda menunjuk titik, di antaranya:

[Line](../../commands/line/), [Polyline](../../commands/polyline/), [Arc](../../commands/arc/), [Circle](../../commands/circle/), [Ellipse](../../commands/ellipse/), [Rectangle](../../commands/rectangle/), [Spline Cv](../../commands/spline-cv/), [Spline Fit](../../commands/spline-fit/), [Leader](../../commands/leader/), [Area](../../commands/area/), [Move](../../commands/move/), [Copy](../../commands/copy/) dan [ViewportCopy](../../commands/viewport-copy/).

## Lihat juga

- [Pelacakan snap objek](../vector-pins/) — menyematkan titik dan melacak sepanjang garis acuannya
- [Grid & Snap](../grid-snap/) — alat bantu presisi lainnya di bilah kontrol
- [Distance](../../commands/distance/) — mengukur jarak yang sudah ada alih-alih mengetik yang baru
