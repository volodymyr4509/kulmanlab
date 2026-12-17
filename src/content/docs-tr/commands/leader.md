---
title: Leader Komutu — Ok Ucu ve Metinli Çoklu Gösterge Çizgileri Çiz
description: "Leader komutu ok ucu, dirsek ve metinden oluşan çoklu gösterge çizer. Yeni göstergeler geçerli LiderStili değerlerini kullanır ve DXF'ye kaydedilir."
keywords: [CAD leader komutu, çoklu gösterge ek açıklaması, gösterge CAD, ok etiket ek açıklaması, dirsekli gösterge, metin yönü CAD, kulmanlab]
group: markup
order: 1
---

# Leader

`Kılavuz` komutu, dört adımda çoklu gösterge ek açıklaması çizer: bir özelliğe dokunan ok ucu, dirseğe bükülen gösterge çizgisi, metin çıpası ve yazılan etiket. Etiket metin düzenleyicide yazılır.

## Çoklu Göstergenin Anatomisi

```
  ◄── ok ucu  (adım 2 — özelliğe dokunur)
      \
       \  gösterge çizgisi
        \
         ●──── dirsek (adım 3) ──── metin çıpası (adım 4)
                                    Etiket metni  (adım 5)
```

- **Ok ucu** — ek açıklama yapılan özelliğe yerleştirilen sivri uç.
- **Dirsek** — gösterge çizgisinin metne doğru büküldüğü yön değişim noktası.
- **Metin çıpası** — etiketin konumlandırıldığı yer. Metin otomatik olarak sola veya sağa hizalanır.

## Gösterge Çizimi

1. Terminale `Kılavuz` yazın veya araç çubuğundaki **Leader** düğmesine tıklayın.
2. **Ok ucunu tıklayın** veya tam koordinat için `X,Y` yazıp **Enter** tuşuna basın.
3. **Dirseği tıklayın** — göstergadaki bükülme noktası. Açı kilidi uygulanır (**ANGL** ile ayarlanan adım, varsayılan 45°); kesin yerleştirme için bir uzunluk yazıp **Enter** tuşuna basın. Ya da mutlak koordinat girmek için `X,Y` yazın.
4. **Metin konumunu tıklayın** — etiketin çıpalanacağı yer. Aynı seçenekler geçerlidir: tıklayın, açı kilidi + uzunluk veya `X,Y`.
5. Metin konumunda açılan metin düzenleyicide **etiketi yazın**. Kaydetmek ve düzenleyiciyi kapatmak için **Escape** tuşuna basın.

## Koordinat Girişi (tüm nokta aşamaları)

Herhangi bir nokta seçim adımında (uç, dirsek, metin konumu) tıklamak yerine tam koordinat yazabilirsiniz:

1. X değerini yazın (rakamlar, `.` veya `-`).
2. `,` tuşuna basın — terminal, X'in kilitlendiğini onaylayan `[X], [Y{imleç}]` gösterir.
3. Y değerini yazın.
4. Noktayı yerleştirmek için **Enter** tuşuna basın.

## Açı Kilitleme (adım 3 ve 4)

Yerleştirilen her noktanın ardından, imleç yeterince uzakta olduğunda komut açı izleme adımına (varsayılan 45°) yakalanır. Kilitliyken:
- Önizleme eksene yakalanır.
- Bir uzunluk yazıp **Enter** tuşuna basarak bir sonraki noktayı tam o mesafeye yerleştirin.

Açı kilitleme ve koordinat girişi birbirini dışlar — önce `,` olmadan bir rakam yazdığınızda, komut bunu mesafe olarak yorumlar (açı kilidi etkin olmalıdır). Bunun yerine mutlak koordinat girmek için X numarasıyla başlayıp virgülle devam edin.

## Metin Etiketi Düzenleme

Etiket, [Text](../text/) komutunun kullandığı aynı [metin düzenleyicide](../../interface/text-editor/), **rich** modda yazılır: **Enter** satır sonu ekler, **Escape** ise etiketi kaydedip düzenleyiciyi kapatır.

## Otomatik Metin Yönü

Metin hizalaması, dirseğe göre imleç konumuna göre ayarlanır:

| İmleç konumu | Metin yönü |
|-----------------|---------------|
| Dirseğin **sağında** | Metin çıpasından soldan sağa |
| Dirseğin **solunda** | Sağdan sola (sağ taraftan çıpalı) |

El ile ayarlama gerekmez — imleci etiketin istediğiniz tarafa getirin ve otomatik olarak doğru hizalanır.

## Klavye Referansı

**Nokta aşamaları (uç, dirsek, metin konumu)**

| Tuş | İşlem |
|-----|--------|
| `0`–`9`, `.`, `-` | X koordinatı yazmaya başlar (ardından `,` ile X'i kilitle ve Y'ye geç) |
| `,` | X'i onaylar ve Y girişine geçer |
| `0`–`9`, `.`, `-` | Açı kilitliyken mesafe yazar |
| `Backspace` | Son girilen karakteri siler |
| `Enter` | Yazılan koordinatı veya mesafeyi onaylar |

Metin düzenleyici açıkken kendi tuşları geçerlidir — bkz. [Metin Düzenleyici](../../interface/text-editor/).

| Tuş | İşlem |
|-----|--------|
| `Escape` | Komutu iptal eder (nokta aşamaları) veya etiketi kaydeder (metin düzenleyici) |

## Mevcut Göstergeyi Düzenleme

Yerleştirilen göstergeye **çift tıklayarak** metin düzenleyiciyi **rich** modda yeniden açın. Rich modda kalın, italik, altı çizili ve üstü çizili ile karakter başına yazı tipi veya yükseklik geçersiz kılmaları uygulayabilir, `Enter` ile satır sonları ekleyebilirsiniz. Kaydetmek ve kapatmak için **Escape** tuşuna basın.

Tam referans için [Metin Düzenleyici — rich mode](../../interface/text-editor/#rich-mode) sayfasına bakın.

## Kolları Ekleme ve Kaldırma

- Mevcut göstergeye ekstra ok kolu eklemek için: [LeaderAdd](../leader-add/)
- İki veya daha fazla kolu olan göstergeden kol kaldırmak için: [LeaderRemove](../leader-remove/)
- Yeni kılavuzların ok başı, yatay bölüm, bağlantı ve metin varsayılanlarını seçmek için: [LeaderStyle](../leader-style/)

## DXF uyumluluğu

KulmanLab `MULTILEADER` nesnelerini ve adlandırılmış `MLEADERSTYLE` kayıtlarını okur ve yazar. Ok uçları, kollar, iniş geometrisi, metin ve biçimlendirmesi, bağlantı, dönüş ve çerçeve DXF'in desteklediği ölçüde korunur. Kılavuz adlandırılmış bir stile bağlı değildir: dışa aktarılan kılavuzlar `Standard` stiline başvurur.
