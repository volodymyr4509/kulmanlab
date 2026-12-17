---
title: Text-komento — Sijoita MTEXT-merkintöjä KulmanLab CAD:issa
description: Text-komento sijoittaa monirivisen, rikkaasti muotoillun MTEXT-merkinnän. Napsauta sijaintia, kirjoita ponnahdusikkunan editorissa ja paina Escape vahvistaaksesi. Kaksoisnapsauta mitä tahansa olemassa olevaa merkintää avataksesi editorin uudelleen.
keywords: [CAD text-komento, MTEXT, sijoita tekstimerkintä CAD, tekstiannotaatio CAD, lihavointi kursivointi CAD, monirivinen teksti CAD, kulmanlab]
group: markup
order: 0
---

# Text

Komento `Teksti` sijoittaa monirivisen tekstimerkinnän. Kun napsautat sijaintia piirtoalueella, ponnahdusikkunan editori avautuu **rikkaassa** tilassa — voit kirjoittaa sisältöä, soveltaa lihavointia/kursivointia/yliviivausta merkkikohtaisesti, vaihtaa fontteja ja korkeuksia, ja lisätä rivinvaihtoja. Paina **Escape** vahvistaaksesi ja sulkeaksesi editorin.

Katso [Tekstieditori](../../interface/text-editor/)-sivu täydellistä editorin referenssiä varten, mukaan lukien vertailu **rikkaan** ja **yksinkertaisen** tilan välillä.

## Tekstimerkinnän sijoittaminen

1. Kirjoita `Teksti` terminaaliin tai napsauta **Text**-painiketta työkalurivillä.
2. **Napsauta ankkurin sijaintia** piirtoalueella. Tai kirjoita `X,Y` ja paina **Enter** tarkkaa koordinaattia varten.
3. **Tekstieditorin ponnahdusikkuna** avautuu uuden merkinnän yläpuolelle. Kirjoita sisältösi.
4. Paina **Escape** vahvistaaksesi merkinnän ja sulkeaksesi editorin.

Uusi teksti kopioi fontin, korkeuden, lihavoinnin, kursivoinnin, rivivälin, vaakatasausen ja kehyksen nykyisestä [Tekstityylistä](../text-style/). Sisäinen `Standard` käyttää korkeutta **1 piirustusyksikkö** ja vasenta tasausta.

## Olemassa olevan merkinnän muokkaaminen

**Kaksoisnapsauta** mitä tahansa tekstimerkintää piirtoalueella avataksesi editorin uudelleen kyseiselle merkinnälle.

## Ankkurin koordinaattien syöttö

Napsauttamisen sijaan voit kirjoittaa tarkan sijainnin:

1. Kirjoita X-arvo.
2. Paina `,` — terminaali näyttää `[X], [Y{kohdistin}]`.
3. Kirjoita Y-arvo.
4. Paina **Enter** sijoittaaksesi ankkurin ja avataksesi editorin.

## Näppäinreferenssi

**Ankkurivaihe**

| Näppäin | Toiminto |
|-----|--------|
| `0`–`9`, `.`, `-` | Aloita X-koordinaatin syöttö |
| `,` | Lukitse X ja siirry Y:n syöttöön |
| `Backspace` | Poista viimeksi kirjoitettu merkki |
| `Enter` | Vahvista kirjoitettu koordinaatti |

**Tekstieditorin vaihe** (katso [Tekstieditori](../../interface/text-editor/) täydellistä referenssiä varten)

| Näppäin | Toiminto |
|-----|--------|
| Mikä tahansa tulostettava merkki | Lisää kohdistimen kohdalle |
| `Backspace` / `Delete` | Poista viereinen merkki tai valinta |
| `Enter` | Lisää rivinvaihto |
| `←` / `→` | Siirrä kohdistinta |
| `Home` / `End` | Hyppää kovan rivin alkuun / loppuun |
| `Escape` | Vahvista ja sulje editori |

## Kahvamuokkaus — uudelleensijoittaminen

Valittu tekstimerkintä näyttää kahvan ankkuripisteessä sekä kahvat laatikkonsa vasemmalla ja oikealla reunalla (reunakahva, joka osuisi ankkurin päälle, jätetään pois):

