---
title: "ObjectSnapSettings Komutu — Çizim ayarları tek pencerede"
description: "ObjectSnapSettings komutu Çizim ayarları penceresini açar — nesne yakalama, açı izleme, pinler, ızgara, yazılan giriş, kement ve görünüm — her biri listenin yanında küçük bir çizimle açıklanır."
keywords: ["nesne yakalama ayarları CAD", "teğet yakalama CAD", "dik yakalama CAD", "çizim ayarları", "object snap", "kulmanlab"]
group: interface
order: 9
---


# Object Snap Settings

`NesneYakalamaAyarları` komutu, kontrol çubuğunun tüm ayarlarını bir arada tutan **Çizim ayarları** penceresini açar. Her ayar listenin yanında, tuvalin çizdiği biçimde çizilmiş küçük bir çizimle açıklanır. Kontrol çubuğundaki dişli düğmesiyle açın ya da `NesneYakalamaAyarları` yazın. Burada bir ayarı değiştirmek, çubuktaki düğmesini çevirmekle aynıdır.

## Ayarlar

Pencerenin dört grubu vardır. **Nesne yakalama** altında her yakalama **OSNAP** anahtarının altında girintili durur ve bu anahtar kapalıyken soluklaşır; işareti korunur, böylece eskisi gibi geri gelir.

### Nesne yakalama

| Ayar | Ne yapar |
|---|---|
| `OSNAP` | Çizime yapılan tüm yakalamaları tek seferde açar veya kapatır: noktalar, kesişimler, teğetler, dikler, paraleller, uzantılar ve en yakın noktalar. Her biri kendi ayarını korur. Izgara yakalama, iğneler ve açı izleme etkilenmez. **F3** ile de değiştirilir. Varsayılan olarak açıktır. |
| `INT` | İmleç iki çizginin, yayın, dairenin veya başka şeklin kesiştiği yere yakalanır. İmleç bir açıda tutulurken o yönün çizilmiş bir şeyi kestiği yere de yakalanır. Varsayılan olarak açıktır. |
| `TANG` | Bir noktadan çizgi çizilirken imleci, çizginin bir daireye, yaya, elipse veya eğriye tam değeceği yere getirin; orada yakalanır. Çizgi, Çoklu çizgi ve diğer komutlarda ve bir çizginin ya da çoklu çizginin ucu sürüklenirken çalışır. Varsayılan olarak kapalıdır. |
| `PERP` | Bir noktadan çizgi çizilirken imleci bir çizgi, yay, daire, elips, spline veya çoklu çizginin yakınına getirin; yeni çizginin onunla dik açıyla buluştuğu yere yakalanır ve yeşil bir dik açıyla işaretlenir. Line, Polyline ve diğer komutlarda, bir çizginin ya da çoklu çizginin ucunu sürüklerken ve yerleşim görünüm alanları üzerinden çalışır. Varsayılan olarak kapalıdır. |
| `PAR` | Bir noktadan çizgi çizilirken imleci düz bir çizginin üzerinde kısa bir süre bekleterek onu artı işaretiyle işaretleyin. Ardından yeni çizgi ona paralel gittiğinde imleç, açısı yazılı kesikli bir ışın üzerinde tutulur ve yazılan uzunluk noktayı o kadar uzağa koyar. İşaretler komut bitene kadar kalır. Açı izleme kapalıyken de çalışır. Varsayılan olarak kapalıdır. |
| `EXT` | Komutun çizdiği noktada ya da sabitlenmiş bir noktada biten düz bir çizgi veya düz bir çoklu çizgi parçası o ucun ötesine devam eder. Onun boyunca dışarı doğru ilerleyince imleç, açısı yazılı noktalı uzantı üzerinde tutulur ve çizilmiş bir şeyle buluştuğu yere, iki uzantının buluştuğu yere ve bir açı kilidinin ışınının birini kestiği yere yakalanır. Uzantı üzerindeyken yazılan uzunluk noktayı çizginin ucunun o kadar ötesine koyar. Varsayılan olarak kapalıdır. |
| `NEAR` | Yakında başka bir yakalama noktası yokken imleç, altındakinin en yakın noktasına oturur: çizgi, yay, daire, elips, eğri veya çoklu çizgi ya da bir blok, ölçü veya kılavuz çizgisinin çizgileri. Her komutta ve bir tutamaç sürüklenirken çalışır. Varsayılan olarak kapalıdır. |

Kapalı bir çoklu çizgi, çevrelediği alanın ortasına da yakalanır; yayları hesaba katılır, böylece yuvarlak bir şekil gerçek merkezini bulur.

