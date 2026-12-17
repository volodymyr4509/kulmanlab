---
title: Leader — Anotasi Multileader dengan Kepala Panah dan Teks
description: "Perintah Leader menggambar multileader dengan mata panah, siku, dan teks. Penunjuk baru menggunakan GayaPetunjuk aktif dan disimpan ke DXF."
keywords: [perintah leader CAD, anotasi multileader, leader CAD, anotasi label panah, dogleg leader, arah teks CAD, kulmanlab]
group: markup
order: 1
---

# Leader

Perintah `Penunjuk` menggambar anotasi multileader dalam empat langkah: kepala panah yang menyentuh fitur, garis leader yang membelok pada dogleg, jangkar teks, dan label yang diketik. Label diketik di editor teks.

## Anatomi multileader

```
  ◄── ujung kepala panah  (langkah 2 — menyentuh fitur)
      \
       \  garis leader
        \
         ●──── dogleg (langkah 3) ──── jangkar teks (langkah 4)
                                    Teks label  (langkah 5)
```

- **Ujung kepala panah** — ujung runcing yang ditempatkan pada fitur yang dianotasi.
- **Dogleg** — siku di mana garis leader membelok ke arah teks.
- **Jangkar teks** — posisi label. Teks disejajarkan ke kiri atau kanan secara otomatis.

## Menggambar leader

1. Ketik `Penunjuk` di terminal atau klik tombol toolbar **Leader**.
2. **Klik ujung kepala panah**, atau ketik `X,Y` dan tekan **Enter** untuk koordinat tepat.
3. **Klik dogleg** — tikungan di leader. Penguncian sudut berlaku (langkah yang diatur dengan **ANGL**, 45° secara bawaan); ketik panjang dan tekan **Enter** untuk penempatan tepat. Atau ketik `X,Y` untuk memasukkan koordinat absolut.
4. **Klik posisi teks** — tempat label dijangkarkan. Opsi yang sama berlaku: klik, kunci sudut + panjang, atau `X,Y`.
5. **Ketik label** di editor teks, yang terbuka di posisi teks. Tekan **Escape** untuk mengonfirmasi dan menutup editor.

## Entri koordinat (semua fase pengambilan titik)

Pada langkah pengambilan titik mana pun (ujung, dogleg, posisi teks), Anda dapat mengetik koordinat tepat alih-alih mengklik:

1. Ketik nilai X (digit, `.`, atau `-`).
2. Tekan `,` — terminal menampilkan `[X], [Y{kursor}]` mengonfirmasi X terkunci.
3. Ketik nilai Y.
4. Tekan **Enter** untuk menempatkan titik.

## Penguncian sudut (langkah 3 dan 4)

Setelah setiap titik yang ditempatkan, perintah snap ke langkah pelacakan sudut (45° secara bawaan) ketika kursor cukup jauh. Saat terkunci:
- Pratinjau snap ke sumbu.
- Ketik panjang dan tekan **Enter** untuk menempatkan titik berikutnya pada jarak tepat tersebut.

Penguncian sudut dan entri koordinat bersifat saling eksklusif — setelah Anda mengetik digit tanpa `,` sebelumnya, perintah menginterpretasikannya sebagai jarak (kunci sudut harus aktif). Untuk memasukkan koordinat absolut, mulai dengan angka X diikuti koma.

## Pengeditan label teks

Label diketik di [editor teks](../../interface/text-editor/) yang sama dengan yang dipakai [Text](../text/), dalam mode **kaya**: **Enter** menyisipkan jeda baris dan **Escape** mengonfirmasi label serta menutup editor.

## Arah teks otomatis

Penyelarasan teks menyesuaikan dengan posisi kursor relatif terhadap dogleg:

| Posisi kursor | Arah teks |
|-----------------|---------------|
| Di sebelah **kanan** dogleg | Kiri-ke-kanan dari jangkar teks |
| Di sebelah **kiri** dogleg | Kanan-ke-kiri (dijangkarkan di sisi kanan) |

Tidak perlu penyesuaian manual — gerakkan kursor ke sisi di mana Anda ingin label dan itu akan disejajarkan dengan benar.

## Referensi keyboard

**Fase titik (ujung, dogleg, posisi teks)**

| Tombol | Aksi |
|-----|--------|
| `0`–`9`, `.`, `-` | Mulai mengetik koordinat X (kemudian `,` untuk mengunci X dan memasukkan Y) |
| `,` | Konfirmasi X dan pindah ke entri Y |
| `0`–`9`, `.`, `-` | Membangun jarak saat sudut terkunci |
| `Backspace` | Hapus karakter terakhir yang diketik |
| `Enter` | Konfirmasi koordinat atau jarak yang diketik |

Saat editor teks terbuka, tombolnya sendiri yang berlaku — lihat [Text Editor](../../interface/text-editor/).

| Tombol | Aksi |
|-----|--------|
| `Escape` | Batalkan perintah (fase titik), atau konfirmasi label (editor teks) |

## Mengedit leader yang ada

**Klik dua kali** multileader yang ditempatkan untuk membuka kembali editor teks dalam mode **kaya**. Dalam mode kaya Anda dapat menerapkan tebal, miring, dan penggantian font atau tinggi per karakter, serta menyisipkan jeda baris dengan `Enter`. Tekan **Escape** untuk mengonfirmasi dan menutup.

Lihat [Text Editor — mode kaya](../../interface/text-editor/#mode-kaya) untuk referensi lengkap.

## Menambah dan menghapus lengan

- Untuk menambahkan lengan kepala panah tambahan ke leader yang ada: [LeaderAdd](../leader-add/)
- Untuk menghapus lengan dari leader yang memiliki dua atau lebih: [LeaderRemove](../leader-remove/)
- Untuk memilih bawaan mata panah, landasan, lekatan, dan teks bagi leader baru: [LeaderStyle](../leader-style/)

## Kompatibilitas DXF

KulmanLab membaca dan menulis entitas `MULTILEADER` serta rekaman `MLEADERSTYLE` bernama. Mata panah, lengan, geometri landasan, teks dan formatnya, lekatan, rotasi, dan bingkai dipertahankan jika didukung DXF. Penunjuk tidak tertaut ke gaya bernama: penunjuk yang diekspor merujuk `Standard`.
