---
title: Tekstredigering — Rig og Simpel Tilstand i KulmanLab CAD
description: KulmanLab CAD-teksteditoren har to tilstande — rig (per-tegn formatering, flerlinje, tekstombrydning for Text og Multileader) og simpel (ensartet stil, én linje for mål-entiteter). En tilstands-chip i toppen viser hvilken tilstand der er aktiv.
keywords: [CAD tekstredigering, MTEXT, fed kursiv CAD, tekstformatering CAD, flerlinjetekst CAD, tekstombrydning CAD, rig teksteditor, simpel teksteditor, mål-teksteditor, brugerdefineret skrifttype CAD, upload ttf CAD, kulmanlab]
group: interface
order: 6
---

# Tekstredigering

Teksteditoren åbnes, når du placerer eller dobbeltklikker en redigerbar entitet. En lille **tilstands-chip** i toppen — **rig** (accentfarve) eller **simpel** (dæmpet) — viser hvilken tilstand der er aktiv for den aktuelle entitet.

## Editortilstande

### Rig tilstand

Bruges af: **Text** (MTEXT-etiketter) og **Multileader**-annotationer.

| Funktion | Adfærd |
|---------|-----------|
| Fed / Kursiv / Understreget / Gennemstreget / Sænket skrift / Hævet skrift | Per tegn (gælder markering, eller hele entiteten hvis ingen markering) |
| Skrifttype og Højde | Per-tegn overstyring, eller standard for hele entiteten |
| Justering (Venstre / Centreret / Højre / Blokjusteret) | **Kun Text** — ikke tilgængelig for Multileader |
| `Enter` | Indsætter et hårdt linjeskift |
| `Shift+←/→` | Udvider eller formindsker en tekstmarkering |
| `Home` / `End` | Hop til start / slut af den aktuelle hårde linje |
| Tekstombrydning | Understøttet via referencebredde-ændringsgreb |

### Simpel tilstand

Bruges af: **Dimension Linear**, **Dimension Aligned**, **Dimension Angular**, **Dimension Radius**, **Dimension Diameter** og blokattributter. Tabellen nedenfor beskriver mål; en blokattribut har kun højdefeltet.

Editoren er forudfyldt med målets aktuelle gengivne etiket, så du kan placere markøren og redigere værdien direkte.

| Funktion | Adfærd |
|---------|-----------|
| Fed / Kursiv / Understreget / Gennemstreget / Skrifttype / Højde | Tilgængelig — gælder **hele** etiketten på én gang |
| Per-tegn formatering | Understøttes ikke |
| `Enter` | **Bekræfter** værdien og lukker editoren (ikke linjeskift) |
| Flerlinje | Understøttes ikke |
| Tekstombrydning | Understøttes ikke |

## Åbne editoren

| Handling | Resultat |
|--------|--------|
| `text`-kommando → klik position | Opretter en ny tekstentitet og åbner editoren (**rig**) |
| Dobbeltklik en eksisterende **Text**-entitet | Genåbner editoren i **rig** tilstand |
| Dobbeltklik en eksisterende **Multileader** | Åbner editoren i **rig** tilstand |
| Dobbeltklik en **dimension**-entitet | Åbner editoren i **simpel** tilstand |
| Dobbeltklik på en **blokreference** | Redigerer attributten under markøren i **simpel**-tilstand, på én linje — Enter afslutter; værdien ændres kun for den reference. Værktøjslinjen har kun højdefeltet |
| `Escape` inde i editoren | Lukker editoren og bevarer alle ændringer |
| Knappen **✕**, eller et klik på lærredet uden for teksten (for et mål: ethvert klik på lærredet) | Lukker editoren og bevarer alle ændringer |

## Værktøjslinje

Værktøjslinjen svæver over tekstens afgrænsningsboks og forbliver forankret til entiteten mens du panorerer eller zoomer. Tastaturgenvejene nedenfor bruger **Ctrl** på Windows/Linux og **Cmd** på Mac — hvert knaps værktøjstip viser den korrekte tast for din platform.

### Fed · Kursiv · Understreget · Gennemstreget

| Knap | Genvej | Hvad den gør |
|--------|----------|--------------|
| **B** | `Ctrl+B` / `Cmd+B` | Slå fed til/fra |
| *I* | `Ctrl+I` / `Cmd+I` | Slå kursiv til/fra |
| <u>U</u> | `Ctrl+U` / `Cmd+U` | Slå understreget til/fra |
| ~~S~~ | `Ctrl+Shift+X` / `Cmd+Shift+X` | Slå gennemstreget til/fra |
| Sænket skrift | `Ctrl+,` / `Cmd+,` | Slå sænket skrift til/fra (kun **rich**-tilstand) |
| Hævet skrift | `Ctrl+.` / `Cmd+.` | Slå hævet skrift til/fra (kun **rich**-tilstand) |

Sænket og hævet skrift udelukker hinanden: slår du den ene til, slås den anden fra.

**Sådan virker det:**

- **Med en tekstmarkering** — stilen anvendes kun på nøjagtigt de markerede tegn.
- **Ingen markering, markør i eksisterende tekst** — slår stilen til/fra for hele entiteten (alle segmenter).
- **Tom tekst eller ny entitet** — stilen gemmes på det tomme segment og anvendes på hvert tegn du skriver fra det punkt.

Knappen vises fremhævet (aktiv), når hvert tegn i den aktuelle markering — eller tegnet umiddelbart til venstre for markøren — har den stil sat.

### Skrifttype

