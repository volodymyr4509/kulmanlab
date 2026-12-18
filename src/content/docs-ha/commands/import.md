---
title: Import — Buɗe Fayilolin DXF ko JSON daga Kwamfutarka ko Google Drive
description: "Yi amfani da umarnin Import don buɗe fayilolin DXF ko KulmanLab JSON daga kwamfutarka ko Google Drive a KulmanLab CAD. Yana goyon bayan layuka, da'irori, baka, ellipse, polyline, spline, maki, rubutu, girma-girma, leader, hatch, solid da block references."
keywords: [shigo da fayil na DXF, shigo daga Google Drive, buɗe DXF a burauza, shigo da fayil na CAD ta kan layi, buɗe fayil na DXF, mai kallon DXF na burauza, shigo da JSON CAD, KulmanLab import, mai kallon DXF na CAD kyauta, loda zane, DXF zuwa burauza]
group: file
order: 1
---

# Import

Umarnin **Import** yana loda zane da ke akwai zuwa KulmanLab CAD, daga kwamfutarka ko daga Google Drive ɗinka. Ana goyon bayan duka tsarin **DXF** na yau da kullum da tsarin **JSON** na kanta na KulmanLab.

## Yadda za a shigo da fayil

1. Danna maɓallin kayan aiki na **Import** (alamar folder) a panel na File a saman allo. Ƙaramin menu yana buɗewa da abubuwa biyu: **Daga wannan kwamfutar** da **Daga Google Drive**.
2. Zaɓi **Daga wannan kwamfutar**, ko rubuta `Shigo` a tashar umarni. Mai zaɓen fayil na burauzarka yana buɗewa. Bincika zuwa fayil ɗin zanenka ka zaɓe shi.
3. Zanen yana loda a kan canvas kuma viewport yana daidaita dukkan abubuwa kai tsaye. Ga manyan fayiloli, sanda tana shawagi a ƙarƙashin kayan aiki har sai zanen ya bayyana.

Ko kuma, za ka iya ja da jefa fayil kai tsaye a kan canvas.

## Shigo daga Google Drive

Zaɓi **Daga Google Drive** a menu na Import, ko rubuta `ShigoDagaGoogleDrive` a tashar umarni.

1. A karon farko, Google yana buɗe taga shiga da ke neman izini. KulmanLab yana neman fayilolin da shi da kansa yake buɗewa ko ajiyewa kawai, ba sauran Drive ɗinka ba.
2. Mai zaɓen fayil na Google yana nuna fayilolin DXF da JSON a **Drive na** da **An raba da ni**. Zaɓi ɗaya.
3. Ana sauke fayil ɗin a shigo da shi daidai kamar fayil daga kwamfutarka — tsari guda, suna guda, sandar loda guda. Ainihin fayil ɗin da ke Drive ana karanta shi kawai, ba a taɓa canza shi ba.

DXF da Drive ke adanawa a ƙarƙashin nau'in fayil na gama-gari ba a lissafa shi; sauke shi ka shigo da shi **daga wannan kwamfutar** maimakon haka.

Idan shigarwa ta gaza, tashar umarni tana faɗin dalili: *Ba a iya buɗe fayil ɗin daga Google Drive ba — duba haɗinka ka sake gwadawa*, ko *Wannan fayil ɗin ba ya cikin Google Drive kuma* idan an mayar da shi wani wuri ko an share shi. A inda ba a iya isa ga Google, maɓallin Import yana tsallake menu ya tafi kai tsaye zuwa mai zaɓen fayil.

## Tsarin fayil da ake goyon baya

| Tsari | Ƙari | Yaushe za a yi amfani |
|--------|-----------|-------------|
| **DXF** | `.dxf` | Zanen-zane daga FreeCAD, LibreCAD, ko wasu kayan aikin CAD |
| **JSON** *(na asali)* | `.json` | Zanen-zane da aka ajiye a baya daga KulmanLab CAD — cikakke inganci |

## Abin da ake shigo da shi daga DXF

KulmanLab yana fassara nauʼukan abubuwan DXF masu zuwa:

