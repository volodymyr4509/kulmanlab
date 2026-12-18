---
title: Share — Send en lenke som åpner en kopi av tegningen din via Google Disk
description: "Delingsvinduet lagrer tegningen i din Google Disk og lager en lenke. Alle med lenken åpner sin egen kopi i KulmanLab, uten innlogging, og tegningen din endres aldri."
keywords: [dele CAD-tegning, dele DXF-lenke, dele tegning online, Google Disk CAD-deling, sende lenke til CAD-fil, KulmanLab deling, se CAD-tegning via lenke, deling via lenke]
group: file
order: 5
---

# Share

Kommandoen `Del` lager en lenke til den gjeldende tegningen. Slå på **Deling via lenke**, så lagrer KulmanLab tegningen i Google Disk og gir deg en lenke; alle som åpner den, får **en egen kopi** i nettleseren, uten innlogging. Ingenting de endrer, når tegningen din.

## Slik deler du en tegning

1. Klikk **Del via Google Disk** øverst til høyre på skjermen, eller skriv `Del` i terminalen. Vinduet **Del** åpnes.
2. Slå på **Deling via lenke**. Første gang åpner Google et påloggingsvindu som ber om tilgang til filene KulmanLab lagrer i Disken din.
3. KulmanLab lagrer tegningen og viser lenken. Klikk **Kopier** og send den til den som skal se tegningen.

Lukk vinduet med ✕, ved å klikke utenfor det, eller med `Escape`. Lenken fortsetter å virke etter at vinduet er lukket.

## Hva vinduet viser

- **Tegningen.** Filnavnet, med antall **Objekter**, **Lag** og **Oppsett** og **Størrelse**, så du ser hva som deles.
- **Deling via lenke.** Bryteren. Av deles ikke tegningen. På kan alle med lenken åpne en kopi.
- **En kort forklaring.** Tegningen lagres som en fil i mappen KulmanLab i Google Disk, og KulmanLab ser bare filer det selv har lagret der. Folk åpner lenken i KulmanLab uten innlogging, alle får en egen kopi, og slår du av delingen eller sletter filen, slutter lenken å åpne tegningen.
- **Synkroniseringsstatus og lenken,** når deling er på (under).

## Hold lenken oppdatert

En lenke åpner tegningen **slik den var da du sist synkroniserte**, ikke slik den er nå. Når deling er på, står det *Synkronisert med Google Disk* i vinduet med klokkeslettet, og filen sammenlignes med tegningen din etter innhold:

| Melding | Betydning |
|---|---|
| Lenken åpner tegningen slik den er nå. | Ingenting er endret siden forrige synkronisering. |
| Tegningen er endret siden da. Synkroniser for å dele endringene. | Du har redigert den. Knappen **Synkroniser nå** blir den uthevede. |

Klikk **Synkroniser nå** for å lagre tegningen i den samme Disk-filen på nytt. Selve lenken endres aldri.

Filen er en JSON av tegningen, den samme som [Export Manager](../export-manager/) skriver til Disk når du eksporterer tegningen som JSON, så å eksportere der oppdaterer også det lenken åpner.

## Hva den andre ser

Når lenken åpnes, laster KulmanLab, leser filen fra Disk og beholder den som **en ny tegning i personens egen nettleser**. Terminalen sier til dem: *Åpnet <file>, delt med deg: det er din egen kopi i denne nettleseren, og originalen endres ikke.* Adressefeltet går tilbake til appens egen adresse, og tegningen lagres i deres [File Manager](../file-manager/) som alle andre.

En lenke limt inn i en fane der KulmanLab allerede er åpent, åpner tegningen der også. Hvis lenken er slått av eller filen slettet, får de en advarsel, *Den delte tegningen kan ikke lenger åpnes*, og den siste tegningen deres åpnes som vanlig. Hvis tilkoblingen deres svikter, ber advarselen dem sjekke den og åpne lenken på nytt.

## Slutte å dele

Slå av **Deling via lenke**, eller slett filen fra Google Disk. Lenken åpner ikke lenger tegningen. Kopier folk allerede har laget, forblir deres.

## Når deling mislykkes

| Melding | Hva du bør gjøre |
|---|---|
| Google tillot ikke en offentlig lenke for denne filen | Jobb- og skolekontoer hos Google blokkerer ofte deling utenfor organisasjonen. Bruk en personlig konto, eller [eksporter](../export-manager/) filen og send den. |
| Tilgang til Google Disk ble ikke tillatt | Du lukket eller avslo Googles vindu. Slå på bryteren igjen og tillat tilgang. |
| Påloggingsvinduet til Google ble blokkert | Tillat forgrunnsvinduer for dette nettstedet og prøv igjen. |

## Godt å vite

- Filen i Disk er satt til **alle med lenken kan se**. Del lenken bare med folk som skal se tegningen.
- Deling krever Google. I land der Google ikke kan nås, vises ikke Del-knappen og kommandoen `Del`.

## Relaterte kommandoer

- [Export Manager](../export-manager/) — lagre en DXF eller JSON på datamaskinen din eller i Google Disk
- [Import](../import/) — åpne en tegning fra datamaskinen din eller Google Disk
- [File Manager](../file-manager/) — tegninger lagret i nettleseren din, inkludert delte kopier du har åpnet
