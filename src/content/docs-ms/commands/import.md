---
title: Import — Buka Fail DXF atau JSON dari Komputer atau Google Drive Anda
description: "Gunakan perintah Import untuk membuka fail DXF atau JSON KulmanLab dari komputer atau Google Drive anda dalam KulmanLab CAD. Menyokong garisan, bulatan, arka, elips, polyline, splin, titik, teks, dimensi, leader, lorekan, solid dan rujukan blok."
keywords: [import fail DXF, import dari Google Drive, buka DXF dalam pelayar, import fail CAD dalam talian, buka fail DXF, penampil DXF pelayar, import JSON CAD, import KulmanLab, penampil CAD DXF percuma, muatkan lukisan, DXF ke pelayar]
group: file
order: 1
---

# Import

Arahan **Import** memuatkan lukisan sedia ada ke dalam KulmanLab CAD, dari komputer anda atau dari Google Drive anda. Kedua-dua format **DXF** standard dan format **JSON** natif KulmanLab disokong.

## Cara mengimport fail

1. Klik butang bar alat **Import** (ikon folder) dalam panel Fail di bahagian atas skrin. Satu menu kecil terbuka dengan dua item: **Dari komputer ini** dan **Dari Google Drive**.
2. Pilih **Dari komputer ini**, atau taip `Import` dalam terminal. Pemilih fail pelayar anda terbuka. Navigasi ke fail lukisan anda dan pilihnya.
3. Lukisan dimuatkan ke kanvas dan viewport memuatkan semua entiti secara automatik. Untuk fail besar, satu bar menyapu di bawah bar alat sehingga lukisan muncul.

Sebagai alternatif, anda boleh seret dan lepas fail terus ke kanvas.

## Mengimport dari Google Drive

Pilih **Dari Google Drive** dalam menu Import, atau taip `ImportDariGoogleDrive` dalam terminal.

1. Kali pertama, Google membuka tetingkap log masuk yang meminta akses. KulmanLab hanya meminta fail yang dibuka atau disimpannya sendiri, tidak sekali-kali seluruh Drive anda.
2. Pemilih fail Google sendiri memaparkan fail DXF dan JSON dalam **My Drive** dan **Shared with me**. Pilih satu.
3. Fail dimuat turun dan diimport sama seperti fail dari komputer anda — format yang sama, penamaan yang sama, bar pemuatan yang sama. Fail asal di Drive hanya dibaca, tidak sekali-kali diubah.

DXF yang disimpan Drive di bawah jenis fail generik tidak disenaraikan; muat turunnya dan import **dari komputer ini** sebaliknya.

Jika import gagal, terminal menyatakan sebabnya: *Tidak dapat membuka fail dari Google Drive — semak sambungan anda dan cuba lagi*, atau *Fail itu tiada lagi dalam Google Drive* apabila ia dialih atau dipadam. Di tempat Google tidak dapat dicapai, butang Import melangkau menu dan terus ke pemilih fail.

## Format fail yang disokong

| Format | Sambungan | Bila digunakan |
|--------|-----------|----------------|
| **DXF** | `.dxf` | Lukisan dari FreeCAD, LibreCAD, atau alat CAD lain |
| **JSON** *(natif)* | `.json` | Lukisan yang sebelumnya disimpan dari KulmanLab CAD — fideliti penuh |

## Apa yang diimport dari DXF

KulmanLab menghurai jenis entiti DXF berikut:

