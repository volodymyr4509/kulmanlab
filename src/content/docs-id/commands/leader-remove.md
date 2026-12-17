---
title: "Perintah LeaderRemove — Menghapus Lengan Kepala Panah dari Multileader"
description: "Perintah LeaderRemove menghapus satu lengan kepala panah dari multileader yang memiliki dua atau lebih. Arahkan kursor dekat lengan yang akan dihapus — lengan terdekat disorot. Dogleg, teks, dan lengan yang tersisa dipertahankan."
keywords: [CAD hapus lengan leader, perintah leaderremove, hapus panah dari leader, hapus lengan multileader, kulmanlab]
group: markup
order: 3
---

# LeaderRemove

Perintah `PenunjukHapus` menghapus satu lengan kepala panah dari multileader yang ada. Label teks, dogleg, dan semua lengan yang tersisa dipertahankan — hanya lengan yang dipilih yang dihapus. Multileader dengan hanya satu lengan tidak dapat dihapus lengannya.

## Menghapus lengan

1. Ketik `PenunjukHapus` di terminal atau klik tombol toolbar **Hapus Lengan Penunjuk**.
2. **Klik multileader** yang memiliki dua atau lebih lengan (dilewati jika tepat satu penunjuk seperti itu sudah dipilih). Jika leader yang diklik hanya memiliki satu lengan, terminal menampilkan error dan menunggu seleksi yang valid.
3. **Gerakkan kursor dekat lengan** yang ingin dihapus — lengan terdekat disorot dengan penanda.
4. **Klik** untuk menghapus lengan tersebut.

Lengan dihapus dan perintah tetap pada leader yang sama, sehingga Anda bisa menghapus lengannya yang lain. Perintah berakhir sendiri saat tersisa satu lengan; tekan **Enter**, **Space**, atau **Escape** untuk selesai lebih awal. Untuk mengerjakan leader lain, jalankan perintah lagi.

```
  Sebelum:                   Sesudah:
  ◄── lengan 1                 ◄── lengan 1
       \                             \
        ●──── dogleg ──── teks        ●──── dogleg ──── teks
       /
  lengan 2 ──►  ← lengan ini dihapus
```

## Cara lengan terdekat ditentukan

Perintah mengukur jarak dari kursor ke setiap lengan — segmen lurus dari ujungnya ke dogleg. Lengan dengan jarak terkecil ditandai pada ujungnya dan akan dihapus saat diklik.

## Referensi keyboard

| Tombol | Aksi |
|-----|--------|
| `Enter` / `Space` | Selesai menghapus lengan |
| `Escape` | Batal dan reset |

## Catatan

- Leader dengan **hanya satu lengan** dilindungi — Anda harus menambahkan lengan terlebih dahulu sebelum menghapus satu.
- Posisi dogleg dan konten teks selalu dipertahankan terlepas dari lengan mana yang dihapus.

## Perintah terkait

| Perintah | Fungsi |
|---------|-------------|
| [Leader](../leader/) | Membuat multileader baru dari awal |
| [LeaderAdd](../leader-add/) | Menambahkan lengan ke multileader yang ada |