Rullemenuen grupperer tilgængelige skrifttyper i **Default** (den indbyggede grotesk-skrift), **User** (dine egne uploadede skrifttyper, hvis nogen), **Free** (et sæt medfølgende Google Fonts) og **System** (almindelige OS-skrifttyper som Helvetica, Times New Roman, Georgia, Courier New, Arial, Verdana, Tahoma, Trebuchet MS, Lucida Console og Impact).

- **Med en markering** — overstyrer skrifttypen kun for markerede tegn.
- **Ingen markering** — anvender skrifttypen på hele entiteten.

Rullemenuen afspejler skrifttypen for tegnet til venstre for markøren, når der ikke er nogen markering.

Ikke begrænset til den indbyggede liste — klik på **Font Manager**-knappen i værktøjslinjen for at uploade din egen `.ttf`-fil og tilføje den til **User**-gruppen. Se [Font Manager](../../commands/font-manager/) for detaljer.

### Højde

Talfeltet sætter **versalhøjden** (højden på et stort bogstav) i tegneenheder.

- **Med en markering** — overstyrer højden for markerede tegn, uafhængigt af entitetens basishøjde.
- **Ingen markering** — ændrer entitetens basishøjde (gælder alle tegn, der ikke har en individuel højdeoverstyring).

Feltet afspejler højden på tegnet til venstre for markøren. Det er tomt, når de markerede tegn har forskellig højde. Værdier under `0.01` afvises.

### Justering

Fire knapper — **Align Left** (`Ctrl+Shift+L` / `Cmd+Shift+L`), **Align Center** (`Ctrl+Shift+E` / `Cmd+Shift+E`), **Align Right** (`Ctrl+Shift+R` / `Cmd+Shift+R`), **Justify** (`Ctrl+Shift+J` / `Cmd+Shift+J`) — sætter afsnitsjustering. Tilgængelig kun for **Text**-entiteter; Multileader og dimensionsetiketter viser ikke disse knapper.

- At klikke en knap rejustifierer hver række inden for entitetens eksisterende afgrænsningsboks — den flytter ikke indsætningspunktet eller ændrer boksens størrelse.
- At klikke den allerede aktive knap fjerner overstyringen og falder tilbage til den kolonne, der er impliceret af entitetens fastgørelsespunkt.
- **Justify** strækker mellemrum mellem ord, så hver række fylder hele rækkens bredde.

## Markør og navigation

| Tast | Handling |
|-----|--------|
| `←` / `→` | Flyt markør ét tegn til venstre eller højre |
| `Home` | Hop til starten af den aktuelle hårde linje |
| `End` | Hop til slutningen af den aktuelle hårde linje |
| `Shift` + `←` / `→` | Udvid eller formindsk markeringen |
| Klik, `Shift`+klik eller træk i teksten | Placér markøren eller markér (ikke på mål) |
| Dobbeltklik på et ord | Markér ordet (ikke på mål) |
| `Backspace` | Slet tegnet til venstre (eller markeringen) |
| `Delete` | Slet tegnet til højre (eller markeringen) |
| `Enter` | Indsæt et linjeskift |
| `Escape` | Luk editoren |

Markørhøjden matcher automatisk versalhøjden på det tilstødende tegn, inklusive den mindre størrelse brugt til sænket og hævet skrift.

## Kopiér, klip og indsæt

| Tast | Handling |
|-----|--------|
| `Ctrl+A` / `Cmd+A` | Markér al tekst i den aktive editor |
| `Ctrl+C` / `Cmd+C` | Kopiér den markerede tekst |
| `Ctrl+X` / `Cmd+X` | Klip den markerede tekst |
| `Ctrl+V` / `Cmd+V` | Indsæt ved markøren |

Kopiering og klipning kræver en aktiv tekstmarkering. Indsat tekst er altid ren tekst — den overtager formateringen (fed, kursiv, skrifttype, højde), der allerede er ved markøren, i stedet for at bevare formateringen den havde, da den blev kopieret.

I **rig tilstand** bevares linjeskift i den indsatte tekst. I **simpel tilstand** fjernes linjeskift, da dimensionsetiketter er énlinjes.

## Tekstombrydning

Når en tekstentitet har en **referencebredde** sat, ombrydes lange linjer blødt ved ordgrænser for at passe inden for den bredde.

For at sætte eller ændre referencebredden mens entiteten er markeret, træk i **ændringsgrebene** — de tynde rektangler på venstre og højre kant af den stiplede afgrænsningsboks. En Multileader har kun grebet på den side, der vender væk fra, hvor teksten begynder. Indholdet flyder om, mens du trækker.

At sætte referencebredden til nul (træk grebene sammen eller indtast `0` for **Referencebredde** — **Tekstbredde** på en Multileader — i egenskabspanelet) fjerner tekstombrydningen og lader linjerne vokse frit.

## Flerlinjetekst

Tryk `Enter` for at indsætte et hårdt linjeskift. Hver hård linje er uafhængig — `Home` og `End` navigerer kun inden for den aktuelle hårde linje.

Hårde linjeskift og per-tegn formatering gemmes ved hjælp af MTEXT-formatet og overlever en fuld DXF-rundtur.

## DXF-kompatibilitet

Tekstetiketter gemmes som **MTEXT**. Fed og kursiv bruger `\f`, understregning `\L`/`\l`, gennemstregning `\K`/`\k` sænket og hævet skrift `\S`-stakke og tegnvise højder `\H`. Referencebredde, linjeafstand, afsnitsjustering, rotation og tilknytning bevares også. Ramme eksporteres med MTEXT-rammeflaget og en kantskala. Se [Tekststil](../../commands/text-style/) og [Skrifttypehåndtering](../../commands/font-manager/).
