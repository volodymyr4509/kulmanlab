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
- Alttaki bir yerleşim sekmesine sağ tıklayıp **Sayfa yöneticisi**'ni seçin.

## Ayarlar

| Ayar | Açıklama |
|------|----------|
| **Yerleşim** | Ayarların uygulanacağı yerleşim |
| **Sayfa boyutu** | Standart kâğıt boyutu (A4, A3, A2, Letter vb.) |
| **Yönlendirme** | Dikey veya Yatay |
| **Ölçek** | Çizim birimlerinin kâğıda nasıl eşlendiği: listeden seçin ya da şu kadar mm veya inç = şu kadar birim biçiminde kendiniz yazın |

Kâğıt boyutunu veya ölçeği değiştirmek, konumları doğru kalsın diye yerleşimdeki tüm mevcut görünüm pencerelerini orantılı olarak yeniden ölçekler.

## Notlar

- PageManager yalnızca kâğıt yerleşimlerine uygulanır. Model uzayında kullanılamaz.
- Model ile bir yerleşim arasında geçiş yapmak, çalışan komutu Escape gibi sonlandırır; çünkü noktaları başladığı uzaya aittir.
- Yeni bir yerleşim eklemek için alttaki sekme çubuğunda **+** düğmesine tıklayın.
- Bir yerleşimi yeniden adlandırmak veya silmek için sekmesine sağ tıklayın.
- Yerleşimleri yeniden sıralamak için bir sekmeyi sekme çubuğu boyunca sürükleyip olması gereken yere bırakın; Model ilk sırada kalır. Yeni sıra kaydedilir, geri alınabilir ve DXF'e yazılır.
