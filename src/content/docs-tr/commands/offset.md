---
title: Offset Komutu — Sabit Mesafede Paralel Kopya Oluştur
description: Offset komutu bir Çizgi, Daire, Yay, Elips, Çoklu Çizgi veya Spline'ın yazılan mesafede paralel kopyasını oluşturur. Mesafe bir kez girilir ve birden fazla ofset için yeniden kullanılır. Taraf tıklaması kopyanın hangi yönde görüneceğini belirler.
keywords: [CAD offset komutu, paralel kopya CAD, çizgiyi ofsetle CAD, daireyi ofsetle CAD, çoklu çizgiyi ofsetle CAD, eşmerkezli ofset, kulmanlab]
group: edit
order: 11
---

# Offset

`Ötele` komutu, sabit dik mesafede bir nesnenin paralel kopyasını oluşturur veya nesneyi oraya taşır. Mesafeyi bir kez yazarsınız, ardından nesneleri tıklayıp taraf seçersiniz — komut, birden fazla nesneyi tek seferinde ofsete almanızı sağlamak için aynı mesafede hazır bekler.

Desteklenen nesne türleri: **Çizgi, Daire, Yay, Elips, Çoklu Çizgi** (Dikdörtgenler dahil) ve **Spline**.

Mesafe istemi `[Kopya=açık]` gösterir. Kapatmak için `K` yazın; o zaman her ofset, seçtiğiniz nesnenin yanına eklenmek yerine onun yerini alır. Offset'i bir sonraki başlatışınızda yeniden açıktır. Kullandığınız son mesafe doldurulmuş gelir: onu almak için **Enter** tuşuna basın ya da yeni bir değer yazın.

Bir spline'ın ofseti, orijinalden belirlenen mesafedeki noktalardan geçen yeni ve pürüzsüz bir spline olarak çizilir. Eğri o mesafe için fazla keskin kıvrıldığı yerlerde döngüler kesilip atılır, bu yüzden sonuç birkaç parça olarak çıkabilir.

## Offset Kullanımı

1. Terminale `Ötele` yazın veya araç çubuğundaki **Offset** düğmesine tıklayın.
2. **Ofset mesafesini yazın** ve **Enter** veya **Boşluk** tuşuna basın.
3. Ofset alınacak **nesneyi tıklayın** — nesne desteklenen bir tür değilse hata mesajı görünür ve farklı bir nesne tıklayabilirsiniz.
4. **İmleci** kopyanın görünmesi gereken tarafa hareket ettirin — canlı önizleme eşlik eder.
5. Ofset kopyasını yerleştirmek için **tıklayın**.

Her yerleştirmeden sonra komut, sonraki ofset için hazır olmak üzere **aynı mesafede** adım 3'e döner. Bir sonraki nesneyi seçmeyi beklerken komutu bitirmek için **Enter** veya **Boşluk**, iptal etmek için **Escape** tuşuna basın.

```
  Mesafe: 10

  ─────────────────    ← orijinal çizgi
  ─────────────────    ← ofset kopyası (10 birim aşağıda)
```

## Nesne Başına Ofset Davranışı

| Nesne | Ofset nasıl hesaplanır |
|--------|---------------------------|
| **Çizgi** | Orijinal yöne dik olarak kaydırılmış paralel çizgi |
| **Daire** | Eşmerkezli daire; dışına tıkla → daha büyük yarıçap, içine tıkla → daha küçük yarıçap |
| **Yay** | Yeni yarıçapta eşmerkezli yay; aynı açısal kapsam korunur |
| **Elips** | Her iki yarı eksen aynı mesafede artırılır veya azaltılır |
| **Polyline** | Her parça ayrı ötelenir; komşu parçalar köşelerde gönyeli birleşir. Çoklu çizginin mesafeden dar olduğu yerlerde sonuç birkaç parça çıkabilir veya hiç çıkmayabilir |
| **Spline** | Orijinale ofset mesafesinde paralel giden bir eğri |

**Daire**, **Yay** ve **Elips** için: içe ofset herhangi bir yarıçapı veya yarı ekseni sıfıra veya altına düşürürse, ofset uygulanmaz.

## Klavye Referansı

| Tuş | İşlem |
|-----|--------|
| `0`–`9`, `.` | Mesafe değerine rakam ekler |
| `K` | Kopya seçeneğini açar veya kapatır (mesafe istemi) |
| `Backspace` | Son girilen karakteri siler |
| `Enter` / `Boşluk` (mesafe girerken) | Yazılan mesafeyi onaylar ve nesne seçimine geçer |
| `Enter` / `Boşluk` (boşta, bir sonraki nesneyi beklerken) | Offset komutunu bitirir |
| `Escape` | Komutu iptal eder |

## İş Akışı Notu

Mesafe komut çalışırken ayarlı kalır ve komutu bir sonraki başlatışınızda yeniden sunulur. Bu, birçok nesneyi aynı aralıkta ofsete almayı verimli kılar — mesafeyi bir kez yazın, ardından her nesne için tıklayıp taraf seçin.

## Offset - Copy Karşılaştırması

| | Offset | Copy |
|---|--------|------|
| Yer değiştirme | Nesnenin geometrisine dik | Keyfi vektör (temel → hedef) |
| Desteklenen nesneler | Çizgi, Daire, Yay, Elips, Çoklu Çizgi, Spline | Tüm nesne türleri |
| Mesafe girişi | Nesneyi seçmeden önce yazılır | Seçimden sonra yazılır veya tıklanır |
| En iyi | Paralel çizgiler, eşmerkezli daireler, içe/dışa yollar | Kopyaları keyfi konumlara yerleştirme |
