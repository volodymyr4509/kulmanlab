---
title: ViewportRectangle — Kağıt Yerleşiminde Görünüm Penceresi Oluştur
description: GörünümPenceresiDikdörtgen komutu, kağıt yerleşiminde iki karşıt köşe seçerek görünüm penceresi oluşturur. Pencere model uzayı nesnelerini yerleşimin varsayılan ölçeğinde gösterir.
keywords: [CAD viewport rectangle komutu, görünüm penceresi oluşturma, yerleşim görünüm penceresi CAD, kağıt uzayı görünüm penceresi, kulmanlab]
group: layouts
order: 1
---

# ViewportRectangle

`GörünümPenceresiDikdörtgen` komutu, iki karşıt köşe seçerek etkin kağıt yerleşiminde yeni bir görünüm penceresi oluşturur. Yalnızca yerleşim uzayında kullanılabilir.

## Görünüm penceresi oluşturma

1. Ekranın altındaki sekmeden bir kağıt yerleşimine geçin.
2. Terminale `GörünümPenceresiDikdörtgen` yazın veya soldaki Viewport panelinde **Yeni görünüm penceresi** düğmesine tıklayın.
3. **Birinci köşeye tıklayın** veya kesin koordinat için `X,Y` yazıp **Enter** tuşuna basın.
4. **Karşıt köşeye tıklayın** — pencere hemen yerleştirilir. Burada da koordinat girişi çalışır.

Yeni görünüm penceresi, yerleşimin varsayılan ölçeğinde model uzayını başlangıç noktası (0,0) ortada olacak şekilde gösterir. Pencere seçiliyken yakınlaştırmak için içinde fare tekerleğini kullanın, model görünümünü kaydırmak için orta tuşla sürükleyin veya modelin tamamını sığdırmak için [Sığdır](../fit/) çalıştırın.

## Koordinat girişi

Her iki köşe adımında da kesin koordinat yazabilirsiniz:

1. X değerini yazın.
2. `,` tuşuna basın — terminal `[X], [Y{imleç}]` gösterir.
3. Y değerini yazın.
4. Noktayı yerleştirmek için **Enter** tuşuna basın.

## Klavye başvurusu

| Tuş | İşlem |
|-----|--------|
| `0`–`9`, `.`, `-` | X koordinatı girişini başlatır |
| `,` | X'i kilitler ve Y girişine geçer |
| `Enter` | Yazılan koordinatı onaylar |
| `Escape` | İptal eder |

## Görünüm penceresini düzenleme

Pencereyi yerleştirdikten sonra seçmek için kenarlığına tıklayın:

- Boyutlandırmak için **bir kenar veya köşe tutamacına tıklayın**, hareket ettirin ve tekrar tıklayın.
- Taşımak için **orta tutamaca tıklayın**, hareket ettirin ve tekrar tıklayın.
- Silmek için **Delete** veya **Backspace** tuşuna basın.
- Kesin bir ölçek (örn. 1:50) ayarlamak için kontrol çubuğundaki **ölçek seçiciyi** kullanın. Listede olmayan bir ölçeği açılır listenin altındaki alana doğrudan yazın — oran biçimi (`1:200`, `5:1`) veya ondalık (`0.005`) kabul edilir — ve **Enter** tuşuna basın.
- Yanlışlıkla değişikliği önlemek için kontrol çubuğundaki **Görünüm penceresi ölçeğini kilitle** düğmesini kullanın: kilitli pencere boyutlandırılamaz, taşınamaz, yakınlaştırılamaz, kaydırılamaz veya silinemez.

## Notlar

- ViewportRectangle yalnızca bir kağıt yerleşimi sekmesi etkinken kullanılabilir. Model uzayında çalıştırmak hata mesajı gösterir ve komuttan çıkar.
- Mevcut bir görünüm penceresini kopyalamak için [GörünümPenceresiKopyala](../viewport-copy/) kullanın.
