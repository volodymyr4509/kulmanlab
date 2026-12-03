---
title: Lệnh LeaderRemove — Xóa Cánh Tay Mũi Tên khỏi Đường Dẫn Đa
description: Lệnh LeaderRemove xóa một cánh tay mũi tên khỏi đường dẫn đa có từ hai cánh tay trở lên. Di chuyển gần cánh tay cần xóa — cánh tay gần nhất được tô sáng. Đoạn gấp khúc, văn bản và các cánh tay còn lại được bảo toàn.
group: markup
order: 3
---

# LeaderRemove

Lệnh `XóaNhánhChúThích` xóa một cánh tay mũi tên khỏi một đường dẫn đa hiện có. Nhãn văn bản, đoạn gấp khúc và tất cả cánh tay còn lại được bảo toàn — chỉ cánh tay được chọn bị xóa. Đường dẫn đa chỉ có một cánh tay không thể xóa cánh tay đó.

## Xóa cánh tay

1. Gõ `XóaNhánhChúThích` trong terminal.
2. **Nhấp một đường dẫn đa** có từ hai cánh tay trở lên. Nếu đường dẫn chỉ có một cánh tay, terminal hiển thị lỗi và chờ lựa chọn hợp lệ.
3. **Di chuyển con trỏ gần cánh tay** muốn xóa — cánh tay gần nhất được tô sáng bằng dấu hiệu.
4. **Nhấp** để xóa cánh tay đó.

Cánh tay bị xóa và lệnh vẫn ở trên cùng đường dẫn đó, nên bạn có thể xóa thêm cánh tay của nó. Lệnh tự kết thúc khi chỉ còn một cánh tay; nhấn **Enter**, **Space** hoặc **Escape** để kết thúc sớm hơn. Muốn làm việc với đường dẫn khác, hãy chạy lại lệnh.

```
  Trước:                    Sau:
  ◄── tay 1                 ◄── tay 1
       \                          \
        ●──── gấp khúc ──── chữ     ●──── gấp khúc ──── chữ
       /
  tay 2 ──►  ← cánh tay này bị xóa
```

## Cách xác định cánh tay gần nhất

Lệnh đo khoảng cách vuông góc từ con trỏ đến các đoạn thẳng của từng cánh tay (gồm cả đoạn từ điểm cuối cùng của cánh tay đến đoạn gấp khúc). Cánh tay có khoảng cách nhỏ nhất được tô sáng và sẽ bị xóa khi bạn nhấp.

## Tham khảo phím tắt

| Phím | Hành động |
|------|-----------|
| `Enter` / `Space` | Kết thúc xóa cánh tay |
| `Escape` | Hủy và đặt lại |

## Ghi chú

- Đường dẫn chỉ có **một cánh tay** được bảo vệ — bạn phải thêm cánh tay trước khi xóa.
- Vị trí đoạn gấp khúc và nội dung văn bản luôn được bảo toàn bất kể cánh tay nào bị xóa.

## Các lệnh liên quan

| Lệnh | Tác dụng |
|------|---------|
| [Leader](../leader/) | Tạo đường dẫn đa mới |
| [LeaderAdd](../leader-add/) | Thêm cánh tay vào đường dẫn đa hiện có |
