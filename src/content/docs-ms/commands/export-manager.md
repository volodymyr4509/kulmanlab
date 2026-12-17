---
title: Export Manager — Muat Turun Lukisan sebagai DXF atau JSON
description: "Muat turun lukisan semasa sebagai DXF atau JSON, tandakan jenis entiti dan gaya yang dimasukkan. Kedua-duanya membawa geometri, teks, dimensi, leader, lorekan, solid dan rujukan blok, serta lapisan dan jenis garisan."
keywords: [eksport DXF, eksport fail CAD, muat turun DXF pelayar, simpan DXF dalam talian, eksport JSON CAD, eksport KulmanLab, muat turun fail CAD, eksport DXF, simpan lukisan ke fail, muat turun DXF]
group: file
order: 6
---

# Export Manager

Perintah `PengurusEksport` memuat turun lukisan semasa ke sistem fail anda, sebagai **DXF** untuk keserasian dengan alat CAD lain atau sebagai **JSON** untuk simpanan penuh dalam KulmanLab CAD. Satu senarai semak menentukan apa yang dimasukkan ke dalam fail.

## Cara mengeksport

1. Klik butang bar alat **Export** (ikon muat turun) dalam panel fail, atau taip `PengurusEksport` dalam terminal.
2. Tetingkap **Export Manager** terbuka dengan satu senarai jenis entiti lukisan dan satu senarai gayanya, setiap baris dengan kotak tanda dan kiraan.
3. Nyahtanda apa yang anda mahu tinggalkan. Semuanya bertanda pada mulanya.
4. Klik **Export JSON** atau **Export DXF**. Fail dimuat turun ke folder muat turun lalai anda dan tetingkap ditutup.

Tekan `Escape` untuk menutup popup tanpa mengeksport.

## Memilih apa yang dieksport

Senarai **Entity** mempunyai satu baris bagi setiap jenis yang benar-benar ada dalam lukisan, daripada:

Lines · Circles · Arcs · Ellipses · Polylines · Splines · Points · Text · Radius Dimensions · Diameter Dimensions · Angular Dimensions · Linear Dimensions · Leaders · Hatches · Solids · Block References

Senarai **Style** mempunyai tiga baris: gaya teks, gaya leader dan gaya dimensi. Menyahtanda satu baris hanya meninggalkan gaya terbina dalamnya, seperti `Standard`, di dalam fail.

- **Satu pilihan untuk kedua-dua format.** Apa yang anda nyahtanda ditinggalkan sama ada anda klik **Export JSON** atau **Export DXF**.
- **Kotak tanda pada pengepala senarai** menanda atau menyahtanda seluruh senarai.
- **Kiraan itu satu petikan waktu.** Ia diambil ketika tetingkap dibuka. Tutup dan buka semula untuk menyegarkannya.
- **Senarai Entity meliputi ruang model.** Ia mengira dan menapis entiti ruang model sahaja. Apa sahaja yang dilukis pada susun atur, atau dalam definisi blok, masuk ke dalam fail walau apa pun yang ditandakan.
- **Tiada apa dipadam.** Menyahtanda hanya membentuk fail yang dieksport; lukisan itu sendiri tidak disentuh.

**Linear Dimensions** merangkumi dimensi linear, sejajar dan berterusan: satu jenis entiti yang dicipta oleh tiga perintah berbeza. Jejari, diameter dan sudut masing-masing ada barisnya.

Ini memudahkan penyediaan fail potong. Nyahtanda Text, baris dimensi, Leaders dan Hatches, dan **Export DXF** hanya meninggalkan geometri potong dalam ruang model — lihat [menyediakan DXF untuk pemotongan laser](/ms/blog/prepare-dxf-for-laser-cutting/).

## Memilih format

| Format | Sambungan | Terbaik untuk | Batasan |
|--------|-----------|---------------|---------|
| **JSON** *(asli)* | `.json` | Menyimpan kerja untuk dibuka semula dalam KulmanLab CAD | Tidak serasi dengan alat CAD lain |
| **DXF** | `.dxf` | Berkongsi dengan FreeCAD, LibreCAD, dll. | Berapa banyak yang kekal bergantung pada aplikasi penerima |

**Bila menggunakan JSON:** bila-bila masa anda mahu menyimpan salinan lengkap kerja anda. JSON ialah format asli KulmanLab dan mengekalkan setiap entiti dengan tepat — termasuk dimensi, leader, hatch, dan semua data lapisan.

**Bila menggunakan DXF:** apabila anda perlu menyerahkan lukisan kepada seseorang yang menggunakan aplikasi CAD lain. Fail yang dieksport menggunakan format DXF AC1032 dan boleh dibuka dalam kebanyakan alat serasi DXF.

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

## Unit DXF

Senarai **DXF units** di bawah senarai-senarai tersebut menyatakan unit yang diisytiharkan oleh fail: milimeter (lalai), sentimeter, meter, inci, kaki atau tanpa unit. Nombor ditulis tepat seperti yang dilukis; hanya unit yang diisytiharkan berubah, iaitu apa yang dibaca oleh pemotong laser atau alat CAD lain untuk menentukan saiz bahagian. Senarai ini bermula daripada baris **Unit** dalam [Pilihan](../options/) setiap kali Export Manager dibuka; unit yang dipilih di sini hanya untuk eksport itu, dan eksport berikutnya bermula semula daripada Pilihan.

## Nama fail yang dieksport

Fail yang dimuat turun dinamakan mengikut fail lukisan semasa (cth. `myplan.json`). Sambungan berubah untuk sepadan dengan format yang dipilih. Lukisan yang tidak pernah dinamakan dieksport sebagai `drawing.dxf` atau `drawing.json`.

## Perbezaan antara Export Manager dan Print Manager

| Ciri | Export Manager | Print Manager |
|------|-----------------|-----------------|
| Output | Fail sumber vektor (.dxf / .json) | Imej raster (.png / .jpeg / .webp / .pdf) |
| Boleh disunting dalam alat lain | Ya (DXF) | Tidak |
| Mengekalkan layers & linetypes | Ya | Tidak (dipaparkan rata) |
| Menangkap dimensi & leader | Ya | Ya |

Gunakan **Export Manager** apabila anda memerlukan fail yang boleh disunting. Gunakan [Print Manager](../print-manager/) apabila anda memerlukan snapshot visual.

## Arahan berkaitan

- [Import](../import/) — buka fail DXF atau JSON
- [Print Manager](../print-manager/) — eksport kanvas sebagai imej PNG, JPEG, WebP, atau PDF
- [File Manager](../file-manager/) — layari lukisan yang disimpan dalam storan pelayar
