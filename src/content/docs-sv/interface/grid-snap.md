---
title: Rutnät & Snap — Justera ritningar mot ett regelbundet rutnät
description: Reglagen Grid och Snap i KulmanLab CAD lägger ett referensrutnät ovanpå ritytan och låser markörrörelsen till rutnätspunkter. Rutnätsavståndet anpassas automatiskt till den aktuella zoomnivån så att det alltid visar runda modellvärden.
keywords: [CAD-rutnät, snap till rutnät, rutnätsavstånd, ritningshjälpmedel, kulmanlab, rutnätspunkter, ortogonal snap]
group: interface
order: 1
---

# Rutnät & Snap

Två reglageknappar i kontrollfältet låter dig lägga ett referensrutnät ovanpå ritytan och låsa markören till dess skärningspunkter medan du ritar.

| Knapp | Vad den gör |
|--------|-------------|
| **Grid** (*Visa rutnät*) | Visar ett linjerutnät på ritytan |
| **Snap** (*Fäst mot rutnät*) | Låser markören till närmaste rutnätspunkt när ingen geometrisnap gäller, och visar de punkterna som prickar |

De två reglagen är oberoende av varandra: du kan visa rutnätet utan att snappa, eller snappa med Grid avstängt. Så länge Snap är på visas dess prickar i båda fallen.

## Aktivera rutnät och snap

Klicka på knappen **Visa rutnät** eller **Fäst mot rutnät** i kontrollfältet (knapparna är tecken; håll markören över en för att se namnet). Aktivt tillstånd markeras. Inställningarna sparas mellan sessioner. **Grid** är på och **Snap** av från början. Båda finns också i gruppen **Rutnät** i fönstret [Ritinställningar](../../commands/object-snap-settings/), där objektfästena — inklusive **Objektfäst**-knappen, **F3** — också beskrivs.

När **Snap** är aktiverat växlar rutnätet automatiskt visning från linjer till **punkter** — punkterna markerar de exakta punkter som markören kommer att snappa till.

## Adaptivt rutnätsavstånd

Rutnätsavståndet justeras automatiskt när du zoomar så att rutnätslinjerna alltid har ett bekvämt avstånd på skärmen (~40 px). Steget är alltid ett "snyggt" tal — en multipel av 1, 2 eller 5 vid vilken tiopotens som helst:

| Exempel zoom / modellskala | Rutnätssteg |
|---------------------------|-----------|
| Utzoomad (stort område) | 100, 500, 1000 … |
| Medelzoom | 10, 20, 50 … |
| Inzoomad (finjustering) | 1, 2, 5 … |
| Mycket nära | 0.1, 0.2, 0.5 … |

Detta innebär att varje snappunkt hamnar på en rund koordinat i modellutrymmet — inga flyttalsavvikelser ackumuleras.

## Snap-prioritet

**Snap mot ritningen har alltid företräde framför rutnätet.** Markören snappar till en rutnätspunkt endast när den inte är i närheten av någon geometrisnap-kandidat (ändpunkt, mittpunkt, centrum, skärningspunkt eller ett objektfäste du har slagit på, som tangent eller vinkelrät). Ett rutnätssnap markeras med ett plustecken i accentfärg, medan snap mot ritningen är gröna.

Detta innebär att du kan rita med snap-till-rutnät aktiverat och ändå snappa exakt till befintlig geometri när markören passerar tillräckligt nära den. Rutnätet är en reservlösning, inte en överstyrning.

## Layoutläge

- **Modellutrymme** — punkter eller linjer fyller hela den synliga rityteytan.
- **Layout (papper)** — med Snap på täcker prickarna pappersrektangeln, med avstånd och snäppning i pappersenheter. Med bara Grid på har själva pappret inget rutnät.
- **Visningsfönster** — med Grid på och Snap av visar varje visningsfönster rutnätslinjer i modellkoordinater i fönstrets skala.

## Typiskt arbetsflöde

1. Slå på **Grid** och **Snap** innan du börjar en ritning som kräver regelbundet avstånd.
2. Zooma till den nivå där rutnätssteget matchar önskat inkrement (t.ex. zooma tills punkterna är 10 enheter isär).
3. Rita — markören snappar automatiskt till rutnätspunkter. Befintlig geometri snappar fortfarande normalt när du är nära den.
4. Stäng av **Snap** när du behöver fri markörrörelse eller bara vill snappa till geometri.
