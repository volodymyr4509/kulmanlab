---
title: "Lệnh ObjectSnapSettings — Cài đặt vẽ trong một cửa sổ"
description: "Lệnh ObjectSnapSettings mở cửa sổ Cài đặt vẽ — bắt điểm đối tượng, theo dõi góc, theo dõi bắt điểm đối tượng, lưới, nhập bằng bàn phím, lasso và hiển thị — mỗi cài đặt được giải thích cạnh danh sách kèm hình vẽ nhỏ."
keywords: ["cài đặt bắt điểm đối tượng CAD", "bắt tiếp tuyến CAD", "bắt vuông góc CAD", "cài đặt vẽ", "object snap", "kulmanlab"]
group: interface
order: 9
---

# Object Snap Settings

Lệnh `CàiĐặtBắtDính` mở cửa sổ **Cài đặt vẽ**, chứa các cài đặt vẽ của thanh điều khiển. Mỗi cài đặt được giải thích cạnh danh sách, kèm một hình vẽ nhỏ được vẽ đúng như cách canvas vẽ. Mở bằng nút bánh răng trên thanh điều khiển, hoặc gõ `CàiĐặtBắtDính`. Đổi một cài đặt ở đây giống như bật tắt nút của nó trên thanh và thấy ngay; **OK** giữ thay đổi, còn **Hủy** hoặc đóng cửa sổ khôi phục như trước.

## Các cài đặt

Cửa sổ có bốn nhóm. Trong **Bắt dính đối tượng**, mỗi bắt điểm được thụt vào bên dưới công tắc **OSNAP** và mờ đi khi công tắc đó tắt, vẫn giữ dấu tích để trở lại như trước.

### Bắt dính đối tượng

| Cài đặt | Tác dụng |
|---|---|
| `OSNAP` | Bật hoặc tắt cùng lúc mọi bắt điểm vào bản vẽ: điểm, giao điểm, tiếp tuyến, vuông góc, song song, phần kéo dài và điểm gần nhất. Mỗi loại giữ cài đặt riêng. Bắt lưới, theo dõi bắt điểm đối tượng và theo dõi góc không bị ảnh hưởng. Cũng bật tắt bằng **F3**. Bật theo mặc định. |
| `INT` | Con trỏ bắt vào nơi hai đường thẳng, cung, đường tròn hoặc hình khác cắt nhau. Khi con trỏ được giữ theo một góc, nó cũng bắt vào nơi hướng đó cắt qua thứ đã vẽ. Bật theo mặc định. |
| `TANG` | Khi đang vẽ một đường từ một điểm, đưa con trỏ tới gần nơi đường đó vừa chạm một đường tròn, cung, elip hoặc spline thì nó bắt dính vào đó. Dùng được trong Đường thẳng, Đa tuyến và các lệnh khác, và khi kéo đầu mút của đường thẳng hoặc đa tuyến. Tắt theo mặc định. |
| `PERP` | Khi đang vẽ một đường từ một điểm, đưa con trỏ lại gần đường thẳng, cung, đường tròn, elip, spline hoặc polyline và nó sẽ bắt vào nơi đường mới gặp nó theo góc vuông, được đánh dấu bằng một góc vuông màu xanh lục. Hoạt động trong Line, Polyline và các lệnh khác, khi kéo đầu mút của một đường hoặc polyline, và xuyên qua các khung nhìn của layout. Tắt theo mặc định. |
| `PAR` | Khi đang vẽ một đường từ một điểm, dừng con trỏ một lát trên một đường thẳng để đánh dấu nó bằng dấu cộng. Sau đó, khi đường mới chạy song song với nó, con trỏ được giữ trên một tia nét đứt có ghi góc của nó, và độ dài nhập vào đặt điểm ở khoảng cách đó. Dấu được giữ đến khi lệnh kết thúc. Hoạt động cả khi tắt theo dõi góc. Tắt theo mặc định. |
| `EXT` | Một đường thẳng, hoặc một đoạn thẳng của đa tuyến, kết thúc tại điểm mà lệnh vẽ từ đó hoặc tại một điểm đã ghim sẽ kéo dài qua đầu mút đó. Khi di chuyển ra ngoài dọc theo nó, con trỏ được giữ trên phần kéo dài nét chấm có ghi góc của nó, và bắt vào chỗ nó gặp những gì đã vẽ, chỗ hai phần kéo dài gặp nhau, và chỗ tia khóa góc cắt một trong số chúng. Độ dài gõ vào khi đang ở trên phần kéo dài đặt điểm vượt quá đầu mút của đường một khoảng đó. Tắt theo mặc định. |
| `NEAR` | Khi không có điểm bắt dính nào khác ở gần, con trỏ rơi vào điểm gần nhất của thứ nằm bên dưới: đường thẳng, cung, đường tròn, elip, spline hoặc đa tuyến, hoặc các đường của khối, kích thước hay đường dẫn chú thích. Dùng được trong mọi lệnh và khi kéo điểm nắm. Tắt theo mặc định. |

