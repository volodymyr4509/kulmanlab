---
title: Share — Kirim Tautan yang Membuka Salinan Gambar Anda lewat Google Drive
description: "Jendela Share menyimpan gambar ke Google Drive Anda dan membuat tautan. Siapa pun yang memiliki tautan membuka salinannya sendiri di KulmanLab, tanpa masuk akun, dan gambar Anda tidak pernah berubah."
keywords: [bagikan gambar CAD, bagikan tautan DXF, bagikan gambar online, bagikan CAD Google Drive, kirim tautan file CAD, KulmanLab share, lihat gambar CAD lewat tautan, berbagi lewat tautan]
group: file
order: 5
---

# Share

Perintah `Bagikan` membuat tautan ke gambar saat ini. Aktifkan **Berbagi lewat tautan** dan KulmanLab menyimpan gambar ke Google Drive Anda lalu memberi Anda tautan; siapa pun yang membukanya mendapat **salinan miliknya sendiri** di browser, tanpa masuk akun. Apa pun yang mereka ubah tidak sampai ke gambar Anda.

## Cara membagikan gambar

1. Klik **Bagikan via Google Drive** di kanan atas layar, atau ketik `Bagikan` di terminal. Jendela **Bagikan** terbuka.
2. Aktifkan **Berbagi lewat tautan**. Pertama kali, Google membuka jendela masuk yang meminta akses ke file yang disimpan KulmanLab di Drive Anda.
3. KulmanLab menyimpan gambar dan menampilkan tautannya. Klik **Salin** dan kirim ke siapa pun yang perlu melihat gambar.

Tutup jendela dengan ✕, dengan mengklik di luarnya, atau dengan `Escape`. Tautan tetap berfungsi setelah jendela ditutup.

## Yang ditampilkan jendela

- **Gambarnya.** Nama berkasnya, dengan jumlah **Objek**, **Lapisan**, dan **Tata letak** serta **Ukuran**-nya, sehingga Anda bisa melihat apa yang dibagikan.
- **Berbagi lewat tautan.** Sakelarnya. Nonaktif, gambar tidak dibagikan. Aktif, siapa pun yang memiliki tautan dapat membuka salinan.
- **Penjelasan singkat.** Gambar disimpan sebagai file di folder KulmanLab pada Google Drive Anda, dan KulmanLab hanya dapat melihat file yang ia simpan sendiri di sana. Orang membuka tautan di KulmanLab tanpa masuk akun, masing-masing mendapat salinannya sendiri, dan menonaktifkan berbagi atau menghapus file membuat tautan tidak lagi membuka gambar.
- **Status sinkronisasi dan tautan,** setelah berbagi aktif (di bawah).

## Menjaga tautan tetap mutakhir

Tautan membuka gambar **seperti saat terakhir Anda menyinkronkan**, bukan seperti sekarang. Setelah berbagi aktif, jendela menampilkan *Disinkronkan dengan Google Drive* beserta waktunya, dan membandingkan file dengan gambar Anda berdasarkan isinya:

| Pesan | Artinya |
|---|---|
| Tautan membuka gambar seperti saat ini | Tidak ada yang berubah sejak sinkronisasi terakhir. |
| Gambar sudah berubah sejak itu. Sinkronkan untuk membagikan perubahannya. | Anda telah mengeditnya. Tombol **Sinkronkan sekarang** menjadi tombol yang disorot. |

Klik **Sinkronkan sekarang** untuk menyimpan gambar ke file Drive yang sama lagi. Tautannya sendiri tidak pernah berubah.

File itu adalah JSON dari gambar, file yang sama yang ditulis [Export Manager](../export-manager/) ke Drive saat Anda mengekspor gambar itu sebagai JSON, sehingga mengekspor di sana juga memperbarui apa yang dibuka tautan.

## Yang dilihat orang lain

Membuka tautan memuat KulmanLab, membaca file dari Drive, dan menyimpannya sebagai **gambar baru di browser mereka sendiri**. Terminal memberi tahu mereka: *{file} yang dibagikan kepada Anda telah dibuka: ini salinan milik Anda di browser ini, dan aslinya tidak berubah.* Bilah alamat kembali ke alamat aplikasi sendiri, dan gambar disimpan di [File Manager](../file-manager/) mereka seperti gambar lainnya.

Tautan yang ditempel di tab tempat KulmanLab sudah terbuka juga membuka gambar di sana. Jika tautan dinonaktifkan atau file dihapus, mereka mendapat peringatan, *Gambar bersama ini tidak bisa dibuka lagi*, dan gambar terbaru mereka terbuka seperti biasa. Jika koneksi mereka gagal, peringatan meminta memeriksanya dan membuka tautan lagi.

## Menghentikan berbagi

Nonaktifkan **Berbagi lewat tautan**, atau hapus file dari Google Drive Anda. Tautan berhenti membuka gambar. Salinan yang sudah dibuat orang tetap milik mereka.

## Jika berbagi gagal

| Pesan | Yang perlu dilakukan |
|---|---|
| Google tidak mengizinkan tautan publik untuk file ini | Akun kantor dan sekolah sering memblokir berbagi di luar organisasi. Gunakan akun pribadi, atau [ekspor](../export-manager/) file dan kirim saja. |
| Akses ke Google Drive tidak diizinkan | Anda menutup atau menolak jendela Google. Aktifkan sakelar lagi dan izinkan akses. |
| Jendela masuk Google diblokir | Izinkan pop-up untuk situs ini, lalu coba lagi. |

## Perlu diketahui

- File di Drive diatur ke **siapa pun yang memiliki tautan dapat melihat**. Bagikan tautan hanya kepada orang yang boleh melihat gambar.
- Berbagi memerlukan Google. Di negara tempat Google tidak dapat dijangkau, tombol Bagikan dan perintah `Bagikan` tidak ditampilkan.

## Perintah terkait

- [Export Manager](../export-manager/) — simpan DXF atau JSON ke komputer atau Google Drive
- [Import](../import/) — buka gambar dari komputer atau Google Drive
- [File Manager](../file-manager/) — gambar yang disimpan di browser Anda, termasuk salinan bersama yang Anda buka
