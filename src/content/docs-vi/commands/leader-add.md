---
title: Lệnh LeaderAdd — Thêm Cánh Tay Mũi Tên vào Đường Dẫn Đa
description: Lệnh LeaderAdd thêm một cánh tay mũi tên mới vào đường dẫn đa hiện có. Cánh tay mới chia sẻ đoạn gấp khúc, văn bản và tất cả kiểu dáng của đường dẫn đã chọn. Hai lần nhấp — chọn đường dẫn, đặt đầu mũi tên mới.
group: markup
order: 2
---

# LeaderAdd

Lệnh `ThêmNhánhChúThích` thêm một cánh tay mũi tên mới vào một đường dẫn đa hiện có. Cánh tay mới chỉ từ đoạn gấp khúc hiện có của đường dẫn đến đầu mũi tên mới bạn nhấp. Tất cả kiểu dáng đều được kế thừa từ đường dẫn đã chọn.

## Thêm cánh tay

1. Gõ `ThêmNhánhChúThích` trong terminal hoặc nhấp nút **Leader Add** trên thanh công cụ.
2. **Nhấp một đường dẫn đa hiện có** để chọn nó. Nếu đã chọn sẵn đúng một đường dẫn đa, bước này được bỏ qua.
3. **Nhấp đầu mũi tên mới**, hoặc gõ `X,Y` rồi nhấn **Enter** để nhập tọa độ chính xác. Đường xem trước hiển thị từ con trỏ đến đoạn gấp khúc của đường dẫn.

Cánh tay được đặt và lệnh vẫn ở trên cùng đường dẫn đó, nên mỗi lần chọn tiếp theo thêm một cánh tay nữa. Nhấn **Enter** hoặc **Space** để kết thúc sau khi đã thêm ít nhất một cánh tay, hoặc **Escape** bất kỳ lúc nào. Muốn làm việc với đường dẫn khác, hãy chạy lại lệnh.

```
  Trước:                         Sau:
  ◄── tay 1                      ◄── tay 1
       \                               \
        ●──── gấp khúc ──── chữ          ●──── gấp khúc ──── chữ
                                       /
                                  tay 2 ──►  (đầu mũi tên mới bạn nhấp)
```

## Nhập tọa độ cho đầu mũi tên

Thay vì nhấp, bạn có thể gõ vị trí chính xác:

1. Gõ giá trị X.
2. Nhấn `,` — terminal xác nhận X đã được khóa.
3. Gõ giá trị Y.
4. Nhấn **Enter** để đặt.

## Tham khảo phím tắt

| Phím | Hành động |
|------|-----------|
| `0`–`9`, `.`, `-` | Bắt đầu gõ tọa độ X |
| `,` | Khóa X và chuyển sang nhập Y |
| `Enter` | Xác nhận tọa độ đã gõ và đặt cánh tay |
| `Enter` / `Space` | Kết thúc (khi không có nhập liệu nào đang diễn ra) |
| `Escape` | Hủy và đặt lại |

## Ghi chú

- Chỉ có thể chọn thực thể **Leader** — nhấp vào bất kỳ loại thực thể nào khác chỉ báo rằng không tìm thấy đường chú thích.
- Cánh tay mới bắt đầu từ đoạn gấp khúc hiện có; bạn chỉ chọn vị trí đầu mũi tên.
- Không có giới hạn số lượng cánh tay mà một đường dẫn đa có thể có.

## Các lệnh liên quan

| Lệnh | Tác dụng |
|------|---------|
| [Leader](../leader/) | Tạo một đường dẫn đa hoàn toàn mới |
| [LeaderRemove](../leader-remove/) | Xóa một cánh tay khỏi đường dẫn đa có từ hai cánh tay trở lên |
