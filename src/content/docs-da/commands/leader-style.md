---
title: "Kommandoen Ledelinjestil — opret og administrer navngivne ledelinjestile"
description: "Opret og administrer navngivne CAD-ledelinjestile med pilespids, pilestørrelse, afsatsafstand, tekstfastgørelse, rotation, skrifttype, højde, formatering og ramme."
keywords: [ledelinjestil CAD, multileader-stil, MLEADERSTYLE, pilespids CAD, tekstfastgørelse, afsatsafstand, DXF-ledelinjestil, kulmanlab]
group: style
order: 7
---

# LeaderStyle

Kommandoen `Ledelinjestil` åbner en dialog til at oprette, redigere og vælge navngivne ledelinjestile. Hver ny [Henvisning](../leader/) kopierer den *aktuelle* stils leder- og tekstindstillinger, når den oprettes.

## Åbn dialogen Ledelinjestil

- Skriv `Ledelinjestil` i terminalen, **eller**
- Klik på navnet på panelet **Påskrift** for at åbne dets indstillinger, og klik derefter på knappen **Ledelinjestil**.

Listen til venstre indeholder alle synlige ledelinjestile. Et flueben markerer den aktuelle stil. Klik på en stil for at redigere den; brug blyanten ved navnet for at omdøbe den.

## Lederindstillinger

| Felt | Hvad det styrer |
|---|---|
| Tekstfastgørelse | Hvor afsatsen møder etiketten: Øverst, Midt, Nederst eller Understreget |
| Pilespids | Symbolet ved hver armspids, valgt i den visuelle pilespidsvælger |
| Pilestørrelse | Pilespidsens størrelse i tegneenheder |
| Afsatsafstand | Afstanden mellem afsatsens endepunkt og teksten |
| Tekstrotation | Etikettens rotation i grader; rydder du feltet, sættes den til `0` |

## Tekstindstillinger

| Felt | Hvad det styrer |
|---|---|
| Tekststil | Udfylder hurtigt Skrifttype, Teksthøjde, Fed og Kursiv fra en navngiven [Tekststil](../text-style/) |
| Skrifttype | Skriften til den nye leders etiket |
| Teksthøjde | Etikethøjde i tegneenheder |
| Fed / Kursiv | Uafhængige formateringsstandarder |
| Tekst i ramme | Tegner en rektangulær ramme om etiketten |

Tekststil er en engangsudfyldning, ikke en levende forbindelse. Redigering af en kopieret værdi ændrer ikke kildestilen, og senere ændringer af tekststilen opdaterer ikke ledelinjestilen.

Forhåndsvisningen bruger samme multileader-renderer som lærredet og opdateres straks. Zoomværdien viser den skala, der bruges til at få hele pilen, afsatsen og teksten ind i forhåndsvisningen.

## Oprette, omdøbe og slette stile

- **Dupliker** kopierer den valgte stil under næste ledige navn (`Leader1`, `Leader2`, …).
- Brug blyanten i stilens række til at omdøbe den. `Standard` kan ikke omdøbes.
- **Slet** fjerner den valgte stil, kun når den hverken er `Standard` eller den aktuelle stil.

Navne må ikke være tomme, skal være unikke også blandt skjulte stile og gyldige i DXF. Navne med `` < > / \ " : ; ? * | , = ` `` afvises, og **OK** er deaktiveret, indtil alle synlige stile har et gyldigt navn.

Annotative stile importeret fra DXF er i øjeblikket skjulte, fordi annotativ skalering endnu ikke vises. Deres poster forbliver i tegningen og bevares.

## Angive den aktuelle stil

**Angiv som aktuel** gør den valgte stil til standard for fremtidige ledere. Rullelisten ved **Ledelinjestil** i indstillingerne for panelet **Påskrift** giver samme valg uden at åbne dialogen.

En ledelinjestil kopieres ved oprettelsen. Eksisterende ledere er ikke forbundet og ændres ikke, når en stil redigeres, omdøbes eller slettes.

## Gemme ændringer

Der er ingen annullering: ændringer gemmes, mens du arbejder — når du skifter stil, duplikerer, sletter, angiver den aktuelle stil eller lukker dialogen. **OK**, knappen **✕**, klik på baggrunden og `Escape` lukker alle dialogen og beholder ændringerne. Intet gemmes, mens et stilnavn er ugyldigt, så ret det, før du lukker.

| Tast | Handling |
|---|---|
| `↑` / `↓` | Flyt gennem stillisten, når fokus ikke er i et indtastningsfelt |
| `Escape` | Luk dialogen og behold ændringerne |

## DXF-kompatibilitet

KulmanLab importerer og eksporterer `MLEADERSTYLE`-poster. Navn, pilespids, pilestørrelse, afsatsafstand, teksthøjde, tekstfastgørelse, ramme og det annotative flag bevares som felter på den navngivne stil. Ved eksport peger gruppe `342` på den tekststil, hvis skrifttype, fed, kursiv og højde matcher ledelinjestilen, ellers `Standard`. Denne DXF-reference gør ikke hurtigudfyldningen i appen til en levende forbindelse. Tekstrotation gemmes ikke i stilposten. Den ene indstilling Tekstfastgørelse skrives i både venstre og højre fastgørelsesfelt, så den forbliver korrekt, når en leder skifter side.

## Relaterede kommandoer

| Kommando | Hvad den gør |
|---|---|
| [Leader](../leader/) | Tegner en multileader med den aktuelle ledelinjestil |
| [LeaderAdd](../leader-add/) | Føjer en pilearm til en eksisterende leder |
| [LeaderRemove](../leader-remove/) | Fjerner en arm fra en leder med flere arme |
| [TextStyle](../text-style/) | Leverer tekstindstillinger via hurtigudfyldningsvælgeren |
