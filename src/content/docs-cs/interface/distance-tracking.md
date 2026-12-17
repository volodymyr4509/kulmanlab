---
title: Distance Tracking — zadání přesné délky od připnutého bodu
description: Se zapnutým sledováním uchopení objektů může naposledy připnutý bod sloužit jako kotva, od které sledování úhlu měří, takže můžete napsat přesnou délku a umístit bod v přesné vzdálenosti a úhlu od existujícího bodu — včetně prvního bodu tvaru.
keywords: [sledování vzdálenosti CAD, zadání přesné vzdálenosti CAD, sledování uchopení objektů, sledování vzdálenosti od připnutých bodů, polární sledování CAD, zadání přesné délky, přímé zadání vzdálenosti, kulmanlab]
group: interface
order: 3
---

# Distance Tracking

**Distance Tracking** umožňuje umístit bod napsáním přesné délky místo kliknutí. Nemá vlastní tlačítko: je součástí funkce [Sledování uchopení objektů](../vector-pins/), která je **ve výchozím stavu zapnutá** a nastavení se zachovává mezi relacemi.

Přidává úzkou, ale užitečnou věc: **naposledy připnutý bod** slouží jako kotva, od které sledování úhlu měří. Bez něj může příkaz měřit pouze od bodu, který již sám shromáždil — což znamená, že *první* bod tvaru nemá vůbec od čeho měřit.

## Dva přepínače spolupracují

| Přepínač | Role |
|----------|------|
| **Sledování uchopení objektů** (`OTRACK`) | Dodává referenční bod. Najetím na bod přichycení na 500 ms ho připnete — viz [Sledování uchopení objektů](../vector-pins/). |
| **ANGL** | Dodává úhel. Délku můžete psát, jakmile je kurzor zamčený na úhlu, proto nastavte ANGL na krok (10°, 20°, 30°, 45°, 90° nebo vlastní) místo Off. |

S ANGL na **Off** není žádný úhlový krok, na který se zamknout, a tedy ani zamčený směr, podél kterého by se délka od připnutého bodu měřila.

## Umístění bodu v přesné vzdálenosti

1. Zapněte **Sledování uchopení objektů** a nastavte **ANGL** na úhlový krok.
2. Spusťte příkaz, který žádá bod — [Line](../../commands/line/), [Circle](../../commands/circle/), [Rectangle](../../commands/rectangle/) a podobně.
3. **Připněte referenční bod**: najeďte na existující bod přichycení, dokud se na něm neobjeví zelený křížek.
4. Odsuňte kurzor od připnutého bodu zhruba pod požadovaným úhlem. Když se přiblíží k jednomu z kroků ANGL, směr se **zamkne** — od připnutého bodu se objeví indikátor sledování.
5. **Napište délku** a stiskněte **Enter** nebo **Space**. Bod se umístí přesně v této vzdálenosti od připnutého bodu podél zamčeného úhlu.

Výzva v terminálu vám řekne, kdy můžete psát. Při zamčeném směru zní:

```
Určete počáteční bod nebo zadejte délku:
```

a napsaná hodnota se objeví za ní.

## Proč na prvním bodu záleží

To je případ, který by jinak nebyl možný. Představte si, že má úsečka začít přesně 250 jednotek vpravo od existujícího rohu:

1. Spusťte [Line](../../commands/line/).
2. Připněte existující roh.
3. Posouvejte doprava, dokud se směr nezamkne na 0°.
4. Napište `250` a stiskněte **Enter**.

Úsečka teď začíná v bodě 250 jednotek od rohu, bez pomocné geometrie a bez počítání. Bez připnutí příkaz Line ještě neshromáždil žádný bod, takže není *od čeho* napsanou délku měřit — mohli byste jen kliknout přibližně, nebo nakreslit pomocnou čáru a pak ji smazat.

Pro **druhý a další** body má příkaz vlastní kotvu (předchozí bod) a ta se použije jako první. Připnutý bod se bere v úvahu jako alternativa jen tehdy, když vaše vlastní kotva zamčená není, takže připnutí vám nesebere zámek, který už máte.

## Psaní zmrazí zámek

Jakmile začnete psát číslice, kotva se přestane měnit. Bod zamčený ve chvíli, kdy dopadla první číslice, zůstává kotvou, dokud hodnotu nepotvrdíte nebo pole nevymažete — pohyb myši během zadávání měření potichu nepřepne na jiný připnutý bod ani na vlastní bod příkazu.

## Přehled kláves

| Klávesa | Akce |
|---------|------|
| `0`–`9`, `.` | Přidat k délce |
| `-` | Záporná délka — obrátí směr podél zamčeného úhlu (jen jako první znak) |
| `Backspace` | Smazat poslední znak |
| `Enter` / `Space` | Umístit bod v napsané vzdálenosti |
| `Escape` | Zrušit příkaz; zámek i napsaná hodnota se vymažou |

Psát délku je volitelné. Se zamčeným směrem můžete i kliknout a bod se promítne na zamčený úhel.

## Kde to funguje

Distance Tracking je dostupný ve většině příkazů, které žádají výběr bodů, mimo jiné:

[Line](../../commands/line/), [Polyline](../../commands/polyline/), [Arc](../../commands/arc/), [Circle](../../commands/circle/), [Ellipse](../../commands/ellipse/), [Rectangle](../../commands/rectangle/), [Spline Cv](../../commands/spline-cv/), [Spline Fit](../../commands/spline-fit/), [Leader](../../commands/leader/), [Area](../../commands/area/), [Move](../../commands/move/), [Copy](../../commands/copy/) a [ViewportCopy](../../commands/viewport-copy/).

## Viz také

- [Sledování uchopení objektů](../vector-pins/) — připínání bodů a sledování podél jejich vztažných čar
- [Mřížka a přichytávání](../grid-snap/) — další pomůcky pro přesnost v ovládací liště
- [Distance](../../commands/distance/) — měření existující vzdálenosti místo psaní nové