Một đa tuyến kín cũng bắt vào giữa vùng nó bao quanh, có tính cả các cung, nên một hình tròn trịa có được tâm thật của nó.

Các bắt điểm này cạnh tranh theo khoảng cách: cái gần con trỏ nhất thắng. Một điểm vuông góc dưới con trỏ thắng khóa song song, trừ khi đang gõ độ dài dọc theo tia.

### Theo dõi

| Cài đặt | Tác dụng |
|---|---|
| `ANGL` | Khi con trỏ tới gần một trong các góc này tính từ điểm cuối, nó khóa theo hướng đó, hiện bằng một tia nét đứt. Trong lúc khóa, gõ độ dài rồi nhấn Enter để đặt điểm ở khoảng cách đó. Khi có nhiều tia trong tầm — một bước góc, một đường đã đánh dấu, một phần kéo dài — tia gần con trỏ nhất thắng. |
| `OTRACK` | **Theo dõi bắt điểm đối tượng.** Để con trỏ dừng một chút trên điểm bắt dính để ghim nó, được đánh dấu bằng dấu cộng màu xanh lục. Điểm đã ghim phát ra các đường dẫn ngang và dọc, và con trỏ bắt dính vào chúng và vào chỗ chúng cắt nhau. Điểm ghim cuối cùng cũng có thể làm điểm bắt đầu: khi con trỏ khóa theo một góc từ nó, gõ độ dài rồi nhấn Enter để đặt điểm cách nó khoảng đó. |

### Lưới

| Cài đặt | Tác dụng |
|---|---|
| `GRID` | Hiện lưới nền. Khoảng cách của nó thay đổi khi thu phóng. Tắt nó không dừng việc bắt dính vào lưới. |
| `SNAP` | Con trỏ nhảy tới điểm lưới gần nhất, được đánh dấu bằng dấu cộng màu nhấn, nên các điểm bạn chọn rơi vào tọa độ chẵn. Bắt dính vào đối tượng gần con trỏ vẫn được ưu tiên. Bước lưới thay đổi theo mức thu phóng. |

### Nhập liệu và hiển thị

| Cài đặt | Tác dụng |
|---|---|
| `REL` | Điểm X,Y được gõ được đo từ điểm chọn gần nhất, như thể bắt đầu bằng @. Backspace xóa @ để dùng tọa độ của bản vẽ. Khi tắt, tự gõ @ để nhập độ dời. |
| `LASSO` | Nhấn và kéo trên vùng trống để vẽ một vòng lasso tự do quanh thứ bạn muốn thay vì hình chữ nhật. Những gì vòng bao lấy sẽ được chọn. |
| `LWT` | Vẽ các đường theo độ dày của chúng, nên đường nặng hơn trông dày hơn. Khi tắt, mọi đường đều mảnh, có thể giúp bản vẽ dày đặc dễ đọc hơn. |

**ANGL** có hàng riêng cho bước góc: chọn 10°, 20°, 30°, 45° hoặc 90°, hoặc chọn **Tùy chỉnh** và gõ bất kỳ góc nào từ 1° đến 180°.

## Trên thanh điều khiển

`LWT`, `GRID`, `SNAP`, `ANGL`, `REL`, `LASSO` và `OTRACK` là các nút trên thanh, được vẽ thành ký hiệu thay vì chữ: xám khi tắt, màu nhấn khi bật. Rê chuột lên một nút để xem tên của nó, và với `ANGL` là góc đang dùng. Các thẻ trong cửa sổ này gọi tên chính những nút đó. Trên layout có viewport được chọn, nút khóa và tỉ lệ viewport đứng đầu thanh. Các bắt điểm đối tượng nằm trong một danh sách sau nút có hình vuông và một điểm nắm nhỏ ở góc, trước các nút cô lập đối tượng và bánh răng; nút sáng lên khi bắt điểm đối tượng đang bật. Mỗi hàng của danh sách hiện dấu mà canvas dùng cho nó, tên của nó và một dấu tích. Một đường phân cách tách riêng **Bắt điểm đối tượng**, và các hàng bên dưới mờ đi khi nó tắt. Một hàng chỉ bỏ dấu tích thì không mờ đi; chỉ những hàng có công tắc phía trên đang tắt mới mờ. Nhấn **F3** bất cứ lúc nào, kể cả giữa lệnh hay khi đang gõ, để bật và tắt bắt điểm đối tượng.

Mặc định: bắt điểm đối tượng, giao điểm, hiển thị lưới, theo dõi bắt điểm đối tượng và độ dày nét đang bật; theo dõi góc bắt đầu ở 45°. Bắt lưới, tiếp tuyến, vuông góc, song song, kéo dài, gần nhất, nhập tương đối và lasso đang tắt. **Khôi phục mặc định** đưa mọi cài đặt về như lúc bắt đầu.

---

*Liên quan: [Theo dõi bắt điểm đối tượng](../../interface/vector-pins/), [Theo dõi khoảng cách](../../interface/distance-tracking/), [Lưới & Bắt Điểm](../../interface/grid-snap/), [Nhập tọa độ](../../interface/coordinate-entry/)*
