---
title: Distance Tracking — tikslaus ilgio įvedimas nuo prisegto taško
description: "Įjungus objektų pritraukimo sekimą, paskutinis prisegtas taškas gali veikti kaip inkaras, nuo kurio matuoja kampo sekimas, todėl galite įvesti tikslų ilgį ir padėti tašką tiksliu atstumu bei kampu nuo esamo taško — įskaitant pirmąjį figūros tašką."
keywords: [atstumo sekimas CAD, tikslaus atstumo įvedimas CAD, objektų pritraukimo sekimas, atstumo sekimas nuo smeigtukų, polinis sekimas CAD, tikslaus ilgio įvedimas, tiesioginis atstumo įvedimas, kulmanlab]
group: interface
order: 3
---

# Distance Tracking

**Distance Tracking** leidžia padėti tašką įvedant tikslų ilgį vietoj spustelėjimo. Atskiro mygtuko jis neturi: tai [Objektų pritraukimo sekimo](../vector-pins/) dalis, o šis **pagal numatytuosius nustatymus įjungtas** ir nustatymas išlieka tarp sesijų.

Jis prideda siaurą, bet naudingą galimybę: **paskutinis prisegtas taškas** veikia kaip inkaras, nuo kurio matuoja kampo sekimas. Be jo komanda gali matuoti tik nuo taško, kurį jau pati surinko — o tai reiškia, kad *pirmasis* figūros taškas neturi nuo ko matuoti apskritai.

## Du jungikliai veikia kartu

| Jungiklis | Vaidmuo |
|---|---|
| **Objektų pritraukimo sekimas** (`OTRACK`) | Pateikia atskaitos tašką. Palaikykite žymeklį ant pritraukimo taško 500 ms, kad jį prisegtumėte — žr. [Objektų pritraukimo sekimas](../vector-pins/). |
| **ANGL** | Pateikia kampą. Ilgį galite įvesti, kai žymeklis užrakintas kampu, todėl ANGL nustatykite į žingsnį (10°, 20°, 30°, 45°, 90° ar pasirinktinį), o ne Off. |

Kai ANGL nustatytas **Off**, nėra kampo žingsnio, prie kurio užsirakinti, taigi ir užrakintos krypties, išilgai kurios matuoti ilgį nuo smeigtuko.

## Taško padėjimas tiksliu atstumu

1. Įjunkite **Objektų pritraukimo sekimą** ir nustatykite **ANGL** į kampo žingsnį.
2. Paleiskite komandą, kuri prašo taško — [Line](../../commands/line/), [Circle](../../commands/circle/), [Rectangle](../../commands/rectangle/) ir taip toliau.
3. **Prisekite atskaitos tašką**: palaikykite žymeklį ant esamo pritraukimo taško, kol ant jo atsiras žalias pliusas.
4. Patraukite žymeklį nuo smeigtuko maždaug norimu kampu. Kai jis priartėja prie vieno iš ANGL žingsnių, kryptis **užsirakina** — nuo smeigtuko pasirodo sekimo indikatorius.
5. **Įveskite ilgį** ir paspauskite **Enter** arba **Space**. Taškas padedamas tiksliai tokiu atstumu nuo smeigtuko užrakintu kampu.

Terminalo raginimas praneša, kada galite rinkti. Užrakinus jis skamba:

```
Nurodykite pradžios tašką arba įveskite ilgį:
```

o jūsų įvesta reikšmė atsiranda po jo.

## Kodėl pirmasis taškas svarbus

Tai atvejis, kuris kitaip būtų neįmanomas. Įsivaizduokite, kad norite pradėti liniją tiksliai 250 vienetų į dešinę nuo esamo kampo:

1. Paleiskite [Line](../../commands/line/).
2. Prisekite esamą kampą.
3. Judėkite į dešinę, kol kryptis užsirakins ties 0°.
4. Įveskite `250`, paspauskite **Enter**.

Linija dabar prasideda taške 250 vienetų nuo kampo, be konstrukcinės geometrijos ir be aritmetikos. Be smeigtuko Line komanda dar nebūtų surinkusi jokių taškų, todėl nebūtų nuo ko *matuoti* įvesto ilgio — galėtumėte tik apytiksliai spustelėti arba nubrėžti konstrukcinę liniją ir vėliau ją ištrinti.

**Antram ir tolesniems** taškams komanda jau turi savo inkarą (ankstesnį tašką) ir jis naudojamas pirmiausia. Smeigtukas svarstomas kaip alternatyva tik kai jūsų paties inkaras neužrakintas, todėl kažko prisegimas neperima užrakto, kurį jau turite.

## Rinkimas užšaldo užraktą

Kai pradedate rinkti skaitmenis, inkaras nustoja keistis. Taškas, buvęs užrakintas, kai įvedėte pirmą skaitmenį, lieka inkaru, kol patvirtinsite ar išvalysite lauką — pelės judinimas įvedimo viduryje tyliai nepakeis matavimo į kitą smeigtuką ar pačios komandos tašką.

## Klavišų nuoroda

| Klavišas | Veiksmas |
|---|---|
| `0`–`9`, `.` | Prideda prie ilgio |
| `-` | Neigiamas ilgis — apverčia kryptį išilgai užrakinto kampo (tik pirmas simbolis) |
| `Backspace` | Ištrina paskutinį simbolį |
| `Enter` / `Space` | Padeda tašką įvestu ilgiu |
| `Escape` | Atšaukia komandą; užraktas ir įvesta reikšmė išvalomi |

Ilgio įvedimas nebūtinas. Su užrakinta kryptimi vis tiek galite spustelėti, ir taškas projektuojamas į užrakintą kampą.

## Kur veikia

Atstumo sekimas prieinamas daugumoje komandų, kurios prašo nurodyti taškus, tarp jų:

[Line](../../commands/line/), [Polyline](../../commands/polyline/), [Arc](../../commands/arc/), [Circle](../../commands/circle/), [Ellipse](../../commands/ellipse/), [Rectangle](../../commands/rectangle/), [Spline Cv](../../commands/spline-cv/), [Spline Fit](../../commands/spline-fit/), [Leader](../../commands/leader/), [Area](../../commands/area/), [Move](../../commands/move/), [Copy](../../commands/copy/) ir [ViewportCopy](../../commands/viewport-copy/).

## Taip pat žr.

- [Objektų pritraukimo sekimas](../vector-pins/) — taškų prisegimas ir sekimas jų atskaitos linijomis
- [Grid & Snap](../grid-snap/) — kitos tikslumo priemonės valdymo juostoje
- [Distance](../../commands/distance/) — esamo atstumo matavimas, o ne naujo įvedimas
