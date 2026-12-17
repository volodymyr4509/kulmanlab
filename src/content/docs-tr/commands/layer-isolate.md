---
title: LayerIsolate — Seçilenler Dışındaki Tüm Katmanları Dondurun
description: KatmanıYalıt komutu, seçili nesnelerin kullandıkları dışındaki tüm katmanları dondurur; hiçbir şey silmeden belirli geometriye odaklanmanızı sağlar.
keywords: [CAD layer isolate komutu, katmanları dondur CAD, katman yalıtma kulmanlab, CAD katman yönetimi]
group: layer
order: 4
---

# LayerIsolate

`KatmanıYalıt` komutu, seçili nesnelere ait olanlar **dışındaki** tüm katmanları dondurur. Hiçbir şeyi kalıcı olarak gizlemeden veya silmeden belirli geometriye hızla odaklanmak için kullanın — işiniz bitince [TümKatmanlarıÇöz](../layer-unfreeze-all/) ile çözün.

## İki başlatma yolu

**Önce seç, sonra yalıt** — önce nesneleri seçin, sonra etkinleştirin:

1. Tuvalde bir veya daha fazla nesne seçin.
2. Terminale `KatmanıYalıt` yazın veya araç çubuğundaki **Layer Isolate** düğmesine tıklayın.
3. Seçili nesnelerin katmanları görünür kalır; diğerlerinin tümü hemen dondurulur.

**Etkinleştir, sonra seç**:

1. `KatmanıYalıt` yazın veya araç çubuğu düğmesine tıklayın.
2. **Nesneleri seçin** — nesnelere tek tek tıklayın veya alana göre seçmek için bir kutunun iki köşesine tıklayın.
3. Onaylamak için **Enter** veya **Boşluk** tuşuna basın — yalıtım uygulanır.

## Klavye başvurusu

| Tuş | İşlem |
|-----|--------|
| `Enter` / `Boşluk` | Seçimi onaylar ve yalıtımı uygular |
| `Escape` | İptal eder ve seçimi temizler |

## Davranış ayrıntıları

- Seçimde temsil **edilmeyen** tüm katmanlar dondurulur.
- Temsil **edilen** katmanlar, önceden dondurulmuş olsalar bile çözülür.
- Yalıtım uygulandıktan sonra seçim temizlenir.
- Komut uygulamadan sonra kendiliğinden biter.

## Yalıtımı geri alma

Tüm katmanları tek adımda görünür yapmak için [TümKatmanlarıÇöz](../layer-unfreeze-all/) komutunu çalıştırın.
