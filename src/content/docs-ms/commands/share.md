---
title: Share — Hantar Pautan yang Membuka Salinan Lukisan Anda melalui Google Drive
description: "Tetingkap Kongsi menyimpan lukisan ke Google Drive anda dan membuat pautan. Sesiapa yang mempunyai pautan membuka salinan sendiri dalam KulmanLab, tanpa log masuk, dan lukisan anda tidak pernah berubah."
keywords: [kongsi lukisan CAD, kongsi pautan DXF, kongsi lukisan dalam talian, perkongsian CAD Google Drive, hantar pautan fail CAD, perkongsian KulmanLab, lihat lukisan CAD melalui pautan, perkongsian pautan]
group: file
order: 5
---

# Share

Perintah `Kongsi` membuat pautan ke lukisan semasa. Hidupkan **Perkongsian pautan** dan KulmanLab menyimpan lukisan ke Google Drive anda serta memberi anda pautan; sesiapa yang membukanya mendapat **salinan sendiri** dalam pelayar mereka, tanpa log masuk. Tiada apa yang mereka ubah sampai ke lukisan anda.

## Cara berkongsi lukisan

1. Klik **Kongsi melalui Google Drive** di bahagian atas kanan skrin, atau taip `Kongsi` dalam terminal. Tetingkap **Kongsi** terbuka.
2. Hidupkan **Perkongsian pautan**. Kali pertama, Google membuka tetingkap log masuk yang meminta akses kepada fail yang disimpan KulmanLab dalam Drive anda.
3. KulmanLab menyimpan lukisan dan menunjukkan pautan. Klik **Salin** dan hantarkannya kepada sesiapa yang patut melihat lukisan itu.

Tutup tetingkap dengan ✕, dengan mengklik di luarnya, atau dengan `Escape`. Pautan terus berfungsi selepas tetingkap ditutup.

## Apa yang dipaparkan tetingkap

- **Lukisan.** Nama failnya, dengan bilangan **Objek**, **Lapisan** dan **Susun atur** serta **Saiz**nya, supaya anda dapat melihat apa yang dikongsi.
- **Perkongsian pautan.** Suis. Mati, lukisan tidak dikongsi. Hidup, sesiapa yang mempunyai pautan boleh membuka salinan.
- **Penjelasan ringkas.** Lukisan disimpan sebagai fail dalam folder KulmanLab di Google Drive anda, dan KulmanLab hanya boleh melihat fail yang disimpannya sendiri di situ. Orang membuka pautan dalam KulmanLab tanpa log masuk, setiap orang mendapat salinan sendiri, dan mematikan perkongsian atau memadam fail menghentikan pautan daripada membuka lukisan.
- **Status segerak dan pautan,** apabila perkongsian dihidupkan (di bawah).

## Memastikan pautan terkini

Pautan membuka lukisan **seperti semasa anda terakhir menyegerak**, bukan seperti sekarang. Apabila perkongsian dihidupkan, tetingkap menyatakan *Disegerakkan dengan Google Drive* bersama masanya, dan membandingkan fail dengan lukisan anda berdasarkan kandungannya:

| Mesej | Maksud |
|---|---|
| Pautan membuka lukisan seperti sekarang. | Tiada apa yang berubah sejak penyegerakan terakhir. |
| Lukisan telah berubah sejak itu. Segerakkan untuk berkongsi perubahan. | Anda telah menyuntingnya. Butang **Segerakkan sekarang** menjadi yang diserlahkan. |

Klik **Segerakkan sekarang** untuk menyimpan lukisan ke fail Drive yang sama sekali lagi. Pautan itu sendiri tidak pernah berubah.

Fail itu ialah JSON bagi lukisan, fail yang sama yang ditulis [Export Manager](../export-manager/) ke Drive apabila anda mengeksport lukisan itu sebagai JSON, jadi mengeksport di sana turut mengemas kini apa yang dibuka oleh pautan.

## Apa yang dilihat oleh orang lain

Membuka pautan memuatkan KulmanLab, membaca fail dari Drive, dan menyimpannya sebagai **lukisan baharu dalam pelayar mereka sendiri**. Terminal memberitahu mereka: *<file> yang dikongsi dengan anda telah dibuka: ini salinan anda sendiri dalam pelayar ini, dan yang asal tidak berubah.* Bar alamat kembali ke alamat aplikasi itu sendiri, dan lukisan disimpan dalam [File Manager](../file-manager/) mereka seperti lukisan lain.

Pautan yang ditampal ke dalam tab yang KulmanLab sudah terbuka turut membuka lukisan di situ. Jika pautan dimatikan atau fail dipadam, mereka mendapat amaran, *Lukisan dikongsi ini tidak boleh dibuka lagi*, dan lukisan terkini mereka dibuka seperti biasa. Jika sambungan mereka gagal, amaran meminta mereka menyemaknya dan membuka pautan sekali lagi.

## Menghentikan perkongsian

Matikan **Perkongsian pautan**, atau padam fail daripada Google Drive anda. Pautan berhenti membuka lukisan. Salinan yang sudah dibuat orang kekal milik mereka.

## Apabila perkongsian gagal

| Mesej | Apa yang perlu dilakukan |
|---|---|
| Google tidak membenarkan pautan awam untuk fail ini | Akaun kerja dan sekolah Google sering menyekat perkongsian di luar organisasi. Gunakan akaun peribadi, atau [eksport](../export-manager/) fail dan hantarkannya. |
| Akses ke Google Drive tidak dibenarkan | Anda menutup atau menolak tetingkap Google. Hidupkan suis semula dan benarkan akses. |
| Tetingkap log masuk Google disekat | Benarkan tetingkap timbul untuk laman ini, kemudian cuba lagi. |

## Perlu diketahui

- Fail di Drive ditetapkan kepada **sesiapa yang mempunyai pautan boleh melihat**. Kongsi pautan hanya dengan orang yang patut melihat lukisan itu.
- Perkongsian memerlukan Google. Di negara yang Google tidak dapat dicapai, butang Kongsi dan perintah `Kongsi` tidak dipaparkan.

## Arahan berkaitan

- [Export Manager](../export-manager/) — simpan DXF atau JSON ke komputer anda atau Google Drive
- [Import](../import/) — buka lukisan dari komputer anda atau Google Drive
- [File Manager](../file-manager/) — lukisan yang disimpan dalam pelayar anda, termasuk salinan dikongsi yang anda buka
