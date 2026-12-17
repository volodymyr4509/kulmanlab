---
title: Lệnh Line — Vẽ, Nối Tiếp, Cắt và Kéo Dài Đường Thẳng
description: Lệnh Line vẽ các đoạn đường thẳng riêng lẻ có thể nối tiếp đầu cuối. Chuỗi có thể được đóng hoặc hoàn tác ngay khi vẽ. Hỗ trợ DXF đầy đủ dưới dạng thực thể LINE.
group: shapes
order: 1
---

# Line

Lệnh `ĐườngThẳng` vẽ các đoạn đường thẳng riêng lẻ được lưu dưới dạng thực thể `LINE` riêng biệt trong mô hình DXF. Sau mỗi đoạn, lệnh vẫn hoạt động và tái sử dụng điểm cuối làm điểm bắt đầu mới, vì vậy bạn có thể xây dựng các đường nối tiếp từng đoạn một. Không giống như [Polyline](../polyline/), các đường thẳng nối tiếp vẫn là thực thể độc lập — mỗi cái có thể được cắt, kéo dài hoặc xóa mà không ảnh hưởng đến các đường lân cận.

## Vẽ đường thẳng

1. Gõ `ĐườngThẳng` trong terminal hoặc nhấp nút **Line** trên thanh công cụ.
2. **Nhấp điểm bắt đầu**, hoặc gõ `X,Y` rồi nhấn **Enter** để nhập tọa độ chính xác.
3. **Nhấp điểm cuối** — đoạn được đặt và điểm cuối trở thành điểm bắt đầu mới. Có thể nhập tọa độ tương tự.
4. Tiếp tục nhấp (hoặc gõ) để nối thêm đoạn.
5. Nhấn **Enter**, **Space**, hoặc **Escape** để dừng.

```
  ●──────────●──────────●──────────●
 đầu       nhấp lần 2  nhấp lần 3  Enter/Space để kết thúc
            (tự thành điểm đầu tiếp theo)
```

Chỉ cần một đoạn? Nhấn **Enter**, **Space** hoặc **Escape** ngay sau bước 3.

## Đóng và Hoàn tác

Khi đang nối tiếp, lời nhắc đưa ra các tùy chọn trong ngoặc vuông; gõ chữ cái tương ứng:

- **Hoàn tác** (`H`), từ đoạn đầu tiên trở đi, xóa đường cuối và tiếp tục từ điểm đầu của nó. Đây là hoàn tác thật, nên `Ctrl+Z` sẽ không đưa đường đó trở lại.
- **Đóng** (`D`), từ đoạn thứ hai trở đi, vẽ một đường về nơi chuỗi bắt đầu và kết thúc lệnh.

Chữ cái theo ngôn ngữ giao diện.

## Nhập tọa độ

Thay vì nhấp, gõ vị trí chính xác cho điểm đầu hoặc bất kỳ điểm tiếp theo:

1. Gõ giá trị X (chữ số, `.` hoặc `-`).
2. Nhấn `,` — terminal hiển thị `[X], [Y{con trỏ}]`.
3. Gõ giá trị Y.
4. Nhấn **Enter** để đặt điểm.

## Khóa góc và nhập độ dài chính xác

Khi bạn di chuyển con trỏ sau khi đặt một điểm, lệnh theo dõi bước góc đặt bằng **ANGL** trên thanh điều khiển (mặc định 45°: 0°, 45°, 90°, …; cũng có thể là 10°, 20°, 30°, 90°, góc tùy chỉnh hoặc tắt). Góc **khóa** khi:

- con trỏ cách điểm neo ít nhất **2 × kích thước điểm kéo**, **và**
- khoảng cách vuông góc tới hướng gần nhất không quá **1 kích thước điểm kéo**.

Khi khóa, bản xem trước bắt vào trục và bạn có thể nhập độ dài chính xác:

| Phím | Hành động |
|------|-----------|
| `0`–`9`, `.` | Thêm chữ số vào giá trị độ dài |
| `-` | Độ dài âm — đảo ngược hướng dọc theo trục (chỉ là ký tự đầu tiên) |
| `Backspace` | Xóa ký tự cuối |
| `Enter` | Đặt điểm cuối tại khoảng cách đã gõ |

Giá trị đang gõ hiển thị trực tiếp trong terminal. Nhấp khi đang khóa thì điểm nhấp được chiếu lên trục, nên điểm cuối luôn nằm đúng trên trục. Di con trỏ trở lại gần điểm neo sẽ nhả khóa.

## Chỉnh sửa điểm kéo — kéo dài điểm cuối

| Điểm kéo | Vị trí | Tác dụng |
|----------|--------|---------|
| **Bắt đầu** | Điểm cuối đầu tiên | Kéo để định vị lại — điểm cuối vẫn cố định |
| **Điểm giữa** | Trung tâm đường thẳng | Kích hoạt **Move** cho toàn bộ đường thẳng |
| **Cuối** | Điểm cuối thứ hai | Kéo để định vị lại — điểm bắt đầu vẫn cố định |

