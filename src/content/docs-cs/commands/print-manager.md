---
title: Print Manager — export výkresu jako PNG, JPEG, WebP nebo PDF
description: Příkaz PrintManager otevře Print Manager — samostatné exportní okno se živým náhledem, který přesně odpovídá exportovanému souboru, nastavením Quality/DPI, výběrem formátu, stylem tisku Default/Monochrome/Blueprint a volitelným ořezem oblasti. Podporuje PNG, JPEG, WebP a PDF.
keywords: [export CAD do PNG, export CAD do PDF, tisk CAD výkresu, správce tisku, kvalita tisku DPI, monochromatický export, styl tisku blueprint, export kulmanlab]
group: file
order: 4
---

# Print Manager

Příkaz `PrintManager` otevře **Print Manager** — samostatné exportní okno se živým náhledovým plátnem, výběrem formátu (PNG / JPEG / WebP / PDF), výběrem stylu tisku Style (Default / Monochrome / Blueprint) a volitelným ořezem oblasti. Nic se neodesílá na fyzickou tiskárnu; výstup se stáhne jako soubor. Objekty skryté příkazem [Isolate](../isolate/) nebo [Hide](../hide/) se netisknou a oblast „vše“ v okně je vynechává, takže izolovaná část vyplní stránku.

## Otevření Print Manageru

