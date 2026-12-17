---
title: Çizgi Kalınlığı Seçici — Kontur Genişliğini Kontrol Et
description: KulmanLab CAD araç çubuğundaki çizgi kalınlığı seçici, yeni çizilen tüm nesnelere uygulanan kontur genişliğini ayarlar. 0,00 mm ile 2,11 mm arasındaki standart DXF çizgi kalınlığı değerlerinin yanı sıra Katmana Göre ve Varsayılan modları destekler.
keywords: [CAD çizgi kalınlığı, kontur genişliği, çizgi genişliği, DXF çizgi kalınlığı, Katmana Göre çizgi kalınlığı, kulmanlab]
group: interface
order: 5
---

# Çizgi Kalınlığı

Araç çubuğundaki **çizgi kalınlığı** çipi, çizdiğiniz her yeni nesneye atanan kontur genişliğini kontrol eder. Seçici açılır menüsünü açmak için tıklayın.

## Seçenekler

| Değer | Anlam |
|-------|---------|
| **Katmandan** | Nesne, katmanında tanımlanan çizgi kalınlığını devralır. Gösterilen gerçek genişlik, katman ayarına bağlıdır. |
| **Varsayılan** | Uygulamanın varsayılan genişliğini kullanır — ince çizgi (1 px). Katmanın çizgi kalınlığı kullanılmaz. |
| **0,00 mm – 2,11 mm** | Açık sabit genişlik. Nesne, katmanının çizgi kalınlığından bağımsız olarak bu değeri taşır. |

Standart DXF çizgi kalınlığı değerleri mevcuttur: 0,00, 0,05, 0,09, 0,13, 0,15, 0,18, 0,20, 0,25, 0,30, 0,35, 0,40, 0,50, 0,53, 0,60, 0,70, 0,80, 0,90, 1,00, 1,06, 1,20, 1,40, 1,58, 2,00 ve 2,11 mm.

## Nasıl Uygulanır

Seçilen çizgi kalınlığı, değişiklikten sonra oluşturulan her nesneye uygulanır. Mevcut nesneleri geriye dönük olarak etkilemez.

Mevcut nesnelerin çizgi kalınlığını değiştirmek için onları seçin ve özellikler panelindeki **Çizgi Kalınlığı** alanını düzenleyin ya da başka bir nesneden kopyalamak için [MatchProperties](../../commands/match-properties/) kullanın.

## Oluşturma

Çizgi kalınlıkları **mm başına 3,78 px** (96 dpi) ölçeğinde çizilir. 0,25 mm çizgi ekranda yaklaşık 1 px, 1,00 mm çizgi yaklaşık 4 px'tir. 0,00 mm çizgi 0,5 px kıl çizgi, **Varsayılan** ise 1 px çizilir. Kontrol çubuğunda **Çizgi kalınlıklarını göster** (`LWT`) kapalıyken her çizgi ince çizilir.

## DXF Uyumluluğu

Çizgi kalınlığı değerleri DXF `LWPOLYLINE`, `LINE`, `CIRCLE` ve diğer kayıtlarda milimetrenin yüzde biri cinsinden tam sayı olarak saklanır (örn. 25 = 0,25 mm). **Katmandan** ayarlı nesne kalınlık kodu olmadan yazılır ve DXF bunu ByLayer olarak okur; **Varsayılan** `-3` yazılır. Dosyalar DXF uyumlu her uygulamada kayıpsız gidip gelir.
