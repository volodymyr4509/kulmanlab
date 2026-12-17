---
title: Etäisyysseuranta — Kirjoita tarkka pituus kiinnitetystä pisteestä
description: Kun objektikohdistuksen seuranta on päällä, viimeksi kiinnitetty piste voi toimia ankkurina, josta kulmaseuranta mittaa, joten voit kirjoittaa tarkan pituuden ja sijoittaa pisteen täsmälliselle etäisyydelle ja kulmaan olemassa olevasta pisteestä — myös muodon ensimmäisen pisteen.
keywords: [etäisyyden syöttö CAD, tarkan pituuden kirjoittaminen CAD, objektikohdistuksen seuranta, etäisyysseuranta nastoista, napaseuranta CAD, suora etäisyyden syöttö, kulmanlab]
group: interface
order: 3
---

# Etäisyysseuranta

**Etäisyysseurannan** avulla voit sijoittaa pisteen kirjoittamalla tarkan pituuden napsauttamisen sijaan. Sillä ei ole omaa painiketta: se on osa [objektikohdistuksen seurantaa](../vector-pins/), joka on **oletuksena päällä**, ja asetus säilyy istuntojen välillä.

Se, mitä se tuo, on kapeaa mutta hyödyllistä: se antaa **viimeksi kiinnitetyn pisteen** toimia ankkurina, josta kulmaseuranta mittaa. Ilman sitä komento voi mitata vain pisteestä, jonka se on itse jo kerännyt — eli muodon *ensimmäisellä* pisteellä ei ole lainkaan mitään, mistä mitata.

## Kaksi kytkintä toimivat yhdessä

| Kytkin | Tehtävä |
|--------|---------|
| **Objektikohdistuksen seuranta** (`OTRACK`) | Antaa viitepisteen. Pidä osoitin tarttumispisteen päällä 500 ms kiinnittääksesi sen — katso [Objektikohdistuksen seuranta](../vector-pins/). |
| **ANGL** | Antaa kulman. Voit kirjoittaa pituuden, kun osoitin on lukittu kulmaan, joten ANGL on asetettava askeleeseen (10°, 20°, 30°, 45°, 90° tai mukautettu) eikä Off-tilaan. |

Kun ANGL on **Off**, ei ole kulma-askelta, johon lukittua, eikä siis lukittua suuntaa, jota pitkin pituus mitattaisiin kiinnitetystä pisteestä.

## Pisteen sijoittaminen tarkalle etäisyydelle

1. Kytke **Objektikohdistuksen seuranta** päälle ja aseta **ANGL** kulma-askeleeseen.
2. Käynnistä komento, joka pyytää pistettä — [Line](../../commands/line/), [Circle](../../commands/circle/), [Rectangle](../../commands/rectangle/) ja niin edelleen.
3. **Kiinnitä viitepiste**: pidä osoitin olemassa olevan tarttumispisteen päällä, kunnes sen päälle ilmestyy vihreä plusmerkki.
4. Siirrä osoitinta pois nastasta suunnilleen haluamaasi kulmaan. Kun se lähestyy jotakin ANGL-askelta, suunta **lukittuu** — nastasta ilmestyy seurantaosoitin.
5. **Kirjoita pituus** ja paina **Enter** tai **Space**. Piste sijoitetaan täsmälleen sen etäisyyden päähän nastasta, lukittua kulmaa pitkin.

Päätteen kehote kertoo, milloin voit kirjoittaa. Lukitussa tilassa se kuuluu:

```
Valitse alkupiste tai syötä pituus:
```

ja kirjoittamasi arvo näkyy sen perässä.

## Miksi ensimmäisellä pisteellä on väliä

Tämä on tapaus, joka muuten olisi mahdoton. Oletetaan, että viivan pitää alkaa täsmälleen 250 yksikköä olemassa olevasta kulmasta oikealle:

1. Käynnistä [Line](../../commands/line/).
2. Kiinnitä olemassa oleva kulma.
3. Liiku oikealle, kunnes suunta lukittuu 0°:een.
4. Kirjoita `250` ja paina **Enter**.

Viiva alkaa nyt pisteestä 250 yksikön päässä kulmasta — ilman apugeometriaa ja ilman päässälaskua. Ilman kiinnitettyä pistettä Line-komento ei ole vielä kerännyt yhtään pistettä, joten ei ole mitään, *mistä* kirjoitettu pituus mitattaisiin — voisit vain napsauttaa suunnilleen tai piirtää apuviivan ja poistaa sen jälkeenpäin.

**Toisesta pisteestä eteenpäin** komennolla on jo oma ankkurinsa (edellinen piste), ja sitä käytetään ensin. Nastaa käytetään vaihtoehtona vain silloin, kun oma ankkurisi ei ole lukittu, joten jonkin kiinnittäminen ei kaappaa jo saamaasi lukitusta.

## Kirjoittaminen jäädyttää lukituksen

Heti kun alat näppäillä numeroita, ankkuri lakkaa muuttumasta. Mikä piste olikaan lukittuna ensimmäisen numeron saapuessa, se pysyy ankkurina, kunnes vahvistat tai tyhjennät kentän — hiiren liikuttaminen kesken syötön ei siirrä mittausta hiljaisesti toiseen nastaan tai komennon omaan pisteeseen.

## Näppäimistöviite

| Näppäin | Toiminto |
|---------|----------|
| `0`–`9`, `.` | Lisää pituuteen |
| `-` | Negatiivinen pituus — kääntää suunnan lukittua kulmaa pitkin (vain ensimmäinen merkki) |
| `Backspace` | Poista viimeinen merkki |
| `Enter` / `Space` | Sijoita piste kirjoitettuun pituuteen |
| `Escape` | Peruuta komento; lukitus ja kirjoitettu arvo tyhjennetään |

Pituuden kirjoittaminen on valinnaista. Suunnan ollessa lukittuna voit yhä napsauttaa, ja piste projisoidaan lukitulle kulmalle.

## Missä se toimii

Etäisyysseuranta on käytettävissä useimmissa komennoissa, jotka pyytävät osoittamaan pisteitä, muun muassa:

[Line](../../commands/line/), [Polyline](../../commands/polyline/), [Arc](../../commands/arc/), [Circle](../../commands/circle/), [Ellipse](../../commands/ellipse/), [Rectangle](../../commands/rectangle/), [Spline Cv](../../commands/spline-cv/), [Spline Fit](../../commands/spline-fit/), [Leader](../../commands/leader/), [Area](../../commands/area/), [Move](../../commands/move/), [Copy](../../commands/copy/) ja [ViewportCopy](../../commands/viewport-copy/).

## Katso myös

- [Objektikohdistuksen seuranta](../vector-pins/) — pisteiden kiinnittäminen ja seuranta niiden viivaimia pitkin
- [Grid & Snap](../grid-snap/) — ohjauspalkin muut tarkkuusapuvälineet
- [Distance](../../commands/distance/) — olemassa olevan etäisyyden mittaaminen uuden kirjoittamisen sijaan
