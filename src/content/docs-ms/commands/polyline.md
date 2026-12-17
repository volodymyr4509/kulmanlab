---
title: Polyline — Lukis Laluan Berbilang Segmen sebagai Entiti Tunggal
description: Arahan Polyline melukis sebarang bilangan segmen lurus atau lengkok yang disambungkan dan disimpan sebagai satu entiti LWPOLYLINE. Hidupkan mod Arc dengan B untuk segmen lengkok kesinambungan tangen. Grip bucu dan titik tengah segmen membolehkan anda membentuk semula mana-mana bahagian laluan selepas penciptaan.
keywords: [arahan poliline CAD, lukis poliline CAD, laluan berbilang segmen CAD, segmen lengkok poliline, bulge LWPOLYLINE, DXF LWPOLYLINE, bentuk semula poliline, grip bucu CAD, offset poliline, kulmanlab]
group: shapes
order: 2
---

# Polyline

Arahan `Polyline` melukis laluan bersambung sebarang bilangan segmen lurus atau lengkok, semua disimpan sebagai satu entiti `LWPOLYLINE`. Kerana keseluruhan laluan adalah satu objek, memilihnya memilih setiap segmen sekaligus — gerakkan, putar, atau skala keseluruhan bentuk dalam satu operasi. Ini adalah perbezaan utama dari [Lines](../line/) yang dirantai, di mana setiap segmen adalah entiti bebas.

Poliline juga boleh **ditutup**: arahan [Rectangle](../rectangle/) menggunakan entiti `LWPOLYLINE` yang sama dengan bendera tutup ditetapkan.

## Melukis poliline

1. Taip `Polyline` dalam terminal atau klik butang bar alat **Polyline**.
2. **Klik titik pertama**, atau taip `X,Y` dan tekan **Enter** untuk koordinat tepat.
3. **Klik setiap titik seterusnya** — setiap klik menambah segmen. Kemasukan koordinat berfungsi di setiap langkah.
4. Tekan **Enter** atau **Space** untuk selesai (memerlukan sekurang-kurangnya 2 titik diletakkan).

```
  ●──────●
  ke-1   ke-2
          \
           \  segmen ke-3 (sedang berjalan — kursor di sini)
            ●  ← klik untuk tambah, Enter/Space untuk selesai
```

Menekan **Escape** pada bila-bila masa membuang semua titik yang diletakkan dan keluar dari arahan.

## Tutup dan Buat asal

- **Undur** (`U`), mulai segmen pertama, menarik balik segmen terakhir dan menyambung dari bucu sebelumnya.
- **Tutup** (`T`), mulai segmen kedua, menarik satu lagi segmen kembali ke bucu pertama dan menamatkan poliline tertutup. Dalam mod Arc, segmen penutup ialah lengkok yang tangen kepada yang terakhir.

Huruf mengikut bahasa antara muka.

## Melukis segmen lengkok

Tekan **B** pada bila-bila masa selepas bucu pertama untuk togol mod Arc — corak pilihan sebaris yang sama yang digunakan oleh pilihan Copy [Rotate](../rotate/). Gesaan menunjukkan keadaan semasa sebagai `[Busur=aktif]` / `[Busur=tidak aktif]`; menekan **B** sekali lagi menukarnya semula, jadi segmen lurus dan lengkok boleh dicampur dengan bebas dalam satu poliline.

```
  ●──────●
  ke-1   ke-2  ← tekan B: [Busur=aktif]
          ╲
           ╲   segmen lengkok (sedang berjalan)
            ●  ← klik untuk tambah
```

Apabila mod Arc dihidupkan, setiap segmen baharu ialah lengkok kesinambungan tangen — ia bermula secara tangen kepada apa yang datang sejurus sebelumnya (arah segmen garis sebelumnya, atau tangen hujung lengkok sebelumnya); segmen pertama sekali secara lalai menghala ke timur, kerana tiada apa untuk ditangeninya.

Togol kembali ke `[Busur=tidak aktif]` menyambung segmen lurus dari tempat bucu terakhir, dan anda boleh togol lagi untuk lengkok lain — tiada had berapa kali anda bertukar dalam satu poliline.

## Kemasukan koordinat

Daripada mengklik, taip kedudukan tepat untuk mana-mana bucu:

1. Taip nilai X.
2. Tekan `,` — terminal menunjukkan `[X], [Y{cursor}]`.
3. Taip nilai Y.
4. Tekan **Enter** untuk meletakkan bucu.

## Penguncian sudut dan panjang segmen tepat

