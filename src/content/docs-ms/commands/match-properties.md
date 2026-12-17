---
title: Match Properties — Salin Sifat Entiti dalam KulmanLab CAD
description: Arahan MatchProperties menyalin warna, lapisan, dan sifat kongsi lain dari entiti sumber ke satu atau lebih entiti sasaran. Memadankan sifat dengan cara yang sama seperti alat CAD desktop.
keywords: [padankan sifat CAD, salin sifat entiti, MATCHPROP, padankan lapisan warna, pindahkan sifat, padankan sifat kulmanlab, cat sifat, salin lapisan CAD]
group: style
order: 1
---

# Match Properties

Arahan `SalinSifat` menyalin **sifat visual dan lapisan** dari entiti sumber ke satu atau lebih entiti sasaran. Hanya sifat yang dikongsi antara jenis entiti sumber dan sasaran yang dipindahkan — geometri tidak pernah berubah.

## Cara mengaktifkan

Klik butang bar alat **Match Properties** (ikon penggelek cat) dalam panel Garisan, atau taip `SalinSifat` dalam terminal.

## Aliran kerja

**Aktifkan dahulu, kemudian pilih sumber:**

1. Taip `SalinSifat` atau klik butang bar alat tanpa apa-apa yang dipra-pilih.
2. **Klik entiti sumber** — yang sifatnya ingin anda salin.
3. **Klik setiap entiti sasaran** untuk menggunakan sifat sumber. Anda boleh mengklik berbilang entiti satu demi satu.
4. Untuk menggunakan pada kumpulan sekaligus, **klik dua bucu kotak pemilihan** di sekeliling sasaran.
5. Tekan **Enter** atau **Escape** untuk selesai.

**Pra-pilih sumber, kemudian aktifkan:**

1. Klik satu entiti untuk memilihnya.
2. Aktifkan `SalinSifat`. Entiti yang dipilih digunakan sebagai sumber secara automatik.
3. Klik entiti sasaran atau pilih-seret, kemudian **Enter** atau **Escape** untuk selesai.

## Sifat yang disalin

Apa yang disalin bergantung pada persamaan antara sumber dan sasaran:

| Sifat | Disalin antara |
|-------|----------------|
| **Color**, **Layer** | Mana-mana dua entiti |
| **Lineweight**, **Linetype**, **Linetype Scale** | Mana-mana dua daripada: garis, poliline, bulatan, lengkok, elips, spline, dimensi, leader — tidak perlu daripada jenis yang sama |

Apabila sumber dan sasaran daripada jenis yang sama (cth. kedua-duanya dimensi), sifat khusus jenisnya turut disalin — ketinggian teks, saiz anak panah, tetapan garis sambungan dan seumpamanya, atau corak, skala dan sudut hatch.

Geometri (koordinat, jejari, panjang, dll.) tidak pernah terjejas.

## Rujukan papan kekunci

| Kekunci | Tindakan |
|---------|---------|
| `Enter` / `Space` | Selesaikan arahan (setelah sumber dipilih) |
| `Escape` | Selesai menggunakan (jika sumber ditetapkan) atau batal |

## Butiran tingkah laku

- Entiti sumber itu sendiri tidak pernah diubah suai.
- Setiap klik atau pilih-seret menggunakan sifat sumber serta-merta — tiada langkah pengesahan.
- Pemilihan kawasan mengikut peraturan standard: seret **kanan** untuk pemilihan ketat (terlampir sepenuhnya), seret **kiri** untuk pemilihan silang (mana-mana persimpangan).
- Mengklik entiti sumber sebagai sasaran diabaikan.
- Untuk entiti yang mempunyai teks, teks itu sendiri, fon, tebal dan italik tidak pernah disalin. **Teks** dan **Pelbagai Pemimpin** mengambil ketinggian teks sumber (larian dengan ketinggian sendiri diskalakan supaya sepadan); **Dimensi** menyalinnya bersama sifat lain, tetapi bukan penggantian teks tersuai.

## Arahan berkaitan

- [LayerMatch](../layer-match/) — pindahkan entiti yang dipilih ke lapisan yang sama seperti sumber (hanya sifat lapisan)
- [LayerMakeCurrent](../layer-make-current/) — tetapkan lapisan lukisan semasa dari entiti yang diklik
