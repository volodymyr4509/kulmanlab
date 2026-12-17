---
title: Arc Komutu — Çevrel Daire Yöntemiyle Üç Noktalı Yay Çiz
description: Arc komutu üç noktadan geçen ya da başlangıç, merkez, bitiş, açı, uzunluk, yön veya yarıçaptan dokuz başka yolla dairesel yay çizer. Başlangıç ve bitiş tutamaçları, yerleştirme sonrasında yayın uçlarını yeni açı ve yarıçapa sürüklemeye olanak tanır. DXF ARC nesneleri olarak tam round-trip.
keywords: [CAD arc komutu, üç noktalı yay CAD, çevrel daire yayı, CAD yay çiz, DXF ARC nesnesi, yay tutamaç düzenleme, kulmanlab]
group: shapes
order: 5
---

# Arc

`Yay` komutu varsayılan olarak üç tıklanan nokta üzerinden dairesel yay çizer. Yay, üç noktadan da geçen benzersiz çevrel daire olarak hesaplanır — merkez veya yarıçap doğrudan belirtilmez. Yay, ikinci noktadan geçerek birinci tıklamadan üçüncüye gider.

## Yay Çizimi

1. Terminale `Yay` yazın veya araç çubuğundaki **Arc** düğmesine basın.
2. **Birinci noktayı tıklayın** — yayın bir ucu. Ya da kesin koordinat için `X,Y` yazıp **Enter** tuşuna basın.
3. **İkinci noktayı tıklayın** — yayın geçmesi gereken nokta (eğimi ve yönü kontrol eder). Burada koordinat girişi de çalışır.
4. **Üçüncü noktayı tıklayın** — yayın diğer ucu. Yay yerleştirilir ve komut tamamlanır. Burada koordinat girişi de çalışır.

```
           ● (2. tıklama — eğri üzerindeki orta nokta)
          / \
         /   \
        ●     ●
     1.          3.
```

Üçüncüyü konumlandırırken önizleme çizgisi ilk iki tıklamayı birleştirir. İkinci tıklamadan itibaren canlı yay önizlemesi imleci takip eder.

> **Doğrusal noktalar**: üç nokta da aynı doğru üzerindeyse yay hesaplanamaz, nesne yerleştirilmez ve komut sona erer. İkinci noktayı doğrunun dışına alarak `arc` komutunu yeniden çalıştırın.

## Yay çizmenin diğer yolları

**Arc** düğmesindeki ok (veya düğmeyi basılı tutmak) her yolu kendi simgesiyle listeler: 3 nokta; Başlangıç, merkez, bitiş / açı / uzunluk; Başlangıç, bitiş, açı / yön / yarıçap; ve Merkez, başlangıç, bitiş / açı / uzunluk. Birini seçmek o yolla bir yay başlatır ve düğme artık onu gösterir. Komut, sayfa yeniden yüklenene kadar son yayın çizildiği yolla başlar.

Varsayılan yöntem üç noktadır. Bazı istemlerde terminal seçenekleri köşeli parantez içinde gösterir, örneğin `[Merkez=kapalı]` — seçeneğin harfini yazarak açın (`[Merkez=açık]`), tekrar yazarak kapatın. Birleştirildiklerinde yayı altı yolla daha çizerler:

| Yöntem | Aç | Son adım |
|---|---|---|
| Başlangıç, merkez, bitiş | `M` | bitiş noktası |
| Başlangıç, merkez, açı | `M`, `A` | açı |
| Başlangıç, merkez, uzunluk | `M`, `U` | kiriş uzunluğu |
| Başlangıç, bitiş, açı | `B` | açı |
| Başlangıç, bitiş, yön | `B`, `Y` | teğet yönü |
| Başlangıç, bitiş, yarıçap | `B`, `R` | yarıçap |

- Başlangıç, merkez, bitiş dışındaki her yöntemin son adımında bir sayı yazıp **Enter** veya **Space** tuşuna basın ya da imleci hareket ettirip tıklayın — imleç o sayı olarak okunur (açı veya teğet yönü için bir yön, kiriş uzunluğu veya yarıçap için bir uzaklık).
- Pozitif açı başlangıçtan saat yönünün tersine gider, negatif açı saat yönünde. 0° veya tam turlar yay oluşturmaz ve terminal bunu bildirir.
- Pozitif kiriş uzunluğu veya yarıçap kısa yolu seçer, negatif olan uzun yolu. Çaptan uzun bir kiriş veya kirişin yarısından küçük bir yarıçap reddedilir ve terminal sınırı belirtir.
- Başlangıç, merkez, bitiş yalnızca bitiş noktasının merkezden yönünü kullanır: yay başlangıçtan saat yönünün tersine, bu yönün daireyle buluştuğu yere kadar gider. Teğet yönü, yayın başlangıcından ayrıldığı yöndür; X ekseninden derece cinsindendir.
- Merkezi başlangıç noktasından önce seçmek için en ilk istemde `M` yazın.
- Seçenek harfleri arayüz diline uyar.

## Koordinat Girişi

Üç adımın herhangi birinde tıklamak yerine kesin konum girebilirsiniz:

1. X değerini yazın.
2. `,` tuşuna basın — terminal `[X], [Y{imleç}]` gösterir.
3. Y değerini yazın.
4. Noktayı yerleştirmek için **Enter** tuşuna basın.

## Klavye Referansı

