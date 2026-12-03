---
title: Lệnh Spline CV — Vẽ B-Spline Bằng Cách Đặt Điểm Kiểm Soát
description: Lệnh Spline CV vẽ B-spline bậc ba bằng cách đặt các điểm kiểm soát. Đường cong bị hút về phía các điểm kiểm soát nhưng chỉ đi qua điểm đầu và cuối (nút kẹp chặt). Mỗi điểm kéo CV có thể được kéo để định hình lại đường cong sau khi đặt. Hỗ trợ DXF đầy đủ dưới dạng thực thể SPLINE.
group: shapes
order: 8
---

# Spline CV

Lệnh `SplineĐiểmĐiềuKhiển` vẽ một **B-spline bậc ba** bằng cách đặt các điểm kiểm soát (CV). Đường cong kết quả bị hút về phía mỗi CV nhưng không đi qua chúng — ngoại trừ ở điểm đầu và điểm cuối, nơi **nút kẹp chặt** neo đường cong chính xác. Điều này cung cấp cho bạn kiểm soát hình dạng trực quan.

## Vẽ spline bằng điểm kiểm soát

1. Gõ `SplineĐiểmĐiềuKhiển` trong terminal hoặc nhấp nút **Spline CV** trên thanh công cụ.
2. **Nhấp để đặt điểm kiểm soát** — mỗi lần nhấp thêm một điểm.
3. Nhấn **Enter** hoặc **Space** để kết thúc (yêu cầu ít nhất 2 điểm).

Bản xem trước trực tiếp cập nhật khi bạn di chuyển con trỏ. Nhấn **Escape** để loại bỏ tất cả điểm đã đặt và thoát.

## Nhập tọa độ

Thay vì nhấp, gõ vị trí chính xác cho bất kỳ điểm nào: gõ X, nhấn `,`, gõ Y, nhấn **Enter**.

## Chỉnh sửa điểm kéo — định hình lại qua điểm kiểm soát

Một spline CV được chọn hiển thị một điểm kéo cho mỗi điểm kiểm soát:

| Điểm kéo | Vị trí | Tác dụng |
|----------|--------|---------|
| **Điểm kiểm soát** | Tại mỗi vị trí CV | Kéo để di chuyển CV đó — đường cong định hình lại về phía vị trí mới |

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
| [Move](../move/) | Dịch chuyển tất cả CV cùng một khoảng |
| [Copy](../copy/) | Tạo spline giống hệt tại vị trí mới |
| [Rotate](../rotate/) | Xoay tất cả CV quanh điểm cơ sở đã chọn |
| [Mirror](../mirror/) | Phản chiếu tất cả CV qua trục phản chiếu |
| [Scale](../scale/) | Chia tỉ lệ đồng đều tất cả CV từ điểm cơ sở |
| [Trim](../trim/) | Cắt spline tại các giao điểm của nó — mỗi mảnh là cùng một đường cong trên một đoạn nhỏ hơn |
| [Offset](../offset/) | Tạo spline cách spline này một khoảng đặt trước |
| [Delete](../delete/) | Xóa spline |

Spline hỗ trợ **Trim** và **Offset**, nhưng không hỗ trợ **Extend**.

## Spline CV vs Spline Fit — cái nào dùng

| | Spline CV | Spline Fit |
|---|------|------|
| Đường cong đi qua điểm | Chỉ đầu và cuối (kẹp chặt) | Mọi điểm đã nhấp chính xác |
| Kiểm soát hình dạng | Kéo CV về phía một vùng | Di chuyển điểm khớp mà đường cong phải chạm |
| Tác dụng chỉnh sửa điểm kéo | CV di chuyển → đường cong bị hút | Điểm khớp di chuyển → đường cong được tái nội suy |
| Tốt nhất cho | Đường cong thẩm mỹ mượt mà, đường tự do | Đường cong phải chạm tọa độ cụ thể |

## Tham khảo phím tắt

| Phím | Hành động |
|------|-----------|
| `0`–`9`, `.`, `-` | Bắt đầu nhập tọa độ X |
| `,` | Khóa X và chuyển sang nhập Y |
| `Backspace` | Xóa ký tự cuối |
| `Enter` / `Space` | Xác nhận tọa độ đã gõ (chỉ Enter), hoặc kết thúc spline nếu không có nhập liệu và ≥ 2 điểm tồn tại |
| `Escape` | Loại bỏ tất cả điểm và thoát |

## Thuộc tính

**Chung**: Color (256, ByLayer), Layer (`0`), Linetype (ByLayer), Linetype Scale (1), Thickness (0).

**Hình học**

| Thuộc tính | Ý nghĩa |
|------------|---------|
| Degree | Bậc đa thức — luôn là 3 (bậc ba) |
| Control Vertices | Tọa độ mọi CV |
| Fit Points | Trống với spline CV; chỉ có ở spline qua điểm |

## DXF — thực thể SPLINE (dạng điểm kiểm soát)

Spline CV được lưu dưới dạng thực thể `SPLINE` trong tệp DXF, lưu trữ bậc, vector nút và tất cả tọa độ điểm kiểm soát. `splineFlag` được đặt là `9` (spline CV) để dạng được bảo toàn khi tải lại.
