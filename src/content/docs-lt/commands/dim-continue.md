---
title: Dimension Continue — matmenų grandinimas nuo esamo bazinio matmens
description: Dimension Continue komanda pratęsia matmenų grandinę nuo paskutinio padėto matmens antrosios pratęsimo linijos. Automatiškai paveldi bazinio matmens kampą, poslinkį, rodyklės dydį ir teksto aukštį. Veikia tiek su linijiniais, tiek su lygiagrečiais baziniais matmenimis.
keywords: [CAD grandininis matmuo, dimcontinue, matmenų grandinimas CAD, bazinis matmuo, nuoseklių matmenų serija, kulmanlab]
group: markup
order: 6
---

# Dimension Continue

Komanda `DimensionContinue` (trumpinys `dco`) grandina naujus matmenis nuo esamo matmens **antrosios pratęsimo linijos**. Kiekvienas naujas segmentas dedamas išilgai tos pačios matavimo ašies ir su tuo pačiu matmens linijos poslinkiu kaip bazinis. Rodyklės, dydžiai, pratęsimo linijų ilgiai, tikslumas ir vienetų formatas nukopijuojami iš bazinio automatiškai; šriftas, paryškinimas, kursyvas, rėmelis ir teksto tarpas – ne.

## Kaip atrodo sugrandinti matmenys

```
  |←— 3.00 —→|←— 2.50 —→|←— 4.00 —→|
  |           |           |           |
  ●           ●           ●           ●
  p1        p2 (bazinio    p3           p4
           ext2 → nauja pradžia)
```

Kiekvienas stačiakampis yra atskiras `DIMENSION` objektas. Jie dalijasi ta pačia matmens linijos padėtimi ir matavimo kryptimi.

## Grandinės pradžia

1. Terminale įveskite `DimensionContinue` (arba `dco`) arba spustelėkite įrankių juostos mygtuką **Dimension Continue**.
2. **Bazinis matmuo parenkamas už jus** — paskutinis linijinis ar lygiagretus brėžinio matmuo, spustelėti nereikia.
3. **Tik jei brėžinyje tokio nėra**, prašoma spustelėti bazinį matmenį – pirmiausia padėkite linijinį arba lygiagretų.
4. **Spustelėkite kitos pratęsimo linijos pradžią** — judinant žymeklį peržiūra rodo naują matmenį. Arba įveskite `X,Y` ir paspauskite **Enter**, kad gautumėte tikslią koordinatę.
5. Toliau spustelėdami (ar rinkdami) pratęsiate grandinę. Kiekvienas padėtas matmuo automatiškai tampa nauju baziniu.
6. Grandinę užbaigiate paspaudę **Enter**, **Space** arba **Escape**.

## Kas paveldima iš bazinio matmens

| Savybė | Paveldima iš bazinio |
|--------|----------------------|
| Matavimo kryptis / kampas | Taip — užrakinta visai grandinei |
| Matmens linijos poslinkis (atstumas nuo matuojamų taškų) | Taip |
| Rodyklės dydis | Taip |
| Teksto aukštis | Taip — bazinio stiliaus aukštis, ne vėliau jam pakeistas |
| Pratęsimo linijų poslinkis ir išsikišimas | Taip |
| Teksto lygiavimas | Taip |
| Rodyklės | Taip |
| Tikslumas ir vienetų formatas | Taip |
| Šriftas, paryškinimas, kursyvas | Ne — paprastas numatytasis tekstas |
| Rėmelis ir teksto tarpas | Ne — be rėmelio, numatytasis tarpas |
| Spalva, linijos tipas, linijos storis | Taip |
| Sluoksnis | Ne — naudojamas dabartinis sluoksnis |

## Matavimo krypties užrakinimas

Grandinės matavimo kryptį **nustato bazinio matmens kampas**:

- Linijinis bazinis (H) → visi tęsiniai matuoja horizontalų atstumą (Δ X).
- Linijinis bazinis (V) → visi tęsiniai matuoja vertikalų atstumą (Δ Y).
- Lygiagretus bazinis bet kokiu kampu → visi tęsiniai matuoja tuo pačiu kampu.

Krypties grandinės viduryje pakeisti negalima. Norėdami žymėti kita kryptimi, pradėkite naują [Dimension Linear](../dim-linear/) ar [Dimension Aligned](../dim-aligned/).

## Klavišų nuoroda

| Klavišas | Veiksmas |
|----------|----------|
| `0`–`9`, `.`, `-` | Pradeda X koordinatės įvedimą |
| `,` | Užrakina X ir pereina prie Y įvedimo |
| `Backspace` | Ištrina paskutinį įvestą simbolį |
| `Enter` | Patvirtina įvestą koordinatę arba užbaigia grandinę, jei nėra laukiančio įvedimo |
| `Space` / `Escape` | Užbaigia grandinę |

## Dimension Continue ir naujas pradėjimas

| | Dimension Continue | Dimension Linear / Aligned |
|---|-------------------|--------------------------|
| Pradžios taškas | Fiksuotas ties paskutinio bazinio ext2 | Spustelėjimas bet kur |
| Kampas | Užrakintas pagal bazinį | Laisvas |
| Poslinkis | Paveldėtas iš bazinio | Nustatomas žymekliu ar įvedimu |
| Stilius | Daugiausia paveldėtas iš bazinio | Dabartinis stilius |
| Geriausiai tinka | Kaupiamiesiems matavimams išilgai eilės | Pirmam matmeniui ar krypties pakeitimui |

## Užrašų redagavimas po padėjimo — paprastasis režimas

**Dukart spustelėkite** bet kurį grandinės matmenį, kad atvertumėte teksto redaktorių **paprastuoju** režimu. Kiekvienas segmentas nepriklausomas ir redaguojamas atskirai.

| Funkcija | Elgsena |
|----------|---------|
| Bold / Italic / Font / Height | Taikoma **visam** užrašui iš karto |
| Formatavimas pagal simbolius | Nepalaikoma |
| `Enter` | Patvirtina reikšmę ir uždaro redaktorių |
| Daugiaeilis tekstas | Nepalaikoma |

Pilną nuorodą žr. [Teksto redaktorius — paprastasis režimas](../../interface/text-editor/#paprastasis-režimas).

## DXF — DIMENSION objektai

Kiekvienas grandinės segmentas DXF faile saugomas kaip atskiras `DIMENSION` objektas. Faile jie nesusieti — jie dalijasi savybėmis, nes buvo sukurti iš to paties bazinio, tačiau kiekvieną galima redaguoti atskirai po padėjimo.


## Matmenų stilius

Pirmasis grandinės matmuo paprastai nukopijuoja dabartinį [matmenų stilių](../dimension-style/). Toliau kiekvienas tęsinys aukščiau išvardytas savybes kopijuoja iš savo bazinio matmens, o ne iš dabartinio stiliaus, net jei dabartinis stilius pakeičiamas jums dirbant.
