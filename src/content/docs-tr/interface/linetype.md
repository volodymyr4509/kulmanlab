---
title: Çizgi Türü Seçici — KulmanLab CAD'de Kesik Desenlerini Yönetin
description: KulmanLab CAD araç çubuğundaki çizgi türü seçici, yeni çizilen tüm nesnelere uygulanan kesik desenini belirler. Geçerli DXF dosyasından yüklenen tüm çizgi türlerini ve yerleşik Katmandan (ByLayer) ile Continuous seçeneklerini destekler.
keywords: [CAD çizgi türü, kesik deseni, kesik çizgi CAD, DXF linetype, ByLayer çizgi türü, kulmanlab]
group: interface
order: 4
---

# Çizgi Türü

Araç çubuğundaki **çizgi türü** çipi, çizdiğiniz her yeni nesneye atanan kesik desenini belirler. Seçici listesini açmak için tıklayın.

## Seçenekler

| Değer | Anlamı |
|-------|---------|
| **Katmandan** | Nesne, katmanında tanımlı çizgi türünü devralır. DXF'te `ByLayer` olarak görünür. |
| **Continuous** | Kesintisiz düz çizgi — kesik deseni yok. |
| **Adlandırılmış çizgi türleri** | Çizimdeki herhangi bir kesikli çizgi türü (örn. `DASHED`, `CENTER`, `HIDDEN`, `PHANTOM`, …). Açılır liste her desenin canlı önizlemesini ve tanım dizesini gösterir. |

## Nasıl uygulanır

Seçilen çizgi türü, değişiklikten sonra oluşturulan her nesneye uygulanır. Mevcut nesneleri geriye dönük etkilemez.

Mevcut nesnelerin çizgi türünü değiştirmek için onları seçip özellik panelindeki **Çizgi türü** alanını düzenleyin veya başka bir nesneden kopyalamak için [ÖzellikleriEşleştir](../../commands/match-properties/) kullanın.

## Çizgi türü ölçeği

Her nesnenin ayrıca bir **Çizgi türü ölçeği** özelliği vardır (varsayılan `1`). Kesik deseni bu katsayıyla çarpılır. `2` kesikleri iki kat uzatır; `0.5` yarıya indirir. Bir nesne seçtikten sonra özellik panelinden düzenleyin.

## Kullanılabilir çizgi türleri

Açılır liste geçerli çizimin çizgi türlerini listeler. Yeni bir çizimde standart küme zaten vardır — `ACAD_ISO02W100`–`ACAD_ISO15W100` ve `2` ile `X2` boyutlarıyla `BORDER`, `CENTER`, `DASHDOT`, `DASHED`, `DIVIDE`, `DOT`, `HIDDEN`, `PHANTOM`. DXF içe aktardığınızda dosyanın `LTYPE` tablosundaki çizgi türleri önce gelir, ardından dosyanın adlandırmadığı standartlar.

Listede olmayan bir çizgi türü gerekiyorsa onu içeren bir DXF dosyası içe aktarın — tür o çizim için seçicide görünür.

## DXF uyumluluğu

Çizgi türü adları nesne kayıtlarında dize olarak saklanır. `ByLayer` ve `ByBlock` standart DXF özel değerleridir. Adlandırılmış çizgi türleri ve kesik, boşluk ve nokta desenleri dışa aktarımda korunur. Karmaşık bir çizgi türüne gömülü şekil veya metin korunmaz.
