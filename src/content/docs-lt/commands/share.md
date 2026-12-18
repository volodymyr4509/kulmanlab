---
title: Share — nuoroda, atverianti jūsų brėžinio kopiją per „Google“ diską
description: "Langas Bendrinti įrašo brėžinį į jūsų „Google“ diską ir sukuria nuorodą. Kiekvienas, turintis nuorodą, KulmanLab atveria savo kopiją be prisijungimo, o jūsų brėžinys niekada nepasikeičia."
keywords: [bendrinti CAD brėžinį, bendrinti DXF nuorodą, bendrinti brėžinį internete, Google Drive CAD bendrinimas, siųsti CAD failo nuorodą, KulmanLab bendrinimas, CAD brėžinio peržiūra pagal nuorodą, bendrinimas nuoroda]
group: file
order: 5
---

# Share

Komanda `Bendrinti` sukuria nuorodą į dabartinį brėžinį. Įjunkite **Bendrinimas nuoroda**, ir KulmanLab išsaugos brėžinį jūsų „Google“ diske ir pateiks nuorodą; kiekvienas, ją atvėręs, gauna **savo kopiją** savo naršyklėje, be prisijungimo. Niekas, ką jis pakeis, nepasiekia jūsų brėžinio.

## Kaip bendrinti brėžinį

1. Spustelėkite **Bendrinti per „Google“ diską** ekrano viršuje dešinėje arba terminale įveskite `Bendrinti`. Atsidaro langas **Bendrinti**.
2. Įjunkite **Bendrinimas nuoroda**. Pirmą kartą Google atidaro prisijungimo langą, prašantį prieigos prie failų, kuriuos KulmanLab įrašo jūsų diske.
3. KulmanLab įrašo brėžinį ir parodo nuorodą. Spustelėkite **Kopijuoti** ir nusiųskite ją tam, kas turi matyti brėžinį.

Langą uždarykite ✕, spustelėdami už jo ribų arba klavišu `Escape`. Nuoroda veikia ir uždarius langą.

## Ką rodo langas

- **Brėžinys.** Jo failo pavadinimas su **Objektai**, **Sluoksniai** ir **Maketai** skaičiais bei **Dydis**, kad matytumėte, kas bendrinama.
- **Bendrinimas nuoroda.** Jungiklis. Išjungus, brėžinys nebendrinamas. Įjungus, bet kas, turintis nuorodą, gali atverti kopiją.
- **Trumpas paaiškinimas.** Brėžinys išsaugomas kaip failas jūsų „Google“ disko aplanke KulmanLab, o KulmanLab mato tik tuos failus, kuriuos ten išsaugojo pati. Žmonės nuorodą atveria KulmanLab be prisijungimo, kiekvienas gauna savo kopiją, o išjungus bendrinimą ar ištrynus failą nuoroda nebeatidaro brėžinio.
- **Sinchronizavimo būsena ir nuoroda,** kai bendrinimas įjungtas (žemiau).

## Nuorodos atnaujinimas

Nuoroda atidaro brėžinį **tokį, koks jis buvo paskutinį kartą sinchronizuojant**, o ne koks yra dabar. Kai bendrinimas įjungtas, lange rašoma *Sinchronizuota su „Google“ disku* ir laikas, o failas su jūsų brėžiniu lyginamas pagal turinį:

| Pranešimas | Reikšmė |
|---|---|
| Nuoroda atidaro brėžinį tokį, koks jis yra dabar. | Nuo paskutinio sinchronizavimo niekas nepasikeitė. |
| Nuo tada brėžinys pasikeitė. Sinchronizuokite, kad pasidalytumėte pakeitimais. | Jį redagavote. Mygtukas **Sinchronizuoti** tampa paryškintas. |

Spustelėkite **Sinchronizuoti**, kad brėžinys būtų dar kartą įrašytas į tą patį Drive failą. Pati nuoroda niekada nesikeičia.

Failas yra brėžinio JSON, tas pats, kurį [Export Manager](../export-manager/) įrašo į Drive eksportuojant tą brėžinį kaip JSON, todėl eksportavus ten atnaujinama ir tai, ką atidaro nuoroda.

## Ką mato kitas žmogus

Atvėrus nuorodą įkeliamas KulmanLab, perskaitomas failas iš Drive ir išsaugomas kaip **naujas brėžinys paties žmogaus naršyklėje**. Terminalas jam praneša: *Atidarytas su jumis bendrinamas <file>: tai jūsų pačių kopija šioje naršyklėje, o originalas nesikeičia.* Adreso juostoje vėl rodomas paprastas programos adresas, o brėžinys kaip ir bet kuris kitas išsaugomas jo [File Manager](../file-manager/).

Nuoroda, įklijuota į kortelę, kurioje KulmanLab jau atidarytas, brėžinį atveria ir ten. Jei nuoroda išjungta arba failas ištrintas, pasirodo įspėjimas *Bendrinamo brėžinio nebegalima atidaryti*, o paskutinis jo brėžinys atsidaro kaip įprasta. Jei nutrūksta ryšys, įspėjime prašoma jį patikrinti ir nuorodą atverti dar kartą.

## Bendrinimo sustabdymas

Išjunkite **Bendrinimas nuoroda** arba ištrinkite failą iš savo „Google“ disko. Nuoroda nebeatidarys brėžinio. Jau padarytos kopijos lieka jų autoriams.

## Kai bendrinti nepavyksta

| Pranešimas | Ką daryti |
|---|---|
| Google neleido viešos nuorodos šiam failui | Darbo ir mokyklos Google paskyros dažnai blokuoja bendrinimą už organizacijos ribų. Naudokite asmeninę paskyrą arba [eksportuokite](../export-manager/) failą ir nusiųskite jį. |
| Prieiga prie Google Drive neleista | Uždarėte arba atmetėte Google langą. Dar kartą įjunkite jungiklį ir leiskite prieigą. |
| Google prisijungimo langas užblokuotas | Leiskite šioje svetainėje iššokančiuosius langus ir bandykite dar kartą. |

## Verta žinoti

- Drive failas nustatomas taip, kad **jį galėtų peržiūrėti bet kas, turintis nuorodą**. Dalinkitės nuoroda tik su tais, kurie turi matyti brėžinį.
- Bendrinimui reikia Google. Šalyse, kuriose Google nepasiekiamas, mygtukas Bendrinti ir komanda `Bendrinti` nerodomi.

## Susijusios komandos

- [Export Manager](../export-manager/) — įrašyti DXF ar JSON į kompiuterį arba Google Drive
- [Import](../import/) — atverti brėžinį iš kompiuterio arba Google Drive
- [File Manager](../file-manager/) — naršyklėje išsaugoti brėžiniai, įskaitant atvertas bendrinamas kopijas