| Nauʼin abu | Lambar DXF | Bayanai |
|-------------|----------|-------|
| Line | `LINE` | |
| Circle | `CIRCLE` | |
| Arc | `ARC` | |
| Ellipse | `ELLIPSE` | |
| Polyline | `LWPOLYLINE`, `POLYLINE` | Ana tsallake polygon da polyface mesh |
| Spline | `SPLINE` | |
| Ɗigo | `POINT` | |
| Text | `TEXT`, `MTEXT` | |
| Dimension | `DIMENSION` | |
| Multileader | `MULTILEADER` | |
| Leader | `LEADER` | Ana karanta shi a matsayin multileader ba tare da rubutunsa ba; ana karanta bayanin da ke kusa da shi a matsayin rubutu |
| Hatch | `HATCH` | Ana karanta sunan pattern, scale, da angle; suna da ba ya cikin laburaren pattern naka yana koma zuwa ANSI31. Duba [Hatch](../hatch/) |
| Block Reference | `INSERT` | Ana zana shi kamar yadda fayil ya adana: ana nuna ƙimar attributes, ana barin abubuwan da yanayin dynamic block ke ɓoyewa |
| Solid | `SOLID` | Cikawa mai faɗi mai kusurwa uku ko huɗu, kamar baƙaƙen sassan scale bar |

Ana kuma shigo da ma'anonin layer , tebur na nauʼukan layi, da salon rubutu, na jagora da na aunawa daga fayil ɗin DXF idan sun kasance.

Ana kuma shigo da layouts, kowanne da girman takardarsa, viewports da abubuwansa, kuma shafukansu suna buɗewa a tsarin fayil ɗin kansa. Abin da aka zana a kan layout — title block, iyaka, bayanai — yana zama a kan wannan layout maimakon ya koma model space.

Ana tsallake abubuwan da ke amfani da nauʼukan DXF marasa goyon baya — sauran zanen har yanzu yana loda, kuma tasha (terminal) tana lissafa kowane nau'in da aka tsallake tare da adadinsa.

## Sunayen fayiloli da ajiya

Fayil ɗin da aka shigo da shi yana riƙe da sunansa na asali. Idan an riga an yi amfani da wannan suna ta wani zane da aka ajiye, ana ƙara wani ƙari irin na Finder/Explorer kai tsaye (`myplan (2)`, `myplan (3)`, …) don kada a rubuta a kan abin da ke can. Za ka iya sake wa fayil suna daga baya daga [File Manager](../file-manager/#sake-wa-fayil-suna).

Ana ajiye zanen kai tsaye zuwa ajiyar burauza (IndexedDB) bayan shigarwa, don haka yana bayyana a panel na [File Manager](../file-manager/) kuma yana wanzuwa bayan rananan-shafi. Idan burauza ba za ta iya adana shi ba (ajiyarta ta cika ko an toshe ta), tashar umarni tana yin gargaɗi sau ɗaya cewa canje-canjenka za su ɓace idan an rufe shafin, kuma ta ce ka fitar da zanen don ka riƙe aikinka.

## Abin da ke faruwa da zanen na yanzu

Shigarwa yana maye gurbin canvas na yanzu. Babu haɗuwa ko ƙarawa. An riga an ajiye zanen da ka buɗe a ajiyar burauza kuma za a iya sake buɗe shi daga [File Manager](../file-manager/).

## A farawa

KulmanLab yana sake buɗe fayil ɗin da aka gyara kwanan nan kai tsaye idan shafin ya loda. Idan babu fayilolin da aka ajiye, ana loda zanen misali na tsoho.

## Warware matsala

| Matsala | Sanadi mai yiwuwa | Gyara |
|---------|-------------|-----|
| Canvas babu kome bayan shigarwa | Fayil ɗin yana ɗauke da nauʼukan abubuwa da ba a karantawa kawai | Ana tsallake waɗannan — tashar umarni tana lissafa kowane nau'in da aka tsallake tare da adadi, misali `Could not read 3DFACE: 12`. Fayil da ba zane mai inganci ba kwata-kwata yana nuna `Could not read <file>: not a valid drawing file` |
| Maɓallin Import ba ya yin komai | Burauza ta toshe mai zaɓen fayil | Danna maɓallin sake; wasu burauza suna bukatar sabuwar motsi na mai amfani |
| Girma-girma suna bayyana ba daidai ba | DXF daga kayan aiki wanda ke rubuta geometry na girma-girma mara ma'auni | Sake fitarwa daga manhajar tushe ta amfani da sigar DXF ta yanzu |

## Umarni masu alaƙa

- [Export Manager](../export-manager/) — adana zanen na yanzu a matsayin DXF ko JSON, a kwamfutarka ko Google Drive
- [Raba](../share/) — aika hanyar haɗin da ke buɗe kwafin zanen
- [File Manager](../file-manager/) — bincika kuma mayar da zanen-zanen da aka ajiye a burauza
- [New File](../new-file/) — fara zane mai tsabta
