---
title: LeaderRemove Komutu — KulmanLab CAD'de Göstergeden Ok Kolu Kaldır
description: LeaderRemove komutu, iki veya daha fazla kollu çok segmentli göstergeden bir ok kolunu kaldırır. Kaldırılacak kola imleci yaklaştırın — en yakın kol vurgulanır. Geçiş bölgesi, metin ve diğer tüm kollar korunur.
keywords: [CAD leader remove komutu, gösterge kolu kaldır CAD, MLEADER oku sil, kulmanlab]
group: markup
order: 3
---

# LeaderRemove

`KılavuzKolunuSil` komutu, mevcut çok segmentli göstergeden bir ok kolunu kaldırır. Metin etiketi, geçiş bölgesi ve diğer tüm koller korunur — yalnızca seçilen kol kaldırılır. Tek kollu çok segmentli göstergenin bu kolu kaldırılamaz.

## Kol Kaldırma

1. Terminale `KılavuzKolunuSil` yazın.
2. İki veya daha fazla kollu **çok segmentli göstergeye tıklayın**. Tıklanan göstergenin yalnızca bir kolu varsa, terminal hata gösterir ve doğru seçimi bekler.
3. **İmleci kaldırmak istediğiniz kola yaklaştırın** — en yakın kol işaretleyiciyle vurgulanır.
4. **Tıklayın** ve o kolu kaldırın.

Kol kaldırılır ve komut aynı kılavuzda kalır; böylece onun başka kollarını da kaldırabilirsiniz. Tek kol kaldığında kendiliğinden sona erer; daha erken bitirmek için **Enter**, **Boşluk** veya **Escape** tuşuna basın. Başka bir kılavuz üzerinde çalışmak için komutu yeniden çalıştırın.

```
  Önce:                          Sonra:
  ◄── kol 1                  ◄── kol 1
       \                              \
        ●──── geçiş ──── metin       ●──── geçiş ──── metin
       /
  kol 2 ──►  ← bu kol kaldırıldı
```

## En Yakın Kolun Belirlenmesi

Komut, imlecten her kolun segmentlerine (son kol noktasından geçiş bölgesine olan segment dahil) dik mesafeyi ölçer. En küçük mesafeli kol vurgulanır ve tıklandığında kaldırılır.

## Klavye Referansı

| Tuş | İşlem |
|-----|-------|
| `Enter` / `Boşluk` | Kol kaldırmayı tamamlar |
| `Escape` | İptal eder ve sıfırlar |

## Notlar

- **Yalnızca tek kolu olan** gösterge korunur — kaldırmadan önce bir kol eklemeniz gerekir.
- Hangi kol kaldırılırsa kaldırılsın geçiş bölgesi konumu ve metin içeriği her zaman korunur.

## İlgili Komutlar

| Komut | Ne yapar |
|-------|----------|
| [Leader](../leader/) | Sıfırdan yeni gösterge oluşturur |
| [LeaderAdd](../leader-add/) | Mevcut göstergeye kol ekler |
