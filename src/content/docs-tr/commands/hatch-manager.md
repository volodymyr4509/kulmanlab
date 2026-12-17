---
title: Hatch Manager Komutu — .pat Desenlerine Göz Atın ve Yükleyin
description: Hatch Manager komutu, canlı örnek önizlemesiyle tarama desenlerine göz atmak ve kendi .pat dosyalarınızı yüklemek için bir iletişim kutusu açar. Yüklenen desenler tarayıcıda saklanır ve aynı adlı yerleşik desenleri gölgeler.
keywords: [hatch manager, özel hatch deseni CAD, pat dosyası yükleme, acad.pat, hatch desen kitaplığı, ANSI31, kulmanlab]
group: style
order: 4
---

# Hatch Manager

`TaramaYöneticisi` komutu, canlı örnek önizlemesiyle hatch desenlerine göz atmak ve [Hatch](../hatch/) ile kullanmak üzere kendi `.pat` desen dosyalarınızı yüklemek için bir iletişim kutusu açar.

## Hatch Manager'ı Açma

Terminale `TaramaYöneticisi` yazın veya desen seçicinin altındaki **Tarama yöneticisi** düğmesine tıklayın. Bu, bir taramanın **Desen** çipine tıklayınca açılan desen seçiciden ayrıdır — seçici tek bir tarama için desen seçer, Hatch Manager ise `.pat` dosyalarını ekleyip kaldırdığınız yerdir.

## Desen Grupları

| Grup | İçerik |
|------|--------|
| **User** | `.pat` dosyalarından eklediğiniz desenler, ada göre listelenir (yalnızca birini ekledikten sonra gösterilir) |
| **Standard** | `SOLID` artı bu çizimin kendi desen tablosu — her yeni çizim, katmanları ve çizgi türleri gibi aynı yerleşik kitaplıkla başlar |

Listedeki herhangi bir desene tıklayın (veya `↑`/`↓` kullanın) sağda önizlemek için — tuvalin doldurulduğu aynı kodla çizilmiş bir örnek, bu yüzden çizimin göstereceği şey tam olarak budur, artı desenin adı, açıklaması ve çizgi sayısı.

## Özel Bir Desen Dosyası Yükleme

1. İletişim kutusunun alt bilgisinde **.pat dosyası ekle** düğmesine tıklayın.
2. Bir `.pat` dosyası seçin — standart hatch desen formatı. Tek bir dosya genellikle birçok adlı deseni aynı anda tanımlar; hepsi **User** grubunda ada göre listelenen ayrı girişler olarak görünür. Dosyanın kendisi saklanmaz.
3. Desenler tarayıcıda (IndexedDB) kalıcı olarak saklanır ve KulmanLab CAD'i bir sonraki açışınızda otomatik olarak yeniden yüklenir.

Yerleşik bir desenle aynı adlı desen tanımlayan bir dosya yüklemek varsayılanı **gölgeler** — yetkili desen tanımlarını almanın desteklenen yolu budur: gerçek bir `acad.pat` yükleyin; ANSI31 ve diğer standart adların oradaki sürümleri KulmanLab'ın kendi yaklaşık tanımlarının yerini alır.

Bir çizim, kitaplığınızda olmayan bir desen adına atıfta bulunuyorsa — yüklemediğiniz bir `acad.pat`'ten gelen bir desen kullanan bir DXF'den içe aktarılmışsa — hatch, düz, desensiz bir dolguya geri dönmek yerine, yer tutucu olarak `ANSI31`'i kullanarak yine de işlenir.

## Bir Deseni Kaldırma

**User** grubundaki bir desenin yanındaki **×**'e tıklayarak onu kaldırın. Her desen tek başına kaldırılır. Onu kullanan herhangi bir hatch, çizimde aynı adlı yerleşik bir desen yoksa `ANSI31`'e geri döner. Yerleşik **Standard** desenler kaldırılamaz.

## Klavye Referansı

| Tuş | Eylem |
|-----|-------|
| `↑` / `↓` | Seçimi desen listesinde yukarı veya aşağı taşır |
| `Escape` | Hatch Manager'ı kapatır |

## İlgili Komutlar

- [Hatch](../hatch/) — seçilen alanı desen seçicide en son seçilen desenle doldurur
- [Font Manager](../font-manager/) — hatch desenleri yerine özel yazı tipleri için aynı yükleme/göz atma deseni
