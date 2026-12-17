---
title: Pemilih Linetype di Toolbar — Mengontrol Pola Garis Putus-Putus
description: Pemilih tipe garis di toolbar KulmanLab CAD mengatur pola garis putus-putus yang diterapkan ke semua entitas yang baru digambar. Mendukung semua tipe garis yang dimuat dari file DXF saat ini ditambah tipe garis bawaan, From Layer (ByLayer), dan Continuous.
keywords: [CAD tipe garis, pola garis putus, garis putus-putus, DXF tipe garis, ByLayer tipe garis, kulmanlab]
group: interface
order: 4
---

# Linetype

Chip **linetype** di toolbar mengontrol pola garis putus-putus yang ditetapkan ke setiap entitas baru yang Anda gambar. Klik untuk membuka dropdown pemilih.

## Opsi

| Nilai | Arti |
|-------|---------|
| **From Layer** | Entitas mewarisi tipe garis yang ditentukan pada layer-nya. Ditampilkan sebagai `ByLayer` dalam DXF. |
| **Continuous** | Garis solid tanpa putus — tidak ada pola garis putus. |
| **Tipe garis bernama** | Tipe garis putus-putus apa pun di dalam gambar (mis. `DASHED`, `CENTER`, `HIDDEN`, `PHANTOM`, …). Dropdown menampilkan pratinjau langsung dari setiap pola dan string definisinya. |

## Cara penerapannya

Tipe garis yang dipilih diterapkan ke setiap entitas yang dibuat setelah perubahan. Ini tidak secara retroaktif memengaruhi entitas yang ada.

Untuk mengubah tipe garis entitas yang ada, pilih mereka dan edit field **Linetype** di panel properti, atau gunakan [MatchProperties](../../commands/match-properties/) untuk menyalinnya dari entitas lain.

## Skala tipe garis

Setiap entitas juga memiliki properti **Linetype Scale** (default `1`). Pola garis putus dikalikan dengan faktor ini. Nilai `2` membuat garis putus dua kali lebih panjang; `0.5` membuatnya setengah panjang. Edit di panel properti setelah memilih entitas.

## Tipe garis yang tersedia

Dropdown mencantumkan tipe garis milik gambar saat ini. Gambar baru sudah memiliki set standar — `ACAD_ISO02W100` hingga `ACAD_ISO15W100`, serta `BORDER`, `CENTER`, `DASHDOT`, `DASHED`, `DIVIDE`, `DOT`, `HIDDEN`, dan `PHANTOM` beserta ukuran `2` dan `X2`-nya. Saat Anda mengimpor DXF, tipe garis dalam tabel `LTYPE`-nya muncul lebih dulu, diikuti tipe standar yang tidak disebut file tersebut.

Jika Anda memerlukan tipe garis yang tidak ada dalam daftar, impor file DXF yang berisinya — tipe garis tersebut kemudian muncul dalam pemilih untuk gambar itu.

## Kompatibilitas DXF

Nama tipe garis disimpan sebagai string dalam rekaman entitas. `ByLayer` dan `ByBlock` adalah nilai sentinel DXF standar. Tipe garis bernama beserta pola garis, celah, dan titiknya dipertahankan saat diekspor. Bentuk atau teks yang tertanam dalam tipe garis kompleks tidak.
