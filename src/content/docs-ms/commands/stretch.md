---
title: "Arahan Stretch — Alihkan Sebahagian Bentuk dan Kekalkan Selebihnya di Tempat"
description: "Arahan Stretch mengalihkan titik objek dipilih yang berada di dalam tetingkap pemilihan dan membiarkan yang lain di tempatnya, supaya garis, polyline, segi empat tepat, lengkok, spline atau lorekan berubah bentuk."
keywords: ["arahan stretch CAD", "regang objek CAD", "regang tetingkap silang", "regang bucu polyline", "lebarkan segi empat CAD", "kulmanlab"]
group: edit
order: 7
---

# Stretch

Arahan `Regang` mengalihkan titik objek dipilih yang berada **di dalam tetingkap yang anda gunakan untuk memilihnya**, dan membiarkan selebihnya di tempat. Gunakannya untuk memanjangkan sesuatu bahagian, melebarkan segi empat tepat atau menganjakkan satu hujung lukisan tanpa melukisnya semula.

## Meregang objek

1. Taip `Regang` (atau hanya `s`) dalam terminal, atau pilih **Stretch** daripada juntai bawah dalam panel Edit.
2. **Pilih dengan tetingkap yang diseret ke kiri** (pemilihan silang) di sekeliling titik yang mahu dialihkan. Anda boleh menambah tetingkap lagi; tekan **Enter** atau **Space** untuk mengesahkan.
3. **Klik titik asas**, atau taip `X,Y` dan tekan **Enter**.
4. **Klik destinasi**. Titik di dalam tetingkap beralih mengikut jarak dari titik asas ke destinasi, dan pratonton menunjukkan hasilnya sebelum anda mengklik.

Objek yang berada sepenuhnya di dalam tetingkap beralih secara keseluruhan, seperti dengan [Move](../move/). Begitu juga objek yang anda pilih dengan mengkliknya. Untuk mengubah bentuk, tetingkap mesti mengambil sebahagian titiknya dan membiarkan yang lain di luar.

## Memilih dahulu

Jika anda memilih objek dengan tetingkap atau laso lalu menjalankan `Regang`, arahan menggunakan kawasan tersebut dan terus ke titik asas. Jika pemilihan mengandungi sesuatu yang tidak datang daripada tetingkap atau klik — selepas Pilih Semua, atau selepas suntingan — pemilihan dikosongkan dan anda diminta memilih semula.

## Apa yang beralih

| Objek | Tindakan Stretch |
|--------|-------------------|
| [Line](../line/) | Mengalihkan setiap hujung yang berada di dalam |
| [Polyline](../polyline/) dan [Rectangle](../rectangle/) | Mengalihkan bucu di dalam; segmen lengkok mengekalkan bulge, jadi segmen di antara bucu yang dialihkan dengan yang tidak dialihkan berubah bentuk |
| [Arc](../arc/) dan lengkok elips | Jika satu hujung di dalam, mengalihkan hujung itu dan mengekalkan sudut pusingan lengkok; jika kedua-duanya di dalam, mengalihkan seluruh lengkok. Lengkok elips juga mengekalkan arah dan nisbah paksinya |
| Spline | Mengalihkan titik fit di dalam, atau titik kawalan jika spline tiada titik fit |
| Isian pejal | Mengalihkan penjuru di dalam |
| [Hatch](../hatch/) | Mengalihkan penjuru sempadan di dalam, atau mengikut bentuk yang diregang bersamanya — lihat di bawah |
| [Circle](../circle/) dan [Ellipse](../ellipse/) penuh | Beralih keseluruhannya apabila pusatnya di dalam |
| [Text](../text/), [Point](../point/) dan rujukan blok | Beralih keseluruhannya apabila titik sisipannya di dalam |
| Dimensi [linear](../dim-linear/) dan [sejajar](../dim-aligned/) | Mengalihkan titik ukuran di dalam dan menunjukkan nilai baru. Garis dimensi beralih apabila salah satu hujungnya di dalam. Teks yang tertinggal di luar tetingkap mengekalkan kedudukannya berbanding tengah garis |
| Dimensi [jejari](../dim-radius/), [diameter](../dim-diameter/) dan [sudut](../dim-angular/) | Mengalihkan setiap titik takrif dan teks yang berada di dalam, lalu mengukur semula |
| [Leaders](../leader/) | Mengalihkan hujung anak panah di dalam. Teks dan garis pendaratannya beralih bersama apabila salah satunya di dalam |

## Meregang lorekan bersama bentuknya

Pilih lorekan bersama objek yang membentuk sempadannya, dan tepinya akan mengikut objek tersebut:

- Tepi yang terletak pada objek yang diregang mengikut objek itu. Dua tepi sebegini bertemu di tempat objeknya kini bersilang.
- Tepi yang objeknya kekal di tempat tidak dibengkokkan: penjurunya bergerak di sepanjang objek itu, jadi sisi pada bulatan kekal pada bulatan.
- Tepi yang tidak terletak pada mana-mana objek yang diregang beralih mengikut penjurunya sendiri.

Corak hanya beralih apabila seluruh sempadan berada di dalam tetingkap.

Objek pada lapisan yang dibekukan atau dikunci tidak boleh dipilih, jadi ia tidak diubah.

## Arah dan jarak

Pada langkah destinasi, arah dikunci kepada langkah penjejakan sudut yang ditetapkan dengan **ANGL**, seperti dalam [Move](../move/). Semasa dikunci, taip jarak dan tekan **Enter** untuk meregang tepat sejauh itu.

## Rujukan papan kekunci

| Kekunci | Tindakan |
|---------|---------|
| `Enter` / `Space` | Sahkan pemilihan |
| `0`–`9`, `.`, `-` | Taip koordinat X, atau jarak apabila arah dikunci |
| `,` | Kunci X dan beralih ke kemasukan Y |
| `Backspace` | Padam aksara terakhir yang ditaip |
| `Enter` | Sahkan koordinat atau jarak yang ditaip |
| `Escape` | Batal |

Objek kekal dipilih selepas regangan. [Undo](../undo/) membatalkan keseluruhan regangan.

---

*Berkaitan: [Move](../move/) untuk mengalihkan objek keseluruhan, [Scale](../scale/) untuk mengubah saiznya, dan [Extend](../extend/) untuk memanjangkan garis sehingga ke sempadan.*
