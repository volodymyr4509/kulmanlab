---
title: "Komanda ObjectSnapSettings — braižymo nustatymai viename lange"
description: "Komanda ObjectSnapSettings atidaro langą Braižymo nustatymai — objektų pritraukimą, kampo sekimą, objektų pritraukimo sekimą, tinklelį, įvedamus duomenis, lasą ir rodymą — kiekvienas paaiškintas šalia sąrašo nedideliu piešiniu."
keywords: ["objektų pritraukimo nustatymai CAD", "liestinės pritraukimas CAD", "statmens pritraukimas CAD", "braižymo nustatymai", "object snap", "kulmanlab"]
group: interface
order: 9
---


# Object Snap Settings

Komanda `PritraukimoNustatymai` atidaro langą **Braižymo nustatymai**, kuriame sukaupti valdymo juostos braižymo nustatymai. Kiekvienas nustatymas paaiškintas šalia sąrašo nedideliu piešiniu, nubraižytu taip, kaip jį braižo drobė. Atidarykite jį krumpliaračio mygtuku valdymo juostoje arba įveskite `PritraukimoNustatymai`. Nustatymo keitimas čia tolygus jo mygtuko perjungimui juostoje. Pakeitimas matomas iškart; **OK** pakeitimus palieka, o **Atšaukti** arba lango uždarymas grąžina tai, kas buvo.

## Nustatymai

Lange yra keturios grupės. Grupėje **Objektų pritraukimas** kiekvienas pritraukimas įtrauktas po jungikliu **OSNAP** ir pritemsta, kai jungiklis išjungtas, bet išlaiko varnelę, todėl grįžta toks, koks buvo.

### Objektų pritraukimas

| Nustatymas | Ką daro |
|---|---|
| `OSNAP` | Vienu metu įjungia arba išjungia visus pritraukimus prie brėžinio: taškus, sankirtas, liestines, statmenis, lygiagretes, pratęsimus ir artimiausius taškus. Kiekvienas išlaiko savo nustatymą. Pritraukimui prie tinklelio, objektų pritraukimo sekimui ir kampo sekimui tai neturi įtakos. Perjungiama ir klavišu **F3**. Pagal numatytuosius nustatymus įjungta. |
| `INT` | Žymeklis prisitraukia ten, kur susikerta dvi linijos, lankai, apskritimai ar kitos formos. Kai žymeklis laikomas ant kampo, jis prisitraukia ir ten, kur ta kryptis kerta ką nors nubrėžto. Pagal numatytuosius nustatymus įjungta. |
| `TANG` | Kai linija braižoma nuo taško, nuveskite žymeklį ten, kur ji vos liestų apskritimą, lanką, elipsę ar splainą, ir jis ten prisitrauks. Veikia Linijoje, Polilinijoje ir kitose komandose bei tempiant linijos ar polilinijos galą. Pagal numatytuosius nustatymus išjungta. |
| `PERP` | Kai linija braižoma nuo taško, priartinkite žymeklį prie linijos, lanko, apskritimo, elipsės, splaino ar polilinijos ir jis prisitrauks ten, kur nauja linija ją kerta stačiu kampu, pažymėtu žaliu stačiu kampu. Veikia Linijoje, Polilinijoje ir kitose komandose, tempiant linijos ar polilinijos galą bei per maketo vaizdo langus. Pagal numatytuosius nustatymus išjungta. |
| `PAR` | Kai linija braižoma nuo taško, akimirką palaikykite žymeklį ant tiesios linijos, kad ją pažymėtumėte pliusu. Kai nauja linija eina lygiagrečiai jai, žymeklis laikomas ant brūkšninio spindulio su užrašytu kampu, o įvestas ilgis padeda tašką tokiu atstumu. Žymės išlieka, kol komanda baigiasi. Veikia ir išjungus kampo sekimą. Pagal numatytuosius nustatymus išjungta. |
| `EXT` | Tiesi linija ar tiesus polilinijos segmentas, besibaigiantis taške, iš kurio komanda braižo, arba prisegtame taške, tęsiasi už to galo. Judant ja į išorę žymeklis laikomas ant taškinio tęsinio su užrašytu kampu ir prisitraukia ten, kur jis susitinka su nubrėžtu objektu, kur susitinka du tęsiniai ir kur kampo fiksavimo spindulys kerta tęsinį. Įvestas ilgis, kai esate ant tęsinio, padeda tašką tokiu atstumu už linijos galo. Pagal numatytuosius nustatymus išjungta. |
| `NEAR` | Kur nėra kito pritraukimo, žymeklis nusileidžia ant artimiausio po juo esančio objekto taško: linijos, lanko, apskritimo, elipsės, splaino ar polilinijos arba bloko, matmens ar išnašos linijų. Veikia visose komandose ir tempiant rankenėlę. Pagal numatytuosius nustatymus išjungta. |

Uždara polilinija taip pat prisitraukia prie jos apribotos srities vidurio, įvertinus jos lankus, todėl suapvalinta forma gauna tikrąjį centrą.