| Jenis entiti | Kod DXF | Nota |
|-------------|---------|------|
| Line | `LINE` | |
| Circle | `CIRCLE` | |
| Arc | `ARC` | |
| Ellipse | `ELLIPSE` | |
| Polyline | `LWPOLYLINE`, `POLYLINE` | Jejaring poligon dan polyface dilangkau |
| Spline | `SPLINE` | |
| Titik | `POINT` | |
| Text | `TEXT`, `MTEXT` | |
| Dimension | `DIMENSION` | |
| Multileader | `MULTILEADER` | |
| Leader | `LEADER` | Dibaca sebagai multileader tanpa teks sendiri; anotasi di sebelahnya dibaca sebagai teks |
| Hatch | `HATCH` | Nama, skala, dan sudut corak dibaca; nama yang tiada dalam pustaka corak anda kembali kepada ANSI31. Lihat [Hatch](../hatch/) |
| Block Reference | `INSERT` | Dilukis seperti yang disimpan fail: nilai atribut dipaparkan, entiti yang disembunyikan keadaan blok dinamik ditinggalkan |
| Solid | `SOLID` | Isian rata dengan tiga atau empat bucu, seperti segmen hitam bar skala |

Definisi lapisan, jadual linetype, serta gaya teks, penunjuk dan dimensi juga diimport dari fail DXF apabila ada.

Susun atur turut diimport, masing-masing dengan saiz kertas, port pandang dan entitinya sendiri, dan tabnya dibuka mengikut susunan fail itu sendiri. Apa sahaja yang dilukis pada susun atur — blok tajuk, bingkai, nota — kekal pada susun atur itu dan tidak masuk ke ruang model.

Entiti yang menggunakan jenis DXF yang tidak disokong dilangkau — baki lukisan masih dimuatkan, dan terminal menyenaraikan setiap jenis yang dilangkau beserta bilangannya.

## Penamaan fail dan storan

Fail yang diimport mengekalkan nama asalnya. Jika nama itu sudah digunakan oleh lukisan lain yang disimpan, akhiran gaya Finder/Explorer ditambah secara automatik (`myplan (2)`, `myplan (3)`, …) supaya entri sedia ada tidak pernah ditimpa. Anda boleh menamakan semula fail kemudian daripada [File Manager](../file-manager/#menamakan-semula-fail).

Lukisan disimpan secara automatik ke storan pelayar (IndexedDB) selepas import, jadi ia muncul dalam panel [File Manager](../file-manager/) dan bertahan muat semula halaman. Jika pelayar tidak dapat menyimpannya (storannya penuh atau disekat), terminal memberi amaran sekali bahawa perubahan anda akan hilang apabila tab ditutup, dan menasihatkan anda mengeksport lukisan untuk menyimpan kerja anda.

## Apa yang berlaku pada lukisan semasa

Mengimport menggantikan kanvas semasa. Tiada penggabungan atau penambahan. Lukisan yang sedang dibuka telah pun disimpan dalam storan pelayar dan boleh dibuka semula dari [File Manager](../file-manager/).

## Semasa permulaan

KulmanLab membuka semula fail yang paling baru-baru ini diedit secara automatik apabila halaman dimuatkan. Jika tiada fail yang disimpan, lukisan sampel lalai dimuatkan.

## Penyelesaian masalah

| Masalah | Kemungkinan punca | Pembetulan |
|---------|-------------------|-----------|
| Kanvas kosong selepas import | Fail hanya mengandungi jenis entiti yang tidak dibaca | Entiti itu dilangkau — terminal menyenaraikan setiap jenis yang dilangkau beserta bilangan, contohnya `Tidak dapat membaca 3DFACE: 12`. Fail yang langsung bukan lukisan sah melaporkan `Tidak dapat membaca <file>: bukan fail lukisan yang sah` |
| Butang import tidak membuat apa-apa | Pelayar menyekat pemilih fail | Klik butang sekali lagi; sesetengah pelayar memerlukan isyarat pengguna baharu |
| Dimensi kelihatan salah | DXF dari alat yang menulis geometri dimensi bukan standard | Eksport semula dari aplikasi sumber menggunakan versi DXF semasa |

## Arahan berkaitan

- [Export Manager](../export-manager/) — simpan lukisan semasa sebagai DXF atau JSON, ke komputer anda atau Google Drive
- [Share](../share/) — hantar pautan yang membuka salinan lukisan
- [File Manager](../file-manager/) — semak imbas dan pulihkan lukisan yang disimpan dalam pelayar
- [New File](../new-file/) — mulakan lukisan kosong
