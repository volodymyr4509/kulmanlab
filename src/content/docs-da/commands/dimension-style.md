---
title: "Kommandoen Målstil — opret og administrer navngivne målstile"
description: "Opret og administrer navngivne CAD-målstile til pile, hjælpelinjer, centrummærker, tekst, præcision, justering og DXF DIMSTYLE-kompatibilitet."
keywords: [målstil CAD, DIMSTYLE, CAD målstyring, målpile, målpræcision, centermærker, DXF målstil, kulmanlab]
group: style
order: 8
---

# Målstil

Kommandoen `Målstil` åbner en dialog til at oprette, redigere, forhåndsvise og vælge navngivne målstile. Hvert nyt lineært, justeret, radius-, diameter- eller vinkelmål kopierer den *aktuelle* stil, når det oprettes. Eksisterende mål er ikke direkte forbundet med stilen.

## Åbn dialogen Målstil

- Skriv `Målstil` i terminalen, **eller**
- Klik på navnet på panelet **Påskrift** for at åbne dets indstillinger, og klik derefter på knappen **Målstil**.

Listen til venstre indeholder alle synlige målstile. Et flueben markerer den aktuelle stil. Klik på en stil for at redigere den; brug blyanten ved navnet for at omdøbe den.

## Linjer og pile

| Felt | Hvad det styrer |
|---|---|
| Pil 1 / Pil 2 | De to pilespidssymboler. De kan vælges hver for sig. |
| Pilestørrelse | Pilespidsens størrelse i tegneenheder. |
| Hjælpelinjeforskydning | Afstanden mellem den målte geometri og starten på hver hjælpelinje. |
| Hjælpelinjeforlængelse | Hvor langt hver hjælpelinje fortsætter ud over mållinjen. |
| Centermærke / Centermærkestørrelse | `Ingen`, et centralt `Mærke` eller centrumlinjer (`Linjer`) på radius- og diametermål, samt deres størrelse. |

## Tekst

| Felt | Hvad det styrer |
|---|---|
| Tekststil | Engangsudfyldning af Skrifttype, Teksthøjde, Fed, Kursiv og Tekst i ramme fra en navngiven [Tekststil](../text-style/). |
| Skrifttype / Teksthøjde | Skrift og etikethøjde for nye mål. |
| Fed / Kursiv / Tekst i ramme | Formatering af etiketten og en valgfri rektangulær ramme. |
| Tekstafstand | Afstanden mellem mållinjen og etiketten. |
| Tekstjustering | En af ni placeringer omkring mållinjen. |
| Tekst justeret | Drejer etiketten med mållinjen i stedet for at holde den vandret. |
| Enhedsformat | Hvordan længder skrives: Videnskabelig, Decimal, Ingeniør, Arkitektonisk, Brøk eller System. |
| Præcision | Præcision for lineære, justerede, radius- og diameterværdier, læst som længdeenhedsformatet skriver den. |
| Vinkelenhedsformat | Hvordan vinkler skrives: Decimalgrader, Grader/minutter/sekunder, Nygrader eller Radianer. |
| Vinkelpræcision | Præcision for vinkelværdier, læst som vinkelenhedsformatet skriver den. |

Tekststil er en hurtig udfyldning, ikke en levende forbindelse. At ændre et kopieret felt ændrer ikke kildestilen, og senere ændringer af tekststilen opdaterer ikke målstilen.

Forhåndsvisningen bruger de samme renderere som lærredet. Skift mellem lineære, radius-, diameter- og vinkeleksempler for at kontrollere pile, centrummærker, tekstplacering, præcision og rammer, før du gemmer.

## Oprette, omdøbe og slette stile

- **Dupliker** kopierer den valgte stil under næste ledige navn (`DimStyle1`, `DimStyle2`, …).
- Brug blyanten i stilens række til at omdøbe den. `Standard` kan ikke omdøbes.
- **Slet** fjerner den valgte stil, kun når den hverken er `Standard` eller den aktuelle stil.

Navne må ikke være tomme, skal være unikke også blandt skjulte stile og gyldige i DXF. Navne med `` < > / \ " : ; ? * | , = ` `` afvises, og **OK** er deaktiveret, indtil alle synlige stile har et gyldigt navn.

Annotative stile importeret fra DXF er skjulte, fordi annotativ skalering endnu ikke vises. Deres poster forbliver i tegningen og bevares ved eksport.

## Angive den aktuelle stil

**Angiv som aktuel** gør den valgte stil til standard for fremtidige mål. Rullelisten ved **Målstil** i indstillingerne for panelet **Påskrift** giver samme valg uden at åbne dialogen.

En målstil kopieres ved oprettelsen. Eksisterende mål ændres ikke, når kildestilen redigeres, omdøbes eller slettes. [Dimension Continue](../dim-continue/) kopierer i stedet det meste af sit udseende fra basismålet.

## Gemme ændringer

Der er ingen annullering: ændringer gemmes, mens du arbejder — når du skifter stil, duplikerer, sletter, angiver den aktuelle stil eller lukker dialogen. **OK**, knappen **✕**, klik på baggrunden og `Escape` lukker alle dialogen og beholder ændringerne. Intet gemmes, mens et stilnavn er ugyldigt, så ret det, før du lukker.

## DXF-kompatibilitet

KulmanLab importerer og eksporterer navngivne `DIMSTYLE`-tabelposter, herunder separate pilespidser, pilestørrelse, hjælpelinjers forskydning og forlængelse, teksthøjde og -afstand, tekstfastgørelse og -justering, format og præcision for lineære og vinkelenheder, type og størrelse på centrummærker, rammer, tekststilreferencer og det annotative flag. `DSTYLE`-tilsidesættelser pr. objekt har forrang for den navngivne stil ved import af DXF. Skrifttype, fed og kursiv er ikke `DIMSTYLE`-felter: de kommer kun tilbage via en refereret tekststil, der ikke er `Standard`, og som matcher dem.

Ved eksport bruger refererede `STYLE`-poster variabel højde (`40 = 0`) og gemmer den senest brugte højde i gruppe `42`. Det forhindrer, at en fast tekststilshøjde tilsidesætter målstilens egen teksthøjde i andre CAD-programmer.

## Relaterede kommandoer

- [Dimension Linear](../dim-linear/)
- [Dimension Aligned](../dim-aligned/)
- [Dimension Continue](../dim-continue/)
- [Dimension Radius](../dim-radius/)
- [Dimension Diameter](../dim-diameter/)
- [Dimension Angular](../dim-angular/)
- [TextStyle](../text-style/)