| Tuş | İşlem |
|-----|-------|
| `0`–`9`, `.`, `-` | X koordinatı girişini başlatır veya sayı alan son adımda sayıyı yazar |
| `,` | X'i kilitler ve Y girişine geçer |
| `Backspace` | Son girilen karakteri siler |
| `Enter` / `Boşluk` | Yazılan koordinatı veya sayıyı onaylar |
| `M` `B` `A` `U` `Y` `R` | Bir seçeneği açma veya kapatma: `M` Merkez, `B` Bitiş, `A` Açı, `U` Uzunluk, `Y` Yön, `R` Yarıçap |
| `Escape` | Tüm yerleştirilen noktaları iptal eder ve çıkar |

## Tutamaç Düzenleme — Uç Noktaları ve Yarıçapı Ayarlama

Seçili yay üç tutamaç gösterir:

| Tutamaç | Konum | Ne yapar |
|---------|-------|----------|
| **Merkez** | Çevrel dairenin geometrik merkezi | Tüm yayı taşır; yarıçap ve açılar değişmez |
| **Başlangıç** | Başlangıç açısındaki uç | Yeni başlangıç açısı ve yarıçap belirlemek için sürükleyin |
| **Bitiş** | Bitiş açısındaki uç | Yeni bitiş açısı ve yarıçap belirlemek için sürükleyin |

Başlangıç veya bitiş tutamacını sürüklemek onu sürükleme konumuna taşır ve merkeze göre bu yeni konumdan hem açıyı hem yarıçapı yeniden hesaplar. Merkez ve karşı ucun açısı aynı kalır; bu nedenle karşı uç yeni yarıçapla içeri veya dışarı kayar.

## Yay Seçimi

| Yöntem | Davranış |
|--------|----------|
| **Tıklama** | Tıklama yay eğrisinin (kirişin değil) yakınına denk gelirse seçer |
| **Sağa sürükleme** (katı) | Yay boyunca örneklenen noktaların tamamı çerçevenin içinde olmalıdır |
| **Sola doğru kutu** (kesen) | Yayın kutunun içine düşen veya kutuyu kesen herhangi bir parçası onu seçer |

## Desteklenen Düzenleme Komutları

| Komut | Yaya ne olur |
|-------|-------------|
| [Move](../move/) | Merkezi taşır; yarıçap ve açılar değişmez |
| [Copy](../copy/) | Yeni konumda özdeş yay oluşturur |
| [Rotate](../rotate/) | Merkezi döndürür ve başlangıç/bitiş açılarını dönüş miktarı kadar kaydırır |
| [Mirror](../mirror/) | Merkezi yansıtır ve başlangıç/bitiş açılarını ayna eksenine göre ters çevirir |
| [Scale](../scale/) | Merkez konumunu ölçekler ve yarıçapı ölçek faktörüyle çarpar |
| [Offset](../offset/) | Daha büyük veya daha küçük yarıçaplı, aynı açısal kapsamlı eşmerkezli yay oluşturur |
| [Trim](../trim/) | Yayın bir kısmını kesişimlerden keser |
| [Extend](../extend/) | Bir ucu kendi dairesi boyunca sınıra kadar uzatır |
| [Fillet](../fillet/) | Yayı teğet bir yayla başka bir nesneye bağlar |
| [Delete](../delete/) | Yayı siler |

## Özellikler

**Genel**

| Özellik | Varsayılan | Değer |
|---------|-----------|-------|
| Renk | 256 (ByLayer) | ACI renk indeksi |
| Katman | `0` | Katman ataması |
| Çizgi türü | ByLayer | Adlandırılmış çizgi türü deseni |
| Çizgi türü ölçeği | 1 | Çizgi türü deseni ölçek faktörü |
| Lineweight | ByLayer | Ekranda ve baskıda çizgi kalınlığı |

**Geometri**

| Özellik | Değer |
|---------|-------|
| Merkez X / Merkez Y | Çevrel dairenin merkezi |
| Yarıçap | Çevrel dairenin yarıçapı |
| Başlangıç açısı | Yayın başladığı açı derece cinsinden (pozitif X ekseninden ölçülür) |
| Bitiş açısı | Yayın sona erdiği açı derece cinsinden |

## Arc - Circle Karşılaştırması — Ne Zaman Ne Kullanılır

| | Arc | Circle |
|---|-----|--------|
| Kapsam | Kısmi — birinci tıklamadan üçüncüye | Tam 360° |
| Giriş yöntemi | Eğri üzerinde üç nokta | Merkez + yarıçap (tıklama veya giriş) |
| Klavye girişi | Noktalar için X,Y; bazı yöntemlerde açı, kiriş uzunluğu, yarıçap veya yön | Yarıçap veya çap |
| Yerleştirme sonrası yeniden boyutlandırma | Başlangıç/bitiş tutamaçlarını sürükle | Herhangi bir kardinal tutamacı sürükle |
| En iyi | Yuvarlamalar, yuvarlak köşeler, yay yolları | Tam delikler, dairesel özellikler |

## DXF — ARC Nesnesi

Yaylar DXF dosyasında merkez koordinatları, yarıçap, başlangıç açısı ve bitiş açısı saklanarak `ARC` nesnesi olarak kaydedilir. Renk, katman, çizgi türü, çizgi türü ölçeği ve çizgi kalınlığı dahil tüm özellikler kayıpsız gidip gelir. DXF uyumlu her uygulama (LibreCAD, FreeCAD vb.) bunları standart yay olarak okur.