## Tham khảo phím tắt

| Phím | Hành động |
|------|-----------|
| `0`–`9`, `.`, `-` | Bắt đầu nhập tọa độ X, hoặc khoảng cách khi góc bị khóa |
| `,` | Khóa X và chuyển sang nhập Y |
| `H` | Hoàn tác đoạn cuối (từ đoạn đầu tiên, khi không đang nhập) |
| `D` | Đóng chuỗi và thoát (từ đoạn thứ hai, khi không đang nhập) |
| `Backspace` | Xóa ký tự cuối |
| `Enter` | Xác nhận tọa độ hoặc độ dài, hoặc kết thúc chuỗi |
| `Space` | Giống như `Enter` — kết thúc chuỗi, trừ khi đang nhập độ dài, trong trường hợp đó nó xác nhận độ dài đó thay vào |
| `Escape` | Kết thúc chuỗi và thoát |

Kéo một điểm cuối không bao giờ ảnh hưởng đến điểm kia. Điều này khác với chỉnh sửa điểm kéo của [Polyline](../polyline/), nơi di chuyển một đỉnh làm đổi hình cả đường.

## Chọn đường thẳng

| Phương pháp | Hành vi |
|-------------|---------|
| **Nhấp** | Chọn đường nếu điểm nhấp nằm trong khoảng bắt của đoạn |
| **Kéo sang phải** (nghiêm ngặt) | Chỉ chọn khi cả hai điểm cuối nằm trong khung |
| **Kéo sang trái** (giao cắt) | Chọn nếu bất kỳ phần nào của đoạn cắt đường viền khung |

## Các lệnh chỉnh sửa được hỗ trợ

Đường thẳng dùng được với [Trim](../trim/), [Extend](../extend/) và mọi lệnh biến đổi tiêu chuẩn:

| Lệnh | Tác dụng với đường thẳng |
|------|------------------------|
| [Move](../move/) | Dịch chuyển cả hai điểm cuối |
| [Copy](../copy/) | Tạo đường thẳng giống hệt tại vị trí mới |
| [Rotate](../rotate/) | Xoay cả hai điểm cuối quanh điểm cơ sở |
| [Mirror](../mirror/) | Phản chiếu cả hai điểm cuối qua trục |
| [Scale](../scale/) | Chia tỉ lệ cả hai điểm cuối đồng đều |
| [Offset](../offset/) | Tạo đường thẳng song song ở khoảng cách cố định |
| [Trim](../trim/) | Cắt đường thẳng tại giao điểm |
| [Extend](../extend/) | Kéo dài điểm cuối gần nhất đến ranh giới |
| [Fillet](../fillet/) | Nối đường thẳng với thực thể khác bằng cung tiếp tuyến hoặc góc nhọn |
| [Chamfer](../chamfer/) | Vát góc với đường thẳng hoặc polyline khác |
| [Delete](../delete/) | Xóa đường thẳng khỏi bản vẽ |

## Thuộc tính

Khi một đường được chọn, bảng thuộc tính hiển thị mọi trường mà bản ghi DXF `LINE` mang theo:

**Chung**

| Thuộc tính | Mặc định | Ý nghĩa |
|------------|----------|---------|
| Color | 256 (ByLayer) | Chỉ số màu ACI |
| Layer | `0` | Gán lớp |
| Linetype | ByLayer | Kiểu đường nét có tên |
| Linetype Scale | 1 | Hệ số tỉ lệ trên kiểu đường nét |
| Lineweight | ByLayer | Độ rộng nét trên màn hình và khi in |

**Hình học**

| Thuộc tính | Ý nghĩa |
|------------|---------|
| Start X / Start Y | Tọa độ điểm cuối thứ nhất |
| End X / End Y | Tọa độ điểm cuối thứ hai |

Mọi trường đều sửa trực tiếp được trong bảng mà không cần chạy lại lệnh.

## Line vs Polyline — khi nào dùng cái nào

| | Line | Polyline |
|---|------|---------|
| Số thực thể | Một `LINE` mỗi đoạn | Một `LWPOLYLINE` cho cả đường |
| Trim / Extend | Có | Có |
| Hình khép kín | Không | Có (cờ đóng) |
| Chỉnh bằng điểm kéo | Kéo từng điểm cuối | Di chuyển bất kỳ đỉnh nào |
| Tốt nhất cho | Đường dựng hình, đoạn đơn, hình bạn sẽ cắt xén | Đường bao, hình bạn giữ nguyên khối |

## DXF — thực thể LINE

Đường thẳng được lưu dưới dạng thực thể `LINE` trong tệp DXF. Mỗi thuộc tính — tọa độ bắt đầu/cuối, màu sắc, lớp, kiểu đường, tỉ lệ kiểu đường và độ dày nét — được lưu trữ đầy đủ và không bị mất.
