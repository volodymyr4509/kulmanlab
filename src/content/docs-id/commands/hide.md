---
title: "Perintah SembunyikanObjek — Menyembunyikan objek yang Anda pilih"
description: "Perintah Hide menyembunyikan objek yang Anda pilih dan membiarkan yang lain, hanya untuk sesi ini — tidak ada yang dihapus, diubah, atau disimpan."
keywords: ["sembunyikan objek CAD", "sembunyikan entitas", "kulmanlab"]
group: layer
order: 7
---

# Hide

Perintah `SembunyikanObjek` menyembunyikan **objek yang Anda pilih**, membiarkan yang lain apa adanya. Tidak ada yang dihapus atau diubah. Gunakan [Unisolate](../unisolate/) untuk menampilkannya lagi.

## Penggunaan

1. Ketik `SembunyikanObjek`, atau pilih **SembunyikanObjek** dari daftar di bawah tanda isolasi di bilah.
2. Klik objek yang akan disembunyikan, atau klik dua sudut kotak. Klik objek terpilih sekali lagi untuk mengeluarkannya dari daftar.
3. Tekan **Enter** atau **Space**. Objek terpilih menghilang, dan terminal menyebutkan berapa yang disembunyikan.

Jika objek sudah terpilih saat Anda memulai, perintah langsung dijalankan pada objek tersebut.

## Arti tersembunyi

Objek tersembunyi tidak digambar, tidak bisa diklik atau dipilih, tidak menjadi target snap, tidak dicetak, dan tidak dipakai sebagai batas hatch. [Fit](../fit/) dan area muat-semua di jendela cetak juga mengabaikannya.

## Hanya untuk sesi ini

Penyembunyian tidak pernah disimpan. Membuka gambar lain, atau membuka ulang gambar ini, menampilkan semuanya, dan [ekspor](../export-manager/) menyertakan setiap objek. Selama ada yang tersembunyi, tanda isolasi di bilah menyala dengan warna aksen.

---

*Terkait: [Isolate](../isolate/), [Unisolate](../unisolate/), [LayerIsolate](../layer-isolate/)*
