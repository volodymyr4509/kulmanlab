---
title: Chamfer Command — Snijd een Rechte Hoek tussen Twee Lijnen
description: Het commando Chamfer verbindt twee Line- of Polyline-entiteiten met een rechte diagonale snede. U geeft twee afstanden op — één langs elke entiteit — en het commando trimt beide terug tot die punten en voegt een verbindende lijn in.
keywords: [CAD chamfer commando, lijn afschuinen CAD, diagonale hoeksnede, hoek afschuinen CAD, kulmanlab]
group: edit
order: 13
---

# Chamfer

Het commando `Afschuinen` snijdt een rechte diagonale hoek tussen twee [Line](../line/)- of [Polyline](../polyline/)-entiteiten. U geeft op hoever er langs elke entiteit teruggesneden moet worden (d1 en d2), en het commando trimt beide entiteiten tot die punten en voegt daartussen een verbindende lijn in.

Het gebruik van gelijke afstanden levert een symmetrische snede van 45° op; verschillende afstanden leveren een asymmetrische afschuining op.

Chamfer werkt op **Line- en Polyline**-entiteiten.

## Chamfer gebruiken

1. Typ `Afschuinen` in de terminal of klik op de werkbalkknop **Chamfer**.
2. **Typ de eerste chamferafstand** (d1 — afstand langs de eerste entiteit) en druk op **Enter**.
3. **Typ de tweede chamferafstand** (d2 — afstand langs de tweede entiteit) en druk op **Enter**.
4. **Klik op de eerste entiteit** — het deel waarop u klikt, bepaalt welke kant van een eventuele kruising behouden blijft.
5. **Beweeg over de tweede entiteit** — een gestippelde lijnpreview toont de resulterende chamfersnede. Beweeg de cursor naar de kant die u wilt behouden.
6. **Klik** om toe te passen. Beide entiteiten worden getrimd en de chamferlijn wordt ingevoegd.

```
  Voor (d1=5, d2=8):           Na:

  ──────────────              ──────────╲
                │                        ╲────
                │
```

Beide afstanden worden onthouden: de volgende keer is elke prompt ingevuld met de laatste waarde — druk op **Enter** om die over te nemen, of typ een nieuwe.

## Zijde selecteren

Wanneer twee lijnen elkaar kruisen, wordt de chamfer toegepast op de hoek die door de klikposities wordt bepaald — het deel van elke entiteit aan **dezelfde kant als de cursor** blijft behouden.

- Klik bij een uiteinde van de eerste entiteit om die helft te selecteren.
- Beweeg de cursor naar de gewenste helft van de tweede entiteit — de gestippelde preview werkt live bij.

Bij Polylines bepaalt de klikpositie welk **segment** van de polylijn deelneemt, en het dichtstbijzijnde hoekpunt aan de kant van de kruising is degene die wordt getrimd.

Wanneer beide klikken op dezelfde polylijn vallen, moet de tweede klik op een segment liggen dat een echte buur is van het eerste — ze delen het hoekpunt ertussen — anders wordt de klik geweigerd; twee niet-aangrenzende segmenten hebben geen gedeelde hoek om af te schuinen.

Een boogsegment van een polylijn wordt nooit geselecteerd voor afschuinen — alleen rechte segmenten tellen mee, dus hoveren in de buurt van een booggedeelte zoekt in plaats daarvan naar het dichtstbijzijnde rechte segment.

## Wat het commando maakt

- Het eindpunt (of polylijnhoekpunt) van de eerste entiteit aan de andere kant van het snijpunt dan uw klik — het dichtstbijzijnde als de entiteiten elkaar niet kruisen — wordt verplaatst naar punt **T1**, gelegen op afstand d1 langs de eerste entiteit vanaf de kruising.
- Het eindpunt (of polylijnhoekpunt) van de tweede entiteit, op dezelfde manier gekozen, wordt verplaatst naar punt **T2**, gelegen op afstand d2 langs de tweede entiteit vanaf de kruising.
- Een nieuwe Line-entiteit wordt ingevoegd van **T1** naar **T2**.

De ingevoegde lijn erft de huidige instellingen voor lijndikte, kleur, laag en lijntype.

## Toetsenbordreferentie

| Toets | Actie |
|-----|--------|
| `0`–`9`, `.` | Cijfer toevoegen aan de huidige afstandswaarde |
| `Backspace` | Verwijder laatst getypte teken |
| `Enter` / `Space` | Bevestig de getypte afstand en ga verder |
| `Escape` | Annuleer en reset |

## Ondersteunde entiteiten

| Entiteit | Ondersteund |
|--------|-----------|
| Line | Ja |
| Polyline / Rectangle | Ja |
| Arc, Circle, Ellipse | Nee |
| Text, Spline, Dimension, Leader | Nee |

## Chamfer versus Fillet

| | Chamfer | Fillet |
|---|---------|--------|
| Hoektype | Rechte snede | Afgeronde boog |
| Invoer | Twee afstanden (d1, d2) | Eén radius |
| Ingevoegde entiteit | Line | Arc |
| Ondersteunde entiteiten | Lines en Polylines (alleen rechte segmenten) | Lines, Arcs, Circles en Polylines (rechte of boogsegmenten) |
