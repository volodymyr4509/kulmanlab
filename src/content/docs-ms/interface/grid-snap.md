---
title: Grid & Snap — Selaraskan Lukisan ke Grid Tetap
description: Togel Grid dan Snap dalam KulmanLab CAD melapisi grid rujukan pada kanvas dan mengunci pergerakan kursor ke titik grid. Jarak grid menyesuaikan secara automatik kepada paras zum semasa supaya ia sentiasa menunjukkan nilai model yang bundar.
keywords: [CAD grid, snap ke grid, jarak grid, bantuan lukisan, kulmanlab, titik grid, snap ortogon]
group: interface
order: 1
---

# Grid & Snap

Dua butang togel dalam bar kawalan membolehkan anda melapisi grid rujukan dan mengunci kursor ke persimpangannya semasa melukis.

| Butang | Fungsinya |
|--------|-----------|
| **Grid** (*Tunjuk grid*) | Menunjukkan grid garisan pada kanvas |
| **Snap** (*Snap ke grid*) | Mengunci kursor ke titik grid terdekat apabila tiada snap geometri terpakai, dan memaparkan titik itu sebagai dot |

Kedua-dua togol adalah bebas: anda boleh menunjukkan grid tanpa snap, atau snap dengan Grid dimatikan. Selagi Snap hidup, dotnya tetap dipaparkan.

## Mengaktifkan grid dan snap

Klik butang **Tunjuk grid** atau **Snap ke grid** dalam bar kawalan (butang itu berupa tanda; halakan kursor untuk melihat namanya). Keadaan aktif diserlahkan. Tetapan berterusan merentasi sesi. **Grid** hidup dan **Snap** mati pada mulanya. Kedua-duanya juga ada dalam kumpulan **Grid** tetingkap [Tetapan lukisan](../../commands/object-snap-settings/), dan snap objek — termasuk suis **Snap objek**, **F3** — turut dihuraikan di sana.

Apabila **Snap** diaktifkan, grid secara automatik menukar paparannya dari garis ke **titik** — titik-titik menandakan titik tepat yang akan disnapkan oleh kursor.

## Jarak grid adaptif

Jarak grid menyesuaikan secara automatik semasa anda zum supaya garisan grid sentiasa selesa jaraknya pada skrin (~40 px). Langkahnya sentiasa nombor yang "bagus" — gandaan 1, 2, atau 5 pada mana-mana kuasa sepuluh:

| Contoh zum / skala model | Langkah grid |
|--------------------------|--------------|
| Zum keluar (kawasan besar) | 100, 500, 1000 … |
| Zum sederhana | 10, 20, 50 … |
| Zum masuk (butiran halus) | 1, 2, 5 … |
| Sangat dekat | 0.1, 0.2, 0.5 … |

Ini bermakna setiap titik snap jatuh pada koordinat bundar dalam ruang model — tiada offset titik terapung yang terkumpul.

## Keutamaan snap

**Snap ke lukisan sentiasa mendapat keutamaan berbanding grid.** Kursor snap ke titik grid hanya apabila ia tidak berhampiran mana-mana calon snap geometri (titik akhir, titik tengah, pusat, persimpangan, atau snap objek yang anda hidupkan seperti tangen atau serenjang). Snap grid ditandakan dengan tanda tambah warna aksen, manakala snap ke lukisan berwarna hijau.

Ini bermakna anda boleh melukis dengan snap ke grid diaktifkan dan masih snap dengan tepat ke geometri sedia ada apabila kursor cukup hampir dengannya. Grid adalah sandaran, bukan pengatasan.

## Mod susun atur

- **Ruang model** — titik atau garis memenuhi keseluruhan kawasan kanvas yang kelihatan.
- **Ruang susun atur (kertas)** — dengan Snap hidup, dot meliputi segi empat tepat kertas, berjarak dan disnap dalam unit kertas. Dengan hanya Grid hidup, kertas itu sendiri tiada grid.
- **Viewport** — dengan Grid hidup dan Snap mati, setiap viewport memaparkan garisan grid dalam koordinat model pada skala viewport.

## Aliran kerja tipikal

1. Hidupkan **Grid** dan **Snap** sebelum memulakan lukisan yang memerlukan jarak tetap.
2. Zum ke paras di mana langkah grid sepadan dengan gandaan yang anda inginkan (cth. zum sehingga titik berjauhan 10 unit).
3. Lukis — kursor snap ke titik grid secara automatik. Geometri sedia ada masih mensnap secara normal apabila anda hampir dengannya.
4. Matikan **Snap** apabila anda memerlukan pergerakan kursor bebas atau ingin mensnap hanya ke geometri.
