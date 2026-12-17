---
title: Lệnh Spline Fit — Vẽ Spline Nội Suy Qua Các Điểm Đã Nhấp
description: Lệnh Spline Fit vẽ spline bậc ba đi qua mọi điểm bạn nhấp chính xác. Bên trong đường cong được lưu với cả điểm khớp và điểm kiểm soát được tính toán. Kéo điểm kéo điểm khớp sẽ tái nội suy toàn bộ đường cong. Hỗ trợ DXF đầy đủ dưới dạng thực thể SPLINE.
group: shapes
order: 9
---

# Spline Fit

Lệnh `SplineĐiểmQua` vẽ spline bậc ba đi qua mọi điểm bạn nhấp — đường cong nội suy. Không giống như [Spline CV](../spline-cv/), nơi đường cong chỉ bị hút về phía các điểm kiểm soát, ở đây đường cong bị buộc phải chạm vào từng tọa độ đã nhấp chính xác. Bên trong, trình soạn thảo tính các điểm kiểm soát để đạt điều đó và lưu chúng cùng điểm khớp trong tệp DXF.

## Vẽ spline qua điểm khớp

1. Gõ `SplineĐiểmQua` trong terminal hoặc nhấp nút **Spline Fit** trên thanh công cụ.
2. **Nhấp để đặt điểm khớp** — đường cong sẽ đi qua mỗi điểm. Hoặc gõ `X,Y` rồi nhấn **Enter** để nhập tọa độ chính xác.
3. Nhấn **Enter** hoặc **Space** để kết thúc (yêu cầu ít nhất 2 điểm).

```
  ●──────●──────●──────●  ← đường cong đi đúng qua từng điểm nhấp
  p1     p2     p3     p4
```

Bản xem trước trực tiếp hiển thị đường cong nội suy hiện tại khi bạn di chuyển con trỏ. Nhấn **Escape** để loại bỏ tất cả điểm và thoát.

## Nhập tọa độ

Thay vì nhấp, gõ vị trí chính xác cho bất kỳ điểm khớp nào:

1. Gõ giá trị X.
2. Nhấn `,` — terminal hiển thị `[X], [Y{cursor}]`.
3. Gõ giá trị Y.
4. Nhấn **Enter** để đặt điểm.

## Tham khảo phím tắt

| Phím | Hành động |
|------|-----------|
| `0`–`9`, `.`, `-` | Bắt đầu nhập tọa độ X |
| `,` hoặc `Space` | Khóa X và chuyển sang nhập Y |
| `Backspace` | Xóa ký tự cuối |
| `Enter` / `Space` | Xác nhận tọa độ đã gõ, hoặc kết thúc spline nếu không có nhập liệu và ≥ 2 điểm tồn tại |
| `Escape` | Loại bỏ tất cả điểm và thoát |

## Chỉnh sửa điểm kéo — định hình lại qua điểm khớp

Một spline fit được chọn hiển thị một điểm kéo cho mỗi điểm khớp:

| Điểm kéo | Vị trí | Tác dụng |
|----------|--------|---------|
| **Điểm khớp** | Tại mỗi vị trí đã nhấp | Kéo để di chuyển điểm khớp đó — toàn bộ đường cong được tái nội suy để đi qua vị trí mới |

Kéo một điểm kéo sẽ tái khớp toàn bộ đường cong, không chỉ các đoạn lân cận. Điều này khác với đa tuyến, nơi di chuyển một đỉnh chỉ đổi hai đoạn kề.

Không có điểm kéo "di chuyển cả spline". Để dời cả spline, dùng lệnh [Move](../move/).

## Chọn spline

| Phương pháp | Hành vi |
|-------------|---------|
| **Nhấp** | Chọn nếu nhấp gần bất kỳ điểm nào trên đường cong |
| **Kéo sang phải** (nghiêm ngặt) | Mọi điểm mẫu dọc đường cong phải nằm trong khung |
| **Kéo sang trái** (giao cắt) | Bất kỳ phần nào của đường cong cắt đường viền khung sẽ chọn nó |

## Các lệnh chỉnh sửa được hỗ trợ

| Lệnh | Tác dụng với spline |
|------|---------------------|
| [Move](../move/) | Dịch chuyển tất cả điểm khớp và CV cùng một khoảng |
| [Copy](../copy/) | Tạo spline giống hệt tại vị trí mới |
| [Rotate](../rotate/) | Xoay tất cả điểm khớp quanh điểm cơ sở đã chọn |
| [Mirror](../mirror/) | Phản chiếu tất cả điểm khớp qua trục phản chiếu |
| [Scale](../scale/) | Chia tỉ lệ đồng đều tất cả điểm khớp từ điểm cơ sở |
| [Trim](../trim/) | Cắt spline tại các giao điểm của nó — mỗi mảnh là cùng một đường cong trên một đoạn nhỏ hơn, và là spline điểm kiểm soát không có điểm khớp |
| [Offset](../offset/) | Tạo spline cách spline này một khoảng đặt trước |
| [Delete](../delete/) | Xóa spline |

Spline hỗ trợ **Trim** và **Offset**, nhưng không hỗ trợ **Extend**.

## Thuộc tính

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
| Degree | Bậc đa thức — 3 (bậc ba) với spline vẽ bằng lệnh này; spline nhập vào giữ bậc của nó |
| Fit Points | Tọa độ mọi điểm đi qua đã nhấp |
| Control Vertices | Các CV được tính bên trong để vẽ đường cong |

## Spline Fit vs Spline CV — cái nào dùng

| | Spline Fit | Spline CV |
|---|------|------|
| Đường cong đi qua điểm | Mọi điểm đã nhấp chính xác | Chỉ đầu và cuối (kẹp chặt) |
| Tác dụng chỉnh sửa điểm kéo | Điểm khớp di chuyển → toàn bộ đường cong tái nội suy | CV di chuyển → đường cong bị hút |
| Khả năng dự đoán hình dạng | Cao — đường cong theo các lần nhấp | Thấp hơn — đường cong chậm theo CV |
| Tốt nhất cho | Đường cong phải chạm tọa độ cụ thể | Đường cong thẩm mỹ mượt mà, đường tự do |

## DXF — thực thể SPLINE (dạng điểm khớp)

Spline fit được lưu dưới dạng thực thể `SPLINE` trong tệp DXF, lưu cả tọa độ điểm khớp và điểm kiểm soát được tính. Điểm khớp được giữ khi tải lại nên vẫn là các điểm kéo chỉnh sửa được. Mọi thuộc tính — màu, lớp, kiểu đường, tỉ lệ kiểu đường và độ dày nét — được bảo toàn. Các ứng dụng DXF hỗ trợ spline điểm khớp (LibreCAD, FreeCAD) sẽ hiện điểm khớp làm dữ liệu chỉnh sửa chính.
