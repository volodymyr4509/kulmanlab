---
title: LayerMatch Komutu — Nesneleri Başka Bir Nesnenin Katmanına Taşı
description: LayerMatch komutu, bir veya daha fazla hedef nesnenin katmanını tıkladığınız kaynak nesnenin katmanıyla eşleştirir.
keywords: [CAD layer match komutu, katman eşleştir CAD, nesne katmanını yeniden ata, kulmanlab katman yönetimi]
group: layer
order: 3
---

# LayerMatch

`KatmanıEşleştir` komutu, seçili nesnelerin katmanını tıkladığınız kaynak nesnenin katmanıyla eşleştirir. [Layer Manager](../layer-manager/)'ı açmadan bir grup nesneyi doğru katmana taşımanın en hızlı yoludur.

## İş akışı

**Önce seç, sonra eşleştir**:

1. Katmanını değiştirmek istediğiniz nesneleri seçin.
2. `KatmanıEşleştir` yazın veya araç çubuğundaki **Katmanı eşleştir** düğmesine (boya simgesi) tıklayın.
3. **Kaynak nesneye tıklayın** — katmanını kopyalamak istediğiniz nesne.
4. Tüm seçili nesneler hemen kaynak nesnenin katmanına taşınır.

**Etkinleştir, sonra seç**:

1. Hiçbir şey seçili değilken `KatmanıEşleştir` yazın veya araç çubuğu düğmesine tıklayın.
2. **Hedef nesneleri seçin** — tek tek eklemek/çıkarmak için tıklayın veya alana göre seçmek için bir kutunun iki köşesine tıklayın.
3. Seçimi onaylamak için **Enter** veya **Boşluk** tuşuna basın.
4. **Kaynak nesneye tıklayın** — katmanı tüm hedeflere uygulanır.

## Klavye Referansı

| Tuş | İşlem |
|-----|-------|
| `Enter` / `Boşluk` | Hedef seçimini onaylar ve kaynak seçme aşamasına geçer |
| `Escape` | Komutu iptal eder |

## Davranış Ayrıntıları

- Yalnızca `layer` özelliği değişir — renk, çizgi türü, çizgi kalınlığı ve geometri olduğu gibi kalır.
- Kaynak nesnenin kendisi değiştirilmez.
- Komut, kaynağa tıklandıktan sonra sona erer.
- Kaynak seçme aşamasında tuvalin boş bir yerine tıklamak hiçbir şey yapmaz.
