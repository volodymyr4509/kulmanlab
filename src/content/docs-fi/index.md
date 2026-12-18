---
title: KulmanLab CAD — Komentoreferenssi
description: KulmanLab CAD -komentoreferenssi — kattava opas jokaiseen piirto-, muokkaus-, merkintä-, taso-, mittaus- ja tiedostokomentoon KulmanLab CAD:issa.
keywords: [KulmanLab, KulmanLab CAD, CAD-komennot, ilmainen selain-CAD, DXF-editori verkossa, piirtokomennot, kulmanlab-komennot]
group: overview
order: 1
---

# KulmanLab CAD — Komentoreferenssi

Tervetuloa **KulmanLab CAD**:in komentoreferenssiin. [KulmanLab CAD](https://kulmanlab.com) on ilmainen selainpohjainen CAD-työkalu DXF-tiedostojen piirtämiseen, muokkaamiseen ja vientiin — ei asennusta tarvita. Käytä sivupaneelia selataksesi kaikkia saatavilla olevia komentoja ryhmiteltynä paneelin mukaan.

## Muodot

| Komento | Mitä se tekee |
|---------|-------------|
| [Line](./commands/line/) | Piirrä suora viiva kahden pisteen välille |
| [Polyline](./commands/polyline/) | Piirrä avoin useasta segmentistä koostuva polku |
| [Rectangle](./commands/rectangle/) | Piirrä akseleihin kohdistettu suorakulmio |
| [Polygon](./commands/polygon/) | Piirrä säännöllinen monikulmio keskipisteestä tai sivusta |
| [Circle](./commands/circle/) | Piirrä ympyrä keskipisteestä ja säteestä tai halkaisijasta, tai kahden tai kolmen pisteen kautta |
| [Arc](./commands/arc/) | Piirrä kaari kolmen pisteen kautta tai alusta, keskipisteestä, lopusta, kulmasta, pituudesta, suunnasta tai säteestä |
| [Ellipse](./commands/ellipse/) | Piirrä ellipsi keskipisteen ja kahden akselin avulla |
| [Hatch](./commands/hatch/) | Täytä napsautetun pisteen ympäröivä alue kuviolla |
| [Spline CV](./commands/spline-cv/) | Piirrä spline sijoittamalla ohjauspisteitä |
| [Spline Fit](./commands/spline-fit/) | Piirrä spline joka kulkee napsautettujen pisteiden kautta |
| [Point](./commands/point/) | Sijoita pisteitä napsautettuihin tai kirjoitettuihin paikkoihin |
| [Point Divide](./commands/point-divide/) | Sijoita pisteet, jotka jakavat objektin yhtä pitkiin osiin |
| [Point Interval](./commands/point-interval/) | Sijoita pisteet kiinteällä välillä objektia pitkin |

## Muokkaa

| Komento | Mitä se tekee |
|---------|-------------|
| [Move](./commands/move/) | Siirrä valitut entiteetit uuteen sijaintiin |
| [Copy](./commands/copy/) | Kopioi valitut entiteetit uuteen sijaintiin |
| [Rotate](./commands/rotate/) | Kierrä valittuja entiteettejä perustepisteen ympäri |
| [Mirror](./commands/mirror/) | Peilaa valitut entiteetit linjan yli |
| [Scale](./commands/scale/) | Skaalaa valittuja entiteettejä perustepisteen ympäri |
| [Align](./commands/align/) | Siirrä, kierrä ja tarvittaessa skaalaa entiteettejä pistepareja käyttäen |
| [Stretch](./commands/stretch/) | Siirrä valintaikkunan sisällä olevat pisteet ja pidä muu paikallaan |
| [Array Grid](./commands/array-grid/) | Luo ruudukko kopioita valituista entiteeteistä |
| [Array Polar](./commands/array-polar/) | Toista kohteita keskipisteen ympäri |
| [Delete](./commands/delete/) | Poista valitut entiteetit piirustuksesta |
| [Trim](./commands/trim/) | Leikkaa viivan, kaaren, ympyrän, ellipsin, murtoviivan tai splinin leikkauspisteistä |
| [Extend](./commands/extend/) | Jatka viivaa, kaarta, ellipsiä tai avointa murtoviivaa lähimpään rajaan |
| [Offset](./commands/offset/) | Luo rinnakkainen kopio entiteetistä annetulla etäisyydellä |
| [Fillet](./commands/fillet/) | Pyöristä kulma kahden viivan, kaaren, ympyrän tai polylinjan segmentin välillä tangenttikaarella |
| [Chamfer](./commands/chamfer/) | Leikkaa suora diagonaalikulma kahden viivan tai murtoviivan välille |
| [Explode](./commands/explode/) | Pura murtoviiva viivoiksi ja kaariksi tai lohko siihen, mitä se piirtää |
| [Clipboard Copy](./commands/clipboard-copy/) | Kopioi valinta järjestelmän leikepöydälle |
| [Clipboard Paste](./commands/clipboard-paste/) | Liitä entiteetit järjestelmän leikepöydältä |
| [Undo](./commands/undo/) | Kumoa viimeisin toiminto |
| [Redo](./commands/redo/) | Tee viimeisin kumottu toiminto uudelleen |

## Merkinnät

| Komento | Mitä se tekee |
|---------|-------------|
| [Text](./commands/text/) | Sijoita tekstimerkintä piirtoalueelle |
| [Leader](./commands/leader/) | Piirrä monijohdinmerkintä nuolenkärjellä ja tekstillä |
| [LeaderAdd](./commands/leader-add/) | Lisää ylimääräinen haara olemassa olevaan monijohtimeen |
| [LeaderRemove](./commands/leader-remove/) | Poista haara olemassa olevasta monijohtimesta |
| [Dimension Linear](./commands/dim-linear/) | Lisää vaakasuora tai pystysuora mitta |
| [Dimension Aligned](./commands/dim-aligned/) | Lisää kahteen pisteeseen kohdistettu mitta |
| [Dimension Continue](./commands/dim-continue/) | Ketjuta uusi mitta edellisestä |
| [Dimension Radius](./commands/dim-radius/) | Lisää säteen mitta ympyrälle tai kaarelle |
| [Dimension Diameter](./commands/dim-diameter/) | Lisää halkaisijan mitta ympyrälle tai kaarelle |
| [Dimension Angular](./commands/dim-angular/) | Lisää kulman mitta kahdelle viivalle, kaarelle tai ympyrälle |

## Tasot

| Komento | Mitä se tekee |
|---------|-------------|
| [LayerManager](./commands/layer-manager/) | Lisää tasoja ja muokkaa kunkin jäädytystä, lukitusta, tulostusta, väriä, viivanpaksuutta ja viivatyyppiä |
| [LayerMakeCurrent](./commands/layer-make-current/) | Aseta nykyinen taso vastaamaan napsautetun entiteetin tasoa |
| [LayerMatch](./commands/layer-match/) | Kohdista valitut entiteetit uudelleen lähdeentiteetin tasolle |
| [LayerIsolate](./commands/layer-isolate/) | Jäädytä kaikki tasot paitsi valittujen entiteettien tasot |
| [LayerUnfreezeAll](./commands/layer-unfreeze-all/) | Poista kaikkien tasojen jäädytys yhdellä kertaa |
| [Isolate](./commands/isolate/) | Piilota kaikki paitsi valitsemasi objektit |
| [Hide](./commands/hide/) | Piilota valitsemasi objektit |
| [Unisolate](./commands/unisolate/) | Näytä kaikki, minkä Isolate ja Hide piilottivat |

## Asettelut

| Komento | Mitä se tekee |
|---------|-------------|
| [ViewportRectangle](./commands/viewport-rectangle/) | Luo näkymäikkuna paperiasetteluun napsauttamalla kaksi kulmaa |
| [ViewportCopy](./commands/viewport-copy/) | Monista näkymäikkuna uuteen sijaintiin |
| [PageManager](./commands/page-manager/) | Muokkaa asettelun paperikokoa ja mittakaavaa |

## Lohkot

| Komento | Mitä se tekee |
|---------|-------------|
| [Block Create](./commands/block-create/) | Tee lohko kohteista |
| [Block Insert](./commands/block-insert/) | Sijoita piirustuksen lohkojen esikatseluista valittu lohko |

## Navigointi

| Komento | Mitä se tekee |
|---------|-------------|
| [Pan](./commands/pan/) | Napsauta ja vedä siirtääksesi näkymäikkunaa |
| [Zoom In](./commands/zoom-in/) | Lähennä näkymäikkunaa |
| [Zoom Out](./commands/zoom-out/) | Loitonna näkymäikkunaa |
| [Fit](./commands/fit/) | Sovita kaikki entiteetit näkymäikkunaan |
| [Object Snap Settings](./commands/object-snap-settings/) | Piirtoasetukset: objektien kohdistus, seuranta, ruudukko ja syöttö yhdessä ikkunassa |
| [Options](./commands/options/) | Teema, korostusväri, hehku osoitettaessa, kieli ja DXF-yksikkö |
| [Help](./commands/help/) | Yhteysosoite ja virheraporttiin tarvittavat tekniset tiedot |

## Mittaus

| Komento | Mitä se tekee |
|---------|-------------|
| [Measure](./commands/measure/) | Lue etäisyydet, pituudet, kulmat ja alat kursorin ympäriltä |
| [Distance](./commands/distance/) | Mittaa etäisyys kahden pisteen välillä |
| [Angle](./commands/angle/) | Mittaa kulma kolmen pisteen välillä |
| [Area](./commands/area/) | Mittaa monikulmion ala ja piiri |

## Tyylit

| Komento | Mitä se tekee |
|---------|-------------|
| [Match Properties](./commands/match-properties/) | Kopioi väri, taso ja muut ominaisuudet entiteetistä toisiin |
| [Font Manager](./commands/font-manager/) | Selaa, valitse ja lataa omia TTF-fontteja |
| [FontAdd](./commands/font-add/) | Lataa oma TTF-fontti suoraan terminaalista |
| [Hatch Manager](./commands/hatch-manager/) | Selaa hatch-kuviokirjastoa ja lataa .pat-tiedostoja |
| [HatchAdd](./commands/hatch-add/) | Lataa .pat-kuviotiedosto terminaalista |
| [Tekstityyli](./commands/text-style/) | Luo ja hallitse uuden tekstin nimettyjä tekstityylejä |
| [OsoitinTyyli](./commands/leader-style/) | Luo ja hallitse nimettyjä moniviivatyylejä |
| [MittaTyyli](./commands/dimension-style/) | Luo ja hallitse nimettyjä tyylejä uusille mitoille |

## Tiedosto

| Komento | Mitä se tekee |
|---------|-------------|
| [Import](./commands/import/) | Avaa DXF- tai JSON-piirustustiedosto tietokoneeltasi tai Google Drivesta |
| [New File](./commands/new-file/) | Aloita uusi, tyhjä piirustus |
| [File Manager](./commands/file-manager/) | Selaa, nimeä uudelleen tai poista selaimeen tallennettuja piirustuksia |
| [Print Manager](./commands/print-manager/) | Vie piirustusalue kuvana tai PDF-tiedostona |
| [Share](./commands/share/) | Tekee linkin, joka avaa kopion piirustuksesta, Google Driven kautta |
| [Export Manager](./commands/export-manager/) | Tallentaa piirustuksen DXF- tai JSON-muodossa tietokoneellesi tai Google Driveen |
| [WipeStorage](./commands/wipestorage/) | Poista kaikki piirustukset selaimen tallennustilasta |

## Palautuminen

Jos sovellus kaatuu joka käynnistyksellä (esimerkiksi erittäin suurten koordinaattien käsittelyn jälkeen), voit poistaa kaikki paikallisesti tallennetut tiedot lisäämällä URL-osoitteeseen `?resetKulmanLocalStorage`:

```
https://kulmanlab.com/?resetKulmanLocalStorage
```

Tämä poistaa kaiken selaimen paikallisesta tietokannasta ja avaa esimerkkipiirustuksen, jolla sovellus käynnistyy. Parametri `?resetKulmanLocalStorage` poistaa itsensä URL-osoitteesta automaattisesti. Käytä tätä viimeisenä keinona, kun [WipeStorage](./commands/wipestorage/) ei ole käytettävissä, koska sovellus ei lataudu lainkaan.

## Näin komennot toimivat

Jokainen komento noudattaa samaa kaavaa:

1. **Aktivoi** — napsauta työkalurivin painiketta tai kirjoita komennon nimi näytön alareunan terminaaliin.
2. **Seuraa kehotetta** — terminaali näyttää, mitä syötettä seuraavaksi odotetaan.
3. **Viimeistele tai peruuta** — useimmat komennot viimeistyvät automaattisesti viimeisen syötteen jälkeen. Paina **Escape** milloin tahansa peruuttaaksesi.

Kirjoitetut komennot hyväksyvät myös tavalliset lyhyet aliakset, kuten `L` Linelle, `C` Circlelle, `TR` Trimille ja `X` Explodelle.

## Objektien valitseminen

Useat muokkauskomennot (Move, Copy, Rotate, Mirror, Scale, Delete) jakavat saman valintakäyttäytymisen:

- **Napsauta** entiteettiä valitaksesi tai poistaaksesi valinnan.
- **Laatikko oikealle** (napsauta tyhjää kohtaa, siirrä vasemmalta oikealle ja napsauta uudelleen) tiukkaa valintaa varten — vain kokonaan laatikon sisällä olevat entiteetit valitaan.
- **Laatikko vasemmalle** (oikealta vasemmalle) risteysvalintaa varten — mikä tahansa laatikon leikkaava entiteetti valitaan.
- Paina **Enter** tai **Space** vahvistaaksesi valinnan ja siirtyäksesi seuraavaan vaiheeseen.

Kun mikään komento ei ole käynnissä, voit valita myös **lassolla**: paina tyhjää kohtaa ja vedä haluamasi ympäri. Myötäpäivään piirrettynä se ottaa vain kokonaan sisällä olevan; vastapäivään piirrettynä myös sen, mihin se koskee. Se on oletuksena pois päältä: ota se käyttöön ohjauspalkin **Lasso**-kytkimellä.
