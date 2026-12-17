---
title: LayerMakeCurrent — Đặt Lớp của Thực Thể Làm Lớp Hiện Tại
description: Lệnh LayerMakeCurrent đặt lớp vẽ hiện tại khớp với lớp của thực thể được nhấp.
group: layer
order: 2
---

# LayerMakeCurrent

Lệnh `ĐặtLớpHiệnHành` đặt **lớp vẽ hiện tại** thành lớp mà thực thể được nhấp thuộc về. Các thực thể mới sau đó sẽ tự động được vẽ trên lớp đó.

## Sử dụng

1. Gõ `ĐặtLớpHiệnHành` trong terminal hoặc nhấp nút **Đặt lớp hiện hành** trong bảng Layer (biểu tượng các lớp có dấu tích).
2. **Nhấp bất kỳ thực thể nào** trên canvas.
3. Lớp hiện tại được cập nhật để khớp với lớp của thực thể đó. Lệnh kết thúc ngay lập tức.

Nếu bạn đã chọn sẵn các đối tượng và tất cả đều thuộc một lớp, chạy lệnh sẽ đặt lớp đó làm lớp hiện hành ngay, không cần nhấp.

## Chi tiết hành vi

- Nếu bạn nhấp vào canvas trống (không có thực thể nào), terminal hiển thị `Không tìm thấy đối tượng` và lệnh vẫn hoạt động để bạn có thể thử lại.
- Chỉ cài đặt lớp hiện tại được thay đổi — không có thực thể nào bị sửa đổi.
- Lớp đã cập nhật được phản ánh trong bộ chọn lớp trong thanh công cụ.
