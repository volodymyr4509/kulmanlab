---
title: Polyline — Menggambar Jalur Multi-Segmen sebagai Satu Entitas
description: Perintah Polyline menggambar sejumlah segmen lurus atau busur yang terhubung sebagai satu entitas LWPOLYLINE. Alihkan mode Arc dengan B untuk segmen busur kelanjutan tangen. Grip vertex dan titik tengah segmen memungkinkan Anda membentuk ulang bagian mana pun dari jalur setelah dibuat.
keywords: [perintah polyline CAD, menggambar polyline CAD, jalur multi-segmen CAD, DXF LWPOLYLINE, membentuk ulang polyline, grip vertex CAD, offset polyline, kulmanlab]
group: shapes
order: 2
---

# Polyline

Perintah `Polyline` menggambar jalur terhubung dengan sejumlah segmen lurus atau busur, semua disimpan sebagai satu entitas `LWPOLYLINE`. Karena seluruh jalur adalah satu objek, memilihnya memilih setiap segmen sekaligus — pindahkan, putar, atau skalakan seluruh bentuk dalam satu operasi. Ini adalah perbedaan utama dari [Line](../line/) yang dirantai, di mana setiap segmen adalah entitas independen.

Polyline juga bisa **ditutup**: perintah [Rectangle](../rectangle/) menggunakan entitas `LWPOLYLINE` yang sama dengan flag close yang diatur.

## Menggambar polyline

1. Ketik `Polyline` di terminal atau klik tombol toolbar **Polyline**.
2. **Klik titik pertama**, atau ketik `X,Y` dan tekan **Enter** untuk koordinat tepat.
3. **Klik setiap titik berikutnya** — setiap klik menambah segmen. Entri koordinat bekerja di setiap langkah.
4. Tekan **Enter** atau **Space** untuk selesai (membutuhkan setidaknya 2 titik yang ditempatkan).

```
  ●──────●
  1st    2nd
          \
           \  segmen ke-3 (sedang berlangsung — kursor di sini)
            ●  ← klik untuk menambah, Enter/Space untuk selesai
```

Menekan **Escape** kapan saja akan membuang semua titik yang ditempatkan dan keluar dari perintah.

## Tutup dan Urungkan

- **Urungkan** (`U`), sejak segmen pertama, menarik kembali segmen terakhir dan melanjutkan dari vertex sebelumnya.
- **Tutup** (`T`), sejak segmen kedua, menjalankan satu segmen lagi kembali ke vertex pertama dan menyelesaikan polyline tertutup. Dalam mode Arc, segmen penutupnya adalah busur yang bersinggungan dengan segmen terakhir.

Huruf-huruf ini mengikuti bahasa antarmuka.

## Menggambar segmen busur

Tekan **B** kapan saja setelah titik pertama untuk mengalihkan mode Arc — pola opsi inline yang sama yang digunakan opsi Salin pada [Rotate](../rotate/). Prompt menampilkan status saat ini sebagai `[Busur=aktif]` / `[Busur=nonaktif]`; menekan **B** lagi akan membaliknya, sehingga segmen lurus dan busur dapat dicampur secara bebas dalam satu polyline.

```
  ●──────●
  1st    2nd  ← tekan B: [Busur=aktif]
          ╲
           ╲   segmen busur (sedang berlangsung)
            ●  ← klik untuk menambah
```

Saat mode Arc aktif, setiap segmen baru adalah busur kelanjutan tangen — dimulai bersinggungan dengan apa yang datang tepat sebelumnya (arah segmen garis sebelumnya, atau tangen akhir busur sebelumnya); segmen paling pertama secara default mengarah ke timur, karena tidak ada apa pun untuk disinggungnya.

Mengalihkan kembali ke `[Busur=nonaktif]` melanjutkan segmen lurus dari vertex terakhir, dan Anda bisa mengalihkannya lagi untuk busur lain — tidak ada batas berapa kali Anda berganti dalam satu polyline.

## Entri koordinat

Alih-alih mengklik, ketik posisi tepat untuk vertex mana saja:

1. Ketik nilai X.
2. Tekan `,` — terminal menampilkan `[X], [Y{kursor}]`.
3. Ketik nilai Y.
4. Tekan **Enter** untuk menempatkan vertex.

