---
title: "Share — Skicka en länk som öppnar en kopia av ritningen via Google Drive"
description: "Fönstret Dela sparar ritningen i din Google Drive och skapar en länk. Alla som har länken öppnar en egen kopia i KulmanLab, utan inloggning, och din ritning ändras aldrig."
keywords: [dela CAD-ritning, DXF-länk, dela ritning online, Google Drive CAD delning, skicka länk till CAD-fil, KulmanLab dela, visa CAD-ritning via länk, delning via länk]
group: file
order: 5
---

# Dela

Kommandot `Dela` skapar en länk till den aktuella ritningen. Slå på **Delning via länk** så sparar KulmanLab ritningen i din Google Drive och ger dig en länk; den som öppnar den får **en egen kopia** i sin webbläsare, utan inloggning. Inget de ändrar når din ritning.

## Så delar du en ritning

1. Klicka på **Dela via Google Drive** uppe till höger på skärmen, eller skriv `Dela` i terminalen. Fönstret **Dela** öppnas.
2. Slå på **Delning via länk**. Första gången öppnar Google ett inloggningsfönster som ber om åtkomst till de filer KulmanLab sparar i din Drive.
3. KulmanLab sparar ritningen och visar länken. Klicka på **Kopiera** och skicka den till den som ska se ritningen.

Stäng fönstret med ✕, genom att klicka utanför det eller med `Escape`. Länken fortsätter fungera när fönstret är stängt.

## Vad fönstret visar

- **Ritningen.** Dess filnamn, med antal **Objekt**, **Lager** och **Layouter** samt **Storlek**, så att du ser vad som delas.
- **Delning via länk.** Reglaget. Av delas ritningen inte. På kan alla som har länken öppna en kopia.
- **En kort förklaring.** Ritningen sparas som en fil i mappen KulmanLab i din Google Drive, och KulmanLab ser bara filer som det självt har sparat där. Folk öppnar länken i KulmanLab utan inloggning, alla får en egen kopia, och om du stänger av delningen eller tar bort filen slutar länken att öppna ritningen.
- **Synkstatus och länken**, när delningen är på (nedan).

## Hålla länken uppdaterad

En länk öppnar ritningen **som den var vid senaste synkningen**, inte som den är nu. När delningen är på står det *Synkad med Google Drive* med klockslag, och filen jämförs med din ritning utifrån innehållet:

| Meddelande | Betydelse |
|---|---|
| Länken öppnar ritningen som den är nu. | Inget har ändrats sedan senaste synkningen. |
| Ritningen har ändrats sedan dess. Synka för att dela ändringarna. | Du har redigerat den. Knappen **Synka nu** blir den framhävda. |

Klicka på **Synka nu** för att spara ritningen i samma Drive-fil igen. Länken i sig ändras aldrig.

Filen är en JSON av ritningen, samma fil som [Export Manager](../export-manager/) skriver till Drive när du exporterar ritningen som JSON, så en export där uppdaterar också vad länken öppnar.

## Vad den andra personen ser

När länken öppnas laddas KulmanLab, filen läses från Drive och sparas som **en ny ritning i personens egen webbläsare**. Terminalen säger: *Öppnade <fil> som delats med dig: det är din egen kopia i den här webbläsaren, och originalet ändras inte.* Adressfältet återgår till appens egen adress, och ritningen sparas i personens [File Manager](../file-manager/) som vilken annan som helst.

En länk som klistras in i en flik där KulmanLab redan är öppet öppnar också ritningen där. Om länken stängts av eller filen raderats får personen varningen *Den delade ritningen kan inte längre öppnas*, och den senaste ritningen öppnas som vanligt. Om anslutningen misslyckas ber varningen personen kontrollera den och öppna länken igen.

## Sluta dela

Stäng av **Delning via länk**, eller radera filen från din Google Drive. Länken slutar öppna ritningen. Kopior som folk redan gjort förblir deras.

## När delningen misslyckas

| Meddelande | Vad du gör |
|---|---|
| Google tillät ingen offentlig länk för den här filen | Jobb- och skolkonton hos Google blockerar ofta delning utanför organisationen. Använd ett privat konto, eller [exportera](../export-manager/) filen och skicka den. |
| Åtkomst till Google Drive tilläts inte | Du stängde eller avvisade Googles fönster. Slå på reglaget igen och tillåt åtkomst. |
| Googles inloggningsfönster blockerades | Tillåt popup-fönster för webbplatsen och försök igen. |

## Bra att veta

- Filen i Drive är inställd på **alla som har länken kan visa**. Dela länken bara med personer som ska se ritningen.
- Delning kräver Google. I länder där Google inte kan nås visas inte knappen Dela och kommandot `Dela`.

## Relaterade kommandon

- [Export Manager](../export-manager/) — spara en DXF eller JSON på din dator eller i Google Drive
- [Import](../import/) — öppna en ritning från din dator eller Google Drive
- [File Manager](../file-manager/) — ritningar sparade i webbläsaren, inklusive delade kopior du öppnat
