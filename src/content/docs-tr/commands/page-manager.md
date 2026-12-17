---
title: PageManager — Kağıt Boyutunu ve Yerleşim Ölçeğini Yapılandır
description: PageManager komutu bir yerleşimin sayfa ayarları panelini açar; kâğıt biçimini, yönlendirmeyi ve çizim birimi ölçeğini değiştirebilirsiniz.
keywords: [sayfa yöneticisi, yerleşim ayarları, kağıt boyutu, çizim ölçeği, yerleşim uzayı, kulmanlab]
group: layouts
order: 3
---

# PageManager

`SayfaYöneticisi` komutu bir yerleşimin sayfa ayarları penceresini açar; kâğıt biçimini, yönlendirmeyi ve çizim birimleriyle kâğıt arasındaki ölçeği değiştirebilirsiniz.

## Sayfa Yöneticisini Açma

- Terminale `SayfaYöneticisi` yazın, **veya**
- Alttaki bir yerleşim sekmesine (veya o yerleşimdeyken tuvale) sağ tıklayıp **Sayfa ayarları** seçeneğini seçin.

## Ayarlar

| Ayar | Açıklama |
|------|----------|
| **Yerleşim** | Ayarların uygulanacağı yerleşim |
| **Sayfa boyutu** | Standart sayfa boyutu (A4, A3, A2, Letter vb.) |
| **Yönlendirme** | Dikey veya Yatay |
| **Ölçek** | Çizim birimlerinin kâğıda nasıl eşlendiği: listeden seçin ya da şu kadar mm veya inç = şu kadar birim biçiminde kendiniz yazın |

Uygulamak için **OK**'e tıklayın veya `Enter` tuşuna basın; **İptal**, `Escape` veya pencerenin dışına tıklamak değişiklik yapmadan kapatır.

Ölçeği değiştirmek, yerleşimdeki tüm görünüm pencerelerini sayfada aynı yerde kalacak şekilde orantılı olarak yeniden ölçekler. Yalnızca sayfa boyutunu değiştirmek pencereleri olduğu gibi bırakır.

## Notlar

- PageManager yalnızca kağıt yerleşimleri için geçerlidir. Model uzayından çalıştırılınca ilk yerleşimle açılır; **Yerleşim** satırından başkasını seçin.
- Model ile bir yerleşim arasında geçiş yapmak, çalışan komutu Escape gibi sonlandırır; çünkü noktaları başladığı uzaya aittir.
- Yeni bir yerleşim eklemek için alttaki sekme çubuğunda **+** düğmesine tıklayın.
- Bir yerleşimi yeniden adlandırmak veya silmek için sekmesine sağ tıklayın.
- Yerleşimleri yeniden sıralamak için bir sekmeyi sekme çubuğu boyunca sürükleyip olması gereken yere bırakın; Model ilk sırada kalır. Yeni sıra kaydedilir, geri alınabilir ve DXF'e yazılır.