Bu yakalamalar mesafeyle yarışır: imlece en yakın olan kazanır. İmlecin altındaki bir dik nokta, ışın boyunca bir uzunluk yazılmıyorsa paralel kilide üstün gelir.

### İzleme

| Ayar | Ne yapar |
|---|---|
| `ANGL` | İmleç son noktadan bu açılardan birine yaklaşınca o yönde kilitlenir; bu, kesikli bir ışınla gösterilir. Kilitliyken bir uzunluk yazıp Enter'a basarak noktayı o mesafeye koyun. Birkaç ışın erişimdeyse — bir açı adımı, işaretlenmiş bir çizgi, bir uzantı — imlece en yakın olan kazanır. |
| `PINS` | İmleci bir yakalama noktası üzerinde bir an bekleterek onu iğneleyin; yeşil bir artı ile işaretlenir. İğnelenmiş nokta yatay ve dikey kılavuz çizgileri yayar; imleç bunlara ve kesiştikleri yerlere yakalanır. |
| `DIST` | `PINS` altındadır ve iğneler kapalıyken soluklaşır. Son iğnelenen nokta başlangıç noktası olur: imleç iğneden bir açıya kilitlenince bir uzunluk yazıp Enter'a basarak noktayı ondan o mesafeye koyun. |

### Izgara

| Ayar | Ne yapar |
|---|---|
| `GRID` | Arka plan ızgarasını gösterir. Aralığı yakınlaştırdıkça değişir. Kapatmak ızgaraya yakalamayı durdurmaz. |
| `SNAP` | İmleç, vurgu renkli bir artıyla işaretlenmiş en yakın ızgara noktasına atlar, böylece seçtiğiniz noktalar yuvarlak koordinatlara düşer. İmlecin yakınındaki bir nesneye yakalama yine önceliklidir. Izgara aralığı yakınlaştırmayla değişir. |

### Giriş ve görüntü

| Ayar | Ne yapar |
|---|---|
| `REL` | Yazılan bir X,Y noktası, sanki @ ile başlıyormuş gibi son seçilen noktadan ölçülür. Geri tuşu, çizimin kendi koordinatlarındaki bir nokta için @ işaretini siler. Kapalıyken öteleme için @ işaretini kendiniz yazın. |
| `LASSO` | Dikdörtgen yerine istediğinizin etrafına serbest bir halka çizmek için boş alanda basılı tutup sürükleyin. Halkanın içine aldıkları seçilir. |
| `LWT` | Çizgileri çizgi kalınlıklarıyla çizer, böylece ağır çizgiler daha kalın görünür. Kapalıyken her çizgi ince çizilir, bu da yoğun bir çizimi okumayı kolaylaştırabilir. |

**ANGL**'nin adım için kendi satırı vardır: 10°, 20°, 30°, 45° veya 90° seçin ya da **Özel**'i seçip 1° ile 180° arasında herhangi bir açı yazın.

## Kontrol çubuğunda

`LWT`, `GRID`, `SNAP`, `ANGL`, `PINS`, `DIST`, `REL`, `LASSO` ve `LOCK` çubuktaki düğmelerdir; sözcük yerine işaret olarak çizilirler: kapalıyken gri, açıkken vurgu renginde. Adını görmek için üzerine gelin; `ANGL` için kullanılan açı da görünür. Bu penceredeki etiketler aynı düğmeleri adlandırır. Nesne yakalamalar, dişlinin yanında, köşesinde bir kare ve küçük bir tutamaç bulunan düğmenin arkasındaki bir listede durur; nesne yakalama açıkken yanar. Listenin her satırı, tuvalin onun için kullandığı işareti, adını ve bir onay işaretini gösterir. Bir ayırıcı **Nesne yakalama**'yı ayırır ve altındaki satırlar kapalıyken soluklaşır. Yalnızca işareti kaldırılmış bir satır soluklaşmaz; yalnızca üstündeki anahtarı kapalı olan satırlar soluklaşır. Nesne yakalamayı açıp kapatmak için komutun ortasında ya da yazarken bile her zaman **F3**'e basın.

Varsayılanlar: nesne yakalama, kesişim, ızgara görünümü, iğneler, mesafe izleme ve çizgi kalınlıkları açıktır; açı izleme 45°'de başlar. Izgara yakalama, teğet, dik, paralel, uzantı, en yakın, göreli giriş ve kement kapalıdır. **Varsayılanlara sıfırla** her ayarı başlangıçtaki haline döndürür.

---

*İlgili: [Vector Pins](../../interface/vector-pins/), [Mesafe takibi](../../interface/distance-tracking/), [Izgara ve Yakalama](../../interface/grid-snap/), [Koordinat girişi](../../interface/coordinate-entry/)*
