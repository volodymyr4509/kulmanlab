---
title: "Stretch-komento — siirrä osaa kuviosta ja pidä muu paikallaan"
description: "Stretch-komento siirtää valittujen objektien ne pisteet, jotka ovat valintaikkunan sisällä, ja jättää muut paikoilleen, joten jana, murtoviiva, suorakulmio, kaari, spline tai viivoitus muuttaa muotoaan."
keywords: ["CAD venytyskomento", "venytä objekteja CAD", "risteysikkuna venytys", "venytä murtoviivan kärkiä", "levennä suorakulmiota CAD", "kulmanlab"]
group: edit
order: 7
---

# Stretch

Komento `Venytä` siirtää valittujen objektien ne pisteet, jotka ovat **sen ikkunan sisällä, jolla valitsit ne**, ja jättää muut paikoilleen. Sen avulla voit pidentää osaa, leventää suorakulmiota tai siirtää piirroksen yhtä päätä piirtämättä sitä uudelleen.

## Objektien venyttäminen

1. Kirjoita `Venytä` (tai pelkkä `s`) terminaaliin tai valitse **Stretch** Edit-paneelin pudotusvalikosta.
2. **Valitse vasemmalle vedetyllä ikkunalla** (risteysvalinta) siirrettävien pisteiden ympäriltä. Voit lisätä useampia ikkunoita; vahvista painamalla **Enter** tai **Space**.
3. **Napsauta perustepistettä** tai kirjoita `X,Y` ja paina **Enter**.
4. **Napsauta kohdetta**. Ikkunoiden sisällä olevat pisteet siirtyvät perustepisteen ja kohteen välisen matkan, ja esikatselu näyttää tuloksen ennen napsautusta.

Kokonaan ikkunan sisällä oleva objekti siirtyy kokonaisena, kuten [Move](../move/)-komennolla. Samoin siirtyy napsauttamalla valittu objekti. Muodon muuttamiseksi ikkunan on otettava osa pisteistä ja jätettävä muut ulkopuolelle.

## Valinta ensin

Jos valitset objektit ikkunalla tai lassolla ja ajat sitten `Venytä`-komennon, se käyttää näitä alueita ja siirtyy suoraan perustepisteeseen. Jos valinnassa on jotain, mitä mikään ikkuna tai napsautus ei selitä — Select All -toiminnon tai muokkauksen jälkeen — valinta tyhjennetään ja sinua pyydetään valitsemaan uudelleen.

## Mitä siirtyy

| Objekti | Mitä Stretch tekee |
|--------|-------------------|
| [Line](../line/) | Siirtää kunkin sisällä olevan pään |
| [Polyline](../polyline/) ja [Rectangle](../rectangle/) | Siirtää sisällä olevat kärjet; kaarisegmentit säilyttävät pullistumansa, joten siirretyn ja siirtämättömän kärjen välinen segmentti muuttaa muotoaan |
| [Arc](../arc/) ja elliptiset kaaret | Kun yksi pää on sisällä, siirtää sen pään ja säilyttää kulman, jonka läpi kaari kääntyy; kun molemmat ovat sisällä, siirtää koko kaaren. Elliptinen kaari säilyttää myös akseliensa suunnan ja suhteen |
| Splinet | Siirtää sisällä olevat sovituspisteet tai ohjauspisteet, jos splinellä ei ole sovituspisteitä |
| Yhtenäiset täytöt | Siirtää sisällä olevat kulmat |
| [Hatch](../hatch/) | Siirtää sisällä olevat rajan kulmat tai seuraa sen kanssa venytettyjä muotoja — katso alla |
| [Circle](../circle/) ja kokonainen [Ellipse](../ellipse/) | Siirtyvät kokonaisina, kun keskipiste on sisällä |
| [Text](../text/), [Point](../point/) ja lohkoviittaukset | Siirtyvät kokonaisina, kun lisäyspiste on sisällä |
| [Lineaariset](../dim-linear/) ja [kohdistetut](../dim-aligned/) mitat | Siirtävät sisällä olevat mitatut pisteet ja näyttävät uuden arvon. Mittaviiva siirtyy, kun jompikumpi sen pää on sisällä. Ikkunan ulkopuolelle jäänyt teksti säilyttää paikkansa viivan keskikohtaan nähden |
| [Sädemitat](../dim-radius/), [halkaisijamitat](../dim-diameter/) ja [kulmamitat](../dim-angular/) | Siirtävät sisällä olevat määrittelypisteensä ja tekstin ja mittaavat uudelleen |
| [Leaders](../leader/) | Siirtää sisällä olevat nuolenkärjet. Teksti ja sen jalusta siirtyvät yhdessä, kun jompikumpi on sisällä |

## Viivoituksen venyttäminen muotojensa kanssa

Valitse viivoitus yhdessä sen rajan muodostavien objektien kanssa, niin sen reunat seuraavat niitä:

- Venytetyllä objektilla oleva reuna seuraa tuota objektia. Kaksi tällaista reunaa kohtaavat siinä, missä niiden objektit nyt leikkaavat.
- Reunaa, jonka objekti pysyi paikallaan, ei taivuteta: kulma liikkuu sitä pitkin, joten ympyrällä oleva sivu pysyy ympyrällä.
- Reuna, joka ei ole millään venytetyllä objektilla, siirtyy omien kulmiensa mukaan.

Kuvio siirtyy vain, kun koko raja on ikkunoiden sisällä.

Jäädytetyillä tai lukituilla tasoilla olevia objekteja ei voi valita, joten ne eivät muutu.

## Suunta ja etäisyys

Kohdevaiheessa suunta lukittuu **ANGL**-asetuksella valittuun kulmaseurannan askeleeseen, kuten [Move](../move/)-komennossa. Kun se on lukittu, kirjoita etäisyys ja paina **Enter** venyttääksesi tarkalleen sen verran.

## Näppäinreferenssi

| Näppäin | Toiminto |
|-----|--------|
| `Enter` / `Space` | Vahvista valinta |
| `0`–`9`, `.`, `-` | Kirjoita X-koordinaatti tai etäisyys, kun suunta on lukittu |
| `,` | Lukitse X ja siirry Y:n syöttöön |
| `Backspace` | Poista viimeksi kirjoitettu merkki |
| `Enter` | Vahvista kirjoitettu koordinaatti tai etäisyys |
| `Escape` | Peruuta |

Objektit pysyvät valittuina venytyksen jälkeen. [Undo](../undo/) kumoaa koko venytyksen.

---

*Aiheeseen liittyvää: [Move](../move/) kokonaisten objektien siirtämiseen, [Scale](../scale/) koon muuttamiseen ja [Extend](../extend/) janan pidentämiseen rajaan asti.*
