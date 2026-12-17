---
title: Lệnh Pan — Điều Hướng Khung Nhìn Kéo Và Thả trong KulmanLab CAD
description: Lệnh Pan vào chế độ kéo để cuộn liên tục. Nhấp và kéo bất kỳ đâu trên canvas để dịch chuyển khung nhìn mà không thay đổi mức phóng to. Kéo chuột giữa hoạt động bất kỳ lúc nào mà không cần kích hoạt Pan.
group: navigate
order: 1
---

# Pan

Lệnh `DờiKhungNhìn` vào chế độ kéo để cuộn liên tục — nhấp và kéo bất kỳ đâu trên canvas để dịch chuyển khung nhìn. Mức phóng to không đổi. Chế độ Pan vẫn hoạt động cho đến khi bạn nhấn `Escape`.

## Di chuyển màn hình

1. Gõ `DờiKhungNhìn` trong terminal hoặc nhấp nút **Pan** trên thanh công cụ.
2. **Nhấp và kéo** bất kỳ đâu trên canvas để dịch chuyển khung nhìn.
3. Nhả và kéo lại nhiều lần nếu cần.
4. Nhấn `Escape` để thoát chế độ pan.

## Kéo chuột giữa — di chuyển mà không cần kích hoạt lệnh

Cách nhanh nhất để di chuyển: **giữ nút chuột giữa và kéo** bất kỳ lúc nào, ngay cả khi lệnh khác đang hoạt động. Không cần kích hoạt lệnh. Nhả nút giữa để trở lại trạng thái trước đó.

Trên layout, kéo nút giữa bắt đầu bên trong viewport đang chọn và không khóa sẽ pan mô hình trong viewport đó thay vì cả tờ.

## Mép của không gian bản vẽ

Khung nhìn không thể vượt quá 10,000,000,000 (10¹⁰) đơn vị bản vẽ tính từ gốc tọa độ theo bất kỳ hướng nào. Khi di chuyển hoặc phóng to sát mép này, khung nhìn dừng lại và hiện một đường màu đỏ dọc theo phía bị đẩy, đường này mờ dần sau hai giây kể từ lần đẩy cuối cùng.

Thao tác di chuyển kết thúc ở nơi bạn nhả nút chuột, kể cả khi con trỏ ở trên terminal hoặc bên ngoài cửa sổ trình duyệt.

## Pan vs điều khiển phóng to

| Hành động | Tác dụng | Cần chế độ Pan? |
|-----------|---------|----------------|
| Kéo trái (chế độ Pan) | Dịch chuyển khung nhìn | Có |
| Kéo chuột giữa | Dịch chuyển khung nhìn | Không — hoạt động luôn |
| Bánh xe cuộn | Phóng to hướng con trỏ | Không — hoạt động luôn |
| Nhấp đúp giữa | Vừa khung tất cả thực thể | Không — hoạt động luôn |
| [Zoom In](../zoom-in/) / [Zoom Out](../zoom-out/) | Phóng to/thu nhỏ từng bước 1.5× | Không |
| [Fit](../fit/) | Vừa tất cả thực thể vào khung nhìn | Không |

## Tham khảo phím tắt

| Phím | Hành động |
|------|-----------|
| `Escape` | Thoát chế độ pan |

## Mẹo

- Dùng bánh xe cuộn để phóng to đến vùng đích, sau đó di chuyển màn hình để tinh chỉnh vị trí.
- **Nhấp đúp nút chuột giữa** kích hoạt [Fit](../fit/) ngay lập tức — cách nhanh nhất để đặt lại khung nhìn bị mất.
- Nếu đang trong lệnh (ví dụ: đặt điểm cuối đường thẳng), kéo chuột giữa để di chuyển mà không hủy lệnh.
