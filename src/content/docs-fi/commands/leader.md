---
title: Leader — Piirrä Multileader-merkintöjä Nuolella ja Tekstillä
description: "Leader-komento piirtää multileaderin, jossa on nuolenkärki, taite ja teksti. Uudet viitenuolet käyttävät nykyistä OsoitinTyyliä ja tallentuvat DXF-muotoon."
keywords: [CAD leader-komento, multileader-merkintä, leader CAD, nuoli-etikettimerkintä, dogleg-johdin, tekstin suunta CAD, kulmanlab]
group: markup
order: 1
---

# Leader

Komento `Viitenuoli` piirtää multileader-merkinnän neljässä vaiheessa: nuolenkärki, joka koskettaa ominaisuutta, johdinlinja, joka taittuu doglegistä, tekstiankkuri ja kirjoitettu merkintä. Merkintä kirjoitetaan tekstieditorissa.

## Multileaderin anatomia

```
  ◄── nuolenkärki  (vaihe 2 — koskettaa ominaisuutta)
      \
       \  johdinlinja
        \
         ●──── dogleg (vaihe 3) ──── tekstiankkuri (vaihe 4)
                                    Merkintäteksti  (vaihe 5)
```

- **Nuolenkärki** — terävä pää, joka sijoitetaan merkittävään ominaisuuteen.
- **Dogleg** — kulma, jossa johdinlinja taittuu kohti tekstiä.
- **Tekstiankkuri** — missä merkintä sijoitetaan. Teksti tasautuu automaattisesti vasemmalle tai oikealle.

## Johtimen piirtäminen

1. Kirjoita `Viitenuoli` terminaaliin tai napsauta **Leader**-painiketta työkalurivillä.
2. **Napsauta nuolenkärkeä**, tai kirjoita `X,Y` ja paina **Enter** tarkkaa koordinaattia varten.
3. **Napsauta doglegiä** — johdinlinjan taite. Kulmalukitus on käytössä (askel asetetaan **ANGL**-asetuksella, oletuksena 45°); kirjoita pituus ja paina **Enter** tarkkaa sijoittelua varten. Tai kirjoita `X,Y` syöttääksesi absoluuttisen koordinaatin.
4. **Napsauta tekstin sijaintia** — missä merkintä ankkuroituu. Samat vaihtoehdot pätevät: napsauta, kulmalukitus + pituus, tai `X,Y`.
5. **Kirjoita merkintä** tekstieditoriin, joka avautuu tekstin sijaintiin. Vahvista se ja sulje editori painamalla **Escape**.

## Koordinaattien syöttö (kaikki pistevaiheet)

Missä tahansa pisteen sijoitusvaiheessa (kärki, dogleg, tekstin sijainti) voit kirjoittaa tarkan koordinaatin napsauttamisen sijaan:

1. Kirjoita X-arvo (numerot, `.` tai `-`).
2. Paina `,` — terminaali näyttää `[X], [Y{kohdistin}]` vahvistaen, että X on lukittu.
3. Kirjoita Y-arvo.
4. Paina **Enter** sijoittaaksesi pisteen.

## Kulmalukitus (vaiheet 3 ja 4)

Jokaisen sijoitetun pisteen jälkeen komento tarttuu kulmaseurannan askeleeseen (oletuksena 45°), kun kohdistin on tarpeeksi kaukana. Lukittuna:
- Esikatselu tarttuu akseliin.
- Kirjoita pituus ja paina **Enter** sijoittaaksesi seuraavan pisteen tarkalleen kyseiselle etäisyydelle.

Kulmalukitus ja koordinaattien syöttö sulkevat toisensa pois — kun kirjoitat numeron ilman edeltävää pilkkua, komento tulkitsee sen etäisyydeksi (kulmalukituksen täytyy olla aktiivinen). Syöttääksesi absoluuttisen koordinaatin sen sijaan, aloita X-luvulla ja jatka pilkulla.

## Tekstimerkinnän muokkaaminen

Merkintä kirjoitetaan samassa [tekstieditorissa](../../interface/text-editor/), jota [Text](../text/) käyttää, **rikkaassa** tilassa: **Enter** lisää rivinvaihdon ja **Escape** vahvistaa merkinnän ja sulkee editorin.

## Automaattinen tekstin suunta

Tekstin tasaus säätyy kohdistimen sijainnin mukaan suhteessa doglegiin:

| Kohdistimen sijainti | Tekstin suunta |
|-----------------|---------------|
| Doglegin **oikealla** puolella | Vasemmalta oikealle tekstiankkurista |
| Doglegin **vasemmalla** puolella | Oikealta vasemmalle (ankkuroitu oikealle puolelle) |

Manuaalista säätöä ei tarvita — siirrä kohdistin puolelle, jolla haluat merkinnän olevan, ja se tasautuu oikein.

## Näppäinreferenssi

**Pistevaiheet (kärki, dogleg, tekstin sijainti)**

| Näppäin | Toiminto |
|-----|--------|
| `0`–`9`, `.`, `-` | Aloita X-koordinaatin kirjoittaminen (sitten `,` lukitaksesi X:n ja syöttääksesi Y:n) |
| `,` | Vahvista X ja siirry Y:n syöttöön |
| `0`–`9`, `.`, `-` | Rakenna etäisyys kulmalukittuna |
| `Backspace` | Poista viimeksi kirjoitettu merkki |
| `Enter` | Vahvista kirjoitettu koordinaatti tai etäisyys |

Kun tekstieditori on auki, sen omat näppäimet ovat voimassa — katso [Tekstieditori](../../interface/text-editor/).

| Näppäin | Toiminto |
|-----|--------|
| `Escape` | Peruuta komento (pistevaiheet) tai vahvista merkintä (tekstieditori) |

## Olemassa olevan johtimen muokkaaminen

**Kaksoisnapsauta** sijoitettua multileaderia avataksesi tekstieditorin uudelleen **rikkaassa** tilassa. Rikkaassa tilassa voit soveltaa lihavointia, kursivointia, alleviivausta ja yliviivausta sekä merkkikohtaisia fontti- tai korkeusohituksia, ja lisätä rivinvaihtoja `Enter`-näppäimellä. Paina **Escape** vahvistaaksesi ja sulkeaksesi.

Katso [Tekstieditori — rikas tila](../../interface/text-editor/#rikas-tila) täydellistä referenssiä varten.

## Haarojen lisääminen ja poistaminen

- Lisätäksesi ylimääräisen nuolenkärkihaaran olemassa olevaan johtimeen: [LeaderAdd](../leader-add/)
- Poistaaksesi haaran johtimesta, jossa on kaksi tai useampi: [LeaderRemove](../leader-remove/)

## DXF-yhteensopivuus

KulmanLab lukee ja kirjoittaa `MULTILEADER`-entiteettejä ja nimettyjä `MLEADERSTYLE`-tietueita. Nuolenkärjet, haarat, hyllyn geometria, teksti ja sen muotoilu, kiinnitys, kierto ja kehys säilyvät DXF-tuen mukaisesti. Viitenuoli ei ole sidoksissa nimettyyn tyyliin: viedyt viitenuolet viittaavat tyyliin `Standard`.
