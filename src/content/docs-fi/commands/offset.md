---
title: Offset-komento — Luo Rinnakkaisia Kopioita Etäisyydellä
description: Offset-komento luo rinnakkaisen kopion Line-, Circle-, Arc-, Ellipse-, Polyline- tai Spline-entiteetistä kirjoitetulla etäisyydellä. Etäisyys syötetään kerran ja käytetään uudelleen useille siirtymille. Sivunapsautus määrää, mihin suuntaan kopio ilmestyy.
keywords: [CAD offset-komento, rinnakkainen kopio CAD, offset viiva CAD, offset ympyrä CAD, offset polylinja CAD, samankeskinen offset, kulmanlab]
group: edit
order: 11
---

# Offset

Komento `Siirtymä` luo rinnakkaisen kopion entiteetistä kiinteällä kohtisuoralla etäisyydellä tai siirtää entiteetin sinne. Kirjoitat etäisyyden kerran, napsautat sitten entiteettejä ja valitset sivun — komento pysyy valmiina samalla etäisyydellä, jotta voit siirtää useita objekteja yhdessä istunnossa.

Tuetut entiteettityypit: **Line, Circle, Arc, Ellipse, Polyline** (mukaan lukien Rectangles) ja **Spline**.

Etäisyyskehote näyttää `[Kopio=päällä]`. Kytke se pois kirjoittamalla `K`, jolloin jokainen siirtymä korvaa valitsemasi objektin eikä lisää uutta sen viereen; se on taas päällä, kun käynnistät Siirtymän seuraavan kerran. Viimeksi käytetty etäisyys on valmiiksi täytettynä: hyväksy se painamalla **Enter** tai kirjoita uusi.

Splinin siirtymä piirretään uutena sileänä splininä, joka kulkee asetetulla etäisyydellä alkuperäisestä olevien pisteiden kautta. Kun käyrä taipuu liian jyrkästi kyseiseen etäisyyteen nähden, silmukat leikataan pois, joten tulos voi koostua useasta osasta.

## Offsetin käyttäminen

1. Kirjoita `Siirtymä` terminaaliin tai napsauta **Siirtymä**-painiketta työkalurivillä.
2. **Kirjoita offset-etäisyys** ja paina **Enter** tai **Space**.
3. **Napsauta entiteettiä** siirtääksesi — jos entiteetti ei ole tuettu tyyppi, virheilmoitus ilmestyy ja voit napsauttaa toista entiteettiä.
4. **Siirrä kohdistinta** puolelle, jolla kopion pitäisi näkyä — elävä esikatselu seuraa mukana.
5. **Napsauta** sijoittaaksesi offset-kopion.

Jokaisen sijoituksen jälkeen komento palaa vaiheeseen 3 **samalla etäisyydellä**, valmiina seuraavaan offsettiin. Paina **Enter** tai **Space** odotustilassa lopettaaksesi komennon, tai **Escape** peruuttaaksesi sen.

```
  Etäisyys: 10

  ─────────────────    ← alkuperäinen viiva
  ─────────────────    ← offset-kopio (10 yksikköä alempana)
```

## Offset-käyttäytyminen entiteeteittäin

| Entiteetti | Miten offset lasketaan |
|--------|---------------------------|
| **Line** | Rinnakkainen viiva siirrettynä kohtisuoraan alkuperäiseen suuntaan nähden |
| **Circle** | Samankeskinen ympyrä; napsauta ulkopuolelta → suurempi säde, sisäpuolelta → pienempi säde |
| **Arc** | Samankeskinen kaari uudella säteellä; sama kulmaväli säilyy |
| **Ellipse** | Molempia puoliakseleja kasvatetaan tai pienennetään samalla etäisyydellä |
| **Polyline** | Jokainen segmentti siirretään itsenäisesti; vierekkäiset offset-segmentit viistetään kulmissa. Kun polylinja on etäisyyttä kapeampi, tulos voi syntyä useana palana tai jäädä kokonaan syntymättä |
| **Spline** | Käyrä, joka kulkee alkuperäisen suuntaisena siirtymän etäisyydellä |

**Circle-, Arc- ja Ellipse**-entiteeteille: jos sisäänpäin suuntautuva offset pienentäisi minkä tahansa säteen tai puoliakselin nollaan tai alle, offsetia ei sovelleta.

## Näppäinreferenssi

| Näppäin | Toiminto |
|-----|--------|
| `0`–`9`, `.` | Lisää numero etäisyysarvoon |
| `K` | Kytke kopio päälle tai pois (etäisyyskehote) |
| `Backspace` | Poista viimeksi kirjoitettu merkki |
| `Enter` / `Space` (etäisyyttä kirjoitettaessa) | Vahvista kirjoitettu etäisyys ja siirry entiteetin valintaan |
| `Enter` / `Space` (odotustilassa, odottaen seuraavaa entiteettiä) | Lopeta Offset-komento |
| `Escape` | Peruuta komento |

## Työnkulun huomautus

Etäisyys pysyy asetettuna komennon ajan, ja sitä tarjotaan uudelleen, kun käynnistät komennon seuraavan kerran. Tämä tekee tehokkaaksi siirtää monia entiteettejä samalla välillä — kirjoita etäisyys kerran, napsauta sitten ja valitse sivu jokaiselle entiteetille vuorollaan.

## Offset vs Copy

| | Offset | Copy |
|---|--------|------|
| Siirtymä | Kohtisuorassa entiteetin geometriaan nähden | Mielivaltainen vektori (perusta → kohde) |
| Tuetut entiteetit | Line, Circle, Arc, Ellipse, Polyline, Spline | Kaikki entiteettityypit |
| Etäisyyden syöttö | Kirjoitettu ennen entiteetin valintaa | Kirjoitettu tai napsautettu valinnan jälkeen |
| Paras käyttö | Rinnakkaiset viivat, samankeskiset ympyrät, sisään-/ulospäin suuntautuvat polut | Kaksoiskappaleiden sijoittaminen mielivaltaisiin sijainteihin |
