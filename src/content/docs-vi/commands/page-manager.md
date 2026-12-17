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
- Nhấp chuột phải vào tab bố cục ở dưới cùng (hoặc trên canvas khi đang ở layout đó) và chọn **Thiết lập trang**.

## Cài đặt

| Cài đặt | Mô tả |
|---------|-------|
| **Bố trí** | Bố cục mà cài đặt áp dụng cho |
| **Định dạng giấy** | Kích thước tờ tiêu chuẩn (A4, A3, A2, Letter, v.v.) |
| **Hướng** | Dọc hoặc Ngang |
| **Tỉ lệ** | Cách đơn vị bản vẽ ánh xạ lên giấy: chọn từ danh sách, hoặc tự nhập dạng bấy nhiêu mm hoặc inch = bấy nhiêu đơn vị |

Đổi tỉ lệ sẽ chia tỉ lệ lại mọi khung nhìn hiện có trong bố cục để chúng giữ đúng chỗ trên tờ. Chỉ đổi khổ giấy thì khung nhìn giữ nguyên.
Nhấp **OK** hoặc nhấn `Enter` để áp dụng; **Hủy**, `Escape` hoặc nhấp ra ngoài cửa sổ để đóng mà không thay đổi.

## Ghi chú

- PageManager chỉ áp dụng cho bố cục giấy. Chạy từ không gian mô hình, nó mở trên bố cục đầu tiên; chọn bố cục khác ở hàng **Bố cục**.
- Chuyển giữa Model và một bố cục sẽ kết thúc lệnh đang chạy, giống như Escape, vì các điểm của lệnh thuộc về không gian nơi nó bắt đầu.
- Để thêm bố cục mới, nhấp nút **+** trong thanh tab ở dưới cùng.
- Để đổi tên hoặc xóa bố cục, nhấp chuột phải vào tab của nó.
- Để sắp xếp lại các layout, kéo một tab dọc theo thanh tab và thả ở vị trí mong muốn; Model vẫn đứng đầu. Thứ tự mới được lưu, có thể hoàn tác và được ghi vào DXF.
