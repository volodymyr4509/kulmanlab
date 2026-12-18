---
title: Export Manager — Spara ritningar som DXF eller JSON på datorn eller i Google Drive
description: "Spara den aktuella ritningen som DXF eller JSON, på din dator eller i din egen Google Drive, och bocka för vilka entitetstyper och stilar som ska med. Båda innehåller geometri, text, mått, ledare, skrafferingar, solider och blockreferenser, samt lager och linjetyper."
keywords: [exportera DXF, spara DXF i Google Drive, exportera till Google Drive, exportera CAD-fil, ladda ner DXF webbläsare, spara DXF online, exportera JSON CAD, KulmanLab export, ladda ner CAD-fil, DXF-export, spara ritning som fil, DXF-nedladdning]
group: file
order: 6
---

# Export Manager

Kommandot `Exporthanterare` sparar den aktuella ritningen som **DXF** för kompatibilitet med andra CAD-verktyg eller som **JSON** för fullständigt trogna sparningar inuti KulmanLab CAD. Den hamnar på din dator som en nedladdning, eller i en KulmanLab-mapp i din egen [Google Drive](#spara-i-google-drive). En checklista avgör vad som kommer med i filen.

## Så exporterar du

1. Klicka på verktygsfältsknappen **Export** (nedladdningsikon) i filpanelen, eller skriv `Exporthanterare` i terminalen.
2. Fönstret **Exporthanterare** öppnas. Till vänster finns korten **Format** och **Spara i**; till höger, under **Välj vad som ska med**, en lista över ritningens entitetstyper och en lista över dess stilar, där varje rad har kryssruta och antal. En rad ovanför dem visar till exempel *12 av 12 objekt*.
3. Välj **DXF** eller **JSON** under **Format** och kontrollera listan **Enheter** bredvid.
4. Under **Spara i**, välj **Den här datorn** eller **Google Drive**.
5. Bocka ur det du vill utelämna. Allt är förbockat från början.
6. Klicka på **Exportera**. Fönstret stängs när filen har laddats ned eller sparats i Drive.

Tryck på `Escape`, klicka på **Avbryt** eller ✕, eller klicka utanför fönstret för att stänga det utan att exportera. Fönstret behåller samma storlek oavsett format eller mål. **Format** och **Spara i** kommer ihåg ditt val till nästa gång; den som kommer första gången börjar på JSON och Google Drive.

## Välja vad som exporteras

Listan **Objekt** har en rad för varje typ som ritningen faktiskt innehåller, bland:

Lines · Circles · Arcs · Ellipses · Polylines · Splines · Points · Text · Radius Dimensions · Diameter Dimensions · Angular Dimensions · Linear Dimensions · Leaders · Hatches · Solids · Block References

Listan **Stil** har tre rader: textstilar, ledarstilar och måttstilar. Bockar du ur en lämnas bara dess inbyggda stilar, såsom `Standard`, kvar i filen.

- **Ett val gäller båda formaten.** Det du bockar ur utelämnas oavsett om formatet är **JSON** eller **DXF**.
- **Kryssrutan i en listas rubrik** bockar i eller ur hela listan.
- **Antalen är en ögonblicksbild.** De tas när fönstret öppnas. Stäng och öppna igen för att förnya dem.
- **Entity-listan gäller modellutrymmet.** Den räknar och filtrerar bara entiteter i modellutrymmet. Allt som ritats på en layout, eller inuti en blockdefinition, följer med i filen oavsett vad som är ikryssat.
- **Ingenting raderas.** Urbockningen formar bara den exporterade filen; själva ritningen lämnas orörd.

**Linear Dimensions** täcker linjära, riktade och fortsatta mått: en enda objekttyp skapad av tre olika kommandon. Radie, diameter och vinkel har var sin rad.

För en skärfil bockar du ur Text, måttraderna, Leaders och Hatches, så lämnar export som **DXF** bara skärgeometri i modellutrymmet — se [att förbereda en DXF för laserskärning](/sv/blog/prepare-dxf-for-laser-cutting/).

## Välja ett format

Väljaren **Format** överst i vänsterkolumnen anger filtypen för den enda knappen **Exportera**.

| Format | Filändelse | Bäst för | Begränsningar |
|--------|------------|----------|----------------|
| **JSON** *(nativ)* | `.json` | Spara arbete för att öppna igen i KulmanLab CAD | Inte kompatibelt med andra CAD-verktyg |
| **DXF** | `.dxf` | Delning med FreeCAD, LibreCAD, osv. | Hur mycket som överlever beror på det mottagande programmet |

**När du ska använda JSON:** när du vill spara en fullständig kopia av ditt arbete. JSON är KulmanLabs nativa format och bevarar varje entitet exakt — inklusive mått, ledare, hatchmönster och all lagerdata.

**När du ska använda DXF:** när du behöver lämna över ritningen till någon som använder en annan CAD-applikation. Den exporterade filen använder AC1032 DXF-format och kan öppnas i de flesta DXF-kompatibla verktyg.

## Spara i Google Drive

Under **Spara i**, välj **Google Drive** för att lägga filen i din egen Drive i stället för att ladda ner den. En notering under valet säger vart den tar vägen.

- **En KulmanLab-mapp.** Filen hamnar i en mapp som heter KulmanLab i din Drive. KulmanLab ber Google bara om åtkomst till filer som det självt sparar (behörigheten `drive.file`), så det når ingenting annat i din Drive.
- **Att spara igen uppdaterar filen.** Exporterar du samma ritning i samma format en gång till skrivs dess Drive-fil över i stället för att en kopia läggs till. En DXF och en JSON av samma ritning är två separata filer.
- **Inloggning.** Första gången öppnar Google ett inloggningsfönster som ber om den åtkomsten. Därefter återanvänder KulmanLab åtkomsten så länge den gäller, så du tillfrågas mer sällan. Du kan när som helst ta bort åtkomsten i behörigheterna för ditt Google-konto.
- **När det är klart.** Terminalen meddelar *Sparat i Google Drive* med filnamnet.

Om sparandet misslyckas visas ett meddelande bredvid **Exportera** och fönstret förblir öppet så att du kan försöka igen:

| Meddelande | Vad du gör |
|---|---|
| Åtkomst till Google Drive tilläts inte | Du stängde eller avvisade Googles fönster. Exportera igen och tillåt åtkomst. |
| Googles inloggningsfönster blockerades | Tillåt popup-fönster för webbplatsen och försök igen. |
| Det gick inte att spara i Google Drive | Kontrollera anslutningen och försök igen. |

Välj **Den här datorn** i stället så laddar webbläsaren ner filen, oftast till mappen Hämtade filer, och varje export blir en ny fil.

:::note Inte tillgängligt överallt
Google kan inte nås från vissa länder. Där är kortet **Spara i** dolt och Export Manager laddar bara ner.
:::

## Vad som exporteras per format

### JSON-export

Varje entitetstyp ingår:

- Lines, Circles, Arcs, Ellipses, Polylines, Splines, Points
- Text
- Mått (linjär, justerad, fortsatt, radie, diameter, vinkel)
- Leaders (multiledare)
- Hatches, inklusive deras mönster, skala, vinkel och ursprung
- Layers och Linetypes
- Layouter med sina visningsfönster samt text-, ledarlinje- och måttstilar
- Solider och blockreferenser, med de block de ritar

### DXF-export

Varje entitetstyp ingår:

- Lines, Circles, Arcs, Ellipses, Polylines (exporterade som `LWPOLYLINE`), Splines, Points
- Text, skriven som `MTEXT` med formatering per textavsnitt — typsnitt, höjd, fet, kursiv, understruken, genomstruken
- Mått (linjär, justerad, fortsatt, radie, diameter, vinkel), som vanliga `DIMENSION`-objekt
- Leaders, som `MULTILEADER`
- Hatches, med deras mönster, skala, vinkel och ursprung
- Layers och Linetypes
- Layouter med namn, pappersstorlek och flikordning, allt som är ritat på varje, och deras visningsfönster med skala och lås — så att en layout kommer tillbaka oförändrad när filen öppnas igen
- Solider som `SOLID`, och blockreferenser som `INSERT` med sina attributvärden; deras block skrivs som blockdefinitioner

Filen skrivs som AC1032-DXF, så en ritning som exporterats från KulmanLab öppnas med sina anteckningar i behåll i andra DXF-kunniga verktyg i stället för att komma fram som ren geometri.

Vad varje mottagande program sedan gör med den varierar fortfarande — DXF-stödet skiljer sig mellan verktyg, och ett äldre kan förbise objekt som ett nyare läser. Måste en ritning se likadan ut överallt fångar [Print Manager](../print-manager/) den i stället som PDF eller bild.

## Enheter

Listan **Enheter** under **Format** anger vilken enhet en DXF deklarerar: millimeter (standard), centimeter, meter, tum, fot eller utan enhet. Talen skrivs exakt som de är ritade; bara den deklarerade enheten ändras, och det är den en laserskärare eller ett annat CAD-verktyg läser för att dimensionera detaljen. Den visas också för JSON, men bara en DXF skrivs i en enhet.

Listan utgår från raden **Enheter** i [Alternativ](../options/) varje gång Export Manager öppnas; en enhet som väljs här gäller bara den exporten, och nästa börjar från Alternativ igen.

## Namn på exporterad fil

Filen namnges efter den aktuella ritningsfilen (t.ex. `myplan.json`), med filändelsen ändrad för att matcha det valda formatet, oavsett om den laddas ned eller sparas i Drive. En ritning som aldrig fått ett namn exporteras som `drawing.dxf` eller `drawing.json`.

## Skillnad mellan Export Manager och Print Manager

| Funktion | Export Manager | Print Manager |
|----------|-----------------|-----------------|
| Utdata | Vektorkällfil (.dxf / .json) | Rasterbild (.png / .jpeg / .webp / .pdf) |
| Redigerbar i andra verktyg | Ja (DXF) | Nej |
| Bevarar layers & linetypes | Ja | Nej (renderas platt) |
| Fångar mått & leaders | Ja | Ja |

Använd **Export Manager** när du behöver en redigerbar fil. Använd [Print Manager](../print-manager/) när du behöver en visuell ögonblicksbild.

## Relaterade kommandon

- [Import](../import/) — öppna en DXF- eller JSON-fil, från din dator eller Google Drive
- [Dela](../share/) — skapa en länk som öppnar en kopia av ritningen
- [Print Manager](../print-manager/) — exportera ritytan som en PNG-, JPEG-, WebP- eller PDF-bild
- [File Manager](../file-manager/) — bläddra bland ritningar sparade i webbläsarlagring
