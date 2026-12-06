---
title: "Zoom In Komutu — Görünüm Penceresini Adım Başına 1,5× Büyüt"
description: "Zoom In komutu, mevcut yakınlaştırma seviyesini 1,5× ile çarpar ve hemen çıkar. Görünüm penceresi orta noktasına göre ortalanır. 10.000×'e kadar yakınlaştırır. Bunun yerine imlece doğru yakınlaştırmak için kaydırma tekerleğini kullanın."
keywords: [CAD zoom in, görünümü büyüt, yakınlaştır CAD komutu, "1,5x yakınlaştırma adımı", kulmanlab]
group: navigate
order: 2
---

# Zoom In

`Yakınlaştır` komutu, mevcut yakınlaştırma seviyesini **1,5× ile çarpar** ve görünüm penceresi orta noktasına ortalanarak hemen çıkar. İmleç yerine ekran merkezine doğru yakınlaştırır ve bir kaydırma tekerleği tikinden çok daha büyük bir adım atar.

## Yakınlaştırma

Araç çubuğundaki **Zoom In** düğmesine tıklayın veya terminale `Yakınlaştır` yazın. Yakınlaştırma anında uygulanır ve komut çıkar — tuvalde tıklama gerekmez.

## 1,5× Adımın Nasıl Çalıştığı

| Mevcut yakınlaştırma | Bir Zoom In sonrası |
|-------------|------------------|
| 1,00× | 1,50× |
| 1,50× | 2,25× |
| 10,00× | 15,00× |
| 6.667× | 10.000× (üst sınırda) |

Yakınlaştırma seviyesi her zaman tuvaldeki **sağ alt köşede** `zoom` etiketinin yanında gösterilir. Üst sınır **10.000×**'dir; sonraki adımlar hiçbir şey yapmaz ve yakınlaştırma değeri, yakınlaştırma sınırdan uzaklaşana kadar orada kırmızıya döner.

## Araç Çubuğu Yakınlaştırma - Kaydırma Tekerleği Karşılaştırması

| | Zoom In düğmesi | Kaydırma tekerleği |
|---|--------------|-------------|
| Yakınlaştırma merkezi | Görünüm penceresi orta noktası | İmleç konumu |
| Adım boyutu | Tıklama başına 1,5× | Tipik bir fare için tik başına ~1,03× |
| Etkinleştirme gerekli | Hayır | Hayır — her zaman çalışır |
| En iyi | Kaba gezinme | Hassas, imlece hedeflenmiş yakınlaştırma |

## Klavye Referansı

Bu komut için klavye kısayolu yoktur. Bunun yerine kaydırma tekerleğini kullanın — herhangi bir komut etkinleştirmeden her zaman çalışır.

## İlgili Görünüm Komutları

| Komut | Ne yapar |
|---------|-------------|
| [Zoom Out](../zoom-out/) | Yakınlaştırmayı adım başına 1,5× böler |
| [Fit](../fit/) | Tüm nesneleri göstermek için yakınlaştırmayı sıfırlar |
| [Pan](../pan/) | Yakınlaştırmadan görünüm penceresini kaydırır |
