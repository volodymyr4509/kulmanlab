---
title: Pemilih Linetype Bar Alat — Kawal Corak Dashes
description: Pemilih linetype dalam bar alat KulmanLab CAD menetapkan corak dash yang digunakan pada semua entiti yang baru dilukis. Menyokong semua linetype yang dimuatkan dari fail DXF semasa ditambah linetype terbina dalam, From Layer (ByLayer) dan Continuous.
keywords: [CAD linetype, corak dash, garis putus-putus, DXF linetype, ByLayer linetype, kulmanlab]
group: interface
order: 4
---

# Linetype

Cip **linetype** dalam bar alat mengawal corak dash yang ditetapkan pada setiap entiti baharu yang anda lukis. Klik padanya untuk membuka dropdown pemilih.

## Pilihan

| Nilai | Maksud |
|-------|--------|
| **From Layer** | Entiti mewarisi linetype yang ditakrifkan pada lapisannya. Ditunjukkan sebagai `ByLayer` dalam DXF. |
| **Continuous** | Garis padu tidak terputus — tiada corak dash. |
| **Linetype bernama** | Mana-mana linetype putus-putus dalam lukisan (cth. `DASHED`, `CENTER`, `HIDDEN`, `PHANTOM`, …). Dropdown menunjukkan pratonton langsung setiap corak dan rentetan takrifannya. |

## Cara ia digunakan

Linetype yang dipilih digunakan pada setiap entiti yang dicipta selepas perubahan. Ia tidak menjejaskan entiti sedia ada secara retroaktif.

Untuk menukar linetype entiti sedia ada, pilihnya dan edit medan **Linetype** dalam panel sifat, atau gunakan [MatchProperties](../../commands/match-properties/) untuk menyalinnya dari entiti lain.

## Skala linetype

Setiap entiti juga mempunyai sifat **Linetype Scale** (lalai `1`). Corak dash didarab dengan faktor ini. Nilai `2` menjadikan dashes dua kali lebih panjang; `0.5` menjadikannya separuh panjang. Edit dalam panel sifat selepas memilih entiti.

## Linetype yang tersedia

Dropdown menyenaraikan linetype lukisan semasa. Lukisan baharu sudah mempunyai set standard — `ACAD_ISO02W100` hingga `ACAD_ISO15W100`, serta `BORDER`, `CENTER`, `DASHDOT`, `DASHED`, `DIVIDE`, `DOT`, `HIDDEN` dan `PHANTOM` dengan saiz `2` dan `X2`. Apabila anda mengimport DXF, linetype dalam jadual `LTYPE` didahulukan, diikuti mana-mana linetype standard yang tidak dinamakan oleh fail.

Jika anda memerlukan linetype yang tidak ada dalam senarai, import fail DXF yang mengandunginya — linetype itu kemudian muncul dalam pemilih untuk lukisan tersebut.

## Keserasian DXF

Nama linetype disimpan sebagai rentetan dalam rekod entiti. `ByLayer` dan `ByBlock` ialah nilai sentinel DXF standard. Linetype bernama serta corak dash, jurang dan titiknya dikekalkan semasa eksport. Bentuk atau teks yang dibenamkan dalam linetype kompleks tidak dikekalkan.
