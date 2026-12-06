---
title: "Zoom Out — Görünüm Penceresini Adım Başına 1,5× Uzaklaştır"
description: "Zoom Out komutu, mevcut yakınlaştırma seviyesini 1,5× böler ve hemen çıkar. Görünüm penceresi orta noktasına göre ortalanır. Daha iyi kontrol için imlece doğru uzaklaştırmak üzere kaydırma tekerleğini kullanın."
keywords: [CAD zoom out, görünüm yakınlaştırmasını azalt, uzaklaştır komutu, genel bakış CAD, "1,5x yakınlaştırma adımı", kulmanlab]
group: navigate
order: 3
---

# Zoom Out

`Uzaklaştır` komutu, mevcut yakınlaştırma seviyesini **1,5× böler** (~0,667 ile çarpmaya eşdeğer) ve görünüm penceresi orta noktasına ortalanarak hemen çıkar. [Zoom In](../zoom-in/)'in tersidir.

## Uzaklaştırma

Araç çubuğundaki **Zoom Out** düğmesine tıklayın veya terminale `Uzaklaştır` yazın. Yakınlaştırma anında uygulanır ve komut çıkar — tuvalde tıklama gerekmez.

## 1,5× Adımın Nasıl Çalıştığı

| Mevcut yakınlaştırma | Bir Zoom Out sonrası |
|-------------|-------------------|
| 1,50× | 1,00× |
| 2,25× | 1,50× |
| 10,00× | 6,67× |
| Zaten olabildiğince uzakta | Değişmez |

Yakınlaştırma seviyesi her zaman tuvalin **sağ alt köşesinde** gösterilir. Sabit bir alt sayı yoktur: uzaklaştırma, görünüm çizim alanını tam doldurduğunda durur, bu yüzden pencere boyutuna bağlıdır. Bu sınırda yakınlaştırma değeri, yakınlaştırma sınırdan uzaklaşana kadar kırmızıya döner.

## Araç Çubuğu Uzaklaştırma - Kaydırma Tekerleği Karşılaştırması

| | Zoom Out düğmesi | Kaydırma tekerleği |
|---|----------------|-------------|
| Yakınlaştırma merkezi | Görünüm penceresi orta noktası | İmleç konumu |
| Adım boyutu | Tıklama başına 1,5× | Tipik bir fare için tik başına ~1,03× |
| Etkinleştirme gerekli | Hayır | Hayır — her zaman çalışır |
| En iyi | Daha fazla bağlam görmek için geri adım atma | Pürüzsüz, imlece çıpalı uzaklaştırma |

## Klavye Referansı

Bu komut için klavye kısayolu yoktur. Bunun yerine kaydırma tekerleğini kullanın — herhangi bir komut etkinleştirmeden her zaman çalışır.

## İlgili Görünüm Komutları

| Komut | Ne yapar |
|---------|-------------|
| [Zoom In](../zoom-in/) | Yakınlaştırmayı adım başına 1,5× ile çarpar |
| [Fit](../fit/) | Tüm nesneleri göstermek için yakınlaştırmayı sıfırlar |
| [Pan](../pan/) | Yakınlaştırmadan görünüm penceresini kaydırır |