Klikněte na tlačítko **Správce tisku** v panelu nástrojů, napište `PrintManager` do terminálu nebo stiskněte `Ctrl`+`P` (na macOS `Cmd`+`P`). Print Manager se okamžitě otevře s náhledem [exportované oblasti](#selecting-a-custom-export-area).

Náhled se vykresluje stejným kódem a ve stejném rozlišení v pixelech jako soubor, který nakonec exportujete — změna Quality, Style nebo exportované oblasti okamžitě znovu vykreslí náhled, takže to, co vidíte, je to, co se stáhne, nikoli jeho přiblížení.

## Rozvržení Print Manageru

Okno má dva panely:
- **Levý postranní panel** — všechny exportní ovládací prvky.
- **Pravý panel** — živé náhledové plátno, které se aktualizuje při změně nastavení. Kolečkem myši nad ním přibližujete a tažením posouváte; mění se jen náhled, ne export.

### Ovládací prvky postranního panelu

| Ovládací prvek | Popis |
|----------------|-------|
| **Change Area** | Ořez na vlastní obdélník na plátně (viz níže) — skutečně ořízne exportovaný obrázek, včetně rozvržení s papírovým prostorem, nejen náhled na obrazovce |
| Rozbalovací nabídka **Quality** | Nastavuje rozlišení exportu (viz níže) |
| Rozbalovací nabídka **Style** | Default, Monochrome nebo Blueprint — viz *Styly tisku* níže. Ve výchozím stavu Monochrome pro čistý tištěný výstup |
| Rozbalovací nabídka **Format** | PNG, JPEG, WebP nebo PDF |
| Tlačítko **Export** | Vygeneruje a stáhne soubor |
| Tlačítko **Zrušit** | Zavře Správce tisku |

## Styly tisku

Rozbalovací nabídka **Style** řídí jak barvu inkoustu, kterým se objekty kreslí, tak pozadí stránky:

| Styl | Inkoust | Pozadí stránky |
|------|---------|----------------|
| **Default** | Vlastní barva každého objektu | Bílá |
| **Monochrome** *(výchozí)* | Plná černá bez ohledu na barvu objektu/hladiny | Bílá |
| **Blueprint** | Plná bílá bez ohledu na barvu objektu/hladiny | Tmavá pruská modř se slabou referenční mřížkou |

Blueprint napodobuje vzhled tradičního kyanotypického architektonického tisku — bílé linky na tmavě modrém listu. Jeho referenční mřížka je dimenzována vzhledem ke stránce, nikoli k DPI, takže vypadá stejně hustě při každém nastavení Quality, místo aby s rostoucím rozlišením houstla.

## Kvalita a rozlišení

Rozbalovací nabídka **Quality** nastavuje DPI, ve kterém se export vykresluje:

| Kvalita | DPI |
|---------|-----|
| Draft | 72 |
| Normal *(výchozí)* | 150 |
| Presentation | 300 |
| Max | 600 |

U velkého papíru se DPI sníží právě tolik, aby se list vešel do jednoho plátna prohlížeče, takže tisk nikdy nevyjde prázdný: A1 v kvalitě Max se tiskne v 568 DPI a A0 ve 401. DPI zobrazené vedle nabídky Quality je to skutečně použité a počítají se z něj tloušťky čar i velikost stránky PDF.

Vyšší Quality vytváří větší, ostřejší obrázek při stejné fyzické velikosti — tloušťky čar rostou spolu s rozlišením, takže čára si na papíře zachovává stejnou *fyzickou* tloušťku při jakémkoli nastavení Quality, místo aby s rostoucím DPI vypadala tenčeji. Vlásečnice (tloušťka čáry `0`) i čáry s tloušťkou Default se škálují stejně. Je-li v ovládací liště vypnuto **Zobrazit tloušťky čar**, čáry se místo toho kreslí pevnou tenkou šířkou v pixelech, která se s Quality nemění.

Změna Quality okamžitě znovu vykreslí náhled, takže před exportem vidíte skutečnou ostrost (a kompromis ve velikosti souboru).

## Výběr vlastní exportní oblasti

Ve výchozím stavu náhled zobrazuje obalový obdélník všech objektů v modelovém prostoru — stejný rozsah, na který přibližuje [Fit](../fit/) — nebo celý list v rozvržení. Chcete-li exportovat konkrétní oblast:

1. Klikněte na **Change Area** — Print Manager se skryje a plátno se stane interaktivním.
2. **Klikněte na první roh**, nebo napište `X,Y` a stiskněte **Enter** pro přesnou souřadnici.
3. **Klikněte na protilehlý roh** — Print Manager se znovu otevře s vybranou oblastí v náhledu.

Rohy se přichytávají k úchytům a průsečíkům jako u každého jiného výběru bodu, takže můžete ořezat podle nakreslené geometrie, ne od oka.

Stisknutím `Escape` během výběru oblasti zrušíte a obnovíte předchozí oblast.

Náhledové plátno se dynamicky přizpůsobuje **přesnému poměru stran** vybrané oblasti, takže náhled je přesný na pixel.

Zvolená oblast se pamatuje zvlášť pro modelový prostor a pro každé rozvržení až do otevření jiného výkresu nebo opětovného načtení stránky.

## Exportní formáty

| Formát | Nejvhodnější pro | Poznámky |
|--------|------------------|----------|
| **PNG** | Bezztrátové, ostré čáry | Pozadí stránky podle Style vtištěné do obrázku, bez průhlednosti |
| **JPEG** | Menší soubor pro sdílení | 95% kvalita, mírná komprese |
| **WebP** | Nejmenší soubor pro web | Stejná 95% kvalita, lepší komprese než JPEG |
| **PDF** | Dokumenty připravené k tisku | Obrázek vložený do kontejneru PDF v DPI zvolené Quality, dimenzovaný tak, aby se stránka tiskla ve skutečném fyzickém měřítku |

Exportovaný soubor se jmenuje `kulman-<číslo>.<přípona>` — číslo je čas exportu v milisekundách a soubory JPEG končí na `.jpg` — a stáhne se okamžitě.

## Rozlišení exportu a pozadí

- **Export modelového prostoru**: delší strana vybrané oblasti má při výchozí kvalitě Normal (150 DPI) 2000 pixelů a druhá strana se řídí jejími proporcemi. Mění se to s Quality — 960 u Draft, 4000 u Presentation, 8000 u Max.
- **Export rozvržení (papírový prostor)**: dimenzován přímo podle rozměrů papíru rozvržení při zvoleném DPI — např. list A4 (210 × 297 mm) při kvalitě Normal se exportuje zhruba v 1240 × 1754 px — takže pixelová velikost modelového prostoru se na něj nevztahuje.
- Pozadí se řídí zvoleným **Style** tisku — bílé pro Default a Monochrome, tmavá pruská modř pro Blueprint (viz *Styly tisku* výše).
- Hladiny označené jako **netisknuté** se z exportu vylučují, kromě objektů modelu viděných výřezem rozvržení.

## Přehled kláves

| Klávesa | Akce |
|---------|------|
| `Escape` (během výběru oblasti) | Zruší výběr oblasti, obnoví předchozí oblast |
| `Escape` (v Print Manageru) | Zavře Print Manager |