## Penguncian sudut dan panjang segmen tepat

Logika penguncian sudut yang sama seperti perintah [Line](../line/#penguncian-sudut-dan-input-panjang-tepat) berlaku antara dua titik berturutan mana pun. Saat terkunci ke sumbu:

| Tombol | Aksi |
|-----|--------|
| `0`–`9`, `.` | Tambahkan digit ke panjang segmen |
| `-` | Panjang negatif — membalik arah sepanjang sumbu (karakter pertama saja) |
| `Backspace` | Hapus karakter terakhir yang diketik |
| `Enter` | Tempatkan titik berikutnya pada jarak yang diketik |

Panjang yang terakumulasi saat ini muncul di prompt terminal secara real time. Mengklik saat terkunci memproyeksikan ke sumbu sehingga vertex baru mendarat tepat di atasnya.

## Referensi keyboard

| Tombol | Aksi |
|-----|--------|
| `0`–`9`, `.`, `-` | Mulai entri koordinat X, atau panjang segmen saat sudut terkunci |
| `,` | Kunci X dan pindah ke entri Y |
| `B` | Alihkan mode Arc untuk segmen berikutnya (setelah titik pertama, tanpa input yang sedang berlangsung) |
| `U` | Urungkan segmen terakhir (sejak segmen pertama, tanpa input yang sedang berlangsung) |
| `T` | Tutup polyline dan selesaikan (sejak segmen kedua, tanpa input yang sedang berlangsung) |
| `Backspace` | Hapus karakter terakhir yang diketik |
| `Enter` | Konfirmasi koordinat atau panjang yang diketik, atau selesaikan polyline jika tidak ada yang diketik dan ≥ 2 titik ada |
| `Space` | Selesaikan polyline (sama dengan Enter saat tidak ada input yang sedang berlangsung) |
| `Escape` | Buang semua titik dan keluar |

## Pengeditan grip — vertex dan titik tengah segmen

Polyline yang dipilih menampilkan dua jenis grip:

| Grip | Posisi | Fungsi |
|------|----------|--------------|
| **Vertex** | Di setiap titik yang ditempatkan | Seret untuk memposisikan ulang vertex tersebut; semua segmen yang terhubung meregang mengikuti |
| **Titik tengah segmen** | Titik tengah setiap segmen | Pada segmen lurus, seret untuk memindahkan **kedua** titik akhir bersama-sama dengan panjang dan sudut tetap utuh; pada segmen busur, seret untuk membengkokkannya |

Grip titik tengah segmen memungkinkan Anda menggeser satu segmen lurus ke samping tanpa mengubah panjangnya. Pada [Line](../line/), grip titik tengah justru mengaktifkan perintah Move untuk seluruh entitas.

Pada **segmen busur**, menyeret salah satu vertex ujung membentuk ulang busur, mempertahankan bulge-nya (sudut tercakup) dan menyesuaikannya melalui posisi baru. Menyeret grip titik tengahnya justru membengkokkan busur: kedua vertex ujung tetap di tempat dan busur melewati titik yang diseret.

Tidak ada grip "pindahkan seluruh polyline". Untuk memindahkan seluruh jalur, gunakan perintah [Move](../move/).

## Memilih polyline

| Metode | Perilaku |
|--------|-----------|
| **Klik** | Memilih polyline jika klik mendarat dalam jarak hit-test dari segmen mana pun |
| **Seret ke kanan** (ketat) | Seluruh jalur, termasuk busurnya, harus berada di dalam kotak |
| **Seret ke kiri** (persilangan) | Segmen mana pun yang melintasi batas kotak memilih seluruh polyline |

Karena polyline adalah satu entitas, seleksi persilangan yang menyentuh segmen mana pun memilih semua segmen.

## Perintah edit yang didukung

Polyline mendukung setiap transformasi umum, ditambah offset, trim, extend, fillet, dan chamfer — segmen busur didukung penuh oleh semuanya kecuali Chamfer, yang hanya memilih segmen **lurus** (segmen busur tidak bisa di-chamfer — gunakan [Fillet](../fillet/), atau potong dulu):

| Perintah | Apa yang terjadi pada polyline |
|---------|------------------------------|
| [Move](../move/) | Menerjemahkan semua vertex dengan perpindahan yang sama |
| [Copy](../copy/) | Membuat polyline identik di posisi baru |
| [Rotate](../rotate/) | Memutar semua vertex di sekitar titik dasar yang dipilih |
| [Mirror](../mirror/) | Memantulkan semua vertex melintasi sumbu cermin |
| [Scale](../scale/) | Menskalakan semua vertex secara seragam dari titik dasar |
| [Offset](../offset/) | Membuat polyline paralel pada jarak tegak lurus yang tetap |
| [Trim](../trim/) | Menghapus bagian antara dua perpotongan, pada segmen lurus maupun busur |
| [Extend](../extend/) | Memperpanjang segmen pertama atau terakhir hingga batas berikutnya |
| [Fillet](../fillet/) | Membulatkan sudut antara dua segmen **berdekatan**, lurus atau busur, dengan busur tangen yang disisipkan ke polyline sebagai segmen bulge baru |
| [Chamfer](../chamfer/) | Membuat chamfer pada sudut antara dua segmen lurus yang berdekatan |
| [Explode](../explode/) | Memecah polyline menjadi entitas garis dan busur yang berdiri sendiri, satu per segmen |
| [Delete](../delete/) | Menghapus polyline dari gambar |

Melakukan fillet pada segmen polyline terhadap sesuatu selain segmen tetangganya sendiri tidak akan tetap menjadi edit sederhana di tempat — lihat [Fillet](../fillet/) untuk hasilnya (penggabungan menjadi satu polyline baru, disatukan oleh busur fillet).

## Properti

Ketika polyline dipilih, panel properti menampilkan:

**Umum**

| Properti | Default | Arti |
|----------|---------|---------|
| Color | 256 (ByLayer) | Indeks warna ACI |
| Layer | `0` | Penetapan layer |
| Linetype | ByLayer | Pola tipe garis bernama |
| Linetype Scale | 1 | Faktor skala pada pola tipe garis |
| Lineweight | ByLayer | Tebal garis di layar dan saat dicetak |

**Geometri**

| Properti | Arti |
|----------|---------|
| Closed | Apakah vertex terakhir terhubung kembali ke vertex pertama |
| Vertices | Daftar koordinat semua vertex |

## Polyline vs Line — kapan menggunakan yang mana

| | Polyline | Line |
|---|---------|------|
| Jumlah entitas | Satu `LWPOLYLINE` untuk seluruh jalur | Satu `LINE` per segmen |
| Bentuk tertutup | Ya (flag close) | Tidak |
| Segmen busur | Ya, per segmen melalui sakelar `Arc` | Tidak — segmen melengkung memerlukan entitas [Arc](../arc/) terpisah |
| Trim / Extend | Ya | Ya — segmen demi segmen |
| Grip titik tengah segmen | Menerjemahkan seluruh segmen | Mengaktifkan Move untuk entitas |
| Terbaik untuk | Garis luar, kontur, bentuk yang dijaga utuh | Garis konstruksi, geometri yang akan dipotong |

## DXF — entitas LWPOLYLINE

Polyline disimpan sebagai entitas `LWPOLYLINE` dalam file DXF. Semua properti — koordinat vertex, flag close, warna, layer, tipe garis, skala tipe garis, dan tebal garis — dapat dipertukarkan tanpa kehilangan data. Persegi panjang yang digambar dengan perintah [Rectangle](../rectangle/) juga disimpan sebagai `LWPOLYLINE` (tertutup, empat vertex) dan tidak dapat dibedakan pada level DXF.

Setiap vertex juga membawa **bulge** (kode grup DXF 42) — 0 untuk segmen lurus ke vertex berikutnya, atau nilai bulge bertanda (tangen seperempat sudut) untuk segmen melengkung (bulge positif menyapu berlawanan arah jarum jam, negatif searah). Bulge dipertukarkan tanpa kehilangan, sehingga polyline bersegmen busur yang diimpor dari DXF aplikasi CAD lain dirender, dipilih, diedit grip, dipotong, diperpanjang, dan diarsir persis seperti yang digambar di sini dengan opsi Arc.

Entitas `LWPOLYLINE` dari aplikasi yang kompatibel dengan DXF mana pun (LibreCAD, FreeCAD, dll.) dibaca kembali sebagai polyline yang sepenuhnya dapat diedit di editor.
