---
title: "NesneleriYalıt Komutu — Yalnızca Seçtiğiniz Nesneleri Gösterin"
description: "NesneleriYalıt komutu, çizim yaptığınız uzayda seçtiğiniz nesneler dışındaki her şeyi yalnızca bu oturum için gizler — hiçbir şey silinmez, değiştirilmez veya kaydedilmez."
keywords: ["CAD nesne yalıtma", "diğer her şeyi gizle", "nesnelere odaklan", "kulmanlab"]
group: layer
order: 6
---

# NesneleriYalıt

`NesneleriYalıt` komutu, çizim yaptığınız uzayda **seçtiğiniz nesneler dışındaki** her şeyi gizler; böylece kalabalık bir çizimin tek bir bölümünde çalışabilirsiniz. Hiçbir şey silinmez veya değiştirilmez. Her şeyi geri getirmek için [YalıtımıBitir](../unisolate/) kullanın.

## Kullanım

1. `NesneleriYalıt` yazın veya çubuktaki yalıtım işaretinin (bir kare, bir daire ve bir üçgen) altındaki listeden **Nesneleri yalıt** seçeneğini seçin.
2. Görünür kalacak nesnelere tıklayın veya bir kutunun iki köşesine tıklayın. Listeden çıkarmak için seçili nesneye tekrar tıklayın.
3. **Enter** veya **Boşluk** tuşuna basın. Diğer her şey kaybolur.

Başlarken nesneler zaten seçiliyse komut hemen onlar üzerinde çalışır. Hiçbir şey seçilmediyse Enter, seçili nesne olmadığını bildirir.

## Gizli ne demek

Gizli nesneler çizilmez, tıklanmaz, seçilmez, yakalanmaz, yazdırılmaz ve tarama sınırı olarak kullanılmaz. [Sığdır](../fit/) ve yazdırma penceresinin tümünü sığdır alanı da onları dışarıda bırakır; böylece yalıtılan bölüm görünümü ve sayfayı doldurur.

## Yalnızca oturum boyunca

Gizleme asla kaydedilmez. Başka bir çizim açmak veya bunu yeniden açmak her şeyi gösterir ve [dışa aktarma](../export-manager/) tüm nesneleri içerir. Bir şey gizliyken çubuktaki yalıtım işareti vurgu renginde yanar.

## Notlar

- Çizim yaptığınız uzayda çalışır: Model veya geçerli yerleşim.
- Bunun yerine seçtiğiniz nesneleri gizlemek için [NesneleriGizle](../hide/) sayfasına bakın. Nesneler yerine katmanlarla çalışmak için [KatmanıYalıt](../layer-isolate/) sayfasına bakın.

---

*İlgili: [NesneleriGizle](../hide/), [YalıtımıBitir](../unisolate/), [KatmanıYalıt](../layer-isolate/)*
