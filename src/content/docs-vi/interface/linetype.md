---
title: Bộ Chọn Kiểu Đường Trên Thanh Công Cụ — Kiểm Soát Mẫu Nét Đứt
description: Bộ chọn kiểu đường trong thanh công cụ KulmanLab CAD đặt mẫu nét đứt áp dụng cho tất cả thực thể mới được vẽ. Hỗ trợ tất cả kiểu đường được tải từ tệp DXF hiện tại cộng với các tùy chọn From Layer (ByLayer) và Continuous có sẵn.
group: interface
order: 4
---

# Kiểu Đường

Chip **kiểu đường** trong thanh công cụ kiểm soát mẫu nét đứt được gán cho mỗi thực thể mới bạn vẽ. Nhấp để mở dropdown bộ chọn.

## Các tùy chọn

| Giá trị | Ý nghĩa |
|---------|---------|
| **From Layer** | Thực thể kế thừa kiểu đường được định nghĩa trên lớp của nó. Hiển thị là `ByLayer` trong DXF. |
| **Continuous** | Đường liền không gián đoạn — không có mẫu nét đứt. |
| **Kiểu đường có tên** | Bất kỳ kiểu đường nét đứt nào của bản vẽ (ví dụ: `DASHED`, `CENTER`, `HIDDEN`, `PHANTOM`, …). Dropdown hiển thị bản xem trước trực tiếp và chuỗi định nghĩa của mỗi mẫu. |

## Cách áp dụng

Kiểu đường được chọn được áp dụng cho mọi thực thể được tạo sau khi thay đổi. Nó không hồi tố ảnh hưởng đến các thực thể hiện có.

Để thay đổi kiểu đường của các thực thể hiện có, chọn chúng và chỉnh sửa trường **Linetype** trong bảng thuộc tính, hoặc dùng [MatchProperties](../../commands/match-properties/) để sao chép nó từ thực thể khác.

## Tỉ lệ kiểu đường

Mỗi thực thể cũng có thuộc tính **Linetype Scale** (mặc định `1`). Mẫu nét đứt được nhân với hệ số này. Giá trị `2` làm cho nét đứt dài gấp đôi; `0.5` làm cho chúng ngắn một nửa.

## Kiểu đường có sẵn

Dropdown liệt kê kiểu đường của bản vẽ hiện tại. Bản vẽ mới đã có bộ tiêu chuẩn — `ACAD_ISO02W100` đến `ACAD_ISO15W100`, cùng `BORDER`, `CENTER`, `DASHDOT`, `DASHED`, `DIVIDE`, `DOT`, `HIDDEN` và `PHANTOM` với các cỡ `2` và `X2`. Khi nhập DXF, kiểu đường trong bảng `LTYPE` của tệp đứng trước, sau đó là các kiểu tiêu chuẩn mà tệp không nêu tên.

## Tương thích DXF

Tên kiểu đường được lưu dưới dạng chuỗi trong các bản ghi thực thể. `ByLayer` và `ByBlock` là các giá trị sentinel DXF tiêu chuẩn. Kiểu đường có tên và mẫu nét, khoảng trống, chấm của chúng được bảo toàn khi xuất. Hình dạng hoặc chữ nhúng trong kiểu đường phức thì không được giữ.
