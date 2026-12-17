---
title: "Umarnin ObjectSnapSettings — Saitin zane a taga ɗaya"
description: "Umarnin ObjectSnapSettings yana buɗe taga Saitin zane — kamawar abubuwa, bin kusurwa, bin kamawar abubuwa, grid, shigarwa ta rubutu, lasso da nuni — kowanne an bayyana shi kusa da jerin tare da ƙaramin zane."
keywords: ["saitin manne abu CAD", "tangent snap CAD", "tsaye-tsaye snap CAD", "saitin zane", "object snap", "kulmanlab"]
group: interface
order: 9
---


# Object Snap Settings

Umarnin `SaitinManne` yana buɗe taga **Saitin zane**, wadda ke tattara saitunan zane na sandar sarrafawa. Ana bayyana kowane saiti kusa da jerin, tare da ƙaramin zane da aka zana yadda canvas yake zana shi. Buɗe shi da maɓallin gear a sandar sarrafawa, ko rubuta `SaitinManne`. Canja saiti a nan daidai yake da juya maɓallinsa a sandar, kuma yana bayyana nan take; **OK** yana riƙe canje-canjen, yayin da **Cancel** ko rufe taga yake mayar da abin da yake a da.

## Saitunan

Taga tana da rukuni huɗu. A ƙarƙashin **Kamawar abubuwa**, kowane snap yana a cikin shigi a ƙasan maɓallin **OSNAP** kuma yana dusashewa idan maɓallin a kashe yake, yana riƙe alamar tikinsa don ya dawo yadda yake.

### Kamawar abubuwa

| Saiti | Abin da yake yi |
|---|---|
| `OSNAP` | Yana kunna ko kashe duk kamawa zuwa zane lokaci ɗaya: wurare, mahaɗa, tangent, tsaye-tsaye, layi ɗaya, tsawaitawa da wuraren mafi kusa. Kowanne yana riƙe da saitinsa. Kamawa zuwa grid, bin kamawar abubuwa da bin kusurwa ba sa canzawa. Ana kuma juya shi da **F3**. A kunne ta tsoho. |
| `INT` | Kibiyar tana kama inda layi biyu, baka, da'ira ko wasu siffofi suka gicciye. Yayin da aka riƙe kibiyar a kan kusurwa, tana kama kuma inda wannan alkibla ta gicciye wani abu da aka zana. A kunne ta tsoho. |
| `TANG` | Yayin da ake zana layi daga wani ɗigo, kawo kibiyan kusa da inda layin zai taɓa da'ira, baka, ellipse ko spline kawai, zai manne a can. Yana aiki a Layi, Polyline da sauran umarni, da kuma lokacin jan ƙarshen layi ko polyline. A kashe ta tsoho. |
| `PERP` | Yayin da ake zana layi daga wani wuri, kawo kibiyar kusa da layi, baka, da'ira, elips, spline ko polyline, za ta kama inda sabon layin ya hadu da shi a kusurwa madaidaiciya, wanda ake alamantawa da kusurwa madaidaiciya kore. Yana aiki a Line, Polyline da wasu umarni, lokacin jan karshen layi ko polyline, da kuma ta cikin viewports na layout. A kashe ta tsoho. |
| `PAR` | Yayin da ake zana layi daga wani wuri, bar kibiyar ɗan lokaci a kan layi madaidaici don yi masa alama da ƙari. Sa'an nan, lokacin da sabon layin ya tafi daidai da shi, ana riƙe kibiyar a kan haske mai ɗigo-ɗigo mai alamar kusurwarsa, kuma tsawon da aka rubuta yana sanya wurin a can nesa. Alamomi suna nan har umarnin ya ƙare. Yana aiki ko da bin kusurwa a kashe yake. A kashe ta tsoho. |
| `EXT` | Layi madaidaici, ko ɓangaren polyline madaidaici, da ya ƙare a wurin da umarnin ke zana daga gare shi, ko a wurin da aka maƙala, yana ci gaba bayan wannan ƙarshen. Idan aka bi shi waje, ana riƙe kibiyar a kan tsawaitarsa mai ɗigo-ɗigo mai alamar kusurwarta, tana kuma kama inda ta haɗu da abin da aka zana, inda tsawaitawa biyu suka haɗu, da inda hasken kulle kusurwa ya gicciye ɗaya. Tsawon da aka rubuta yayin da yake kanta yana sanya wurin a can nesa bayan ƙarshen layin. A kashe ta tsoho. |
| `NEAR` | Idan babu wani wurin manne kusa, kibiyan yana sauka a ɗigon da ya fi kusa na abin da ke ƙarƙashinsa: layi, baka, da'ira, ellipse, spline ko polyline, ko layukan bulo, ma'auni ko layin nuni. Yana aiki a kowane umarni da kuma lokacin jan riƙo. A kashe ta tsoho. |

Polyline da aka rufe yana kuma kama a tsakiyar yankin da yake kewayewa, ana la'akari da bakunansa don siffa mai zagaye ta sami ainihin tsakiyarta.