| Kahva | Sijainti | Mitä se tekee |
|------|----------|--------------|
| **Ankkuri** | Kiinnityspiste — uudessa tekstissä ylävasen | Vedä sijoittaaksesi merkinnän uudelleen |
| **Vasen / oikea reuna** | Laatikon kummankin sivun keskipiste | Vedä asettaaksesi rivityksen viiteleveyden |

## Tekstin valitseminen

| Menetelmä | Käyttäytyminen |
|--------|-----------|
| **Napsauta** | Valitsee, jos napsautus osuu tekstin kierretyn rajauslaatikon sisään |
| **Vedä oikealle** (tiukka) | Kaikkien rajauslaatikon neljän kulman on oltava valinta-alueen sisällä |
| **Vedä vasemmalle** (risteys) | Mikä tahansa päällekkäisyys tekstin rajauslaatikon ja valinta-alueen välillä valitsee sen |

## Tuetut muokkauskomennot

| Komento | Mitä tekstille tapahtuu |
|---------|--------------------------|
| [Move](../move/) | Siirtää ankkuripistettä |
| [Copy](../copy/) | Luo identtisen merkinnän uuteen sijaintiin |
| [Rotate](../rotate/) | Kiertää ankkuripistettä ja lisää kulman Rotation Degree -ominaisuuteen |
| [Mirror](../mirror/) | Peilaa ankkuripisteen peiliakselin yli (tekstijonoa ei käännetä) |
| [Scale](../scale/) | Skaalaa ankkuripisteen sijainnin ja kertoo korkeuden skaalauskertoimella |
| [Delete](../delete/) | Poistaa merkinnän |

Text ei tue **Offset**-, **Trim**- tai **Extend**-toimintoja.

## Ominaisuudet

Kun tekstimerkintä on valittu, ominaisuuspaneeli näyttää:

**Yleiset**

| Ominaisuus | Oletus | Merkitys |
|----------|---------|---------|
| Väri | 256 (ByLayer) | ACI-väri-indeksi |
| Taso | `0` | Tason kohdistus |

**Geometria**

| Ominaisuus | Merkitys |
|----------|---------|
| Position X / Position Y | Ankkuripisteen koordinaatit |
| Height | Peruskorkeus piirustusyksikköinä, kopioitu nykyisestä Tekstityylistä luotaessa |
| Rotation Degree | Kierto vastapäivään asteina |

**Ominaisuudet**

| Ominaisuus | Merkitys |
|----------|---------|
| Attachment Point | Mikä tekstilaatikon kohta on sijaintipisteessä: ylävasen … alaoikea |
| Horizontal Alignment | Vasen, keskitetty, oikea tai tasattu viiteleveyden sisällä |
| Reference Width | Leveys rivitykselle ja kappaleen tasaukselle; `0` tarkoittaa, ettei leveyttä ole määritetty |
| Line Spacing | Tekstirivien välisen etäisyyden kerroin |
| Frame | Piirtää suorakulmaisen kehyksen tekstin ympärille |

Text-entiteetillä ei ole Linetype-, Linetype Scale- tai Thickness-ominaisuuksia.


## DXF — MTEXT-entiteetti

Tekstit tallennetaan **MTEXT**-entiteetteinä DXF-tiedostoon. Lihavointi ja kursivointi käyttävät `\f`, alleviivaus `\L`/`\l`, yliviivaus `\K`/`\k`, pinotut ala- ja yläindeksit `\S` ja merkkikohtainen korkeus `\H`. Myös viiteleveys, riviväli, kappaleen tasaus, kierto ja kiinnitys säilyvät. Kehys viedään MTEXT-kehyslipulla ja reunaskaalalla.

## Aiheeseen liittyvät komennot

| Komento | Mitä se tekee |
|---|---|
| [TextStyle](../text-style/) | Määrittää muotoiluoletukset, jotka uusi teksti kopioi |
| [FontManager](../font-manager/) | Hallitsee Text- ja TextStyle-komentojen käytettävissä olevia fontteja |
