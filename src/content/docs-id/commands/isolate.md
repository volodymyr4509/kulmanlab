---
title: "Perintah IsolasiObjek — Menampilkan hanya objek yang Anda pilih"
description: "Perintah Isolate menyembunyikan semua yang ada di ruang tempat Anda menggambar kecuali objek yang Anda pilih, hanya untuk sesi ini — tidak ada yang dihapus, diubah, atau disimpan."
keywords: ["isolasi objek CAD", "sembunyikan yang lain", "fokus pada objek", "kulmanlab"]
group: layer
order: 6
---

# Isolate

Perintah `IsolasiObjek` menyembunyikan semua yang ada di ruang tempat Anda menggambar **kecuali objek yang Anda pilih**, sehingga Anda bisa mengerjakan satu bagian dari gambar yang padat. Tidak ada yang dihapus atau diubah. Gunakan [Unisolate](../unisolate/) untuk memunculkan kembali semuanya.

## Penggunaan

1. Ketik `IsolasiObjek`, atau pilih **Isolasi objek** dari daftar di bawah tanda isolasi di bilah (persegi, lingkaran, dan segitiga).
2. Klik objek yang tetap ditampilkan, atau klik dua sudut kotak. Klik objek terpilih sekali lagi untuk mengeluarkannya dari daftar.
3. Tekan **Enter** atau **Space**. Semua yang lain menghilang.

Jika objek sudah terpilih saat Anda memulai, perintah langsung dijalankan pada objek tersebut. Jika tidak ada yang dipilih, Enter melaporkan bahwa tidak ada objek terpilih.

## Arti tersembunyi

Objek tersembunyi tidak digambar, tidak bisa diklik atau dipilih, tidak menjadi target snap, tidak dicetak, dan tidak dipakai sebagai batas hatch. [Fit](../fit/) dan area muat-semua di jendela cetak juga mengabaikannya, sehingga bagian yang diisolasi memenuhi tampilan dan halaman.

## Hanya untuk sesi ini

Penyembunyian tidak pernah disimpan. Membuka gambar lain, atau membuka ulang gambar ini, menampilkan semuanya, dan [ekspor](../export-manager/) menyertakan setiap objek. Selama ada yang tersembunyi, tanda isolasi di bilah menyala dengan warna aksen.

## Catatan

- Perintah ini bekerja pada ruang tempat Anda menggambar: Model, atau layout aktif.
- Untuk menyembunyikan objek yang Anda pilih, lihat [Hide](../hide/). Untuk bekerja dengan layer alih-alih objek, lihat [LayerIsolate](../layer-isolate/).

---

*Terkait: [Hide](../hide/), [Unisolate](../unisolate/), [LayerIsolate](../layer-isolate/)*
