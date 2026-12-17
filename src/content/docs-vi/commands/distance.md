---
title: Lệnh Distance — Đo Khoảng Cách Đường Thẳng Giữa Hai Điểm
description: Lệnh Distance đo khoảng cách Euclid giữa hai điểm nhấp và hiển thị kết quả đến 4 chữ số thập phân.
group: measure
order: 2
---

# Distance

Lệnh `KhoảngCách` đo khoảng cách đường thẳng (Euclid) giữa hai điểm nhấp và in kết quả trong terminal đến 4 chữ số thập phân. Ngoài [Measure](../measure/), lệnh đọc số đo của bản vẽ mà không cần chọn điểm, còn có hai lệnh: [Angle](../angle/) đo góc mở tại một đỉnh, và [Area](../area/) đo diện tích và chu vi của một đa giác.

## Cấu trúc phép đo khoảng cách

```
  ● điểm đầu tiên
   \
    \  đường xem trước (trực tiếp)
     \
      ● điểm thứ hai    →  terminal: "Distance: 12.3456"
```

- **Điểm đầu tiên** — gốc của phép đo.
- **Điểm thứ hai** — điểm cuối; đặt nó sẽ in kết quả ngay.
- **Kết quả** — hiển thị trong terminal, không đặt lên canvas.

## Đo khoảng cách

1. Gõ `KhoảngCách` trong terminal hoặc nhấp nút **Distance** trên thanh công cụ.
2. **Nhấp điểm đầu tiên**, hoặc gõ `X,Y` rồi nhấn **Enter** để nhập tọa độ chính xác.
3. **Nhấp điểm thứ hai** — khoảng cách đo được xuất hiện trong terminal. Có thể nhập tọa độ tương tự.
4. **Nhấp vào bất kỳ đâu hoặc nhấn phím bất kỳ** để ẩn kết quả và kết thúc lệnh.

Nhấn `Escape` bất kỳ lúc nào để hủy lệnh.

## Sau kết quả

Kết quả nằm trên dòng nhắc cho đến lần nhấp hoặc nhấn phím tiếp theo của bạn, và thao tác đó kết thúc lệnh. Để đo lại, chạy lại `KhoảngCách` (**Enter** hoặc **Space** khi chưa gõ gì sẽ lặp lại lệnh cuối).

## Distance vs Angle

| | Distance | Angle |
|---|------|------|
| Đo gì | Chiều dài đường thẳng | Góc nội tại tại đỉnh |
| Số lần nhấp | 2 | 3 |
| Định dạng kết quả | `12.3456` (đơn vị) | `45.0000°` |
| Bản xem trước trên canvas | Đường từ điểm đầu đến con trỏ | Hai đường từ đỉnh đến con trỏ |
| Tốt nhất cho | Chiều dài khoảng hở hoặc đoạn | Góc mở giữa hai đặc điểm |

## Nhập tọa độ

Thay vì nhấp, bạn có thể gõ vị trí chính xác cho một trong hai điểm:

1. Gõ giá trị X.
2. Nhấn `,` — terminal hiển thị `[X], [Y{cursor}]`.
3. Gõ giá trị Y.
4. Nhấn **Enter** để xác nhận.

## Tham khảo phím tắt

| Phím | Hành động |
|------|-----------|
| `0`–`9`, `.`, `-` | Bắt đầu nhập tọa độ X, hoặc gõ độ dài khi con trỏ đã khóa theo một góc |
| `,` | Khóa X và chuyển sang nhập Y |
| `Backspace` | Xóa ký tự cuối |
| `Enter` / `Space` | Xác nhận tọa độ hoặc độ dài đã gõ |
| `Escape` | Hủy và thoát |

## Ghi chú

- Kết quả chỉ hiển thị trong **terminal** — không có gì được thêm vào bản vẽ.
- Kết quả được biểu thị theo cùng đơn vị với tọa độ bản vẽ.
- Độ chính xác luôn là 4 chữ số thập phân.
