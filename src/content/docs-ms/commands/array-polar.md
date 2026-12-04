---
title: "Perintah ArrayPolar — salin objek mengelilingi titik pusat dalam KulmanLab CAD"
description: "Perintah ArrayPolar menyalin objek yang dipilih mengelilingi titik pusat — sejumlah item tersebar pada satu pusingan penuh atau sebahagian daripadanya, dengan salinan yang berputar semasa mengelilingi atau mengekalkan orientasi sendiri."
keywords: ["tatasusunan kutub CAD", "corak bulat CAD", "salin objek mengelilingi titik CAD", "arraypolar", "kulmanlab"]
group: edit
order: 16
---

# Array Polar

Perintah `ArrayPolar` membuat salinan objek yang dipilih mengelilingi titik pusat, tersebar sekata pada satu pusingan penuh atau sebahagian daripadanya. Yang asal ialah item pertama; setiap item lain ialah salinan yang diputar mengelilingi pusat — atau hanya dialihkan mengelilinginya, jika Putar dimatikan.

## Membuat tatasusunan kutub

1. Pilih objek, kemudian taip `LarikPolar` dalam terminal atau pilih **Array Polar** daripada juntai bawah dalam panel Edit. Jika dimulakan tanpa pilihan, ia meminta anda memilih dahulu — tekan **Enter** atau **Space** untuk mengesahkan.
2. **Klik pusat** yang dikelilingi salinan, atau taip `X,Y` dan tekan **Enter** untuk koordinat tepat.
3. Semak tatasusunan. Semua salinan dipratonton secara langsung, dan terminal memaparkan `Ubah [Bilangan=6] [Sudut=60°] [Isi=360°] [Putar=aktif]` — tekan huruf sesuatu pilihan untuk mengubahnya.
4. Tekan **Enter** atau **Space** untuk mencipta salinan. Yang asal kekal di tempatnya dan pilihan dikosongkan.

## Pilihan

| Pilihan | Kekunci | Kesan |
|---|---|---|
| Bilangan | `B` | Berapa banyak item, termasuk yang asal — nombor bulat dari 2 hingga 1024. Bermula pada 6. |
| Sudut | `S` | Darjah dari satu item ke item seterusnya, melawan arah jam; sudut negatif ikut arah jam. Sehingga 180°. |
| Isi | `I` | Darjah dari item pertama ke yang terakhir. 360 (lalai) ialah satu pusingan penuh; nombor lebih kecil menyebarkan item pada sebahagiannya. Negatif ikut arah jam. Sehingga 360°. |
| Putar | `P` | Hidup (lalai): setiap salinan berputar semasa mengelilingi. Mati: setiap salinan dialihkan ke tempatnya dan menghadap arah yang sama dengan yang asal. Beralih serta-merta — tiada nombor untuk ditaip. |

- Sudut dan Isi ialah dua cara menyatakan perkara yang sama, jadi mengubah satu menyatakan semula yang lain. Pada pusingan penuh, item terakhir berhenti satu langkah sebelum yang pertama; pada sebahagian pusingan, ia jatuh tepat pada sudut isian.
- Untuk mengubah nombor, tekan huruf pilihannya. Gesaan diisi awal dengan nilai semasa — taip untuk menggantikannya, kemudian tekan **Enter** atau **Space**; mengesahkannya tanpa perubahan membiarkan tatasusunan seperti asal.
- Bilangan hanya menerima nombor bulat; Sudut dan Isi menerima perpuluhan dan `-` di awal untuk ikut arah jam. Sudut atau isian 0 ditolak, begitu juga sudut melebihi 180° atau isian melebihi 360° — terminal menyatakan sebabnya.
- Sudut yang terlalu kecil untuk memuatkan semua item menggugurkan item yang tiada ruang, dan terminal melaporkan bilangan baharu.
- Berfungsi pada semua jenis entiti: setiap salinan ialah objek asal yang diputar mengelilingi pusat, atau dialihkan, tepat seperti yang dilakukan [Rotate](../rotate/) dan [Move](../move/).

## Rujukan papan kekunci

| Kekunci | Tindakan |
|---|---|
| `Enter` / `Space` | Sahkan pilihan, tatasusunan atau nombor yang ditaip |
| `B` `S` `I` `P` | Ubah Bilangan, Sudut atau Isi dengan menaip nombor; togol Putar |
| `0`–`9`, `.`, `-` | Taip nombor (`.` dan `-` hanya untuk Sudut dan Isi, `-` dahulu) |
| `Backspace` | Padam aksara terakhir yang ditaip |
| `Escape` | Batal |
