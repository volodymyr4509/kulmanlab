---
title: "LeaderRemove — Buang Lengan Kepala Anak Panah daripada Multileader"
description: "Arahan LeaderRemove membuang satu lengan kepala anak panah dari pelbagai pemimpin yang mempunyai dua atau lebih. Tuding berhampiran lengan yang ingin dibuang — lengan yang paling hampir diserlahkan. Dogleg, teks, dan lengan yang tinggal dipelihara."
keywords: [CAD buang lengan pemimpin, arahan leaderremove, buang anak panah dari pemimpin, padam lengan pelbagai pemimpin, kulmanlab]
group: markup
order: 3
---

# LeaderRemove

Arahan `PenunjukBuang` membuang satu lengan kepala anak panah daripada pelbagai pemimpin sedia ada. Label teks, dogleg, dan semua lengan yang tinggal dipelihara — hanya lengan yang dipilih dipadam. Pelbagai pemimpin dengan hanya satu lengan tidak boleh dibuang lengannya.

## Membuang lengan

1. Taip `PenunjukBuang` dalam terminal atau klik butang bar alat **Buang Lengan Penunjuk**.
2. **Klik pelbagai pemimpin** yang mempunyai dua atau lebih lengan (dilangkau jika tepat satu penunjuk sebegitu sudah dipilih). Jika pemimpin yang diklik hanya mempunyai satu lengan, terminal menunjukkan ralat dan menunggu pemilihan yang sah.
3. **Gerakkan kursor berhampiran lengan** yang ingin dibuang — lengan yang paling hampir diserlahkan dengan penanda.
4. **Klik** untuk membuang lengan tersebut.

Lengan dibuang dan arahan kekal pada pemimpin yang sama, jadi anda boleh membuang lebih banyak lengannya. Ia tamat sendiri apabila tinggal satu lengan; tekan **Enter**, **Space** atau **Escape** untuk selesai lebih awal. Untuk bekerja pada pemimpin lain, jalankan arahan sekali lagi.

```
  Sebelum:                   Selepas:
  ◄── lengan 1               ◄── lengan 1
       \                           \
        ●──── dogleg ──── teks      ●──── dogleg ──── teks
       /
  lengan 2 ──►  ← lengan ini dibuang
```

## Bagaimana lengan yang paling hampir ditentukan

Arahan mengukur jarak dari kursor ke setiap lengan — segmen lurus dari hujungnya ke dogleg. Lengan dengan jarak terkecil ditanda pada hujungnya dan akan dibuang semasa diklik.

## Rujukan papan kekunci

| Kekunci | Tindakan |
|---------|---------|
| `Enter` / `Space` | Selesai membuang lengan |
| `Escape` | Batal dan tetapkan semula |

## Nota

- Pemimpin dengan **hanya satu lengan** dilindungi — anda mesti menambah lengan dahulu sebelum membuang satu.
- Kedudukan dogleg dan kandungan teks sentiasa dipelihara tanpa mengira lengan yang dibuang.

## Arahan berkaitan

| Arahan | Fungsinya |
|--------|-----------|
| [Leader](../leader/) | Cipta pelbagai pemimpin baharu dari awal |
| [LeaderAdd](../leader-add/) | Tambah lengan pada pelbagai pemimpin sedia ada |
