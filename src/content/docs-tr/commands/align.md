---
title: Align Komutu — Nokta Çiftleriyle Taşı, Döndür ve Ölçekle
description: Align komutu, bir veya iki kaynak/hedef nokta çifti kullanarak seçili nesneleri yeniden konumlandırır — taşıma, döndürme ve isteğe bağlı tek biçimli ölçeklemeyi tek işlemde birleştirir. Birleştirilmiş bir Move + Rotate + Scale gibi çalışır.
keywords: [CAD align komutu, nesneleri hizala CAD, taşıma döndürme ölçekleme, nokta çifti hizalama, kulmanlab]
group: edit
order: 6
---

# Align

`Hizala` komutu, bir veya iki kaynak/hedef nokta çifti kullanarak seçili nesneleri yeniden konumlandırır. Tek çiftle tam olarak [Move](../move/) gibi davranır (yalnızca taşıma). İki çiftle, seçimi kaynaktan-kaynağa yönü hedeften-hedefe yönüyle eşleşecek şekilde de döndürür ve isteğe bağlı olarak kaynak segment uzunluğu hedef segment uzunluğuyla eşleşecek şekilde ölçekleyebilir — taşıma, döndürme ve ölçekleme tek bir işlemde.

## İki Başlatma Yöntemi

**Önce seç, sonra hizala** — nesneleri seçin, ardından etkinleştirin:

1. Tuvalde bir veya daha fazla nesne seçin.
2. Terminale `Hizala` yazın veya Edit panelinin açılır menüsünden **Align**'ı seçin.
3. **İlk kaynak noktayı (S1) tıklayın**, ardından **ilk hedef noktayı (D1) tıklayın**.
4. **İkinci kaynak noktayı (S2) tıklayın**, veya hemen yalnızca taşıma içeren bir hizalama uygulamak için **Enter** veya **Boşluk** tuşuna basın.
5. **İkinci hedef noktayı (D2) tıklayın**.
6. Ölçekleme istemini yanıtlayın: ölçeklemek için **E** tuşuna, orijinal boyutu korumak için **H** / **Enter** tuşuna basın.

**Etkinleştir, sonra seç** — seçim olmadan komutu başlatın:

1. `Hizala` yazın veya açılır menüden **Align**'ı seçin.
2. **Nesneleri seçin** — tek tek nesneleri değiştirmek için tıklayın veya kutu seçimi için sürükleyin.
3. Seçimi onaylamak için **Enter** veya **Boşluk** tuşuna basın.
4. Yukarıdaki gibi S1 → D1 → S2 → D2 → ölçekleme istemiyle devam edin.

> Terminal, belirsizlik olmaması için yalnızca yeterli sayıda harfe ihtiyaç duyar — `hi` yazıp **Enter** tuşuna basmak Hizala'yı doğrudan etkinleştirir, çünkü başka hiçbir komut adı bu iki harfle başlamaz.

## Bir Hizalamanın Anatomisi

```
  Kaynak noktalar (nesneler üzerinde):  Hedef noktalar:
  ● S1                                  ● D1
   \                                     \
    ● S2                                  ● D2

  Sonuç: seçim, S1'in D1'e gelmesi için taşınır, ardından S1→S2
  yönü D1→D2 yönüyle eşleşecek şekilde D1 etrafında döndürülür —
  ve ölçeklemeyi seçerseniz, |S1S2| |D1D2| olacak şekilde
  yeniden boyutlandırılır.
```

Her adımda imleci bir hayalet önizleme takip eder: D1 yerleştirilirken bir taşıma önizlemesi, ardından D2 konumlandırılırken kesikli bir döndürülmüş önizleme.

## Tek Nokta Hizalama (yalnızca taşıma)

D1 yerleştirildikten sonra, ikinci bir kaynak noktayı tıklamak yerine **Enter** veya **Boşluk** tuşuna basın. Seçim, S1→D1 vektörü kadar taşınır — döndürme veya ölçekleme olmadan — S1'i temel nokta ve D1'i hedef olarak kullanan bir [Move](../move/) ile aynıdır.

## İki Nokta Hizalama (taşıma + döndürme + isteğe bağlı ölçekleme)

S2 ve D2'nin ikisi de yerleştirildiğinde:

- **Döndürme açısı** — hedef yönü (`D1 → D2`) ile kaynak yönü (`S1 → S2`) arasındaki fark.
- **Ölçekleme istemi** — `Nesneler hizalama noktalarına göre ölçeklensin mi? [Evet/Hayır] <H>` görüntülenir, varsayılan olarak **Hayır**:
  - `S1–S2` mesafesinin `D1–D2` mesafesi olması için seçimi D1 etrafında tek biçimli olarak da ölçeklemek üzere **E** tuşuna basın.
  - Orijinal boyutu korumak için **H** veya **Enter** tuşuna basın — yalnızca taşıma ve döndürme uygulanır.

Ölçekleme isteminde bir tuşa basmak, hizalamayı hemen uygular — Evet veya Hayır seçtikten sonra ayrı bir onay adımı yoktur.

## Klavye Referansı

| Tuş | İşlem |
|-----|-------|
| `Enter` / `Boşluk` | Seçimi onaylar ve S1 aşamasına geçer |
| `Enter` / `Boşluk` (S2 adımında) | Döndürmeyi atlar — S1 ve D1 kullanarak yalnızca taşıma içeren bir hizalama uygular |
| `0`–`9`, `.`, `-`, `,` | Dört nokta adımının herhangi birinde X,Y koordinatı yazın |
| `E` | Hizalamayı ölçeklemeyle uygular |
| `H` / `Enter` (ölçekleme isteminde) | Hizalamayı ölçeklemeden uygular |
| `Escape` | Komutu iptal eder |

## Komut Sırasında Nesne Seçimi

Komut seçim aşamasında başladığında:

| Yöntem | Davranış |
|--------|----------|
| **Tıklama** | İmlecin altındaki nesneyi seçim durumunu değiştirir |
| **Sağa sürükleme** (katı) | Tamamen çerçeve içindeki nesneleri ekler |
| **Sola sürükleme** (çapraz) | Çerçeve sınırını kesen nesneleri ekler |
| **Enter** / **Boşluk** | Seçimi onaylar ve S1 aşamasına geçer |

## Hizaladıktan Sonra

Hizalanan nesneler yeni konumlarında seçili kalır ve komut otomatik olarak sona erer — **Align**'ı tekrar çalıştırın veya yeniden seçmeden [Move](../move/), [Rotate](../rotate/) ya da [Scale](../scale/)'e geçin.

## Align - Move Karşılaştırması

| | Align | Move |
|---|-------|------|
| Nokta çiftleri | 1 (yalnızca taşıma) veya 2 (taşıma + döndürme + ölçekleme) | 1 (yalnızca taşıma) |
| Döndürme | Evet, ikinci bir nokta çiftiyle | Hayır |
| Ölçekleme | İkinci bir nokta çiftiyle isteğe bağlı | Hayır |
| En iyi | Referans noktaları kullanarak bir şekli diğerine oturtma | Basit yeniden konumlandırma |

## Desteklenen Nesneler

Align, Move, Rotate ve Scale tarafından desteklenen tüm nesne türleriyle çalışır — bu komutların kullandığı aynı `translate`, `rotate` ve `scale` işlemleri sırayla uygulanır, bu nedenle hiçbiri hariç tutulmaz.
