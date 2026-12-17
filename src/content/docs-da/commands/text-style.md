---
title: "Kommandoen Tekststil — opret og administrer navngivne tekststile"
description: "Opret og administrer navngivne CAD-tekststile med skrifttype, højde, fed, kursiv, linjeafstand, justering og ramme. Ny tekst bruger den aktuelle stil."
keywords: [tekststil CAD, CAD skriftstil, navngiven tekststil, tekststilstyring, fed kursiv tekst CAD, tekstramme CAD, linjeafstand CAD, tekstjustering CAD, tekststil DXF, kulmanlab]
group: style
order: 6
---

# TextStyle

Kommandoen `Tekststil` åbner en dialog med alle navngivne tekststile i tegningen. Opret stile, rediger deres standardformatering, og vælg, hvilken der er *aktuel*. Ny [Tekst](../text/) kopierer den aktuelle stils indstillinger, når den oprettes.

## Åbn dialogen Tekststil

- Skriv `Tekststil` i terminalen, **eller**
- Klik på navnet på panelet **Påskrift** for at åbne dets indstillinger, og klik derefter på knappen **Tekststil**.

Dialogen åbner som et flydende vindue: alle stile ned langs venstre side, den valgtes egenskaber til højre.

## Stillisten

Hver række viser stilens navn. Et flueben markerer den *aktuelle* stil — den, ny tekst bruger.

| Markering | Betydning |
|--------|---------|
| ✓ | Dette er den *aktuelle* stil — ny tekst kopierer dens standardformatering |

Klik på en række for at vælge den til redigering; dobbeltklik for at vælge **og** gøre den aktuel i ét trin. Brug blyanten ved stilnavnet til at omdøbe på stedet. `Standard` kan ikke omdøbes.

## Redigere en stil

Når en stil er valgt, står dens egenskaber til højre:

| Felt | Hvad det styrer |
|-------|-------------------|
| Skrifttype | Skriften, valgt fra samme liste, som [FontManager](../font-manager/) administrerer — upload en egen skrifttype dér, så vises den også her. |
| Højde | En påkrævet positiv teksthøjde. Nye og gamle stile med højde nul eller negativ bruger `1`; dialogen accepterer værdier større end `0`. |
| Fed / Kursiv | Slås til og fra hver for sig; eksempelfeltet ovenfor opdateres straks. |
| Linjeafstand | Faktor mellem tekstlinjerne. `1` er normal afstand; større værdier spreder linjerne. |
| Vandret justering | Standardjustering af afsnit for ny tekst: Venstre, Centreret, Højre eller Lige margener. |
| Ramme | Tegner en rektangulær ramme om ny tekst oprettet med stilen. |

Forhåndsvisningen tegner en eksempeltekst på to linjer med samme renderer som lærredets tekst. Skrifttype, højde, fed, kursiv, ramme, linjeafstand og vandret justering opdateres straks; zoomvisningen viser den skala, der bruges til at få forhåndsvisningen til at passe. Nye stile har **Venstre** justering som standard.

Annotative stile importeret fra DXF er i øjeblikket skjulte, fordi annotativ skalering endnu ikke vises. Deres poster bevares, men de kan ikke vælges eller redigeres i denne dialog.

Et navn, der er tomt, allerede bruges af en anden stil eller indeholder et tegn, som en DXF-fil ikke kan rumme (`` < > / \ " : ; ? * | , = ` ``), afvises med en fejl på stedet, og **OK** forbliver deaktiveret, indtil alle stilnavne er gyldige.

## Oprette og slette stile

- **Dupliker** kopierer den valgte stil — med al standardformatering — under næste ledige navn (`Style1`, `Style2`, …) og vælger den til redigering.
- **Slet** fjerner den valgte stil, men kun når den hverken er `Standard` eller den aktuelle stil; ellers er knappen deaktiveret.

## Angive den aktuelle stil

**Angiv som aktuel** gør den valgte stil til den, ny tekst oprettes med, og er deaktiveret, når stilen allerede er aktuel. Samme skift kan foretages uden at åbne dialogen: rullelisten ved **Tekststil** i indstillingerne for panelet **Påskrift** viser alle synlige stile.

En stil er en *skabelon i oprettelsesøjeblikket*. Skrifttype, højde, fed, kursiv, linjeafstand, justering og ramme kopieres til det nye tekstobjekt; objektet forbliver ikke forbundet med stilen. Senere redigering eller sletning af stilen ændrer ikke eksisterende tekst.

## Gemme ændringer

Der er ingen annullering: ændringer gemmes, mens du arbejder — når du skifter stil, duplikerer, sletter, angiver den aktuelle stil eller lukker dialogen. **OK**, knappen **✕**, klik på baggrunden og `Escape` lukker alle dialogen og beholder ændringerne. Intet gemmes, mens et stilnavn er ugyldigt, så ret det, før du lukker.

## Tastaturreference

| Tast | Handling |
|-----|--------|
| `↑` / `↓` | Flyt markeringen op eller ned i stillisten |
| `Escape` | Luk dialogen og behold ændringerne |

## Relaterede kommandoer

| Kommando | Hvad den gør |
|---------|-------------|
| [Text](../text/) | Tegner en tekstetiket — henter skrifttype, vægt og højde fra den aktuelle tekststil |
| [FontManager](../font-manager/) | Gennemse, forhåndsvis og upload de egne skrifttyper, tekststilens felt Skrifttype bruger |
| [MatchProperties](../match-properties/) | Kopierer en teksts højde til andre — ikke skrifttype, fed eller kursiv |

## DXF-kompatibilitet

Navn, skriftfiler, fed, kursiv og det annotative flag hører til DXF's tekststilposter og bevares ved import og eksport. KulmanLab skriver STYLE-gruppe `40` som `0` (variabel højde) og gemmer stilens senest brugte højde i gruppe `42`; det forhindrer, at en fast STYLE-højde tilsidesætter en målstils egen teksthøjde i andre CAD-programmer. Ramme, linjeafstand og vandret justering er standarder pr. tekst i KulmanLab, ikke felter i DXF's STYLE-tabel, så de gemmes ikke på den navngivne stil i en DXF-rundtur.
