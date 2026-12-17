---
title: Gitter & Snap — Justér Tegninger til et Regelmæssigt Gitter
description: Gitter- og Snap-knapperne i KulmanLab CAD lægger et referencegitter over lærredet og låser markørbevægelsen til gitterpunkter. Gitterafstanden tilpasser sig automatisk til det aktuelle zoomniveau, så den altid viser runde modelværdier.
keywords: [CAD-gitter, snap til gitter, gitterafstand, tegnehjælpemidler, kulmanlab, gitterprikker, ortogonal snap]
group: interface
order: 1
---

# Gitter & Snap

To knapper i kontrollinjen lader dig lægge et referencegitter over lærredet og låse markøren til dets skæringspunkter mens du tegner.

| Knap | Hvad den gør |
|--------|-------------|
| **Grid** (*Vis gitter*) | Viser et linjegitter på lærredet |
| **Snap** (*Fastgør til gitter*) | Låser markøren til nærmeste gitterpunkt, når intet geometrisk snap gælder, og viser punkterne som prikker |

De to knapper er uafhængige af hinanden: du kan vise gitteret uden at snappe, eller snappe med Grid slået fra. Så længe Snap er til, vises dens prikker i begge tilfælde.

## Aktivere gitter og snap

Klik på knappen **Vis gitter** eller **Fastgør til gitter** i kontrollinjen (knapperne er symboler; hold markøren over en for at se navnet). Aktiv tilstand markeres visuelt. Indstillingerne gemmes på tværs af sessioner. **Grid** er slået til og **Snap** fra som udgangspunkt. Begge findes også i gruppen **Gitter** i vinduet [Tegneindstillinger](../../commands/object-snap-settings/), og objektsnap — herunder kontakten **Objektsnap**, **F3** — er beskrevet dér.

Når **Snap** er aktiveret, skifter gitteret automatisk visning fra linjer til **prikker** — prikkerne markerer de eksakte punkter markøren vil fæstne sig til.

## Adaptiv gitterafstand

Gitterafstanden justeres automatisk, når du zoomer, så gitterlinjerne altid har en behagelig afstand på skærmen (~40 px). Trinnet er altid et "pænt" tal — et multiplum af 1, 2 eller 5 ved en hvilken som helst tierpotens:

| Eksempel zoom / modelskala | Gittertrin |
|---------------------------|-----------|
| Zoomet ud (stort område) | 100, 500, 1000 … |
| Middel zoom | 10, 20, 50 … |
| Zoomet ind (finere detalje) | 1, 2, 5 … |
| Meget tæt | 0.1, 0.2, 0.5 … |

Det betyder, at hvert snap-punkt lander på en rund koordinat i modelrummet — der akkumuleres ingen flydende-decimal-afvigelser.

## Snap-prioritet

**Snap til tegningen har altid prioritet over gitteret.** Markøren snapper kun til et gitterpunkt, når den ikke er i nærheden af en geometrisk snap-kandidat (endepunkt, midtpunkt, centrum, skæringspunkt eller et objektsnap, du har slået til, såsom tangent eller vinkelret). Et gittersnap markeres med et accentfarvet plus, mens snap til tegningen er grønne.

Det betyder, at du kan tegne med snap-til-gitter aktiveret og stadig snappe præcist til eksisterende geometri, når markøren passerer tæt nok på den. Gitteret er en reserveløsning, ikke en overstyring.

## Layout-tilstand

- **Modelrum** — prikker eller linjer fylder hele det synlige lærredsområde.
- **Layout (papir)-rum** — med Snap slået til dækker prikkerne papirrektanglet, med afstand og snap i papirenheder. Med kun Grid slået til har selve papiret intet gitter.
- **Viewports** — med Grid til og Snap fra viser hver viewport gitterlinjer i modelkoordinater i viewportens skala.

## Typisk arbejdsgang

1. Slå **Grid** og **Snap** til, før du starter en tegning der kræver regelmæssig afstand.
2. Zoom til det niveau, hvor gittertrinnet matcher det ønskede interval (f.eks. zoom til prikkerne er 10 enheder fra hinanden).
3. Tegn — markøren snapper automatisk til gitterpunkter. Eksisterende geometri snapper stadig normalt, når du er tæt på den.
4. Slå **Snap** fra, når du har brug for fri markørbevægelse eller kun vil snappe til geometri.
