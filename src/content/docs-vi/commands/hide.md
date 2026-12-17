---
title: "Lệnh Hide — Ẩn Các Đối Tượng Đã Chọn"
description: "Lệnh Hide ẩn các đối tượng bạn chọn và giữ nguyên mọi thứ khác, chỉ cho phiên hiện tại — không có gì bị xóa, thay đổi hay lưu lại."
group: layer
order: 7
---

# Hide

Lệnh `ẨnĐốiTượng` ẩn **các đối tượng bạn chọn** và giữ nguyên mọi thứ khác. Không có gì bị xóa hay thay đổi. Dùng [Unisolate](../unisolate/) để hiện lại chúng.

## Cách dùng

1. Gõ `ẨnĐốiTượng`, hoặc chọn **Ẩn đối tượng** trong danh sách dưới biểu tượng cô lập trên thanh.
2. Nhấp các đối tượng cần ẩn, hoặc nhấp hai góc của hộp. Nhấp lại một đối tượng đã chọn để bỏ nó khỏi danh sách.
3. Nhấn **Enter** hoặc **Space**. Các đối tượng đã chọn biến mất và terminal báo số đối tượng đã ẩn.

Nếu đã chọn sẵn đối tượng khi khởi chạy, lệnh tác động lên chúng ngay.

## Bị ẩn nghĩa là gì

Đối tượng bị ẩn không được vẽ, không thể chọn hay bắt điểm, không được in và không làm đường viền cho hatch. [Fit](../fit/) và vùng vừa toàn bộ của cửa sổ in cũng bỏ qua chúng.

## Chỉ trong phiên làm việc

Việc ẩn không bao giờ được lưu. Mở bản vẽ khác, hoặc mở lại chính bản vẽ này, sẽ hiện lại mọi thứ, và [xuất](../export-manager/) luôn chứa mọi đối tượng. Biểu tượng cô lập trên thanh sáng màu nhấn khi còn thứ gì đó bị ẩn.

---

*Liên quan: [Isolate](../isolate/), [Unisolate](../unisolate/), [LayerIsolate](../layer-isolate/)*
