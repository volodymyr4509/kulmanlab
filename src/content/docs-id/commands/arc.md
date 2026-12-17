---
title: Arc — Menggambar Busur Tiga Titik dengan Lingkaran Luar
description: Perintah Arc menggambar busur melingkar melalui tiga titik, atau dengan sembilan cara lain dari awal, pusat, akhir, sudut, panjang, arah, atau radiusnya. Grip awal dan akhir memungkinkan Anda menyeret titik akhir busur ke sudut dan radius baru setelah penempatan. Dukungan penuh DXF sebagai entitas ARC.
keywords: [perintah busur CAD, busur tiga titik CAD, busur lingkaran luar, menggambar busur CAD, entitas DXF ARC, pengeditan grip busur, kulmanlab]
group: shapes
order: 5
---

# Arc

Secara bawaan perintah `Busur` menggambar busur melingkar melalui tiga titik yang Anda klik. Busur itu dihitung sebagai lingkaran luar unik yang melewati ketiga titik — tidak perlu menentukan pusat atau radius secara langsung. Busur berjalan dari klik pertama ke klik ketiga, melewati yang kedua.

## Menggambar busur

1. Ketik `Busur` di terminal atau klik tombol toolbar **Arc**.
2. **Klik titik pertama** — salah satu ujung busur. Atau ketik `X,Y` dan tekan **Enter** untuk koordinat tepat.
3. **Klik titik kedua** — titik yang harus dilewati busur (mengontrol kelengkungan dan arah). Entri koordinat juga berfungsi di sini.
4. **Klik titik ketiga** — ujung lain busur. Busur ditempatkan dan perintah keluar. Entri koordinat juga berfungsi di sini.

```
           ● (klik ke-2 — titik tengah pada kurva)
          / \
         /   \
        ●     ●
     1st       3rd
```

Pratinjau garis menghubungkan dua klik pertama saat Anda memposisikan yang ketiga. Dari klik kedua dan seterusnya, pratinjau busur langsung mengikuti kursor.

> **Titik segaris**: jika ketiga titik berada pada garis lurus, busur tidak dapat dihitung, tidak ada entitas yang ditempatkan, dan perintah berakhir. Jalankan `Busur` lagi dengan titik kedua di luar garis.

## Cara lain menggambar busur

Panah pada tombol **Busur** (atau menahan tombolnya) mendaftar semua cara, masing-masing dengan ikon: 3 titik; Awal, pusat, akhir / sudut / panjang; Awal, akhir, sudut / arah / jari-jari; dan Pusat, awal, akhir / sudut / panjang. Memilih salah satunya memulai busur dengan cara itu, dan tombol lalu menampilkannya. Perintah dimulai dengan cara busur terakhir digambar, sampai halaman dimuat ulang.

Tiga titik adalah bawaan. Pada beberapa prompt terminal menampilkan opsi dalam tanda kurung siku, seperti `[Pusat=nonaktif]` — ketik huruf opsi untuk menyalakannya (`[Pusat=aktif]`) dan ketik lagi untuk mematikannya. Digabungkan, opsi-opsi ini menggambar busur dengan enam cara lain:

| Metode | Aktifkan | Langkah terakhir |
|---|---|---|
| Start, Center, End | `P` | titik akhir |
| Start, Center, Angle | `P`, `S` | sudut |
| Start, Center, Length | `P`, `P` | panjang tali busur |
| Start, End, Angle | `A` | sudut |
| Start, End, Direction | `A`, `A` | arah garis singgung |
| Start, End, Radius | `A`, `J` | radius |

- Pada langkah terakhir setiap metode kecuali Start, Center, End, ketik angka lalu tekan **Enter** atau **Space**, atau gerakkan kursor dan klik — kursor dibaca sebagai angka itu (arah untuk sudut atau arah garis singgung, jarak untuk panjang tali busur atau radius).
- Sudut positif berjalan berlawanan arah jarum jam dari awal, sudut negatif searah jarum jam. Sudut 0° atau putaran penuh tidak membentuk busur dan terminal memberi tahu.
- Panjang tali busur atau radius positif mengambil jalur pendek, yang negatif jalur panjang. Tali busur lebih panjang dari diameter atau radius kurang dari setengah tali busur ditolak, dan terminal menyebutkan batasnya.
- Start, Center, End hanya memakai arah titik akhir dari pusat: busur berjalan berlawanan arah jarum jam dari awal hingga arah itu bertemu lingkaran. Arah garis singgung adalah arah, dalam derajat dari sumbu X, tempat busur meninggalkan titik awalnya.
- Untuk memilih pusat sebelum titik awal, ketik `P` pada prompt paling pertama.
- Huruf opsi mengikuti bahasa antarmuka.

## Entri koordinat

Pada salah satu dari tiga langkah, Anda dapat mengetik posisi tepat alih-alih mengklik:

