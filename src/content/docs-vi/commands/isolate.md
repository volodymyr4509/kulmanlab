---
title: "Lệnh Isolate — Chỉ Hiện Các Đối Tượng Đã Chọn"
description: "Lệnh Isolate ẩn mọi thứ trong không gian bạn đang vẽ trừ các đối tượng bạn chọn, chỉ cho phiên hiện tại — không có gì bị xóa, thay đổi hay lưu lại."
group: layer
order: 6
---

# Isolate

Lệnh `CôLậpĐốiTượng` ẩn mọi thứ trong không gian bạn đang vẽ **trừ các đối tượng bạn chọn**, để bạn làm việc trên một phần của bản vẽ dày đặc. Không có gì bị xóa hay thay đổi. Dùng [Unisolate](../unisolate/) để hiện lại mọi thứ.

## Cách dùng

1. Gõ `CôLậpĐốiTượng`, hoặc chọn **Cô lập đối tượng** trong danh sách dưới biểu tượng cô lập (hình vuông, hình tròn và tam giác) trên thanh.
2. Nhấp các đối tượng cần giữ lại, hoặc nhấp hai góc của hộp. Nhấp lại một đối tượng đã chọn để bỏ nó khỏi danh sách.
3. Nhấn **Enter** hoặc **Space**. Mọi thứ còn lại biến mất.

Nếu đã chọn sẵn đối tượng khi khởi chạy, lệnh tác động lên chúng ngay. Khi chưa chọn gì, Enter báo rằng không có đối tượng nào được chọn.

## Bị ẩn nghĩa là gì

Đối tượng bị ẩn không được vẽ, không thể chọn hay bắt điểm, không được in và không làm đường viền cho hatch. [Fit](../fit/) và vùng vừa toàn bộ của cửa sổ in cũng bỏ qua chúng, nên phần được cô lập lấp đầy khung nhìn và trang.

## Chỉ trong phiên làm việc

Việc ẩn không bao giờ được lưu. Mở bản vẽ khác, hoặc mở lại chính bản vẽ này, sẽ hiện lại mọi thứ, và [xuất](../export-manager/) luôn chứa mọi đối tượng. Biểu tượng cô lập trên thanh sáng màu nhấn khi còn thứ gì đó bị ẩn.

## Ghi chú

- Lệnh tác động lên không gian bạn đang vẽ: Model, hoặc layout hiện tại.
- Để ẩn các đối tượng đã chọn thay vì giữ chúng, xem [Hide](../hide/). Để làm việc theo lớp thay vì theo đối tượng, xem [LayerIsolate](../layer-isolate/).

---

*Liên quan: [Hide](../hide/), [Unisolate](../unisolate/), [LayerIsolate](../layer-isolate/)*
