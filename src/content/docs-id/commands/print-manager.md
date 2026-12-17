---
title: Print Manager — Mengekspor Gambar sebagai PNG, JPEG, WebP, atau PDF
description: Perintah PrintManager membuka Print Manager — jendela ekspor khusus dengan pratinjau langsung yang sama persis dengan file yang diekspor, pengaturan Kualitas/DPI, pemilih format, gaya cetak Default/Monochrome/Blueprint, dan seleksi area opsional. Mendukung PNG, JPEG, WebP, dan PDF.
keywords: [CAD ekspor PNG, CAD ekspor PDF, cetak gambar CAD, print manager, kualitas cetak DPI, ekspor monokrom, gaya cetak blueprint, kulmanlab ekspor]
group: file
order: 4
---

# Print Manager

Perintah `ManajerCetak` membuka **Print Manager** — jendela ekspor khusus dengan kanvas pratinjau langsung, pemilih format (PNG / JPEG / WebP / PDF), pemilih Style (Default / Monochrome / Blueprint), dan pemotongan area opsional. Tidak ada yang dikirim ke printer fisik; output diunduh sebagai file. Objek yang disembunyikan dengan [Isolate](../isolate/) atau [Hide](../hide/) tidak ikut tercetak, dan area "tampilkan semua" di jendela ini tidak menyertakannya, sehingga bagian yang diisolasi memenuhi halaman.

## Membuka Print Manager

