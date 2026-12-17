---
title: LayerMakeCurrent Komutu — Geçerli Katmanı Nesneye Göre Ayarla
description: LayerMakeCurrent komutu, geçerli çizim katmanını tıklanan nesnenin katmanına ayarlar.
keywords: [CAD layer make current komutu, geçerli katmanı ayarla CAD, katman değiştir CAD, kulmanlab]
group: layer
order: 2
---

# LayerMakeCurrent

`KatmanıGeçerliYap` komutu, **geçerli çizim katmanını** tıklanan nesnenin ait olduğu katmana ayarlar. Yeni nesneler bundan sonra otomatik olarak o katmanda çizilir.

## Kullanım

1. Terminale `KatmanıGeçerliYap` yazın veya Katman panelindeki **Katmanı geçerli yap** düğmesine (onaylı katman yığını simgesi) tıklayın.
2. Tuvalde **herhangi bir nesneye tıklayın**.
3. Geçerli katman o nesnenin katmanına güncellenir. Komut hemen sona erer.

Zaten seçili nesneleriniz varsa ve hepsi tek bir katmandaysa, komutu çalıştırmak o katmanı tıklama gerekmeden hemen geçerli yapar.

## Davranış ayrıntıları

- Boş tuvale tıklarsanız (hiçbir nesneye denk gelmezse) terminal `Nesne bulunamadı` gösterir ve yeniden deneyebilmeniz için komut etkin kalır.
- Yalnızca geçerli katman ayarı değişir — hiçbir nesne değiştirilmez.
- Güncellenen katman araç çubuğundaki katman seçiciye yansır.
