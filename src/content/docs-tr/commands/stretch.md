---
title: "Stretch Komutu — Şeklin Bir Bölümünü Taşıyın, Gerisi Yerinde Kalsın"
description: "Stretch komutu, seçili nesnelerin seçim penceresi içinde kalan noktalarını taşır ve diğerlerini yerinde bırakır; böylece çizgi, çoklu çizgi, dikdörtgen, yay, spline veya tarama şekil değiştirir."
keywords: ["CAD esnetme komutu", "nesneleri esnet CAD", "kesişen pencereyle esnetme", "çoklu çizgi köşelerini esnet", "dikdörtgeni genişlet CAD", "kulmanlab"]
group: edit
order: 7
---

# Stretch

`Esnet` komutu, seçili nesnelerin **onları seçtiğiniz pencerenin içinde** kalan noktalarını taşır ve gerisini yerinde bırakır. Bir bölümü uzatmak, bir dikdörtgeni genişletmek veya bir çizimin bir ucunu yeniden çizmeden kaydırmak için kullanın.

## Nesneleri Esnetme

1. Terminale `Esnet` (ya da yalnızca `s`) yazın veya Edit panelindeki açılır menüden **Stretch** seçin.
2. Taşımak istediğiniz noktaların çevresini **sola doğru sürüklenen bir pencereyle seçin** (kesişen seçim). Başka pencereler de ekleyebilirsiniz; onaylamak için **Enter** veya **Boşluk** tuşuna basın.
3. **Temel noktayı tıklayın** veya `X,Y` yazıp **Enter** tuşuna basın.
4. **Hedef noktayı tıklayın**. Pencerelerin içindeki noktalar temel noktadan hedefe olan mesafe kadar taşınır ve önizleme, tıklamadan önce sonucu gösterir.

Tamamen bir pencerenin içinde kalan nesne, [Move](../move/) ile olduğu gibi bütün olarak taşınır. Tıklayarak seçtiğiniz nesne de öyle. Bir şekli değiştirmek için pencere noktalarının bir kısmını almalı, diğerlerini dışarıda bırakmalıdır.

## Önce Seçim

Nesneleri pencere veya kementle seçip ardından `Esnet` komutunu çalıştırırsanız, komut bu alanları kullanır ve doğrudan temel noktaya geçer. Seçimde hiçbir pencerenin veya tıklamanın açıklamadığı bir şey varsa — Select All veya bir düzenleme sonrasında — seçim temizlenir ve yeniden seçmeniz istenir.

## Neler Taşınır

| Nesne | Stretch ne yapar |
|--------|-------------------|
| [Line](../line/) | İçeride olan her ucu taşır |
| [Polyline](../polyline/) ve [Rectangle](../rectangle/) | İçerideki köşeleri taşır; yay segmentleri kabarıklığını korur, bu yüzden taşınan ve taşınmayan köşe arasındaki segment şekil değiştirir |
| [Arc](../arc/) ve eliptik yaylar | Bir uç içerideyse o ucu taşır ve yayın döndüğü açıyı korur; ikisi de içerideyse yayın tamamını taşır. Eliptik yay ayrıca eksenlerinin yönünü ve oranını korur |
| Spline'lar | İçerideki uydurma noktalarını, spline'ın uydurma noktası yoksa kontrol noktalarını taşır |
| Katı dolgular | İçerideki köşeleri taşır |
| [Hatch](../hatch/) | İçerideki sınır köşelerini taşır veya kendisiyle birlikte esnetilen şekilleri izler — aşağıya bakın |
| [Circle](../circle/) ve tam [Ellipse](../ellipse/) | Merkez içerideyse bütün olarak taşınır |
| [Text](../text/), [Point](../point/) ve blok referansları | Ekleme noktası içerideyse bütün olarak taşınır |
| [Doğrusal](../dim-linear/) ve [hizalı](../dim-aligned/) ölçüler | İçerideki ölçülen noktaları taşır ve yeni değeri gösterir. Ölçü çizgisi, uçlarından biri içerideyse taşınır. Pencerenin dışında kalan yazı, çizginin ortasına göre yerini korur |
| [Yarıçap](../dim-radius/), [çap](../dim-diameter/) ve [açı](../dim-angular/) ölçüleri | İçerideki tanım noktalarının her birini ve yazıyı taşır, yeniden ölçer |
| [Leaders](../leader/) | İçerideki ok uçlarını taşır. Yazı ve iniş çizgisi, biri içerideyse birlikte taşınır |

## Taramayı Şekilleriyle Birlikte Esnetme

Bir taramayı sınırını oluşturan nesnelerle birlikte seçin; kenarları onları izler:

- Esnetilen bir nesnenin üzerinde duran kenar o nesneyi izler. Böyle iki kenar, nesnelerinin artık kesiştiği yerde buluşur.
- Nesnesi yerinde kalan kenar bükülmez: köşe onun boyunca kayar, böylece daire üzerindeki bir kenar daire üzerinde kalır.
- Esnetilen hiçbir nesnenin üzerinde olmayan kenar kendi köşelerine göre taşınır.

Desen yalnızca sınırın tamamı pencerelerin içindeyken taşınır.

Dondurulmuş veya kilitli katmanlardaki nesneler seçilemez, bu yüzden değişmez.

## Yön ve Mesafe

Hedef adımında yön, [Move](../move/) komutunda olduğu gibi **ANGL** ile ayarlanan açı izleme adımına kilitlenir. Kilitliyken tam o kadar esnetmek için bir mesafe yazıp **Enter** tuşuna basın.

## Klavye Referansı

| Tuş | İşlem |
|-----|-------|
| `Enter` / `Boşluk` | Seçimi onaylar |
| `0`–`9`, `.`, `-` | X koordinatı veya yön kilitliyken mesafe yazar |
| `,` | X'i kilitler ve Y girişine geçer |
| `Backspace` | Son girilen karakteri siler |
| `Enter` | Yazılan koordinatı veya mesafeyi onaylar |
| `Escape` | İptal eder |

Nesneler esnetmeden sonra seçili kalır. [Undo](../undo/) esnetmenin tamamını geri alır.

---

*İlgili: Nesneleri bütün olarak taşımak için [Move](../move/), boyutlarını değiştirmek için [Scale](../scale/) ve bir çizgiyi sınıra kadar uzatmak için [Extend](../extend/).*