Klik tombol toolbar **Manajer Cetak**, ketik `ManajerCetak` di terminal, atau tekan `Ctrl`+`P` (`Cmd`+`P` di macOS). Print Manager langsung terbuka dengan pratinjau [area ekspor](#memilih-area-ekspor-kustom).

Pratinjau dirender melalui jalur kode yang persis sama, pada resolusi piksel yang persis sama, seperti file yang akhirnya Anda ekspor — mengubah Quality, Style, atau area ekspor langsung merender ulang pratinjau, jadi apa yang Anda lihat adalah apa yang diunduh, bukan perkiraannya.

## Layout Print Manager

Jendela memiliki dua panel:
- **Sidebar kiri** — semua kontrol ekspor.
- **Panel kanan** — kanvas pratinjau langsung yang diperbarui saat Anda mengubah pengaturan. Gulir di atasnya untuk memperbesar dan seret untuk menggeser; ini hanya mengubah pratinjau, bukan hasil ekspor.

### Kontrol sidebar

| Kontrol | Deskripsi |
|---------|-------------|
| **Change Area** | Potong ke persegi panjang kustom pada kanvas (lihat di bawah) — benar-benar memotong gambar yang diekspor, termasuk pada layout dengan ruang kertas, bukan hanya pratinjau di layar |
| Dropdown **Quality** | Menetapkan resolusi ekspor (lihat di bawah) |
| Dropdown **Style** | Default, Monochrome, atau Blueprint — lihat *Gaya cetak* di bawah. Monochrome secara default untuk output cetak yang bersih |
| Dropdown **Format** | PNG, JPEG, WebP, atau PDF |
| Tombol **Export** | Hasilkan dan unduh file |
| Tombol **Batal** | Tutup Print Manager |

## Gaya cetak

Dropdown **Style** mengontrol baik warna tinta tempat entitas digambar maupun latar belakang halaman:

| Style | Tinta | Latar belakang halaman |
|-------|-------|--------------------------|
| **Default** | Warna asli setiap entitas | Putih |
| **Monochrome** *(default)* | Hitam pekat, terlepas dari warna entitas/layer | Putih |
| **Blueprint** | Putih pekat, terlepas dari warna entitas/layer | Biru Prusia gelap, dengan kisi referensi yang samar |

Blueprint mereproduksi tampilan cetak arsitektur cyanotype tradisional — garis putih di atas lembar biru gelap. Kisi referensinya diukur relatif terhadap ukuran halaman, bukan DPI, sehingga terlihat dengan kepadatan yang sama pada pengaturan Quality apa pun, alih-alih menjadi lebih padat seiring meningkatnya resolusi.

## Kualitas dan resolusi

Dropdown **Quality** menetapkan DPI tempat ekspor dirender:

| Quality | DPI |
|---------|-----|
| Draft | 72 |
| Normal *(default)* | 150 |
| Presentation | 300 |
| Max | 600 |

Pada kertas besar, DPI diturunkan secukupnya agar lembar muat dalam satu kanvas browser, sehingga hasil plot tidak pernah kosong: A1 pada Max di-plot pada 568 DPI dan A0 pada 401. DPI yang ditampilkan di samping dropdown Quality adalah yang benar-benar dipakai, dan tebal garis serta ukuran halaman PDF dihitung darinya.

Kualitas yang lebih tinggi menghasilkan gambar yang lebih besar dan lebih tajam pada ukuran fisik yang sama — ketebalan garis ikut menskalakan bersama resolusi, sehingga garis mempertahankan ketebalan *fisik* yang sama di atas kertas pada pengaturan Kualitas apa pun, alih-alih terlihat lebih tipis saat DPI meningkat. Garis rambut (ketebalan `0`) dan garis dengan ketebalan Default diskalakan dengan cara yang sama. Jika **Tampilkan tebal garis** dimatikan di bilah kontrol, garis digambar dengan lebar piksel tipis yang tetap dan tidak ikut berskala dengan Quality.

Mengubah Kualitas langsung merender ulang pratinjau, sehingga Anda melihat ketajaman sebenarnya (dan trade-off ukuran file) sebelum mengekspor.

## Memilih area ekspor kustom

Secara bawaan pratinjau menampilkan kotak pembatas semua entitas di ruang Model — rentang yang sama seperti yang dizoom [Fit](../fit/) — atau seluruh lembar pada sebuah layout. Untuk mengekspor wilayah tertentu:

1. Klik **Change Area** — Print Manager tersembunyi dan kanvas menjadi interaktif.
2. **Klik sudut pertama** dari persegi panjang ekspor.
3. **Klik sudut yang berlawanan** — Print Manager terbuka kembali dengan area yang dipilih dalam pratinjau.

Tekan `Escape` selama seleksi area untuk membatalkan dan memulihkan area sebelumnya.

Kanvas pratinjau diubah ukurannya secara dinamis untuk cocok dengan **rasio aspek tepat** dari area yang dipilih, sehingga pratinjau akurat secara piksel.

Area yang dipilih diingat secara terpisah untuk ruang Model dan setiap layout hingga Anda membuka gambar lain atau memuat ulang halaman.

## Format ekspor

| Format | Terbaik untuk | Catatan |
|--------|----------|-------|
| **PNG** | Lossless, garis tajam | Latar belakang halaman sesuai Style tertanam, tidak ada transparansi |
| **JPEG** | File lebih kecil untuk berbagi | Kualitas 95%, sedikit kompresi |
| **WebP** | File terkecil untuk web | Kualitas 95% yang sama, kompresi lebih baik dari JPEG |
| **PDF** | Dokumen siap cetak | Gambar tertanam dalam wadah PDF pada DPI dari Quality yang dipilih, berukuran agar halaman dicetak pada skala fisik sebenarnya |

File yang diekspor bernama `kulman-<angka>.<ekstensi>` — angka itu waktu ekspor dalam milidetik, dan file JPEG berakhiran `.jpg` — dan langsung diunduh.

## Resolusi ekspor dan latar belakang

- **Ekspor ruang Model**: sisi terpanjang area yang dipilih berukuran 2000 piksel pada Quality Normal default (150 DPI), dan sisi lainnya mengikuti proporsinya. Ukuran ini berskala dengan Quality — 960 pada Draft, 4000 pada Presentation, 8000 pada Max.
- **Ekspor layout (ruang kertas)**: berukuran langsung dari dimensi kertas layout pada DPI yang dipilih — misalnya lembar A4 (210 × 297 mm) pada Quality Normal diekspor pada sekitar 1240 × 1754 px — sehingga ukuran piksel ruang Model tidak berlaku.
- Latar belakang mengikuti **Style** cetak yang dipilih — putih untuk Default dan Monochrome, biru Prusia gelap untuk Blueprint (lihat *Gaya cetak* di atas).
- Layer yang ditandai sebagai **non-plotting** dikecualikan dari ekspor, kecuali objek model yang terlihat melalui viewport layout.

## Referensi keyboard

| Tombol | Aksi |
|-----|--------|
| `Escape` (selama seleksi area) | Batalkan seleksi area, pulihkan area sebelumnya |
| `Escape` (di Print Manager) | Tutup Print Manager |