Logik penguncian sudut yang sama seperti arahan [Line](../line/#penguncian-sudut-dan-kemasukan-panjang-tepat) terpakai antara mana-mana dua titik berturutan. Apabila dikunci ke paksi:

| Kekunci | Tindakan |
|---------|---------|
| `0`–`9`, `.` | Tambah digit pada panjang segmen |
| `-` | Panjang negatif — membalikkan arah sepanjang paksi (aksara pertama sahaja) |
| `Backspace` | Padam aksara terakhir yang ditaip |
| `Enter` | Letakkan titik seterusnya pada jarak yang ditaip |

Panjang terkumpul semasa muncul dalam gesaan terminal secara masa nyata. Mengklik semasa dikunci diunjurkan ke paksi supaya bucu baru jatuh tepat padanya.

## Rujukan papan kekunci

| Kekunci | Tindakan |
|---------|---------|
| `0`–`9`, `.`, `-` | Mula kemasukan koordinat X, atau panjang segmen apabila sudut dikunci |
| `,` | Kunci X dan beralih ke kemasukan Y |
| `B` | Togol mod Arc untuk segmen seterusnya (selepas bucu pertama, tanpa kemasukan sedang berjalan) |
| `U` | Undur segmen terakhir (mulai segmen pertama, tanpa input sedang berjalan) |
| `T` | Tutup poliline dan selesai (mulai segmen kedua, tanpa input sedang berjalan) |
| `Backspace` | Padam aksara terakhir yang ditaip |
| `Enter` | Sahkan koordinat atau panjang yang ditaip, atau selesaikan poliline jika tiada yang ditaip dan ≥ 2 titik wujud |
| `Space` | Selesaikan poliline (sama seperti Enter apabila tiada input sedang berjalan) |
| `Escape` | Buang semua titik dan keluar |

## Pengeditan grip — bucu dan titik tengah segmen

Poliline yang dipilih menunjukkan dua jenis grip:

| Grip | Kedudukan | Fungsinya |
|------|-----------|-----------|
| **Bucu** | Di setiap titik yang diletakkan | Seret untuk mengubah kedudukan bucu itu; semua segmen yang disambungkan meregang untuk mengikuti |
| **Titik tengah segmen** | Pusat setiap segmen | Pada segmen lurus, seret untuk menggerakkan **kedua-dua** titik akhir bersama-sama, mengekalkan panjang dan sudut segmen; pada segmen lengkok, seret untuk membengkokkannya |

Grip titik tengah segmen membolehkan anda menggeser satu segmen lurus ke sisi tanpa mengubah panjangnya. Pada [Line](../line/), grip titik tengah sebaliknya mengaktifkan arahan Move untuk keseluruhan entiti.

Pada **segmen lengkok**, menyeret mana-mana bucu hujung membentuk semula lengkok, mengekalkan bulge (sudut terkandung) dan memadankannya semula melalui kedudukan baharu. Menyeret grip titik tengahnya pula membengkokkan lengkok: kedua-dua bucu hujung kekal di tempatnya dan lengkok melalui titik yang diseret.

**Segmen lengkok** digrip dengan cara yang sama seperti yang lurus — menyeret salah satu bucu hujung atau grip titik tengah segmen membentuk semula lengkok, mengekalkan bulge (sudut yang dicakup) dan memuatkannya semula melalui kedudukan baharu, tingkah laku yang sama digunakan grip entiti [Arc](../arc/).

## Memilih poliline

| Kaedah | Tingkah laku |
|--------|-------------|
| **Klik** | Memilih poliline jika klik jatuh dalam jarak ujian hit mana-mana segmen |
| **Seret kanan** (ketat) | Keseluruhan laluan, termasuk lengkok, mesti berada di dalam kotak |
| **Seret kiri** (silang) | Mana-mana segmen yang menyilang sempadan kotak memilih keseluruhan poliline |

Kerana poliline adalah satu entiti, pemilihan silang yang menyentuh mana-mana segmen memilih semua segmen.

## Arahan edit yang disokong

Poliline menyokong setiap transformasi umum, ditambah offset, trim, extend, fillet, dan chamfer — segmen lengkok disokong sepenuhnya oleh semuanya kecuali Chamfer, yang hanya memilih segmen **lurus** (segmen lengkok tidak boleh di-chamfer — gunakan [Fillet](../fillet/) sebaliknya, atau potong dahulu):

| Arahan | Apa yang berlaku pada poliline |
|--------|---------------------------------|
| [Move](../move/) | Menterjemahkan semua bucu dengan anjakan yang sama |
| [Copy](../copy/) | Mencipta poliline yang sama di kedudukan baru |
| [Rotate](../rotate/) | Memutar semua bucu di sekitar titik asas yang dipilih |
| [Mirror](../mirror/) | Mencerminkan semua bucu merentasi paksi cermin |
| [Scale](../scale/) | Mengskala semua bucu secara seragam dari titik asas |
| [Offset](../offset/) | Mencipta poliline selari pada jarak tegak lurus tetap — segmen lengkok di-offset ke jejari baharu, sama seperti [Arc](../arc/) berasingan |
| [Trim](../trim/) | Membuang bahagian antara dua persilangan, sama ada segmen lurus atau lengkok |
| [Extend](../extend/) | Memanjangkan segmen pertama atau terakhir ke sempadan seterusnya — segmen hujung lengkok tumbuh di sepanjang bulatannya sendiri |
| [Fillet](../fillet/) | Membundarkan sudut antara dua segmen **bersebelahan**, lurus atau lengkok, dengan lengkok tangen yang dimasukkan ke poliline sebagai segmen bulge baharu |
| [Chamfer](../chamfer/) | Memberkas sudut antara dua segmen **lurus bersebelahan** sahaja; segmen lengkok pada sudut itu dilangkau semasa memilih |
| [Explode](../explode/) | Memecahkan poliline kepada entiti garis dan lengkok berasingan, satu bagi setiap segmen |
| [Delete](../delete/) | Membuang poliline daripada lukisan |

Melakukan fillet pada segmen poliline terhadap sesuatu selain segmen jirannya sendiri tidak lagi kekal sebagai edit ringkas di tempatnya — lihat [Fillet](../fillet/) untuk hasilnya (penggabungan menjadi satu poliline baharu, disatukan oleh lengkok fillet).

## Sifat

Apabila poliline dipilih, panel sifat menunjukkan:

**Umum**

| Sifat | Lalai | Maksud |
|-------|-------|--------|
| Color | 256 (ByLayer) | Indeks warna ACI |
| Layer | `0` | Tugasan lapisan |
| Linetype | ByLayer | Corak linetype bernama |
| Linetype Scale | 1 | Faktor skala pada corak linetype |
| Lineweight | ByLayer | Lebar garis pada skrin dan cetakan |

**Geometri**

| Sifat | Maksud |
|-------|--------|
| Closed | Sama ada bucu terakhir disambungkan kembali ke yang pertama |
| Vertices | Senarai koordinat semua bucu |

## Polyline berbanding Line — bila menggunakan yang mana

| | Polyline | Line |
|---|---------|------|
| Bilangan entiti | Satu `LWPOLYLINE` untuk keseluruhan laluan | Satu `LINE` setiap segmen |
| Bentuk tertutup | Ya (bendera tutup) | Tidak |
| Segmen lengkok | Ya, setiap segmen melalui suis `Arc` | Tidak — segmen melengkung memerlukan entiti [Arc](../arc/) berasingan |
| Trim / Extend | Ya | Ya — segmen demi segmen |
| Grip titik tengah segmen | Menterjemahkan keseluruhan segmen | Mengaktifkan Move untuk entiti |
| Terbaik untuk | Garis luar, kontur, bentuk yang dikekalkan | Garis pembinaan, geometri yang akan dipotong |

## DXF — entiti LWPOLYLINE

Poliline disimpan sebagai entiti `LWPOLYLINE` dalam fail DXF. Semua sifat — koordinat bucu, bendera tutup, warna, lapisan, linetype, skala linetype, dan lineweight — pusingan penuh tanpa kehilangan. Segi empat tepat yang dilukis dengan arahan [Rectangle](../rectangle/) juga disimpan sebagai `LWPOLYLINE` (tertutup, empat bucu) dan tidak dapat dibezakan pada peringkat DXF.

Setiap bucu turut membawa **bulge** (kod kumpulan DXF 42) — 0 untuk segmen lurus ke bucu seterusnya, atau nilai bulge bertanda (tangen suku sudut) untuk yang melengkung (positif menyapu lawan arah jam, negatif ikut arah jam). Bulge pergi balik tanpa kehilangan, jadi poliline dengan segmen lengkok yang diimport dari DXF aplikasi CAD lain dipaparkan, dipilih, diedit grip, dipotong, dipanjangkan dan dilorek sama seperti yang dilukis di sini dengan pilihan Arc.

Entiti `LWPOLYLINE` dari mana-mana aplikasi serasi DXF (LibreCAD, FreeCAD, dll.) dibaca semula sebagai poliline yang boleh diedit sepenuhnya dalam editor.
