---
title: Scale-komento — Muuta Kokoa Yhtenäisesti Perustepisteen Ympäri
description: Scale-komento muuttaa valittujen entiteettien kokoa yhtenäisesti kiinteän perustepisteen ympäri. Kirjoita kerroin tai aseta se kohdistinta liikuttamalla elävän esikatselun kanssa. Yli 1:n kerroin suurentaa; alle 1:n pienentää. Kaikki entiteettityypit tuetaan.
keywords: [CAD scale-komento, muuta entiteettien kokoa CAD, skaalaa objekteja CAD, yhtenäinen skaalaus CAD, skaalauskerroin CAD, suurenna pienennä CAD, kulmanlab]
group: edit
order: 5
---

# Scale

Komento `Skaalaa` muuttaa valittujen entiteettien kokoa yhtenäisesti perustepisteen ympäri. Kaikki etäisyydet perustepisteestä kerrotaan skaalauskertoimella — kerroin `2` kaksinkertaistaa kaikki mitat, `0.5` puolittaa ne. Voit kirjoittaa kertoimen tai asettaa sen kohdistimella.

## Kaksi tapaa aloittaa

**Valitse ensin, skaalaa sitten** — valitse entiteetit ensin, aktivoi sitten:

1. Valitse yksi tai useampi entiteetti piirtoalueella.
2. Kirjoita `Skaalaa` terminaaliin tai napsauta **Skaalaa**-painiketta työkalurivillä.
3. **Napsauta perustepistettä** — kiinteä piste, joka ei liiku skaalauksen aikana. Tai kirjoita `X,Y` ja paina **Enter** tarkkaa koordinaattia varten.
4. **Liikuta kohdistinta ja napsauta** asettaaksesi kertoimen, tai **kirjoita se** ja paina **Enter**.

**Aktivoi, valitse sitten** — aloita komento ilman mitään valittuna:

1. Kirjoita `Skaalaa` tai napsauta työkalurivin painiketta.
2. **Valitse objektit** — napsauta vaihtaaksesi, tai vedä valitaksesi alueen mukaan.
3. Paina **Enter** tai **Space** vahvistaaksesi valinnan.
4. **Napsauta perustepistettä** (koordinaattien syöttö käytettävissä), vedä tai kirjoita sitten kerroin.

```
  Perusta ●                Perusta ●
        [entiteetti]  →          [suurempi entiteetti]
  kerroin = 2 → etäisyydet ●:stä kaksinkertaistuvat
```

## Skaalauskertoimen kirjoittaminen

Kun perustepiste on sijoitettu, terminaali näyttää `Syötä skaalauskerroin tai [Kopio=pois]:` ja odottaa näppäimistösyötettä:

| Näppäin | Toiminto |
|-----|--------|
| `0`–`9`, `.` | Lisää numero kertoimeen |
| `Backspace` | Poista viimeksi kirjoitettu merkki |
| `K` | Kytke kopio päälle tai pois |
| `Enter` / `Space` | Sovella skaalaus kirjoitetulle kertoimelle |

Kertoimen on oltava positiivinen luku; miinusmerkki jätetään huomiotta. Yleiset arvot:

| Kerroin | Vaikutus |
|--------|--------|
| `2` | Kaksinkertaistaa kaikki mitat |
| `0.5` | Puolittaa kaikki mitat |
| `1.5` | Kasvattaa 50 %:lla |

Valinta esikatsellaan uudessa koossaan, kun liikutat kohdistinta tai kirjoitat. Vedettäessä kerroin on 1, kun kohdistin on puolet valinnan pidemmästä sivusta perustepisteestä, ja 2 kaksinkertaisella etäisyydellä, ja kehote näyttää sen.

## Kopiovaihtoehto

Kirjoita kerroinkehotteessa `K` vaihtaaksesi `[Kopio=pois]` tilaan `[Kopio=päällä]`: skaalatut objektit lisätään kopioina ja alkuperäiset pysyvät ennallaan. Jokainen Skaalaa-komento alkaa kopio pois päältä.

## Näppäinreferenssi

| Näppäin | Toiminto |
|-----|--------|
| `Enter` / `Space` | Vahvista valinta |
| `0`–`9`, `.`, `-` | Aloita X-koordinaatin syöttö (perustepistevaihe) |
| `0`–`9`, `.` | Kirjoita skaalauskerroin (kertoimen vaihe) |
| `,` | Lukitse X ja siirry Y:n syöttöön (perustepistevaihe) |
| `K` | Kytke kopio päälle tai pois (kertoimen vaihe) |
| `Backspace` | Poista viimeksi kirjoitettu merkki |
| `Enter` | Vahvista koordinaatti tai sovella skaalaus |
| `Escape` | Peruuta ja nollaa |

## Valinta komennon aikana

| Menetelmä | Käyttäytyminen |
|--------|-----------|
| **Napsauta** | Vaihtaa kohdistimen alla olevan entiteetin |
| **Vedä oikealle** (tiukka) | Lisää kokonaan laatikon sisällä olevat entiteetit |
| **Vedä vasemmalle** (risteys) | Lisää laatikon leikkaavat entiteetit |
| **Enter** / **Space** | Vahvistaa valinnan |

## Mikä skaalataan

Kaikki entiteettityypit tuetaan. Jokainen entiteetti skaalaa geometriansa suhteessa perustepisteeseen:

| Entiteetti | Mikä muuttuu |
|--------|-------------|
| Line | Molemmat päätepisteet skaalataan pois perustepisteestä |
| Circle | Keskipiste skaalataan perustepisteestä; säde kerrotaan kertoimella |
| Arc | Keskipiste skaalataan; säde kerrotaan kertoimella; kulmat pysyvät muuttumattomina |
| Ellipse | Keskipiste skaalataan; molemmat puoliakselien pituudet kerrotaan kertoimella |
| Polyline / Rectangle | Jokainen kärki skaalataan perustepisteestä |
| Text | Ankkuripiste skaalataan; korkeus kerrotaan kertoimella |
| Spline | Kaikki ohjauspisteet / sovituspisteet skaalataan |
