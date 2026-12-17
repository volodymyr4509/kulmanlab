---
title: Circle — Lingkaran Pusat, Diameter, 2 Titik, dan 3 Titik
description: Perintah Circle menggambar lingkaran dari pusat dan radius atau diameter, dari dua ujung diameter, atau melalui tiga titik. Grip mengubah ukurannya dengan menyeret, dan tersimpan ke DXF sebagai entitas CIRCLE.
keywords: [perintah lingkaran CAD, menggambar lingkaran CAD, input radius lingkaran, ubah ukuran lingkaran grip, entitas DXF CIRCLE, dimradius lingkaran, kulmanlab]
group: shapes
order: 4
---

# Circle

Perintah `Lingkaran` menggambar lingkaran dengan salah satu dari empat cara; pusat dan radius adalah cara awalnya. Setelah pusat diklik, Anda dapat mengatur radius dengan mengklik titik kedua di kanvas atau mengetik angka tepat — kedua opsi tersedia secara bersamaan.

## Menggambar lingkaran

1. Ketik `Lingkaran` di terminal atau klik tombol toolbar **Circle**.
2. **Klik titik pusat**, atau ketik `X,Y` dan tekan **Enter** untuk koordinat tepat.
3. Atur radius — baik dengan:
   - **Mengklik titik mana saja** di kanvas — jarak dari pusat menjadi radius, atau
   - **Mengetik radius** dan menekan **Enter** untuk nilai tepat.

Lingkaran ditempatkan seketika dan perintah keluar.

```
  pusat ●
          \  pratinjau garis radius
           \
            ● ← klik di sini, atau ketik angka
```

Selama fase radius, pratinjau langsung menampilkan lingkaran pada jarak kursor saat ini dan juga menggambar garis radius dari pusat ke titik saat ini.

## Entri koordinat pusat

Alih-alih mengklik, Anda dapat mengetik posisi pusat:

1. Ketik nilai X.
2. Tekan `,` — terminal menampilkan `[X], [Y{kursor}]`.
3. Ketik nilai Y.
4. Tekan **Enter** untuk menempatkan pusat dan beralih ke input radius.

## Input radius yang diketik

Setelah pusat ditempatkan, mengetik segera membangun nilai radius:

| Tombol | Aksi |
|-----|--------|
| `0`–`9`, `.` | Tambahkan digit ke nilai radius |
| `Backspace` | Hapus karakter terakhir yang diketik |
| `Enter` | Tempatkan lingkaran pada radius yang diketik |

Nilai yang terakumulasi ditampilkan di prompt terminal (setelah `Ketik jari-jari atau [Diameter=nonaktif]:`). Pratinjau memperbarui untuk menampilkan radius yang diketik sementara kursor mengontrol arah penanda garis radius.

## Cara lain menggambar lingkaran

| Cara | Caranya | Lalu pilih |
|---|---|---|
| Pusat, jari-jari | bawaan | pusat, lalu radius |
| Pusat, diameter | tekan `D` pada prompt radius | pusat, lalu diameter |
| 2 titik | ketik `2P` pada prompt pertama | kedua ujung diameter |
| 3 titik | ketik `3P` pada prompt pertama | tiga titik pada lingkaran |

Anda juga bisa memilih caranya dari panah pada tombol **Circle**, atau dengan menahan tombol itu. Perintah dimulai dengan cara lingkaran terakhir digambar, sampai halaman dimuat ulang. Tiga titik pada satu garis tidak membentuk lingkaran, jadi Anda bisa memilih ulang titik ketiga. Huruf opsi mengikuti bahasa antarmuka.

## Referensi keyboard

| Tombol | Aksi |
|-----|--------|
| `0`–`9`, `.`, `-` | Mulai entri koordinat X (saat memilih titik), atau digit radius (prompt radius; tanpa `-`) |
| `,` | Kunci X dan pindah ke entri Y (fase pusat) |
| `2P`, `3P` | Beralih ke cara menggambar 2 titik atau 3 titik (prompt pertama) |
| `D` | Beri diameter alih-alih radius (prompt radius) |
| `Backspace` | Hapus karakter terakhir yang diketik |
| `Enter` / `Space` | Konfirmasi koordinat atau radius yang diketik |
| `Escape` | Batal dan reset |

