---
title: Match Properties — Menyalin Properti Entitas di KulmanLab CAD
description: Perintah MatchProperties menyalin warna, layer, dan properti bersama lainnya dari entitas sumber ke satu atau lebih entitas target. Mencocokkan properti dengan cara yang sama seperti alat CAD desktop.
keywords: [match properties CAD, menyalin properti entitas, MATCHPROP, cocokkan layer warna, transfer properti, kulmanlab match properties, cat properti, salin layer CAD]
group: style
order: 1
---

# Match Properties

Perintah `SalinProperti` menyalin **properti visual dan layer** dari entitas sumber ke satu atau lebih entitas target. Hanya properti yang dibagikan antara tipe entitas sumber dan target yang ditransfer — geometri tidak pernah diubah.

## Cara mengaktifkan

Klik tombol toolbar **Match Properties** (ikon roller cat) di panel Garis, atau ketik `SalinProperti` di terminal.

## Alur kerja

**Aktifkan terlebih dahulu, kemudian pilih sumber:**

1. Ketik `SalinProperti` atau klik tombol toolbar tanpa ada yang dipilih sebelumnya.
2. **Klik entitas sumber** — yang propertinya ingin Anda salin.
3. **Klik setiap entitas target** untuk menerapkan properti sumber. Anda dapat mengklik beberapa entitas satu per satu.
4. Untuk menerapkan ke grup sekaligus, **klik dua sudut kotak seleksi** di sekeliling target.
5. Tekan **Enter** atau **Escape** untuk selesai.

**Pra-pilih sumber, kemudian aktifkan:**

1. Klik satu entitas untuk memilihnya.
2. Aktifkan `SalinProperti`. Entitas yang dipilih digunakan sebagai sumber secara otomatis.
3. Klik entitas target atau seret-pilih, kemudian **Enter** atau **Escape** untuk selesai.

## Properti apa yang disalin

Apa yang disalin bergantung pada kesamaan sumber dan target:

| Properti | Disalin antara |
|----------|----------------|
| **Color**, **Layer** | Dua entitas apa pun |
| **Lineweight**, **Linetype**, **Linetype Scale** | Dua mana pun dari: garis, polyline, lingkaran, busur, elips, spline, dimensi, leader — tidak harus bertipe sama |

Ketika sumber dan target sejenis (misalnya keduanya dimensi), properti khusus tipenya juga disalin — tinggi teks, ukuran panah, pengaturan garis ekstensi, dan semacamnya, atau pola, skala, dan sudut sebuah hatch.

Geometri (koordinat, radius, panjang, dll.) tidak pernah dipengaruhi.

## Referensi keyboard

| Tombol | Aksi |
|-----|--------|
| `Enter` / `Space` | Selesaikan perintah (setelah sumber dipilih) |
| `Escape` | Selesai menerapkan (jika sumber ditetapkan) atau batal |

## Detail perilaku

- Entitas sumber itu sendiri tidak pernah dimodifikasi.
- Setiap klik atau seret-pilih langsung menerapkan properti sumber — tidak ada langkah konfirmasi.
- Seleksi area mengikuti aturan standar: seret **kanan** untuk seleksi ketat (sepenuhnya terlampir), seret **kiri** untuk seleksi persilangan (perpotongan mana pun).
- Mengklik entitas sumber sebagai target diabaikan.
- Untuk entitas dengan teks, isi teks itu sendiri, font, tebal, dan miring tidak pernah disalin. **Teks** dan **Multileader** mengambil tinggi teks sumber (run dengan tinggi sendiri diskalakan agar sesuai); **Dimensi** menyalinnya bersama properti lain, tetapi bukan penggantian teks kustom.

## Perintah terkait

- [LayerMatch](../layer-match/) — memindahkan entitas yang dipilih ke layer yang sama dengan sumber (hanya properti layer)
- [LayerMakeCurrent](../layer-make-current/) — mengatur layer gambar saat ini dari entitas yang diklik
