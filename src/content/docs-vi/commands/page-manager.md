---
title: Lệnh PageManager — Chỉnh Sửa Kích Thước Giấy và Tỉ Lệ Bố Cục
description: Lệnh PageManager mở bảng cài đặt trang cho một bố cục, nơi bạn có thể thay đổi định dạng giấy, hướng và tỉ lệ đơn vị bản vẽ.
group: layouts
order: 3
---

# PageManager

Lệnh `QuảnLýTrang` mở hộp thoại cài đặt trang cho một bố cục, cho phép bạn thay đổi định dạng giấy, hướng và tỉ lệ giữa đơn vị bản vẽ và giấy.

## Mở Page Manager

- Gõ `QuảnLýTrang` trong terminal, **hoặc**
- Nhấp chuột phải vào tab bố cục ở dưới cùng và chọn **Page Manager**.

## Cài đặt

| Cài đặt | Mô tả |
|---------|-------|
| **Bố trí** | Bố cục mà cài đặt áp dụng cho |
| **Định dạng giấy** | Kích thước tờ tiêu chuẩn (A4, A3, A2, Letter, v.v.) |
| **Hướng** | Dọc hoặc Ngang |
| **Tỉ lệ** | Cách đơn vị bản vẽ ánh xạ lên giấy: chọn từ danh sách, hoặc tự nhập dạng bấy nhiêu mm hoặc inch = bấy nhiêu đơn vị |

Thay đổi kích thước giấy hoặc tỉ lệ sẽ chia tỉ lệ lại tất cả khung nhìn hiện có trong bố cục theo tỉ lệ để vị trí của chúng vẫn đúng.

## Ghi chú

- PageManager chỉ áp dụng cho các bố cục giấy. Không khả dụng trong không gian mô hình.
- Chuyển giữa Model và một bố cục sẽ kết thúc lệnh đang chạy, giống như Escape, vì các điểm của lệnh thuộc về không gian nơi nó bắt đầu.
- Để thêm bố cục mới, nhấp nút **+** trong thanh tab ở dưới cùng.
- Để đổi tên hoặc xóa bố cục, nhấp chuột phải vào tab của nó.
- Để sắp xếp lại các layout, kéo một tab dọc theo thanh tab và thả ở vị trí mong muốn; Model vẫn đứng đầu. Thứ tự mới được lưu, có thể hoàn tác và được ghi vào DXF.
