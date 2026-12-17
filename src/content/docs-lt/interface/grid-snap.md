---
title: "Grid & Snap — brėžinių lygiavimas su tinkleliu"
description: KulmanLab CAD Grid ir Snap jungikliai uždeda drobei atskaitos tinklelį ir užrakina žymeklio judėjimą prie tinklelio taškų. Tinklelio žingsnis automatiškai prisitaiko prie dabartinio mastelio, todėl visada rodo apvalias modelio reikšmes.
keywords: [CAD tinklelis, prisitraukimas prie tinklelio, tinklelio žingsnis, braižymo priemonės, kulmanlab, tinklelio taškai, ortogonalus prisitraukimas]
group: interface
order: 1
---

# Grid & Snap

Du perjungiami mygtukai valdymo juostoje leidžia uždėti atskaitos tinklelį ir braižant užrakinti žymeklį prie jo sankirtų.

| Mygtukas | Ką daro |
|----------|---------|
| **Grid** (*Rodyti tinklelį*) | Rodo drobėje linijų tinklelį |
| **Snap** (*Pritraukti prie tinklelio*) | Užrakina žymeklį prie artimiausio tinklelio taško, kai netaikomas joks geometrijos pritraukimas, ir rodo tuos taškus |

Abu jungikliai nepriklausomi: galite rodyti tinklelį be pritraukimo arba pritraukti, kai Grid išjungtas. Kol Snap įjungtas, jo taškai rodomi bet kuriuo atveju.

## Tinklelio ir prisitraukimo įjungimas

Spustelėkite mygtuką **Rodyti tinklelį** arba **Pritraukti prie tinklelio** valdymo juostoje (mygtukai yra ženklai; užveskite žymeklį, kad pamatytumėte pavadinimą). Aktyvi būsena paryškinama. Nustatymai išlieka tarp sesijų. **Grid** iš pradžių įjungtas, o **Snap** išjungtas. Abu rasite ir lango [Braižymo nustatymai](../../commands/object-snap-settings/) grupėje **Tinklelis**, o ten aprašyti ir objektų pritraukimai, įskaitant jungiklį **Objektų pritraukimas**, **F3**.

Kai įjungtas **Snap**, tinklelis automatiškai perjungia savo rodymą iš linijų į **taškus** — taškai žymi tikslias vietas, prie kurių prisitrauks žymeklis.

## Prisitaikantis tinklelio žingsnis

Tinklelio žingsnis automatiškai keičiasi artinant, kad tinklelio linijos ekrane visada būtų patogiu atstumu (~40 px). Žingsnis visada „gražus" skaičius — 1, 2 ar 5 kartotinis bet kokiu dešimties laipsniu:

| Pavyzdinis mastelis / modelio mastelis | Tinklelio žingsnis |
|----------------------------------------|--------------------|
| Nutolinta (didelė sritis) | 100, 500, 1000 … |
| Vidutinis mastelis | 10, 20, 50 … |
| Priartinta (smulkios detalės) | 1, 2, 5 … |
| Labai arti | 0,1, 0,2, 0,5 … |

Tai reiškia, kad kiekvienas prisitraukimo taškas nusileidžia ant apvalios koordinatės modelio erdvėje — nesikaupia slankiojo kablelio paklaidos.

## Prisitraukimo pirmenybė

**Pritraukimas prie brėžinio visada turi pirmenybę prieš tinklelį.** Žymeklis prisitraukia prie tinklelio taško tik tada, kai nėra šalia jokio geometrijos prisitraukimo kandidato (galo, vidurio taško, centro, sankirtos ar jūsų įjungto objekto pritraukimo, pavyzdžiui, liestinės ar statmens). Pritraukimas prie tinklelio žymimas akcento spalvos pliusu, o prie brėžinio — žaliu.

Tai reiškia, kad galite braižyti su įjungtu prisitraukimu prie tinklelio ir vis tiek tiksliai prisitraukti prie esamos geometrijos, kai žymeklis praeina pakankamai arti. Tinklelis yra atsarginė galimybė, o ne pakeitimas.

## Maketo režimas

- **Modelio erdvė** — taškai ar linijos užpildo visą matomą drobės sritį.
- **Maketo (popieriaus) erdvė** — kai Snap įjungtas, taškai uždengia popieriaus stačiakampį, o jų žingsnis ir pritraukimas skaičiuojami popieriaus vienetais. Kai įjungtas tik Grid, pats popierius tinklelio neturi.
- **Vaizdo langai** — kai Grid įjungtas, o Snap išjungtas, kiekvienas vaizdo langas rodo tinklelio linijas modelio koordinatėmis vaizdo lango masteliu.

## Tipinė darbo eiga

1. Prieš pradėdami brėžinį, kuriam reikia reguliarių tarpų, įjunkite **Grid** ir **Snap**.
2. Priartinkite iki lygio, kur tinklelio žingsnis atitinka norimą žingsnį (pvz., priartinkite, kol taškai bus 10 vienetų vienas nuo kito).
3. Braižykite — žymeklis prisitraukia prie tinklelio taškų automatiškai. Esama geometrija vis tiek prisitraukia įprastai, kai esate arti jos.
4. **Snap** išjunkite, kai reikia laisvo žymeklio judėjimo arba norite prisitraukti tik prie geometrijos.
