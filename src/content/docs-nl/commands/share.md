---
title: Share — Stuur een link die een kopie van je tekening opent via Google Drive
description: "Het venster Delen slaat de tekening op in je Google Drive en maakt een link. Iedereen met de link opent een eigen kopie in KulmanLab, zonder inloggen, en jouw tekening verandert nooit."
keywords: [CAD-tekening delen, DXF-link delen, tekening online delen, Google Drive CAD delen, link naar CAD-bestand sturen, KulmanLab delen, CAD-tekening bekijken via link, delen via link]
group: file
order: 5
---

# Share

Het commando `Delen` maakt een link naar de huidige tekening. Zet **Delen via link** aan en KulmanLab slaat de tekening op in je Google Drive en geeft je een link; wie die opent, krijgt **een eigen kopie** in de browser, zonder inloggen. Niets wat zij veranderen komt bij jouw tekening terecht.

## Een tekening delen

1. Klik rechtsboven in het scherm op **Delen via Google Drive**, of typ `Delen` in de terminal. Het venster **Delen** opent.
2. Zet **Delen via link** aan. De eerste keer opent Google een aanmeldvenster dat om toegang vraagt tot de bestanden die KulmanLab in je Drive opslaat.
3. KulmanLab slaat de tekening op en toont de link. Klik op **Kopiëren** en stuur hem naar wie de tekening mag zien.

Sluit het venster met het ✕, door erbuiten te klikken, of met `Escape`. De link blijft werken nadat het venster is gesloten.

## Wat het venster toont

- **De tekening.** De bestandsnaam, met het aantal **Objecten**, **Lagen** en **Layouts** en de **Grootte**, zodat je ziet wat er wordt gedeeld.
- **Delen via link.** De schakelaar. Uit wordt de tekening niet gedeeld. Aan kan iedereen met de link een kopie openen.
- **Een korte uitleg.** De tekening wordt opgeslagen als bestand in de map KulmanLab in je Google Drive, en KulmanLab ziet alleen bestanden die het daar zelf heeft opgeslagen. Mensen openen de link in KulmanLab zonder inloggen, iedereen krijgt een eigen kopie, en als je delen uitzet of het bestand verwijdert, opent de link de tekening niet meer.
- **De synchronisatiestatus en de link,** zodra delen aan staat (hieronder).

## De link actueel houden

Een link opent de tekening **zoals die was bij je laatste synchronisatie**, niet zoals die nu is. Zodra delen aan staat, meldt het venster *Gesynchroniseerd met Google Drive* met de tijd, en vergelijkt het het bestand op inhoud met je tekening:

| Melding | Betekenis |
|---|---|
| De link opent de tekening zoals die nu is. | Er is sinds de laatste synchronisatie niets veranderd. |
| De tekening is sindsdien veranderd. Synchroniseer om de wijzigingen te delen. | Je hebt hem bewerkt. De knop **Nu synchroniseren** wordt de gemarkeerde. |

Klik op **Nu synchroniseren** om de tekening opnieuw in hetzelfde Drive-bestand op te slaan. De link zelf verandert nooit.

Het bestand is een JSON van de tekening, hetzelfde bestand dat [Export Manager](../export-manager/) naar Drive schrijft als je die tekening als JSON exporteert, dus daar exporteren werkt ook bij wat de link opent.

## Wat de ander ziet

Als de link wordt geopend, laadt KulmanLab, leest het bestand uit Drive en bewaart het als **een nieuwe tekening in de eigen browser**. De terminal meldt: *<file> geopend, met je gedeeld: het is je eigen kopie in deze browser en het origineel verandert niet.* De adresbalk gaat terug naar het eigen adres van de app, en de tekening wordt in hun [File Manager](../file-manager/) bewaard zoals elke andere.

Een link die wordt geplakt in een tabblad waar KulmanLab al open is, opent de tekening daar ook. Als de link is uitgezet of het bestand is verwijderd, krijgen ze een waarschuwing, *De gedeelde tekening kan niet meer worden geopend*, en opent hun meest recente tekening zoals gebruikelijk. Als hun verbinding uitvalt, vraagt de waarschuwing die te controleren en de link opnieuw te openen.

## Stoppen met delen

Zet **Delen via link** uit, of verwijder het bestand uit je Google Drive. De link opent de tekening dan niet meer. Kopieën die mensen al hebben gemaakt, blijven van hen.

## Als delen mislukt

| Melding | Wat te doen |
|---|---|
| Google stond geen openbare link toe voor dit bestand | Werk- en schoolaccounts van Google blokkeren delen buiten de organisatie vaak. Gebruik een persoonlijk account, of [exporteer](../export-manager/) het bestand en stuur het door. |
| Toegang tot Google Drive is niet toegestaan | Je hebt het venster van Google gesloten of geweigerd. Zet de schakelaar opnieuw aan en sta toegang toe. |
| Het aanmeldvenster van Google is geblokkeerd | Sta pop-ups toe voor deze site en probeer het opnieuw. |

## Goed om te weten

- Het bestand in Drive is ingesteld op **iedereen met de link kan het bekijken**. Deel de link alleen met mensen die de tekening mogen zien.
- Delen heeft Google nodig. In landen waar Google niet bereikbaar is, worden de knop Delen en het commando `Delen` niet getoond.

## Gerelateerde commando's

- [Export Manager](../export-manager/) — sla een DXF of JSON op op je computer of in Google Drive
- [Import](../import/) — open een tekening vanaf je computer of uit Google Drive
- [File Manager](../file-manager/) — tekeningen die in je browser zijn opgeslagen, inclusief gedeelde kopieën die je hebt geopend
