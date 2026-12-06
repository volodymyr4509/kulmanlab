---
title: Lệnh Zoom In — Phóng To Khung Nhìn 1.5× Mỗi Bước
description: Lệnh Zoom In nhân mức phóng to hiện tại lên 1.5× và thoát ngay lập tức. Được căn giữa theo giữa khung nhìn. Phóng to tối đa 10.000×. Dùng bánh xe cuộn để phóng to hướng con trỏ thay thế.
group: navigate
order: 2
---

# Zoom In

Lệnh `PhóngTo` nhân mức phóng to hiện tại lên **1.5×** và thoát ngay lập tức, được căn giữa theo giữa khung nhìn. Lệnh phóng về giữa màn hình thay vì con trỏ, với bước lớn hơn nhiều so với một nấc bánh xe cuộn.

## Phóng to

Nhấp nút **Zoom In** trên thanh công cụ hoặc gõ `PhóngTo` trong terminal. Phóng to được áp dụng ngay lập tức và lệnh thoát — không cần nhấp trên canvas.

## Cách bước 1.5× hoạt động

| Phóng to hiện tại | Sau một lần Zoom In |
|------------------|---------------------|
| 1.00× | 1.50× |
| 1.50× | 2.25× |
| 10.00× | 15.00× |
| 6,667× | 10,000× (giới hạn trên) |

Mức phóng to luôn hiển thị ở **góc dưới bên phải** của canvas. Giới hạn trên là **10,000×**; các bước tiếp theo không có tác dụng, và giá trị phóng to chuyển sang màu đỏ tại đó cho đến khi mức phóng to rời khỏi giới hạn.

## Nút phóng to thanh công cụ vs bánh xe cuộn

| | Nút Zoom In | Bánh xe cuộn |
|---|------|------|
| Tâm phóng to | Giữa khung nhìn | Vị trí con trỏ |
| Bước | 1.5× mỗi lần nhấp | ~1.03× mỗi nấc với chuột thông thường |
| Yêu cầu kích hoạt | Không | Không — hoạt động luôn |
| Tốt nhất cho | Điều hướng thô | Phóng to chính xác hướng con trỏ |

## Tham khảo phím tắt

Lệnh này không có phím tắt. Hãy dùng bánh xe cuộn — nó hoạt động bất cứ lúc nào mà không cần kích hoạt lệnh.

## Các lệnh khung nhìn liên quan

| Lệnh | Tác dụng |
|------|---------|
| [Zoom Out](../zoom-out/) | Chia phóng to 1.5× mỗi bước |
| [Fit](../fit/) | Đặt lại phóng to để hiển thị tất cả thực thể |
| [Pan](../pan/) | Dịch chuyển khung nhìn mà không phóng to |
