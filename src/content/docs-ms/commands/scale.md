---
title: Scale — Ubah Saiz Entiti Secara Seragam di Sekitar Titik Asas
description: Arahan Scale mengubah saiz entiti yang dipilih secara seragam dengan faktor di sekitar titik asas tetap. Taip faktor atau tetapkannya dengan menggerakkan kursor, dengan pratonton langsung. Faktor lebih besar dari 1 membesarkan; kurang dari 1 mengecilkan. Setiap jenis entiti disokong.
keywords: [arahan skala CAD, ubah saiz entiti CAD, skala objek CAD, skala seragam CAD, faktor skala CAD, besarkan kecilkan CAD, kulmanlab]
group: edit
order: 5
---

# Scale

Arahan `Skala` mengubah saiz entiti yang dipilih secara seragam di sekitar titik asas. Semua jarak dari titik asas didarab dengan faktor skala — faktor `2` menggandakan semua dimensi, `0.5` mengecilakannya separuh. Anda boleh menaip faktor atau menetapkannya dengan kursor.

## Dua cara untuk memulakan

**Pra-pilih, kemudian skala** — pilih entiti dahulu, kemudian aktifkan:

1. Pilih satu atau lebih entiti pada kanvas.
2. Taip `Skala` dalam terminal atau klik butang bar alat **Scale**.
3. **Klik titik asas** — titik tetap yang tidak bergerak semasa penskalaan. Atau taip `X,Y` dan tekan **Enter** untuk koordinat tepat.
4. **Gerakkan kursor dan klik** untuk menetapkan faktor, atau **taip** dan tekan **Enter**.

**Aktifkan, kemudian pilih** — mulakan arahan tanpa apa-apa yang dipilih:

1. Taip `Skala` atau klik butang bar alat.
2. **Pilih objek** — klik untuk togel, atau seret untuk memilih mengikut kawasan.
3. Tekan **Enter** atau **Space** untuk mengesahkan pemilihan.
4. **Klik titik asas** (kemasukan koordinat tersedia), kemudian seret atau taip faktor.

```
  Asas ●                Asas ●
        [entiti]   →          [entiti lebih besar]
  faktor = 2 → jarak dari ● digandakan
```

## Menaip faktor skala

Selepas titik asas diletakkan, terminal menunjukkan `Taip faktor skala atau [Salin=tidak aktif]:` dan menunggu input papan kekunci:

| Kekunci | Tindakan |
|---------|---------|
| `0`–`9`, `.` | Tambah digit pada faktor |
| `Backspace` | Padam aksara terakhir yang ditaip |
| `S` | Hidupkan atau matikan Salin |
| `Enter` / `Space` | Gunakan skala pada faktor yang ditaip |

Faktor mestilah nombor positif; tanda tolak diabaikan. Nilai biasa:

| Faktor | Kesan |
|--------|-------|
| `2` | Menggandakan semua dimensi |
| `0.5` | Mengecilakannya separuh |
| `1.5` | Meningkat 50% |

Pemilihan dipratonton pada saiz barunya semasa anda menggerakkan kursor atau menaip. Semasa menyeret, faktor ialah 1 apabila kursor berada separuh sisi lebih panjang pemilihan dari titik asas dan 2 pada dua kali jarak itu, dan gesaan menunjukkannya.

## Pilihan Salin

Pada gesaan faktor, taip `S` untuk menukar `[Salin=tidak aktif]` kepada `[Salin=aktif]`: objek yang diskala ditambah sebagai salinan dan asal kekal seperti sedia ada. Setiap Scale bermula dengan Salin dimatikan.

## Rujukan papan kekunci

| Kekunci | Tindakan |
|---------|---------|
| `Enter` / `Space` | Sahkan pemilihan |
| `0`–`9`, `.`, `-` | Mula kemasukan koordinat X (fasa titik asas) |
| `0`–`9`, `.` | Taip faktor skala (fasa faktor) |
| `,` | Kunci X dan beralih ke kemasukan Y (fasa titik asas) |
| `S` | Hidupkan atau matikan Salin (fasa faktor) |
| `Backspace` | Padam aksara terakhir yang ditaip |
| `Enter` | Sahkan koordinat atau gunakan skala |
| `Escape` | Batal dan tetapkan semula |

## Pemilihan semasa arahan

| Kaedah | Tingkah laku |
|--------|-------------|
| **Klik** | Togel entiti di bawah kursor |
| **Seret kanan** (ketat) | Menambah entiti sepenuhnya di dalam kotak |
| **Seret kiri** (silang) | Menambah entiti yang bersilang dengan kotak |
| **Enter** / **Space** | Mengesahkan pemilihan |

## Apa yang diskala

Semua jenis entiti disokong. Setiap entiti mengskala geometrinya relatif kepada titik asas:

| Entiti | Apa yang berubah |
|--------|-----------------|
| Line | Kedua-dua titik akhir diskala jauh dari titik asas |
| Circle | Pusat diskala dari titik asas; jejari didarab dengan faktor |
| Arc | Pusat diskala; jejari didarab dengan faktor; sudut tidak berubah |
| Ellipse | Pusat diskala; kedua-dua panjang semi-paksi didarab dengan faktor |
| Polyline / Rectangle | Setiap bucu diskala dari titik asas |
| Text | Titik sauh diskala; ketinggian didarab dengan faktor |
| Spline | Semua bucu kawalan / titik fit diskala |
