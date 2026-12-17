---
title: Lệnh Leader — Vẽ Chú Thích Đa Đường Dẫn với Mũi Tên và Văn Bản
description: "Lệnh Leader vẽ đa đường dẫn có đầu mũi tên, đoạn gấp và văn bản. Đường dẫn mới dùng KiểuĐườngDẫn hiện tại và được lưu vào DXF."
group: markup
order: 1
---

# Leader

Lệnh `ĐườngChúThích` vẽ chú thích đa đường dẫn bốn bước: một mũi tên chạm vào đặc điểm, một đường dẫn gấp khúc ở đoạn gấp khúc, neo văn bản và nhãn đã gõ. Nhãn được gõ trong trình soạn văn bản.

## Cấu trúc đường dẫn đa

```
  ◄── đầu mũi tên  (bước 2 — chạm vào đặc điểm)
      \
       \  đường dẫn
        \
         ●──── đoạn gấp (bước 3) ──── neo văn bản (bước 4)
                                    Văn bản nhãn  (bước 5)
```

- **Đầu mũi tên** — đầu nhọn đặt tại đặc điểm được chú thích.
- **Đoạn gấp khúc** — khủy nơi đường dẫn gấp lại hướng về văn bản.
- **Neo văn bản** — nơi nhãn được đặt. Văn bản tự động căn lề trái hoặc phải.

## Vẽ đường dẫn

1. Gõ `ĐườngChúThích` trong terminal hoặc nhấp nút **Leader** trên thanh công cụ.
2. **Nhấp đầu mũi tên**, hoặc gõ `X,Y` rồi nhấn **Enter**.
3. **Nhấp đoạn gấp khúc** — chỗ gấp trong đường dẫn. Khóa góc được áp dụng (bước đặt bằng **ANGL**, mặc định 45°); gõ độ dài rồi nhấn **Enter** để đặt chính xác. Hoặc gõ `X,Y` để nhập tọa độ tuyệt đối.
4. **Nhấp vị trí văn bản** — nơi nhãn neo. Tùy chọn tương tự: nhấp, khóa góc + độ dài, hoặc `X,Y`.
5. **Gõ nhãn** trong trình soạn văn bản, mở ra tại vị trí văn bản. Nhấn **Escape** để xác nhận nhãn và đóng trình soạn.

## Nhập tọa độ (mọi giai đoạn chọn điểm)

Ở bất kỳ bước chọn điểm nào (đầu mũi tên, đoạn gấp, vị trí văn bản), bạn có thể gõ tọa độ chính xác thay vì nhấp:

1. Gõ giá trị X (chữ số, `.` hoặc `-`).
2. Nhấn `,` — terminal hiển thị `[X], [Y{con trỏ}]` xác nhận X đã khóa.
3. Gõ giá trị Y.
4. Nhấn **Enter** để đặt điểm.

## Khóa góc (bước 3 và 4)

Sau mỗi điểm đã đặt, lệnh bắt vào bước theo dõi góc (mặc định 45°) khi con trỏ đủ xa. Khi khóa:

- Bản xem trước bắt vào trục.
- Gõ độ dài rồi nhấn **Enter** để đặt điểm tiếp theo đúng khoảng cách đó.

Khóa góc và nhập tọa độ loại trừ lẫn nhau — khi bạn gõ chữ số mà trước đó chưa có `,`, lệnh hiểu đó là khoảng cách (khóa góc phải đang hoạt động). Muốn nhập tọa độ tuyệt đối, hãy bắt đầu bằng số X rồi đến dấu phẩy.

## Chỉnh sửa văn bản nhãn

Nhãn được gõ trong cùng [trình soạn văn bản](../../interface/text-editor/) mà [Text](../text/) dùng, ở chế độ **phong phú**: **Enter** chèn ngắt dòng và **Escape** xác nhận nhãn và đóng trình soạn.

## Hướng văn bản tự động

Căn chỉnh văn bản tự động điều chỉnh theo vị trí con trỏ so với đoạn gấp khúc:

| Vị trí con trỏ | Hướng văn bản |
|----------------|--------------|
| Bên **phải** của đoạn gấp khúc | Từ trái sang phải từ neo văn bản |
| Bên **trái** của đoạn gấp khúc | Từ phải sang trái (neo ở phía phải) |

## Chỉnh sửa đường dẫn hiện có

**Nhấp đúp** vào đường dẫn đa đã đặt để mở lại trình soạn thảo văn bản ở chế độ **phong phú**. Ở chế độ phong phú bạn có thể áp dụng in đậm, in nghiêng và ghi đè phông chữ hoặc chiều cao theo từng ký tự, và chèn ngắt dòng bằng `Enter`. Nhấn **Escape** để xác nhận và đóng.

Xem [Trình Soạn Thảo Văn Bản — chế độ phong phú](../../interface/text-editor/#chế-độ-phong-phú) để tham khảo đầy đủ.

## Thêm và xóa cánh tay

- Để thêm cánh tay mũi tên phụ vào đường dẫn hiện có: [LeaderAdd](../leader-add/)
- Để xóa một cánh tay khỏi đường dẫn có từ hai cánh tay trở lên: [LeaderRemove](../leader-remove/)
- Để chọn mặc định về đầu mũi tên, đoạn ngang, điểm gắn và văn bản cho đường dẫn mới: [LeaderStyle](../leader-style/)

## Tham khảo phím tắt

**Giai đoạn chọn điểm (đầu mũi tên, đoạn gấp khúc, vị trí văn bản)**

| Phím | Hành động |
|------|-----------|
| `0`–`9`, `.`, `-` | Bắt đầu gõ tọa độ X (sau đó `,` để khóa X và nhập Y) |
| `,` | Xác nhận X và chuyển sang nhập Y |
| `0`–`9`, `.`, `-` | Nhập khoảng cách khi góc đang khóa |
| `Backspace` | Xóa ký tự cuối |
| `Enter` | Xác nhận tọa độ hoặc khoảng cách |

Khi trình soạn văn bản đang mở, các phím riêng của nó được áp dụng — xem [Trình Soạn Thảo Văn Bản](../../interface/text-editor/).

| Phím | Hành động |
|------|-----------|
| `Escape` | Hủy lệnh (giai đoạn chọn điểm), hoặc xác nhận nhãn (trình soạn văn bản) |

## Tương thích DXF

KulmanLab đọc và ghi thực thể `MULTILEADER` cùng bản ghi `MLEADERSTYLE` có tên. Đầu mũi tên, nhánh, hình học đoạn ngang, nội dung và định dạng văn bản, điểm gắn, góc xoay và khung được giữ lại khi DXF hỗ trợ. Đường dẫn không gắn với kiểu có tên: đường dẫn xuất ra tham chiếu `Standard`. Quản lý giá trị mặc định cho đường dẫn mới bằng [LeaderStyle](../leader-style/).
