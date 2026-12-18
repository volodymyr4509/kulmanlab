---
title: "Del — send et link, der åbner en kopi af din tegning via Google Drev"
description: "Vinduet Del gemmer tegningen i dit Google Drev og laver et link. Alle med linket åbner deres egen kopi i KulmanLab uden login, og din tegning ændres aldrig."
keywords: [del CAD-tegning, del DXF-link, del tegning online, Google Drev CAD deling, send link til CAD-fil, KulmanLab deling, se CAD-tegning via link, deling via link]
group: file
order: 5
---

# Del

Kommandoen `Del` laver et link til den aktuelle tegning. Slå **Deling via link** til, så gemmer KulmanLab tegningen i dit Google Drev og giver dig et link; alle, der åbner det, får **deres egen kopi** i deres browser uden login. Intet, de ændrer, når din tegning.

## Sådan deler du en tegning

1. Klik på **Del via Google Drev** øverst til højre på skærmen, eller skriv `Del` i terminalen. Vinduet **Del** åbner.
2. Slå **Deling via link** til. Første gang åbner Google et loginvindue og beder om adgang til de filer, KulmanLab gemmer i dit Drev.
3. KulmanLab gemmer tegningen og viser linket. Klik på **Kopiér**, og send det til dem, der skal se tegningen.

Luk vinduet med ✕, ved at klikke uden for det eller med `Escape`. Linket virker stadig, når vinduet er lukket.

## Hvad vinduet viser

- **Tegningen.** Dens filnavn med antal **Objekter**, **Lag** og **Layouts** samt dens **Størrelse**, så du kan se, hvad der deles.
- **Deling via link.** Kontakten. Fra: tegningen deles ikke. Til: alle med linket kan åbne en kopi.
- **En kort forklaring.** Tegningen gemmes som en fil i mappen KulmanLab i dit Google Drev, og KulmanLab kan kun se filer, den selv har gemt der. Folk åbner linket i KulmanLab uden login, hver får sin egen kopi, og hvis du slår deling fra eller sletter filen, holder linket op med at åbne tegningen.
- **Synkroniseringsstatus og linket,** når deling er slået til (se nedenfor).

## Hold linket opdateret

Et link åbner tegningen, **som den var, sidste gang du synkroniserede**, ikke som den er nu. Når deling er slået til, står der i vinduet *Synkroniseret med Google Drev* med tidspunktet, og filen sammenlignes med din tegning ud fra indholdet:

| Besked | Betydning |
|---|---|
| Linket åbner tegningen, som den er nu | Intet er ændret siden sidste synkronisering. |
| Tegningen er ændret siden. Synkroniser for at dele ændringerne. | Du har redigeret den. Knappen **Synkroniser nu** bliver den fremhævede. |

Klik på **Synkroniser nu** for at gemme tegningen i den samme Drev-fil igen. Selve linket ændres aldrig.

Filen er en JSON af tegningen, den samme fil som [Export Manager](../export-manager/) skriver til Drev, når du eksporterer tegningen som JSON, så en eksport dér opdaterer også det, linket åbner.

## Hvad den anden person ser

Når linket åbnes, indlæses KulmanLab, filen læses fra Drev, og den gemmes som en **ny tegning i personens egen browser**. Terminalen fortæller dem: *Åbnede <file>, delt med dig: det er din egen kopi i denne browser, og originalen ændres ikke*. Adresselinjen går tilbage til appens egen adresse, og tegningen gemmes i deres [File Manager](../file-manager/) som enhver anden.

Et link indsat i en fane, hvor KulmanLab allerede er åben, åbner også tegningen dér. Hvis linket er slået fra, eller filen er slettet, får de en advarsel, *Den delte tegning kan ikke længere åbnes: linket er slået fra, eller filen er slettet*, og deres seneste tegning åbner som sædvanlig. Hvis deres forbindelse svigter, beder advarslen dem tjekke den og åbne linket igen.

## Stop deling

Slå **Deling via link** fra, eller slet filen fra dit Google Drev. Linket holder op med at åbne tegningen. Kopier, folk allerede har lavet, forbliver deres.

## Når deling mislykkes

| Besked | Hvad du skal gøre |
|---|---|
| Google tillod ikke et offentligt link til denne fil | Arbejds- og skolekonti blokerer ofte deling uden for organisationen. Brug en personlig konto, eller [eksportér](../export-manager/) filen og send den i stedet. |
| Adgang til Google Drev blev ikke tilladt | Du lukkede eller afviste Googles vindue. Slå kontakten til igen, og tillad adgang. |
| Googles login-vindue blev blokeret | Tillad pop op-vinduer for dette websted, og prøv igen. |

## Godt at vide

- Filen i Drev er sat til **alle med linket kan se**. Del kun linket med folk, der skal se tegningen.
- Deling kræver Google. I lande, hvor Google ikke kan nås, vises knappen Del og kommandoen `Del` ikke.

## Relaterede kommandoer

- [Export Manager](../export-manager/) — gem en DXF eller JSON på din computer eller i Google Drev
- [Import](../import/) — åbn en tegning fra din computer eller Google Drev
- [File Manager](../file-manager/) — tegninger gemt i din browser, inklusive delte kopier, du har åbnet
