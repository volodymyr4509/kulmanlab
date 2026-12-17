---
title: Lệnh Spline CV — Vẽ B-Spline Bằng Cách Đặt Điểm Kiểm Soát
description: Lệnh Spline CV vẽ B-spline bậc ba bằng cách đặt các điểm kiểm soát. Đường cong bị hút về phía các điểm kiểm soát nhưng chỉ đi qua điểm đầu và cuối (nút kẹp chặt). Mỗi điểm kéo CV có thể được kéo để định hình lại đường cong sau khi đặt. Hỗ trợ DXF đầy đủ dưới dạng thực thể SPLINE.
group: shapes
order: 8
---

# Spline CV

Lệnh `SplineĐiểmĐiềuKhiển` vẽ một **B-spline bậc ba** bằng cách đặt các điểm kiểm soát (CV). Đường cong kết quả bị hút về phía mỗi CV nhưng không đi qua chúng — ngoại trừ ở điểm đầu và điểm cuối, nơi **nút kẹp chặt** neo đường cong chính xác. Điều này cung cấp cho bạn kiểm soát hình dạng trực quan.

## Vẽ spline bằng điểm kiểm soát

1. Gõ `SplineĐiểmĐiềuKhiển` trong terminal hoặc nhấp nút **Spline Control Vertices** trên thanh công cụ.
2. **Nhấp để đặt điểm kiểm soát** — mỗi lần nhấp thêm một điểm. Hoặc gõ `X,Y` rồi nhấn **Enter** để nhập tọa độ chính xác.
3. Nhấn **Enter** hoặc **Space** để kết thúc (yêu cầu ít nhất 2 điểm).

```
  CV ●         ● CV
      \       /
       \     /    ← đường cong bị hút về các CV
        \   /         nhưng không đi qua chúng
  CV ●   ●   ● CV (đầu/cuối: đường cong chạm tại đây)
```

Bản xem trước trực tiếp cập nhật khi bạn di chuyển con trỏ. Nhấn **Escape** để loại bỏ tất cả điểm đã đặt và thoát.

## Nhập tọa độ

Thay vì nhấp, gõ vị trí chính xác cho bất kỳ điểm kiểm soát nào:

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
| Control Vertices | Tọa độ mọi CV |
| Fit Points | Trống với spline CV; chỉ có ở spline qua điểm |

## Spline CV vs Spline Fit — cái nào dùng

| | Spline CV | Spline Fit |
|---|------|------|
| Đường cong đi qua điểm | Chỉ đầu và cuối (kẹp chặt) | Mọi điểm đã nhấp chính xác |
| Kiểm soát hình dạng | Kéo CV về phía một vùng | Di chuyển điểm khớp mà đường cong phải chạm |
| Tác dụng chỉnh sửa điểm kéo | CV di chuyển → đường cong bị hút | Điểm khớp di chuyển → đường cong được tái nội suy |
| Tốt nhất cho | Đường cong thẩm mỹ mượt mà, đường tự do | Đường cong phải chạm tọa độ cụ thể |

## DXF — thực thể SPLINE (dạng điểm kiểm soát)

Spline CV được lưu dưới dạng thực thể `SPLINE` trong tệp DXF, lưu bậc, vector nút và tọa độ mọi điểm kiểm soát. Mọi thuộc tính — màu, lớp, kiểu đường, tỉ lệ kiểu đường và độ dày nét — được bảo toàn. Dạng được giữ khi tải lại, vì spline CV không mang điểm khớp. Mọi ứng dụng DXF hỗ trợ `SPLINE` với dữ liệu CV đều đọc đúng.