## Pengeditan grip — mengubah ukuran radius

Lingkaran yang dipilih memperlihatkan lima grip:

| Grip | Posisi | Fungsi |
|------|----------|--------------|
| **Center** | Titik pusat | Memindahkan seluruh lingkaran; radius tidak berubah |
| **Left** | Titik paling kiri (pusat − radius) | Seret untuk mengatur radius baru = jarak ke pusat |
| **Right** | Titik paling kanan (pusat + radius) | Seret untuk mengatur radius baru = jarak ke pusat |
| **Top** | Titik paling atas | Seret untuk mengatur radius baru = jarak ke pusat |
| **Bottom** | Titik paling bawah | Seret untuk mengatur radius baru = jarak ke pusat |

Keempat grip kardinal berperilaku identik — radius baru sama dengan jarak dari pusat ke posisi seret. Pusat tetap diam.

## Memilih lingkaran

| Metode | Perilaku |
|--------|-----------|
| **Klik** | Memilih jika klik mendarat dekat lingkar |
| **Seret ke kanan** (ketat) | Seluruh kotak pembatas (pusat ± radius) harus berada di dalam kotak |
| **Seret ke kiri** (persilangan) | Bagian mana pun dari lingkar yang melintasi atau menyentuh batas kotak memilih lingkaran |

## Perintah edit yang didukung

| Perintah | Apa yang terjadi pada lingkaran |
|---------|---------------------------|
| [Move](../move/) | Menerjemahkan pusat; radius tidak berubah |
| [Copy](../copy/) | Membuat lingkaran identik di pusat baru |
| [Rotate](../rotate/) | Memutar pusat di sekitar titik dasar; radius tidak berubah |
| [Mirror](../mirror/) | Memantulkan pusat melintasi sumbu cermin; radius tidak berubah |
| [Scale](../scale/) | Menskalakan posisi pusat dan mengalikan radius dengan faktor skala |
| [Offset](../offset/) | Membuat lingkaran konsentris pada radius yang lebih besar atau lebih kecil |
| [Trim](../trim/) | Memotong sebagian lingkaran di antara perpotongan, menyisakan busur |
| [Fillet](../fillet/) | Menyambungkan lingkaran ke objek lain dengan busur tangen |
| [Delete](../delete/) | Menghapus lingkaran |

## Properti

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
| Center X / Center Y | Koordinat titik pusat |
| Radius | Radius lingkaran dalam satuan gambar |

## Circle vs Arc — kapan menggunakan yang mana

| | Circle | Arc |
|---|--------|-----|
| Rentang | Penuh 360° | Sebagian — ditentukan oleh sudut awal dan akhir |
| Cara menggambar | Pusat + radius | Tiga titik pada kurva, atau [cara lain](../arc/) |
| Input yang diketik | Radius atau diameter | Sudut, panjang tali busur, radius, atau arah, tergantung caranya |
| Grip ubah ukuran | 4 titik kardinal | Titik awal dan akhir (sudut + radius) |
| Dimensi | Radius: [Dim Radius](../dim-radius/) · Diameter: [Dim Diameter](../dim-diameter/) | [Dim Radius](../dim-radius/) · [Dim Diameter](../dim-diameter/) |
| Terbaik untuk | Lubang penuh, lingkaran baut, fitur bulat | Fillet, kurva sebagian, jalur melengkung |

## DXF — entitas CIRCLE

Lingkaran disimpan sebagai entitas `CIRCLE` dalam file DXF. Koordinat pusat, radius, warna, layer, tipe garis, skala tipe garis, dan tebal garis semuanya dapat dipertukarkan tanpa kehilangan data. Aplikasi yang kompatibel dengan DXF mana pun membacanya sebagai lingkaran standar.
