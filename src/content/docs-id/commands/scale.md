---
title: Scale — Mengubah Ukuran Entitas di Sekitar Titik Dasar
description: Perintah Scale mengubah ukuran entitas yang dipilih secara seragam berdasarkan faktor yang diketik di sekitar titik dasar yang tetap. Ketik faktornya atau atur dengan menggerakkan kursor, dengan pratinjau langsung. Faktor lebih besar dari 1 memperbesar; kurang dari 1 memperkecil. Setiap tipe entitas didukung.
keywords: [perintah skala CAD, mengubah ukuran entitas CAD, menskalakan objek CAD, skala seragam CAD, faktor skala CAD, memperbesar memperkecil CAD, kulmanlab]
group: edit
order: 5
---

# Scale

Perintah `Skala` mengubah ukuran entitas yang dipilih secara seragam di sekitar titik dasar. Semua jarak dari titik dasar dikalikan dengan faktor skala — faktor `2` menggandakan semua dimensi, `0.5` membagi duanya. Anda dapat mengetik faktornya atau mengaturnya dengan kursor.

## Dua cara memulai

**Pra-pilih, lalu skalakan** — pilih entitas terlebih dahulu, kemudian aktifkan:

1. Pilih satu atau lebih entitas di kanvas.
2. Ketik `Skala` di terminal atau klik tombol toolbar **Scale**.
3. **Klik titik dasar** — titik tetap yang tidak bergerak selama penskalaan. Atau ketik `X,Y` dan tekan **Enter** untuk koordinat tepat.
4. **Gerakkan kursor dan klik** untuk menetapkan faktor, atau **ketik** lalu tekan **Enter**.

**Aktifkan, lalu pilih** — mulai perintah tanpa ada yang dipilih:

1. Ketik `Skala` atau klik tombol toolbar.
2. **Pilih objek** — klik untuk mengalihkan, atau seret untuk memilih berdasarkan area.
3. Tekan **Enter** atau **Space** untuk mengonfirmasi seleksi.
4. **Klik titik dasar** (entri koordinat tersedia), kemudian seret atau ketik faktornya.

```
  Dasar ●                Dasar ●
        [entitas]   →          [entitas lebih besar]
  faktor = 2 → jarak dari ● digandakan
```

## Mengetik faktor skala

Setelah titik dasar ditempatkan, terminal menampilkan `Ketik faktor skala atau [Salin=nonaktif]:` dan menunggu input keyboard:

| Tombol | Aksi |
|-----|--------|
| `0`–`9`, `.` | Tambahkan digit ke faktor |
| `Backspace` | Hapus karakter terakhir yang diketik |
| `S` | Aktifkan atau nonaktifkan Salin |
| `Enter` / `Space` | Terapkan skala pada faktor yang diketik |

Faktor harus bilangan positif; tanda minus diabaikan. Nilai umum:

| Faktor | Efek |
|--------|--------|
| `2` | Menggandakan semua dimensi |
| `0.5` | Membagi dua semua dimensi |
| `1.5` | Meningkatkan sebesar 50% |

Seleksi dipratinjau pada ukuran barunya saat Anda menggerakkan kursor atau mengetik. Saat menyeret, faktornya 1 ketika kursor berjarak setengah sisi terpanjang seleksi dari titik dasar dan 2 pada dua kali jarak itu, dan prompt menampilkannya.

## Opsi Salin

Pada prompt faktor, ketik `S` untuk mengalihkan `[Salin=nonaktif]` ke `[Salin=aktif]`: objek yang diskalakan ditambahkan sebagai salinan dan aslinya tetap seperti semula. Setiap Scale dimulai dengan Salin nonaktif.

## Referensi keyboard

| Tombol | Aksi |
|-----|--------|
| `Enter` / `Space` | Konfirmasi seleksi |
| `0`–`9`, `.`, `-` | Mulai entri koordinat X (fase titik dasar) |
| `0`–`9`, `.` | Ketik faktor skala (fase faktor) |
| `,` | Kunci X dan pindah ke entri Y (fase titik dasar) |
| `S` | Aktifkan atau nonaktifkan Salin (fase faktor) |
| `Backspace` | Hapus karakter terakhir yang diketik |
| `Enter` | Konfirmasi koordinat atau terapkan skala |
| `Escape` | Batal dan reset |

## Seleksi selama perintah

| Metode | Perilaku |
|--------|-----------|
| **Klik** | Mengalihkan entitas di bawah kursor |
| **Seret ke kanan** (ketat) | Menambahkan entitas yang sepenuhnya berada di dalam kotak |
| **Seret ke kiri** (persilangan) | Menambahkan entitas yang berpotongan dengan kotak |
| **Enter** / **Space** | Mengonfirmasi seleksi |

## Apa yang diskalakan

Semua tipe entitas didukung. Setiap entitas menskalakan geometrinya relatif terhadap titik dasar:

| Entitas | Apa yang berubah |
|--------|-------------|
| Line | Kedua titik akhir diskalakan menjauh dari titik dasar |
| Circle | Pusat diskalakan dari titik dasar; radius dikalikan dengan faktor |
| Arc | Pusat diskalakan; radius dikalikan dengan faktor; sudut tidak berubah |
| Ellipse | Pusat diskalakan; panjang kedua semi-sumbu dikalikan dengan faktor |
| Polyline / Rectangle | Setiap vertex diskalakan dari titik dasar |
| Text | Titik jangkar diskalakan; tinggi dikalikan dengan faktor |
| Spline | Semua control vertex / titik fit diskalakan |
