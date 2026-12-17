---
title: Lệnh ViewportCopy — Nhân Đôi Khung Nhìn trong KulmanLab CAD
description: Lệnh ViewportCopy nhân đôi khung nhìn đã chọn đến vị trí mới trong cùng bố cục, bảo toàn tỉ lệ và cài đặt khung nhìn mô hình. Hỗ trợ nhập tọa độ chính xác, khóa góc và nhập khoảng cách đã gõ.
group: layouts
order: 2
---

# ViewportCopy

Lệnh `SaoChépKhungNhìn` sao chép một khung nhìn đến vị trí mới, bảo toàn tỉ lệ và tâm mô hình của nó. Chỉ khả dụng trong không gian bố cục.

## Sao chép khung nhìn

1. Chuyển sang tab bố cục giấy.
2. Tùy chọn nhấp viền khung nhìn để chọn trước.
3. Gõ `SaoChépKhungNhìn` trong terminal hoặc nhấp **Sao chép khung nhìn** trong bảng Viewport bên trái.
4. Nếu không có khung nhìn nào được chọn trước, **nhấp viền khung nhìn** cần sao chép.
5. **Nhấp điểm cơ sở** — tham chiếu cho dịch chuyển. Hoặc gõ `X,Y` rồi nhấn **Enter**.
6. **Nhấp điểm đích** — khung nhìn được đặt tại khoảng lệch cơ sở→đích. Hoặc dùng nhập tọa độ / khóa góc.

Sau khi đặt, lệnh vẫn hoạt động — nhấp điểm đích khác để đặt bản sao khác của cùng khung nhìn. Nhấn **Enter**, **Space** hoặc **Escape** để kết thúc.

## Nhập tọa độ

Ở bước điểm cơ sở và điểm đích, bạn có thể gõ tọa độ chính xác: gõ X, nhấn `,`, gõ Y, nhấn **Enter**.

## Khóa góc và khoảng cách chính xác

Sau khi điểm cơ sở được đặt, lệnh bắt điểm vào bước theo dõi góc (mặc định 45°) khi con trỏ căn chỉnh. Khi bị khóa:

- Bản xem trước bắt điểm vào trục.
- Gõ khoảng cách rồi nhấn **Enter** để đặt bản sao chính xác ở khoảng lệch đó theo hướng bị khóa.

| Phím | Hành động |
|------|-----------|
| `0`–`9`, `.` | Thêm chữ số vào khoảng cách |
| `-` | Khoảng cách âm (đảo hướng; chỉ là ký tự đầu tiên) |
| `Backspace` | Xóa ký tự cuối |
| `Enter` | Đặt bản sao ở khoảng cách đã gõ |

## Tham khảo phím tắt

| Phím | Hành động |
|------|-----------|
| `0`–`9`, `.`, `-` | Bắt đầu nhập tọa độ X, hoặc khoảng cách khi góc bị khóa |
| `,` | Khóa X và chuyển sang nhập Y |
| `Enter` | Xác nhận tọa độ hoặc khoảng cách đã gõ |
| `Enter` / `Space` | Kết thúc (khi không có nhập liệu nào đang diễn ra) |
| `Escape` | Hủy và đặt lại |

## Ghi chú

- ViewportCopy chỉ khả dụng khi tab bố cục giấy đang hoạt động.
- Khung nhìn được sao chép kế thừa cùng tỉ lệ, tâm mô hình, trạng thái khóa và kích thước với bản gốc.
- Để tạo khung nhìn mới từ đầu, dùng [ViewportRectangle](../viewport-rectangle/).
