---
title: Lệnh ViewportRectangle — Tạo Khung Nhìn Trong Bố Cục
description: Lệnh ViewportRectangle tạo khung nhìn trong bố cục giấy bằng cách chọn hai góc đối diện. Khung nhìn hiển thị các thực thể không gian mô hình theo tỉ lệ mặc định của bố cục.
group: layouts
order: 1
---

# ViewportRectangle

Lệnh `KhungNhìnChữNhật` tạo một khung nhìn mới trong bố cục giấy đang hoạt động bằng cách chọn hai góc đối diện. Chỉ khả dụng trong không gian bố cục.

## Tạo khung nhìn

1. Chuyển sang bố cục giấy bằng tab ở dưới cùng của màn hình.
2. Gõ `KhungNhìnChữNhật` trong terminal hoặc nhấp nút **Khung nhìn mới** trong bảng Viewport bên trái.
3. **Nhấp góc đầu tiên**, hoặc gõ `X,Y` rồi nhấn **Enter** để nhập tọa độ chính xác.
4. **Nhấp góc đối diện** — khung nhìn được đặt ngay lập tức. Ở bước này cũng nhập tọa độ được.

Khung nhìn mới hiển thị không gian mô hình theo tỉ lệ mặc định của bố cục, lấy gốc tọa độ (0,0) làm tâm. Khi khung nhìn được chọn, dùng bánh xe cuộn bên trong để phóng to, kéo chuột giữa để di chuyển mô hình, hoặc [Fit](../fit/) để vừa toàn bộ mô hình vào đó.

## Nhập tọa độ

Ở một trong hai bước chọn góc, bạn có thể gõ tọa độ chính xác:

1. Gõ giá trị X.
2. Nhấn `,` — terminal hiển thị `[X], [Y{cursor}]`.
3. Gõ giá trị Y.
4. Nhấn **Enter** để đặt điểm.

## Chỉnh sửa khung nhìn

Sau khi đặt khung nhìn, nhấp vào viền của nó để chọn:

- **Nhấp điểm kéo ở cạnh hoặc góc**, di chuyển rồi nhấp lại để đổi kích thước.
- **Nhấp điểm kéo trung tâm**, di chuyển rồi nhấp lại để dời nó.
- Nhấn **Delete** hoặc **Backspace** để xóa.
- Dùng **bộ chọn tỉ lệ** trong thanh điều khiển để đặt tỉ lệ chính xác (ví dụ: 1:50). Để nhập tỉ lệ không có trong danh sách, gõ trực tiếp vào trường nhập — chấp nhận định dạng tỉ lệ (`1:200`, `5:1`) hoặc số thập phân đơn giản (`0.005`), sau đó nhấn **Enter**.
- Dùng nút **Khóa tỷ lệ khung nhìn** trên thanh điều khiển để ngăn thay đổi vô tình: khung nhìn bị khóa không thể đổi kích thước, dời, phóng to, pan hay xóa.

## Tham khảo phím tắt

| Phím | Hành động |
|------|-----------|
| `0`–`9`, `.`, `-` | Bắt đầu nhập tọa độ X |
| `,` | Khóa X và chuyển sang nhập Y |
| `Enter` | Xác nhận tọa độ đã gõ |
| `Escape` | Hủy |

## Ghi chú

- ViewportRectangle chỉ khả dụng khi tab bố cục giấy đang hoạt động. Chạy trong không gian mô hình hiển thị thông báo lỗi và thoát.
- Để sao chép khung nhìn hiện có, dùng [ViewportCopy](../viewport-copy/).