Waɗannan snaps suna gasa ta nisa: wanda ya fi kusa da kibiyar yana nasara. Wurin tsaye-tsaye a ƙarƙashin kibiyar yana nasara a kan kulle layi ɗaya, sai dai idan ana rubuta tsawo a kan hasken.

### Bibiya

| Saiti | Abin da yake yi |
|---|---|
| `ANGL` | Idan kibiyan ya kusanci ɗaya daga cikin waɗannan kusurwoyi daga ɗigon ƙarshe, yana kullewa a wannan alkiblar, wadda ake nunawa da hasken layi mai yankewa. Lokacin da yake kulle, rubuta tsawo ka danna Enter don sanya ɗigon a wannan nisa. Idan haskoki da yawa suna kusa — matakin kusurwa, layin da aka yi wa alama, tsawaitawa — wanda ya fi kusa da kibiyar yana nasara. |
| `OTRACK` | **Bin kamawar abubuwa.** Bar kibiyan ɗan lokaci a kan ɗigon manne don ka maƙala shi, ana alamantawa da ƙari kore. Ɗigon da aka maƙala yana fitar da layukan jagora na kwance da tsaye, kibiyan kuma yana manne a kansu da inda suke haɗuwa. Ɗigon da aka maƙala na ƙarshe kuma zai iya zama ɗigon farawa: idan kibiyan ya kulle a wata kusurwa daga gare shi, rubuta tsawo ka danna Enter don sanya ɗigon a wannan nisa. |

### Grid

| Saiti | Abin da yake yi |
|---|---|
| `GRID` | Yana nuna grid na bango. Tazarar sa tana canzawa yayin zuƙowa. Kashe shi baya dakatar da manne wa grid. |
| `SNAP` | Kibiyan yana tsalle zuwa mafi kusancin ɗigon grid, wanda aka alamanta da ƙari mai launin accent, don haka ɗigogin da ka zaɓa su faɗi a kan ma'auni masu cikakke. Manne wa abu kusa da kibiyan yana ci gaba da zuwa farko. Tazarar grid tana bin zuƙowa. |

### Shigarwa da nuni

| Saiti | Abin da yake yi |
|---|---|
| `REL` | Ɗigon X,Y da aka rubuta ana auna shi daga ɗigon ƙarshe da aka zaɓa, kamar ya fara da @. Backspace yana cire @ don ɗigo a cikin ma'aunin zanen kansa. Idan an kashe, rubuta @ da kanka don ƙaura. |
| `LASSO` | Danna ka ja a wuri mara komai don zana zobe na kyauta kewaye da abin da kake so, maimakon murabba'i. Abin da zoben ya kewaye ake zaɓa. |
| `LWT` | Yana zana layuka da kaurinsu, don haka layukan masu nauyi suna bayyana masu kauri. Idan an kashe, kowane layi ana zana shi siriri, wanda zai iya sauƙaƙa karanta zane mai cunkoso. |

**ANGL** yana da layinsa na kansa don matakin: zaɓi 10°, 20°, 30°, 45° ko 90°, ko ka zaɓi **Na musamman** ka rubuta kowace kusurwa daga 1° zuwa 180°.

## A sandar sarrafawa

`LWT`, `GRID`, `SNAP`, `ANGL`, `REL`, `LASSO` da `OTRACK` maɓallai ne a sandar, an zana su a matsayin alamomi ba kalmomi ba: launin toka idan a kashe suke, launin haske idan a kunne suke. Ka riƙe mai nuni a kan ɗaya don ganin sunansa, kuma ga `ANGL` kusurwar da ake amfani da ita. Alamun da ke wannan taga suna sunan waɗannan maɓallai ne. A layout da aka zaɓi viewport, kulle da sikelin viewport suna zuwa da farko a sandar. Kamawar abubuwa tana cikin jeri a bayan maɓallin da ke da murabba'i da ƙaramin riƙo a kusurwarsa, kafin maɓallin keɓe abubuwa da gear; yana haske idan kamawar abubuwa a kunne take. Kowane layi na jerin yana nuna alamar da canvas yake amfani da ita masa, sunansa da tik. Mai raba yana raba **Kamawar abubuwa**, kuma layukan da ke ƙasansa suna dusashewa idan an kashe ta. Layin da aka cire tik ɗinsa kawai ba ya dusashewa; layukan da maɓallin da ke samansu a kashe yake ne kaɗai ke dusashewa. Danna **F3** a kowane lokaci, ko a tsakiyar umarni ko yayin rubutu, don kunnawa da kashe kamawar abubuwa.

Na asali: kamawar abubuwa, mahaɗa, nunin grid, bin kamawar abubuwa da kaurin layi a kunne suke; bin kusurwa yana farawa a 45°. Kamawa zuwa grid, tangent, tsaye-tsaye, layi ɗaya, tsawaitawa, mafi kusa, shigarwa ta dangantaka da lasso a kashe suke. **Mayar da na asali** yana mayar da kowane saiti yadda yake a farko.

---

*Masu alaƙa: [Bin kamawar abubuwa](../../interface/vector-pins/), [Binciken nisa](../../interface/distance-tracking/), [Grid & Snap](../../interface/grid-snap/), [Shigar da coordinates](../../interface/coordinate-entry/)*
