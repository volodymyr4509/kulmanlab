---
title: Distance — tiesaus atstumo tarp dviejų taškų matavimas
description: Distance komanda matuoja Euklido atstumą tarp dviejų spustelėtų taškų ir parodo rezultatą 4 skaitmenų po kablelio tikslumu.
keywords: [atstumo matavimas CAD, distance komanda, matavimas tarp dviejų taškų, tiesus atstumas, kulmanlab CAD matavimas]
group: measure
order: 2
---

# Distance

Komanda `distance` matuoja tiesų (Euklido) atstumą tarp dviejų spustelėtų taškų ir išspausdina rezultatą terminale 4 skaitmenų po kablelio tikslumu. Be [Measure](../measure/), kuri nuskaito brėžinį be nurodytų taškų, yra dar dvi: [Angle](../angle/) matuoja kampinį atsivėrimą viršūnėje, o [Area](../area/) matuoja daugiakampio apribotą plotą ir perimetrą.

## Atstumo matavimo anatomija

```
  ● pirmas taškas
   \
    \  peržiūros linija (gyvai)
     \
      ● antras taškas    →  terminalas: "Distance: 12.3456"
```

- **Pirmas taškas** — matavimo pradžia.
- **Antras taškas** — galo taškas; jį padėjus rezultatas iškart išspausdinamas.
- **Rezultatas** — rodomas terminale, o ne drobėje.

## Atstumo matavimas

1. Terminale įveskite `distance` arba spustelėkite įrankių juostos mygtuką **Distance**.
2. **Spustelėkite pirmą tašką** arba įveskite `X,Y` ir paspauskite **Enter**, kad gautumėte tikslią koordinatę.
3. **Spustelėkite antrą tašką** — išmatuotas atstumas pasirodo terminale. Koordinačių įvedimas veikia ir čia.
4. **Spustelėkite bet kur arba paspauskite bet kurį klavišą**, kad atmestumėte rezultatą ir užbaigtumėte komandą.

Paspaudus `Escape` bet kuriuo metu komanda atšaukiama.

## Po rezultato

Rezultatas lieka raginime iki kito spustelėjimo ar klavišo paspaudimo, kuris užbaigia komandą. Norėdami matuoti dar kartą, vėl paleiskite `distance` (**Enter** arba **Space**, nieko neįvedus, pakartoja paskutinę komandą).

## Distance ir Angle

| | Distance | Angle |
|---|---------|-------|
| Ką matuoja | Tiesios jungties ilgį | Vidinį kampą viršūnėje |
| Spustelėjimų skaičius | 2 | 3 |
| Rezultato formatas | `12.3456` (vienetai) | `45.0000°` |
| Peržiūra drobėje | Atkarpa nuo pirmo taško iki žymeklio | Dvi atkarpos nuo viršūnės iki žymeklio |
| Geriausiai tinka | Tarpo ar atkarpos ilgiui | Atsivėrimo kampui tarp dviejų elementų |

## Koordinačių įvedimas

Užuot spustelėję, galite įvesti tikslią bet kurio taško padėtį:

1. Įveskite X reikšmę.
2. Paspauskite `,` — terminalas parodo `[X], [Y{žymeklis}]`.
3. Įveskite Y reikšmę.
4. Patvirtinkite paspausdami **Enter**.

## Klavišų nuoroda

| Klavišas | Veiksmas |
|----------|----------|
| `0`–`9`, `.`, `-` | Pradeda X koordinatės įvedimą arba įveda ilgį, kol žymeklis užrakintas kampu |
| `,` | Užrakina X ir pereina prie Y įvedimo |
| `Backspace` | Ištrina paskutinį įvestą simbolį |
| `Enter` / `Space` | Patvirtina įvestą koordinatę ar ilgį |
| `Escape` | Atšaukia ir išeina |

## Pastabos

- Rezultatai rodomi **tik terminale** — į brėžinį nieko nepridedama.
- Rezultatas išreiškiamas tais pačiais vienetais kaip brėžinio koordinatės (be vienetų konvertavimo).
- Tikslumas visada 4 skaitmenys po kablelio.
