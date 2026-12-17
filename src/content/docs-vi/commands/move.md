---
title: Lệnh Move — Dịch Chuyển Thực Thể Đã Chọn Theo Điểm Cơ Sở
description: Lệnh Move dịch chuyển một hoặc nhiều thực thể đã chọn theo điểm cơ sở và điểm đích. Hỗ trợ chọn trước, khóa góc và nhập khoảng cách chính xác. Sau khi di chuyển, thực thể vẫn được chọn tại vị trí mới. Mọi loại thực thể đều được hỗ trợ.
group: edit
order: 1
---

# Move

Lệnh `DiChuyển` dịch chuyển các thực thể đã chọn từ điểm cơ sở đến điểm đích. Vector dịch chuyển từ cơ sở đến đích được áp dụng cho mọi thực thể đã chọn. Sau khi di chuyển, tất cả thực thể vẫn được chọn tại vị trí mới.

## Hai cách bắt đầu

**Chọn trước, sau đó di chuyển** — chọn thực thể trước, rồi kích hoạt:

1. Chọn một hoặc nhiều thực thể trên canvas.
2. Gõ `DiChuyển` trong terminal hoặc nhấp nút **Move** trên thanh công cụ.
3. **Nhấp điểm cơ sở**, hoặc gõ `X,Y` rồi nhấn **Enter** để nhập tọa độ chính xác.
4. **Nhấp điểm đích** — tất cả thực thể đã chọn dịch chuyển theo vector cơ sở→đích.

**Kích hoạt, sau đó chọn** — bắt đầu lệnh khi không có gì được chọn:

1. Gõ `DiChuyển` hoặc nhấp nút thanh công cụ.
2. **Chọn đối tượng** — nhấp để bật/tắt thực thể, hoặc kéo để chọn theo vùng.
3. Nhấn **Enter** hoặc **Space** để xác nhận lựa chọn.
4. **Nhấp điểm cơ sở**, sau đó **nhấp điểm đích**.

Bản xem trước bóng của mọi thực thể đã chọn theo con trỏ từ điểm cơ sở đến điểm đích.

## Nhập tọa độ

Ở bước điểm cơ sở hoặc điểm đích, gõ vị trí chính xác thay vì nhấp: gõ X, nhấn `,`, gõ Y, nhấn **Enter**.

## Khóa góc và khoảng cách chính xác

Sau khi đặt điểm cơ sở, lệnh theo dõi bước góc đặt bằng **ANGL** (mặc định 45°). Hướng **khóa** khi con trỏ đủ xa điểm cơ sở và cách trục không quá một kích thước điểm kéo. Khi bị khóa:
- Bản xem trước bóng bắt điểm vào trục.
- Gõ khoảng cách rồi nhấn **Enter** để di chuyển chính xác theo hướng bị khóa.
- Nhấp sẽ chiếu lên trục, nên điểm đích luôn nằm đúng trên trục.

| Phím | Hành động |
|------|-----------|
| `0`–`9`, `.` | Thêm vào giá trị khoảng cách |
| `-` | Khoảng cách âm — đảo ngược hướng dọc theo trục (chỉ là ký tự đầu tiên) |
| `Backspace` | Xóa ký tự cuối |
| `Enter` | Áp dụng di chuyển tại khoảng cách đã gõ |

## Tham khảo phím tắt

| Phím | Hành động |
|------|-----------|
| `Enter` / `Space` | Xác nhận lựa chọn và chuyển sang giai đoạn điểm cơ sở |
| `0`–`9`, `.`, `-` | Bắt đầu nhập tọa độ X, hoặc khoảng cách khi góc bị khóa |
| `,` | Khóa X và chuyển sang nhập Y |
| `Backspace` | Xóa ký tự cuối |
| `Enter` | Xác nhận tọa độ hoặc áp dụng di chuyển |
| `Escape` | Hủy và đặt lại |

## Kích hoạt Move từ điểm kéo

Nhấp **điểm kéo di chuyển** của một thực thể đang chọn — điểm giữa của [Line](../line/), tâm của [Circle](../circle/), [Arc](../arc/) hoặc [Ellipse](../ellipse/), điểm chèn của [Text](../text/), [Point](../point/) hoặc tham chiếu khối, hay điểm giữa của [Hatch](../hatch/) — sẽ tự khởi chạy Move, với điểm đó làm điểm cơ sở. Đây là cách nhanh nhất để dời một thực thể mà không qua bước chọn.

## Chọn trong lệnh

| Phương pháp | Hành vi |
|-------------|---------|
| **Nhấp** | Bật/tắt thực thể dưới con trỏ trong/ngoài vùng chọn |
| **Kéo sang phải** (nghiêm ngặt) | Thêm thực thể nằm trọn trong khung |
| **Kéo sang trái** (giao cắt) | Thêm thực thể giao với đường viền khung |
| **Enter** / **Space** | Xác nhận lựa chọn và chuyển sang giai đoạn điểm cơ sở |

## Sau khi di chuyển

Các thực thể vẫn được chọn tại vị trí mới, nên bạn có thể ngay lập tức:

- Chạy lại **Move** để dời thêm.
- Chạy [Copy](../copy/), [Rotate](../rotate/) hoặc [Scale](../scale/) mà không cần chọn lại.
- Nhấn **Delete** để xóa chúng.

## Move vs Copy

| | Move | Copy |
|---|------|------|
| Vị trí ban đầu | Bị bỏ trống — thực thể không còn ở đó | Được giữ lại — bản gốc vẫn ở chỗ cũ |
| Số lượng kết quả | Cùng số lượng thực thể | Thêm một bộ cho mỗi thao tác |
| Lựa chọn sau đó | Thực thể đã di chuyển được chọn tại vị trí mới | Không còn gì được chọn khi lệnh kết thúc |
| Tốt nhất cho | Định vị lại hình học | Nhân đôi hình học |

## Thực thể được hỗ trợ

Move hoạt động trên mọi loại thực thể: Line, Polyline, Rectangle, Circle, Arc, Ellipse, Text, Spline, Dimension, Leader và tất cả loại khác.
