---
title: Lệnh Zoom Out — Giảm Phóng To Khung Nhìn 1.5× Mỗi Bước
description: Lệnh Zoom Out chia mức phóng to hiện tại cho 1.5× và thoát ngay lập tức. Được căn giữa theo giữa khung nhìn. Dùng bánh xe cuộn để thu nhỏ hướng con trỏ để kiểm soát tốt hơn.
group: navigate
order: 3
---

# Zoom Out

Lệnh `ThuNhỏ` chia mức phóng to hiện tại cho **1.5×** (tương đương nhân với ~0.667) và thoát ngay lập tức, được căn giữa theo giữa khung nhìn. Đây là nghịch đảo của [Zoom In](../zoom-in/).

## Thu nhỏ

Nhấp nút **Zoom Out** trên thanh công cụ hoặc gõ `ThuNhỏ` trong terminal. Phóng to được áp dụng ngay lập tức và lệnh thoát — không cần nhấp trên canvas.

## Cách bước 1.5× hoạt động

| Phóng to hiện tại | Sau một lần Zoom Out |
|------------------|---------------------|
| 1.50× | 1.00× |
| 2.25× | 1.50× |
| 10.00× | 6.67× |
| Đã thu nhỏ hết mức | Không thay đổi |

Mức phóng to luôn hiển thị ở **góc dưới bên phải** của canvas. Không có giới hạn dưới cố định: việc thu nhỏ dừng khi khung nhìn vừa lấp đầy vùng vẽ, nên phụ thuộc vào kích thước cửa sổ. Tại giới hạn đó, giá trị phóng to chuyển sang màu đỏ cho đến khi mức phóng to rời khỏi giới hạn.

## Nút thu nhỏ thanh công cụ vs bánh xe cuộn

| | Nút Zoom Out | Bánh xe cuộn |
|---|------|------|
| Tâm phóng to | Giữa khung nhìn | Vị trí con trỏ |
| Bước | 1.5× mỗi lần nhấp | ~1.03× mỗi nấc với chuột thông thường |
| Yêu cầu kích hoạt | Không | Không — hoạt động luôn |
| Tốt nhất cho | Lùi ra để xem nhiều bối cảnh hơn | Thu nhỏ mượt mà neo vào con trỏ |

## Tham khảo phím tắt

Lệnh này không có phím tắt. Hãy dùng bánh xe cuộn — nó hoạt động bất cứ lúc nào mà không cần kích hoạt lệnh.

## Các lệnh khung nhìn liên quan

| Lệnh | Tác dụng |
|------|---------|
| [Zoom In](../zoom-in/) | Nhân phóng to 1.5× mỗi bước |
| [Fit](../fit/) | Đặt lại phóng to để hiển thị tất cả thực thể |
| [Pan](../pan/) | Dịch chuyển khung nhìn mà không phóng to |
