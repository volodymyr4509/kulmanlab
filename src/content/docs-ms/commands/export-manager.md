---
title: Export Manager — Simpan Lukisan sebagai DXF atau JSON ke Komputer atau Google Drive Anda
description: "Simpan lukisan semasa sebagai DXF atau JSON, ke komputer anda atau Google Drive anda sendiri, dengan menandakan jenis entiti dan gaya yang dimasukkan. Kedua-duanya membawa geometri, teks, dimensi, leader, lorekan, solid dan rujukan blok, serta lapisan dan jenis garisan."
keywords: [eksport DXF, simpan DXF ke Google Drive, eksport ke Google Drive, eksport fail CAD, muat turun DXF pelayar, simpan DXF dalam talian, eksport JSON CAD, eksport KulmanLab, muat turun fail CAD, eksport DXF, simpan lukisan ke fail, muat turun DXF]
group: file
order: 6
---

# Export Manager

Perintah `PengurusEksport` menyimpan lukisan semasa sebagai **DXF** untuk keserasian dengan alat CAD lain atau sebagai **JSON** untuk simpanan penuh dalam KulmanLab CAD. Ia pergi ke komputer anda sebagai muat turun, atau ke folder KulmanLab dalam [Google Drive](#menyimpan-ke-google-drive) anda sendiri. Satu senarai semak menentukan apa yang dimasukkan ke dalam fail.

## Cara mengeksport

1. Klik butang bar alat **Export** (ikon muat turun) dalam panel fail, atau taip `PengurusEksport` dalam terminal.
2. Tetingkap **Pengurus Eksport** terbuka. Di sebelah kiri terdapat kad **Format** dan **Simpan ke**; di sebelah kanan, di bawah **Pilih apa yang disertakan**, terdapat senarai jenis entiti lukisan dan senarai gayanya, setiap baris dengan kotak tanda dan kiraan. Satu baris di atasnya menyatakan, contohnya, *12 daripada 12 objek*.
3. Pilih **DXF** atau **JSON** di bawah **Format**, dan semak senarai **Unit** di sebelahnya.
4. Di bawah **Simpan ke**, pilih **Komputer ini** atau **Google Drive**.
5. Nyahtanda apa yang anda mahu tinggalkan. Semuanya bertanda pada mulanya.
6. Klik **Eksport**. Tetingkap ditutup selepas fail dimuat turun atau disimpan ke Drive.

Tekan `Escape`, klik **Batal** atau ✕, atau klik di luar tetingkap untuk menutupnya tanpa mengeksport. Tetingkap kekal pada saiz yang sama, apa pun format atau destinasi yang dipilih. **Format** dan **Simpan ke** diingati untuk kali berikutnya; pelawat kali pertama bermula dengan JSON dan Google Drive.

## Memilih apa yang dieksport

Senarai **Entity** mempunyai satu baris bagi setiap jenis yang benar-benar ada dalam lukisan, daripada:

Lines · Circles · Arcs · Ellipses · Polylines · Splines · Points · Text · Radius Dimensions · Diameter Dimensions · Angular Dimensions · Linear Dimensions · Leaders · Hatches · Solids · Block References

Senarai **Style** mempunyai tiga baris: gaya teks, gaya leader dan gaya dimensi. Menyahtanda satu baris hanya meninggalkan gaya terbina dalamnya, seperti `Standard`, di dalam fail.

- **Satu pilihan untuk kedua-dua format.** Apa yang anda nyahtanda ditinggalkan sama ada formatnya **JSON** atau **DXF**.
- **Kotak tanda pada pengepala senarai** menanda atau menyahtanda seluruh senarai.
- **Kiraan itu satu petikan waktu.** Ia diambil ketika tetingkap dibuka. Tutup dan buka semula untuk menyegarkannya.
- **Senarai Entity meliputi ruang model.** Ia mengira dan menapis entiti ruang model sahaja. Apa sahaja yang dilukis pada susun atur, atau dalam definisi blok, masuk ke dalam fail walau apa pun yang ditandakan.
- **Tiada apa dipadam.** Menyahtanda hanya membentuk fail yang dieksport; lukisan itu sendiri tidak disentuh.

**Linear Dimensions** merangkumi dimensi linear, sejajar dan berterusan: satu jenis entiti yang dicipta oleh tiga perintah berbeza. Jejari, diameter dan sudut masing-masing ada barisnya.

Ini memudahkan penyediaan fail potong. Nyahtanda Text, baris dimensi, Leaders dan Hatches, dan mengeksport sebagai **DXF** hanya meninggalkan geometri potong dalam ruang model — lihat [menyediakan DXF untuk pemotongan laser](/ms/blog/prepare-dxf-for-laser-cutting/).

## Memilih format

Suis **Format** di bahagian atas lajur kiri memilih jenis fail untuk satu butang **Eksport**.


| Format | Sambungan | Terbaik untuk | Batasan |
|--------|-----------|---------------|---------|
| **JSON** *(asli)* | `.json` | Menyimpan kerja untuk dibuka semula dalam KulmanLab CAD | Tidak serasi dengan alat CAD lain |
| **DXF** | `.dxf` | Berkongsi dengan FreeCAD, LibreCAD, dll. | Berapa banyak yang kekal bergantung pada aplikasi penerima |

**Bila menggunakan JSON:** bila-bila masa anda mahu menyimpan salinan lengkap kerja anda. JSON ialah format asli KulmanLab dan mengekalkan setiap entiti dengan tepat — termasuk dimensi, leader, hatch, dan semua data lapisan.

**Bila menggunakan DXF:** apabila anda perlu menyerahkan lukisan kepada seseorang yang menggunakan aplikasi CAD lain. Fail yang dieksport menggunakan format DXF AC1032 dan boleh dibuka dalam kebanyakan alat serasi DXF.

## Menyimpan ke Google Drive

Di bawah **Simpan ke**, pilih **Google Drive** untuk meletakkan fail dalam Drive anda sendiri dan bukannya memuat turunnya. Satu nota di bawah pilihan itu menyatakan ke mana ia pergi.

- **Folder KulmanLab.** Fail diletakkan dalam folder bernama KulmanLab di Drive anda. KulmanLab hanya meminta akses daripada Google kepada fail yang disimpannya sendiri (kebenaran `drive.file`), jadi ia tidak dapat mencapai apa-apa lagi dalam Drive anda.
- **Menyimpan semula mengemas kini fail.** Mengeksport lukisan yang sama dalam format yang sama sekali lagi menulis ganti failnya di Drive, bukan menambah salinan. DXF dan JSON bagi satu lukisan ialah dua fail berasingan.
- **Log masuk.** Kali pertama, Google membuka tetingkap log masuk yang meminta akses itu. Selepas itu KulmanLab menggunakan semula akses tersebut selagi ia berkuat kuasa, jadi anda ditanya lebih jarang. Anda boleh membuang aksesnya bila-bila masa dalam kebenaran akaun Google anda.
- **Apabila selesai.** Terminal melaporkan *Disimpan ke Google Drive* dengan nama fail.

Jika penyimpanan gagal, satu mesej muncul di sebelah **Eksport** dan tetingkap kekal terbuka supaya anda boleh mencuba lagi:

| Mesej | Apa yang perlu dilakukan |
|---|---|
| Akses ke Google Drive tidak dibenarkan | Anda menutup atau menolak tetingkap Google. Eksport semula dan benarkan akses. |
| Tetingkap log masuk Google disekat | Benarkan tetingkap timbul untuk laman ini, kemudian cuba lagi. |
| Tidak dapat menyimpan ke Google Drive | Semak sambungan anda dan cuba lagi. |

Pilih **Komputer ini** sebaliknya dan pelayar memuat turun fail, biasanya ke folder Muat Turun, dan setiap eksport menghasilkan fail baharu.

:::note Tidak tersedia di semua tempat
Google tidak dapat dicapai dari sesetengah negara. Di sana kad **Simpan ke** disembunyikan dan Export Manager hanya memuat turun.
:::

## Apa yang dieksport bagi setiap format

### Eksport JSON

Setiap jenis entiti disertakan:

- Lines, Circles, Arcs, Ellipses, Polylines, Splines, Points
- Text
- Dimensi (linear, aligned, continued, radius, diameter, sudut)
- Leaders (multileader)
- Hatches, termasuk corak, skala, sudut, dan asalnya
- Layers dan Linetypes
- Susun atur dengan viewportnya, serta gaya teks, penunjuk dan dimensi
- Solid dan rujukan blok, bersama blok yang dilukisnya

### Eksport DXF

Setiap jenis entiti disertakan:

- Lines, Circles, Arcs, Ellipses, Polylines (dieksport sebagai `LWPOLYLINE`), Splines, Points
- Text
- Dimensi (linear, aligned, continued, radius, diameter, sudut)
- Leaders (multileader)
- Hatches, termasuk corak, skala, sudut, dan asalnya
- Layers dan Linetypes
- Susun atur, dengan nama, saiz kertas dan susunan tabnya, semua yang dilukis pada setiap satu, serta port pandangnya dengan skala dan kunci — jadi susun atur kembali utuh apabila fail dibuka semula
- Solid sebagai `SOLID`, dan rujukan blok sebagai `INSERT` dengan nilai atributnya; bloknya ditulis sebagai definisi blok

Fail ditulis sebagai DXF AC1032, jadi lukisan yang dieksport dari KulmanLab dibuka dengan anotasinya utuh dalam alat lain yang menyokong DXF, bukannya tiba sebagai geometri kosong.

Apa yang dilakukan setiap aplikasi penerima terhadapnya masih berbeza-beza — sokongan DXF tidak sama antara alat, dan yang lebih lama mungkin mengabaikan entiti yang dibaca oleh yang lebih baharu. Jika sesebuah lukisan mesti kelihatan serupa di mana-mana, [Print Manager](../print-manager/) merakamnya sebagai PDF atau imej sebaliknya.

## Unit

Senarai **Unit** di bawah **Format** menyatakan unit yang diisytiharkan oleh DXF: milimeter (lalai), sentimeter, meter, inci, kaki atau tanpa unit. Nombor ditulis tepat seperti yang dilukis; hanya unit yang diisytiharkan berubah, iaitu apa yang dibaca oleh pemotong laser atau alat CAD lain untuk menentukan saiz bahagian. Ia dipaparkan untuk JSON juga, tetapi hanya DXF yang ditulis dalam satu unit.

Senarai ini bermula daripada baris **Unit** dalam [Pilihan](../options/) setiap kali Export Manager dibuka; unit yang dipilih di sini hanya untuk eksport itu, dan eksport berikutnya bermula semula daripada Pilihan.

## Nama fail yang dieksport

Fail dinamakan mengikut fail lukisan semasa (cth. `myplan.json`). Sambungan berubah untuk sepadan dengan format yang dipilih, sama ada ia dimuat turun atau disimpan ke Drive. Lukisan yang tidak pernah dinamakan dieksport sebagai `drawing.dxf` atau `drawing.json`.

## Perbezaan antara Export Manager dan Print Manager

| Ciri | Export Manager | Print Manager |
|------|-----------------|-----------------|
| Output | Fail sumber vektor (.dxf / .json) | Imej raster (.png / .jpeg / .webp / .pdf) |
| Boleh disunting dalam alat lain | Ya (DXF) | Tidak |
| Mengekalkan layers & linetypes | Ya | Tidak (dipaparkan rata) |
| Menangkap dimensi & leader | Ya | Ya |

Gunakan **Export Manager** apabila anda memerlukan fail yang boleh disunting. Gunakan [Print Manager](../print-manager/) apabila anda memerlukan snapshot visual.

## Arahan berkaitan

- [Import](../import/) — buka fail DXF atau JSON, dari komputer anda atau Google Drive
- [Share](../share/) — buat pautan yang membuka salinan lukisan
- [Print Manager](../print-manager/) — eksport kanvas sebagai imej PNG, JPEG, WebP, atau PDF
- [File Manager](../file-manager/) — layari lukisan yang disimpan dalam storan pelayar
