---
title: Lệnh Rectangle — Vẽ Hình Chữ Nhật Căn Chỉnh Trục
description: Lệnh Rectangle tạo một hình chữ nhật căn chỉnh trục từ hai góc đối diện. Kết quả là một LWPOLYLINE đóng với bốn đỉnh — giống hệt với bất kỳ đường đa đoạn nào khác sau khi đặt, vì vậy mọi lệnh chỉnh sửa đường đa đoạn đều áp dụng được.
group: shapes
order: 3
---

# Rectangle

Lệnh `HìnhChữNhật` vẽ một hình chữ nhật căn chỉnh trục được xác định bởi hai lần nhấp góc đối diện. Kết quả được lưu dưới dạng **`LWPOLYLINE` đóng** với bốn đỉnh — một ở mỗi góc. Không có loại thực thể hình chữ nhật riêng biệt: sau khi tạo, hình dạng hoạt động chính xác như bất kỳ [Polyline](../polyline/) nào khác và mọi lệnh chỉnh sửa đường đa đoạn đều áp dụng cho nó.

## Vẽ hình chữ nhật

1. Gõ `HìnhChữNhật` trong terminal hoặc nhấp nút **Rectangle** trên thanh công cụ.
2. **Nhấp góc đầu tiên**, hoặc gõ `X,Y` rồi nhấn **Enter** để nhập tọa độ chính xác.
3. **Nhấp góc đối diện** — hình chữ nhật được đặt ngay lập tức và lệnh kết thúc. Ở bước này cũng nhập tọa độ được. Hoặc nhấn `K` để thay vào đó nhập chiều rộng và chiều cao chính xác — xem [Nhập kích thước](#nhập-kích-thước) bên dưới.

```
  ● (nhấp lần 1)─────────────┐
  |                          |
  |  xem trước theo con trỏ  |
  |  sau bước 2              |
  └──────────────────────────● (nhấp lần 2)
```

Hai lần nhấp có thể là bất kỳ cặp góc đối diện nào; thứ tự không quan trọng.

## Nhập tọa độ

Ở một trong hai bước chọn góc, bạn có thể gõ vị trí chính xác:

1. Gõ giá trị X.
2. Nhấn `,` — terminal hiển thị `[X], [Y{cursor}]`.
3. Gõ giá trị Y.
4. Nhấn **Enter** để đặt góc.

## Nhập kích thước

Thay vì nhấp góc thứ hai, nhấn `K` ngay sau góc đầu tiên để chuyển sang nhập chiều rộng × chiều cao:

1. **Nhập chiều rộng** và nhấn **Enter**.
2. **Nhập chiều cao** và nhấn **Enter** — lời nhắc bây giờ yêu cầu bạn chọn hướng cho hình chữ nhật.
3. **Di chuyển con trỏ** quanh góc đầu tiên — hình chữ nhật được xem trước trực tiếp tại góc phần tư (trên-trái, trên-phải, dưới-trái, dưới-phải) mà con trỏ đang ở trên.
4. **Nhấp** để đặt nó theo hướng đó.

Nhấn `K` ở bước chọn hướng để tắt Nhập kích thước và quay lại chọn góc đối diện; nhấn `K` lần nữa để nhập lại chiều rộng và chiều cao, được điền sẵn giá trị bạn vừa gõ.

Chiều rộng và chiều cao được ghi nhớ từ hình chữ nhật cuối cùng bạn đã nhập kích thước: ở cả hai lời nhắc, giá trị trước đó xuất hiện điền sẵn và sẵn sàng để xác nhận bằng **Enter**, hoặc bạn có thể bắt đầu gõ để thay bằng số mới.

## Tham khảo phím tắt

| Phím | Hành động |
|------|-----------|
| `0`–`9`, `.`, `-` | Bắt đầu nhập tọa độ X, hoặc (ở chế độ Nhập kích thước) trường chiều rộng/chiều cao |
| `,` | Khóa X và chuyển sang nhập Y |
| `K` | Sau góc đầu tiên, bật Nhập kích thước; nhấn lần nữa để tắt |
| `Enter` / `Space` | Xác nhận tọa độ, chiều rộng hoặc chiều cao đã gõ |
| `Escape` | Hủy |

Các cạnh luôn nằm ngang và thẳng đứng — lệnh hình chữ nhật không có khóa góc.

## Chỉnh sửa điểm kéo — định hình lại sau khi tạo

Hình chữ nhật được chọn hiện điểm kéo ở mỗi đỉnh và ở giữa mỗi cạnh:

| Điểm kéo | Vị trí | Tác dụng |
|----------|--------|---------|
| **Góc** | Mỗi trong 4 đỉnh | Kéo để di chuyển đỉnh đó; hai cạnh liền kề kéo dài theo — góc đối diện vẫn cố định |
| **Điểm giữa cạnh** | Trung tâm của mỗi trong 4 cạnh | Kéo để dịch chuyển cả hai điểm cuối của cạnh đó cùng nhau, giữ độ dài và góc của cạnh |

Kéo điểm kéo góc sẽ biến hình chữ nhật thành tứ giác không vuông. Để đổi kích thước mà vẫn giữ hình chữ nhật, kéo điểm giữa cạnh thẳng ra ngoài, hoặc dùng [Stretch](../stretch/).

## Chọn hình chữ nhật

Vì hình chữ nhật là đa tuyến nên cách chọn giống nhau:

| Phương pháp | Hành vi |
|-------------|---------|
| **Nhấp** | Chọn nếu nhấp trúng một trong bốn cạnh |
| **Kéo sang phải** (nghiêm ngặt) | Cả bốn đỉnh phải nằm trong khung chọn |
| **Kéo sang trái** (giao cắt) | Bất kỳ cạnh nào cắt đường viền khung sẽ chọn cả hình |

## Các lệnh chỉnh sửa được hỗ trợ

Mọi lệnh chỉnh sửa đa tuyến đều áp dụng. Hình chữ nhật là đa tuyến khép kín, nên [Trim](../trim/) cắt được nó nhưng [Extend](../extend/) không có đầu mút nào để kéo dài:

| Lệnh | Tác dụng với hình chữ nhật |
|------|--------------------------|
| [Move](../move/) | Dịch chuyển tất cả bốn đỉnh |
| [Copy](../copy/) | Tạo hình chữ nhật giống hệt tại vị trí mới |
| [Rotate](../rotate/) | Xoay tất cả bốn đỉnh quanh điểm cơ sở |
| [Mirror](../mirror/) | Phản chiếu tất cả bốn đỉnh qua trục |
| [Scale](../scale/) | Chia tỉ lệ tất cả bốn đỉnh đồng đều |
| [Offset](../offset/) | Tạo hình chữ nhật song song (thu nhỏ hoặc mở rộng) |
| [Trim](../trim/) | Bỏ một đoạn giữa hai giao điểm, còn lại đa tuyến hở |
| [Fillet](../fillet/) | Bo tròn góc bằng cung tiếp tuyến |
| [Chamfer](../chamfer/) | Vát góc |
| [Explode](../explode/) | Tách hình chữ nhật thành bốn đường thẳng riêng |
| [Delete](../delete/) | Xóa hình chữ nhật |

## Thuộc tính

Khi chọn hình chữ nhật, bảng thuộc tính hiển thị các trường giống mọi đa tuyến:

**Chung**

| Thuộc tính | Mặc định | Ý nghĩa |
|------------|----------|---------|
| Color | 256 (ByLayer) | Chỉ số màu ACI |
| Layer | `0` | Lớp được gán |
| Linetype | ByLayer | Mẫu kiểu đường có tên |
| Linetype Scale | 1 | Hệ số tỉ lệ cho mẫu kiểu đường |
| Lineweight | ByLayer | Độ rộng nét trên màn hình và khi in |

**Hình học**

| Thuộc tính | Ý nghĩa |
|------------|---------|
| Closed | `true` với hình chữ nhật mới vẽ |
| Vertices | Tọa độ bốn góc |

## Rectangle vs Polyline vs Line

| | Rectangle | Polyline | Line |
|---|-----------|---------|------|
| Cách vẽ | 2 lần nhấp (góc) | Nhấp từng đỉnh | Nhấp từng đầu mút |
| Loại thực thể | `LWPOLYLINE` khép kín | `LWPOLYLINE` hở hoặc kín | `LINE` mỗi đoạn |
| Cạnh luôn vuông góc | Có (lúc tạo) | Không | Không |
| Trim / Extend | Chỉ Trim | Trim; Extend khi hở | Có |
| Tốt nhất cho | Hộp, khung, vùng chữ nhật | Đường bao và đường tùy ý | Đoạn riêng lẻ, đường dựng hình |

## DXF — thực thể LWPOLYLINE

Hình chữ nhật được lưu dưới dạng thực thể `LWPOLYLINE` đóng với bốn đỉnh. Tất cả thuộc tính — tọa độ đỉnh, màu, lớp, kiểu đường, tỉ lệ kiểu đường và độ dày nét — được bảo toàn đầy đủ.

Không có loại `RECTANGLE` riêng trong DXF. Khi mở lại tệp, hình hiện là đa tuyến khép kín bốn đỉnh chứ không phải hình chữ nhật. Mọi trình xem hoặc soạn thảo DXF hỗ trợ `LWPOLYLINE` (LibreCAD, FreeCAD, v.v.) sẽ hiển thị đúng.
