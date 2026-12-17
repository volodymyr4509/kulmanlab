---
title: Leader — Zana Bayanin Multileader tare da Kibiya da Rubutu
description: "Umarnin Leader yana zana multileader mai kan kibiya, gwiwa da rubutu. Sabbin jagorori suna amfani da SalonJagora na yanzu kuma ana adana su a DXF."
keywords: [umarnin leader CAD, bayanin multileader, leader CAD, bayanin alamar kibiya, dogleg leader, shugabancin rubutu CAD, kulmanlab]
group: markup
order: 1
---

# Leader

Umarnin `LayinNuni` yana zana bayanin multileader a matakai huɗu: kibiya wanda ke taɓa fasali, layin leader wanda ke lanƙwasawa a dogleg, tabon rubutu, da alamar rubutu da aka rubuta. Ana rubuta alamar a cikin naʼurar gyaran rubutu.

## Yanayin multileader

```
  ◄── ƙarshen kibiya  (mataki na 2 — yana taɓa fasali)
      \
       \  layin leader
        \
         ●──── dogleg (mataki na 3) ──── tabon rubutu (mataki na 4)
                                    Rubutun alama  (mataki na 5)
```

- **Ƙarshen kibiya** — ƙarshen mai kaifi da aka sanya a fasalin da ake bayyanawa.
- **Dogleg** — gwiwar inda layin leader ke lanƙwasawa zuwa rubutu.
- **Tabon rubutu** — inda alamar take zaune. Rubutu yana daidaita hagu ko dama kai tsaye.

## Zana leader

1. Rubuta `LayinNuni` a tashar umarni ko danna maɓallin kayan aiki na **Leader**.
2. **Danna ƙarshen kibiya**, ko rubuta `X,Y` ka danna **Enter** don daidaitawa madaidaiciya.
3. **Danna dogleg** — lanƙwasar a leader. Kulle-kusurwa yana aiki (matakin da aka saita da **ANGL**, 45° a tsoho); rubuta tsawo ka danna **Enter** don sanya wuri madaidaici. Ko rubuta `X,Y` don shigar da daidaitawa cikakke.
4. **Danna matsayin rubutu** — inda alamar take kwaɓewa. Zaɓuɓɓuka iri ɗaya suna aiki: danna, kulle-kusurwa + tsawo, ko `X,Y`.
5. **Rubuta alamar** a cikin naʼurar gyaran rubutu, wadda ke buɗewa a matsayin rubutu. Danna **Escape** don tabbatar da ita ka rufe naʼurar.

## Shigar da daidaitawa (dukkan matakan tabo)

A kowane mataki na zaɓen tabo (ƙarshe, dogleg, matsayin rubutu) za ka iya rubuta daidaitawa madaidaiciya maimakon dannawa:

1. Rubuta ƙimar X (lambobi, `.`, ko `-`).
2. Danna `,` — tashar umarni tana nuna `[X], [Y{cursor}]` tana tabbatar da an kulle X.
3. Rubuta ƙimar Y.
4. Danna **Enter** don sanya tabon.

## Kulle-kusurwa (matakai 3 da 4)

Bayan kowace tabo da aka sanya, umarnin yana snap zuwa matakin bin kusurwa (45° a tsoho) idan mai nuni ya kai nisa da ya isa. Yayin an kulle:
- Preview yana snap zuwa axis.
- Rubuta tsawo ka danna **Enter** don sanya tabon na gaba a wannan nisan daidai.

Kulle-kusurwa da shigar da daidaitawa ba za su iya kasancewa tare ba — da zarar ka rubuta lamba ba tare da `,` a baya ba, umarnin yana fassara shi a matsayin nisa (kulle-kusurwa dole ne ta kasance a aiki). Don shigar da daidaitawa cikakke maimakon haka, fara da lambar X ka bi da wakafi.

## Gyara alamar rubutu

Ana rubuta alamar a cikin [naʼurar gyaran rubutu](../../interface/text-editor/) ɗin nan da [Text](../text/) ke amfani da ita, a **rich** mode: **Enter** yana sanya karyewar layi, **Escape** kuma yana tabbatar da alamar ya rufe naʼurar.

## Shugabancin rubutu kai tsaye

Daidaiton rubutu yana daidaita kansa da matsayin mai nuni dangane da dogleg:

| Matsayin mai nuni | Shugabancin rubutu |
|-----------------|---------------|
| Zuwa **dama** na dogleg | Hagu-zuwa-dama daga tabon rubutu |
| Zuwa **hagu** na dogleg | Dama-zuwa-hagu (an kwaɓe a gefen dama) |

Babu bukatar daidaitawa da hannu — motsa mai nuni zuwa gefen da kake son alamar ta kasance kuma tana daidaitawa daidai.

## Marfe na maɓallan madannai

**Matakan tabo (ƙarshe, dogleg, matsayin rubutu)**

| Maɓalli | Aiki |
|-----|--------|
| `0`–`9`, `.`, `-` | Fara rubuta daidaitawar X (sannan `,` don kulle X ka shigar da Y) |
| `,` | Tabbatar da X ka koma shigar da Y |
| `0`–`9`, `.`, `-` | Gina nisa yayin kulle-kusurwa |
| `Backspace` | Share tsohon harafi na ƙarshe da aka rubuta |
| `Enter` | Tabbatar da daidaitawa ko nisa da aka rubuta |

Yayin da naʼurar gyaran rubutu take buɗe, maɓallanta ne ke aiki — duba [Naʼurar Gyaran Rubutu](../../interface/text-editor/).

| Maɓalli | Aiki |
|-----|--------|
| `Escape` | Soke umarnin (matakan tabo), ko tabbatar da alamar (naʼurar gyaran rubutu) |

## Gyara leader da ke akwai

**Danna sau biyu** multileader da aka sanya don sake buɗe naʼurar gyaran rubutu a **rich** mode. A rich mode za ka iya amfani da bold, italic, layin ƙasa, layin gogewa, da abubuwan da aka canza na font ko tsayi ga kowane harafi, da sanya karyewar layi da `Enter`. Danna **Escape** don tabbatarwa ka rufe.

Duba [Naʼurar Gyaran Rubutu — rich mode](../../interface/text-editor/#yanayin-rich) don cikakken bayani.

## Ƙarawa da cirewa na hannaye

- Don ƙara ƙarin hannu na kibiya zuwa leader da ke akwai: [LeaderAdd](../leader-add/)
- Don cire hannu daga leader wanda yake da biyu ko fiye: [LeaderRemove](../leader-remove/)
- Don zaɓar tsoffin kan kibiya, sauka, maƙalawa da rubutu ga sabbin leader: [LeaderStyle](../leader-style/)

## Dacewar DXF

KulmanLab yana karantawa da rubuta abubuwan `MULTILEADER` da bayanan `MLEADERSTYLE` masu suna. Ana adana kawunan kibiyoyi, hannaye, jiometrin sauka, rubutu, maƙalawa, juyawa da firam inda DXF ke tallafa musu. Leader ba a haɗa shi da salo mai suna: leaders da aka fitar suna nuni ga `Standard`. Sarrafa tsoffin ƙimomin sabbin jagorori da [LeaderStyle](../leader-style/).
