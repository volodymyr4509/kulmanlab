---
title: Arahan Offset — Cipta Salinan Selari pada Jarak Tetap
description: Arahan Offset mencipta salinan selari Line, Circle, Arc, Ellipse, Polyline atau Spline pada jarak bertaip. Jarak dimasukkan sekali dan digunakan semula untuk berbilang offset. Klik sisi menentukan arah salinan muncul.
keywords: [arahan offset CAD, salinan selari CAD, offset garis CAD, offset bulatan CAD, offset poliline CAD, offset konsentrik, kulmanlab]
group: edit
order: 11
---

# Offset

Arahan `Offset` mencipta salinan selari entiti pada jarak tegak lurus tetap, atau mengalihkan entiti ke sana. Anda menaip jarak sekali, kemudian klik entiti dan pilih sisi — arahan kekal sedia pada jarak yang sama supaya anda boleh mengimbangi berbilang objek dalam satu sesi.

Jenis entiti yang disokong: **Line, Circle, Arc, Ellipse, Polyline** (termasuk Rectangle) dan **Spline**.

Gesaan jarak menunjukkan `[Salin=aktif]`. Taip `S` untuk mematikannya, dan setiap offset mengambil tempat objek yang anda pilih dan bukannya ditambah di sebelahnya; ia aktif semula pada kali seterusnya anda memulakan Offset. Jarak terakhir yang anda gunakan sudah diisi: tekan **Enter** untuk menggunakannya, atau terus taip yang baharu.

Offset spline dilukis sebagai spline licin baharu melalui titik pada jarak yang ditetapkan daripada asal. Di mana lengkung membengkok terlalu tajam untuk jarak itu, gelung dipotong, jadi hasilnya boleh keluar dalam beberapa bahagian.

## Menggunakan offset

1. Taip `Offset` dalam terminal atau klik butang bar alat **Offset**.
2. **Taip jarak offset** dan tekan **Enter** atau **Space**.
3. **Klik entiti** untuk diimbangi — jika entiti bukan jenis yang disokong, mesej ralat muncul dan anda boleh mengklik entiti berbeza.
4. **Gerakkan kursor** ke sisi di mana salinan harus muncul — pratonton langsung mengikuti.
5. **Klik** untuk meletakkan salinan offset.

Selepas setiap peletakan, arahan kembali ke langkah 3 pada **jarak yang sama**, sedia untuk offset seterusnya. Tekan **Enter** atau **Space** semasa menunggu untuk memilih entiti seterusnya bagi menyelesaikan arahan, atau **Escape** untuk membatalkannya.

```
  Jarak: 10

  ─────────────────    ← garis asal
  ─────────────────    ← salinan offset (10 unit di bawah)
```

## Tingkah laku offset setiap entiti

| Entiti | Bagaimana offset dikira |
|--------|------------------------|
| **Line** | Garis selari yang digeser tegak lurus kepada arah asal |
| **Circle** | Bulatan konsentrik; klik di luar → jejari lebih besar, dalam → jejari lebih kecil |
| **Arc** | Lengkok konsentrik pada jejari baru; rentang sudut yang sama dipelihara |
| **Ellipse** | Kedua-dua semi-paksi ditambah atau dikurangkan dengan jarak yang sama |
| **Polyline** | Setiap segmen diimbangi secara bebas; segmen offset bersebelahan dimimet di sudut. Di bahagian polyline yang lebih sempit daripada jarak, hasilnya boleh keluar dalam beberapa bahagian, atau tidak langsung |
| **Spline** | Lengkung yang selari dengan asal pada jarak offset |

Untuk **Circle**, **Arc**, dan **Ellipse**: jika offset ke dalam akan mengurangkan mana-mana jejari atau semi-paksi ke sifar atau di bawah, offset tidak digunakan.

## Rujukan papan kekunci

| Kekunci | Tindakan |
|---------|---------|
| `0`–`9`, `.` | Tambah digit pada nilai jarak |
| `S` | Hidupkan atau matikan Salin (gesaan jarak) |
| `Backspace` | Padam aksara terakhir yang ditaip |
| `Enter` / `Space` (semasa menaip jarak) | Sahkan jarak yang ditaip dan maju ke pemilihan entiti |
| `Enter` / `Space` (semasa senggang, menunggu entiti seterusnya) | Selesaikan arahan Offset |
| `Escape` | Batalkan arahan |

## Nota aliran kerja

Jarak kekal ditetapkan semasa arahan berjalan, dan ditawarkan semula pada kali seterusnya anda memulakannya. Ini menjadikannya cekap untuk mengimbangi banyak entiti dengan jarak yang sama — taip jarak sekali, kemudian klik dan pilih sisi untuk setiap entiti secara bergilir.

## Offset berbanding Copy

| | Offset | Copy |
|---|--------|------|
| Anjakan | Tegak lurus kepada geometri entiti | Vektor sewenang-wenangnya (asas → destinasi) |
| Entiti yang disokong | Line, Circle, Arc, Ellipse, Polyline, Spline | Semua jenis entiti |
| Input jarak | Ditaip sebelum memilih entiti | Ditaip atau diklik selepas memilih |
| Terbaik untuk | Garis selari, bulatan konsentrik, laluan masuk/keluar | Meletakkan duplikat pada kedudukan sewenang-wenangnya |
