---
title: Linetype-valitsin — Hallitse Viivakuvioita KulmanLab CAD:issa
description: KulmanLab CAD -työkalurivin linetype-valitsin asettaa viivakuvion, jota käytetään kaikkiin uusiin piirrettyihin entiteetteihin. Tukee kaikkia nykyisestä DXF-tiedostosta ladattuja linetyyppejä sekä sisäänrakennettuja viivatyyppejä Tason mukaan (ByLayer) ja Continuous.
keywords: [CAD linetype, viivakuvio, katkoviiva, DXF linetype, ByLayer linetype, kulmanlab]
group: interface
order: 4
---

# Linetype

**Linetype**-merkki työkalurivillä hallitsee viivakuviota, joka määrätään jokaiselle uudelle piirtämällesi entiteetille. Napsauta sitä avataksesi valikon.

## Vaihtoehdot

| Arvo | Merkitys |
|-------|---------|
| **From Layer** | Entiteetti perii tasolle määritetyn linetyypin. Näkyy DXF:ssä muodossa `ByLayer`. |
| **Continuous** | Yhtenäinen katkeamaton viiva — ei viivakuviota. |
| **Nimetyt linetyypit** | Mikä tahansa piirustuksen katkoviivatyyppi (esim. `DASHED`, `CENTER`, `HIDDEN`, `PHANTOM` jne.). Valikko näyttää suoran esikatselun jokaisesta kuviosta ja sen määritysmerkkijonosta. |

## Miten se vaikuttaa

Valittu linetyyppi vaikuttaa jokaiseen muutoksen jälkeen luotuun entiteettiin. Se ei vaikuta olemassa oleviin entiteetteihin taannehtivasti.

Muuttaaksesi olemassa olevien entiteettien linetyyppiä, valitse ne ja muokkaa **Linetype**-kenttää ominaisuuspaneelissa, tai käytä [MatchProperties](../../commands/match-properties/)-komentoa kopioidaksesi sen toisesta entiteetistä.

## Linetype-mittakaava

Jokaisella entiteetillä on myös **Linetype Scale** -ominaisuus (oletus `1`). Viivakuvio kerrotaan tällä kertoimella. Arvo `2` tekee viivoista kaksinkertaisen pituisia; `0.5` tekee niistä puolet lyhyempiä. Muokkaa sitä ominaisuuspaneelissa valittuasi entiteetin.

## Käytettävissä olevat linetyypit

Valikossa näkyvät nykyisen piirustuksen linetyypit. Uudessa piirustuksessa on jo vakiosarja — `ACAD_ISO02W100`–`ACAD_ISO15W100` sekä `BORDER`, `CENTER`, `DASHDOT`, `DASHED`, `DIVIDE`, `DOT`, `HIDDEN` ja `PHANTOM` koossa `2` ja `X2`. Kun tuot DXF:n, sen `LTYPE`-taulukon linetyypit tulevat ensin ja niiden jälkeen ne vakiotyypit, joita tiedosto ei nimeä.

Jos tarvitset linetyypin, joka ei ole listalla, tuo DXF-tiedosto, joka sisältää sen — se näkyy valitsimessa kyseisessä piirustuksessa.

## DXF-yhteensopivuus

Linetype-nimet tallennetaan merkkijonoina entiteettitietueisiin. `ByLayer` ja `ByBlock` ovat standardeja DXF-erikoisarvoja. Nimetyt linetyypit ja niiden viiva-, väli- ja pistekuviot säilyvät viennissä. Yhdistettyyn linetyyppiin upotetut muodot tai teksti eivät säily.
