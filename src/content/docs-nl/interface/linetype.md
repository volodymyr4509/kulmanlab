---
title: Lijntype-werkbalkkiezer — Streeppatronen beheren in KulmanLab CAD
description: De lijntypekiezer in de werkbalk van KulmanLab CAD stelt het streeppatroon in dat wordt toegepast op alle nieuw getekende entiteiten. Ondersteunt alle lijntypen die zijn geladen uit het huidige DXF-bestand, plus de ingebouwde lijntypen, From Layer (ByLayer) en Continuous.
keywords: [CAD lijntype, streeppatroon, gestreepte lijn, DXF lijntype, ByLayer lijntype, kulmanlab]
group: interface
order: 4
---

# Lijntype

De **lijntype**-chip in de werkbalk bepaalt het streeppatroon dat wordt toegewezen aan elke nieuwe entiteit die u tekent. Klik erop om de keuzelijst te openen.

## Opties

| Waarde | Betekenis |
|-------|---------|
| **Van laag** | Entiteit erft het lijntype dat is gedefinieerd op de laag. Weergegeven als `ByLayer` in DXF. |
| **Continuous** | Doorlopende lijn zonder streeppatroon. |
| **Benoemde lijntypen** | Elk gestreept lijntype in de tekening (bijv. `DASHED`, `CENTER`, `HIDDEN`, `PHANTOM`, …). De vervolgkeuzelijst toont een live voorvertoning van elk patroon en de bijbehorende definitiestring. |

## Hoe het wordt toegepast

Het geselecteerde lijntype wordt toegepast op elke entiteit die na de wijziging wordt gemaakt. Het heeft geen invloed op bestaande entiteiten met terugwerkende kracht.

Om het lijntype van bestaande entiteiten te wijzigen, selecteert u deze en bewerkt u het veld **Lijntype** in het eigenschappenpaneel, of gebruikt u [MatchProperties](../../commands/match-properties/) om het van een andere entiteit te kopiëren.

## Lijntypeschaal

Elke entiteit heeft ook een eigenschap **Lijntypeschaal** (standaard `1`). Het streeppatroon wordt met deze factor vermenigvuldigd. Een waarde van `2` maakt de strepen twee keer zo lang; `0.5` maakt ze half zo lang. Bewerk dit in het eigenschappenpaneel nadat u een entiteit heeft geselecteerd.

## Beschikbare lijntypen

De vervolgkeuzelijst toont de lijntypen van de huidige tekening. Een nieuwe tekening heeft al de standaardset — `ACAD_ISO02W100` tot en met `ACAD_ISO15W100`, en `BORDER`, `CENTER`, `DASHDOT`, `DASHED`, `DIVIDE`, `DOT`, `HIDDEN` en `PHANTOM` met hun `2`- en `X2`-maten. Bij het importeren van een DXF komen de lijntypen uit de `LTYPE`-tabel eerst, gevolgd door standaardtypen die het bestand niet noemt.

Als u een lijntype nodig heeft dat niet in de lijst staat, importeert u een DXF-bestand dat het bevat — het lijntype verschijnt dan in de kiezer voor die tekening.

## DXF-compatibiliteit

Lijntypenamen worden opgeslagen als strings in entiteitsrecords. `ByLayer` en `ByBlock` zijn de standaard DXF-sentinelwaarden. Benoemde lijntypen en hun streep-, tussenruimte- en puntpatronen blijven bij export behouden. Vormen of tekst die in een complex lijntype zijn ingebed niet.