1. Ketik nilai X.
2. Tekan `,` — terminal menampilkan `[X], [Y{kursor}]`.
3. Ketik nilai Y.
4. Tekan **Enter** untuk menempatkan titik.

## Referensi keyboard

| Tombol | Aksi |
|-----|--------|
| `0`–`9`, `.`, `-` | Mulai entri koordinat X, atau ketik angkanya pada langkah terakhir yang menerima angka |
| `,` | Kunci X dan pindah ke entri Y |
| `Backspace` | Hapus karakter terakhir yang diketik |
| `Enter` / `Space` | Konfirmasi koordinat atau angka yang diketik |
| `P` `A` `S` `J` | Nyalakan atau matikan opsi yang ditawarkan prompt saat ini: `P` Pusat atau Panjang, `A` Akhir atau Arah, `S` Sudut, `J` Jari-jari |
| `Escape` | Buang semua titik yang ditempatkan dan keluar |

## Pengeditan grip — menyesuaikan titik akhir dan radius

Busur yang dipilih memperlihatkan tiga grip:

| Grip | Posisi | Fungsi |
|------|----------|--------------|
| **Center** | Pusat geometri lingkaran luar | Memindahkan seluruh busur; radius dan sudut tidak berubah |
| **Start** | Titik akhir pada sudut awal | Seret untuk menetapkan sudut awal dan radius baru |
| **End** | Titik akhir pada sudut akhir | Seret untuk menetapkan sudut akhir dan radius baru |

Menyeret grip awal atau akhir memposisikan ulangnya ke lokasi seret dan menghitung ulang sudut dan radius dari posisi baru tersebut relatif terhadap pusat. Pusat dan sudut ujung yang berlawanan tetap sama, sehingga titik akhir yang berlawanan bergerak ke dalam atau ke luar mengikuti radius baru.

## Memilih busur

| Metode | Perilaku |
|--------|-----------|
| **Klik** | Memilih jika klik mendarat dekat kurva busur (bukan tali busur) |
| **Seret ke kanan** (ketat) | Titik sampel yang didistribusikan sepanjang busur semuanya harus berada di dalam kotak |
| **Seret ke kiri** (persilangan) | Bagian mana pun dari busur yang berada di dalam kotak atau memotongnya akan memilihnya |

## Perintah edit yang didukung

| Perintah | Apa yang terjadi pada busur |
|---------|------------------------|
| [Move](../move/) | Menerjemahkan pusat; radius dan sudut tidak berubah |
| [Copy](../copy/) | Membuat busur identik di posisi baru |
| [Rotate](../rotate/) | Memutar pusat dan menggeser sudut awal/akhir sebesar jumlah rotasi |
| [Mirror](../mirror/) | Memantulkan pusat dan membalik sudut awal/akhir melintasi sumbu cermin |
| [Scale](../scale/) | Menskalakan posisi pusat dan mengalikan radius dengan faktor skala |
| [Offset](../offset/) | Membuat busur konsentris pada radius yang lebih besar atau lebih kecil, rentang sudut yang sama |
| [Trim](../trim/) | Memotong sebagian busur pada perpotongan |
| [Extend](../extend/) | Memanjangkan satu ujung sepanjang lingkarannya sampai batas |
| [Fillet](../fillet/) | Menyambungkan busur ke objek lain dengan busur tangen |
| [Delete](../delete/) | Menghapus busur |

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
| Center X / Center Y | Pusat lingkaran luar |
| Radius | Radius lingkaran luar |
| Start Angle | Sudut dalam derajat di mana busur dimulai (diukur dari sumbu X positif) |
| End Angle | Sudut dalam derajat di mana busur berakhir |

## Arc vs Circle — kapan menggunakan yang mana

| | Arc | Circle |
|---|-----|--------|
| Rentang | Sebagian — dari klik pertama ke ketiga | Penuh 360° |
| Metode input | Tiga titik pada kurva | Pusat + radius (klik atau ketik) |
| Input yang diketik | X,Y untuk titik; sudut, panjang tali busur, radius, atau arah pada beberapa cara | Radius atau diameter |
| Ubah ukuran setelah penempatan | Seret grip awal/akhir | Seret grip kardinal mana saja |
| Terbaik untuk | Fillet, sudut membulat, jalur melengkung | Lubang penuh, fitur bulat |

## DXF — entitas ARC

Busur disimpan sebagai entitas `ARC` dalam file DXF, menyimpan koordinat pusat, radius, sudut awal, dan sudut akhir. Semua properti — termasuk warna, layer, tipe garis, skala tipe garis, dan tebal garis — dapat dipertukarkan tanpa kehilangan data. Aplikasi yang kompatibel dengan DXF mana pun (LibreCAD, FreeCAD, dll.) membacanya sebagai busur standar.