Šie pritraukimai varžosi atstumu: laimi arčiausiai žymeklio esantis. Statmens taškas po žymekliu laimi prieš lygiagretės fiksavimą, nebent ilgis įvedamas išilgai spindulio.

### Sekimas

| Nustatymas | Ką daro |
|---|---|
| `ANGL` | Kai žymeklis priartėja prie vieno iš šių kampų nuo paskutinio taško, jis užsifiksuoja ta kryptimi, rodoma brūkšniniu spinduliu. Kol užfiksuotas, įveskite ilgį ir paspauskite Enter, kad taškas būtų tokiu atstumu. Kai pasiekiami keli spinduliai — kampo žingsnis, pažymėta linija, tęsinys — laimi arčiausiai žymeklio esantis. |
| `OTRACK` | **Objektų pritraukimo sekimas.** Akimirką palaikykite žymeklį ant pritraukimo taško, kad jį prisegtumėte; jis pažymimas žaliu pliusu. Prisegtas taškas skleidžia horizontalias ir vertikalias pagalbines linijas, o žymeklis prisitraukia prie jų ir jų sankirtų. Paskutinis prisegtas taškas taip pat gali būti pradiniu: kai žymeklis užsifiksuoja kampu nuo jo, įveskite ilgį ir paspauskite Enter, kad taškas būtų tokiu atstumu nuo jo. |

### Tinklelis

| Nustatymas | Ką daro |
|---|---|
| `GRID` | Rodo fono tinklelį. Jo tarpai kinta keičiant mastelį. Išjungus pritraukimas prie tinklelio nesustoja. |
| `SNAP` | Žymeklis peršoka į artimiausią tinklelio tašką, pažymėtą akcento spalvos pliusu, todėl parinkti taškai atsiduria apvaliose koordinatėse. Pritraukimas prie objekto šalia žymeklio vis tiek turi pirmenybę. Tinklelio žingsnis kinta su mastelio keitimu. |

### Įvestis ir rodymas

| Nustatymas | Ką daro |
|---|---|
| `REL` | Įvestas X,Y taškas matuojamas nuo paskutinio parinkto taško, tarsi prasidėtų @. Backspace pašalina @ brėžinio koordinačių taškui. Išjungus @ poslinkiui įveskite patys. |
| `LASSO` | Paspauskite ir tempkite tuščioje vietoje, kad nubrėžtumėte laisvą kilpą aplink tai, ko norite, vietoj stačiakampio. Pažymima tai, ką kilpa apima. |
| `LWT` | Braižo linijas jų storiu, todėl sunkesnės linijos atrodo storesnės. Išjungus kiekviena linija braižoma plona, todėl tankų brėžinį gali būti lengviau skaityti. |

**ANGL** turi savo eilutę žingsniui: pasirinkite 10°, 20°, 30°, 45° arba 90°, arba pasirinkite **Pasirinktinis** ir įveskite bet kurį kampą nuo 1° iki 180°.

## Valdymo juostoje

`LWT`, `GRID`, `SNAP`, `ANGL`, `REL`, `LASSO` ir `OTRACK` yra juostos mygtukai, nubraižyti kaip ženklai, o ne žodžiai: pilki, kol išjungti, ir akcento spalvos, kol įjungti. Užveskite žymeklį, kad pamatytumėte pavadinimą, o ties `ANGL` — ir naudojamą kampą. Šio lango žymos įvardija tuos pačius mygtukus. Makete, kai pažymėtas rodinio langas, juostoje pirmiausia rodomas to lango užraktas ir mastelis. Objektų pritraukimai yra sąraše už mygtuko su kvadratu ir maža rankenėle jo kampe, prieš objektų izoliavimo mygtuką ir krumpliaratį; jis šviečia, kol objektų pritraukimas įjungtas. Kiekvienoje sąrašo eilutėje rodoma drobės naudojama žymė, pavadinimas ir varnelė. Skirtukas atskiria **Objektų pritraukimas**, o po juo esančios eilutės pritemsta, kai jis išjungtas. Eilutė, kuri tik be varnelės, nepritemsta; pritemsta tik tos, kurių jungiklis virš jų išjungtas. Paspauskite **F3** bet kada, net komandos viduryje ar rašydami, kad įjungtumėte ir išjungtumėte objektų pritraukimą.

Numatytieji nustatymai: objektų pritraukimas, sankirta, tinklelio rodymas, objektų pritraukimo sekimas ir linijų storiai įjungti; kampo sekimas prasideda nuo 45°. Pritraukimas prie tinklelio, liestinė, statmuo, lygiagretė, pratęsimas, artimiausias, santykinė įvestis ir lasas išjungti. **Atkurti numatytuosius** grąžina visus nustatymus į pradinę būseną.

---

*Susiję: [Objektų pritraukimo sekimas](../../interface/vector-pins/), [Distance Tracking](../../interface/distance-tracking/), [Grid & Snap](../../interface/grid-snap/), [Koordinačių įvedimas](../../interface/coordinate-entry/)*
