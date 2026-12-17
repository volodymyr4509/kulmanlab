---
title: Lệnh Dimension Linear — Kích Thước Ngang và Dọc
description: Lệnh Dimension Linear đo khoảng cách ngang hoặc dọc giữa hai điểm. Đường kích thước luôn căn chỉnh theo trục — nhấn H hoặc V để khóa hướng, hoặc để vị trí con trỏ tự động xác định. Hỗ trợ DXF đầy đủ dưới dạng thực thể DIMENSION.
group: markup
order: 4
---

# Dimension Linear

Lệnh `DimensionLinear` (bí danh `dli`) đặt kích thước ngang hoặc dọc giữa hai điểm gốc gióng. Đường kích thước luôn chạy hoàn toàn ngang hoặc dọc — không thể đặt theo góc tùy ý. Dùng [Dimension Aligned](../dim-aligned/) khi cần kích thước song song với đường chéo.

## Cấu trúc kích thước tuyến tính

```
  |←————— 5.00 —————→|
  |                   |
  ●  (đường gióng 1)     ●  (đường gióng 2)
  p1                  p2
```

- **Đường gióng** — thả từ mỗi điểm đo vuông góc với đường kích thước.
- **Đường kích thước** — ngang (đo khoảng cách X) hoặc dọc (đo khoảng cách Y).
- **Giá trị** — khoảng cách chiếu dọc theo trục đã chọn, không phải khoảng cách thực giữa hai điểm.

## Đặt kích thước tuyến tính

1. Gõ `DimensionLinear` (hoặc `dli`) trong terminal hoặc nhấp nút **Dimension Linear** trên thanh công cụ.
2. **Nhấp điểm gốc gióng đầu tiên** (p1), hoặc gõ `X,Y` rồi nhấn **Enter**.
3. **Nhấp điểm gốc gióng thứ hai** (p2). Có thể nhập tọa độ tương tự.
4. **Di chuyển con trỏ** để định vị đường kích thước. Hướng được phát hiện tự động từ vị trí con trỏ.
5. **Nhấp** để đặt, hoặc gõ khoảng cách lệch rồi nhấn **Enter**.

## Phát hiện hướng tự động

| Vị trí con trỏ | Hướng phát hiện | Đo gì |
|----------------|-----------------|-------|
| Trên hoặc dưới các điểm | Ngang | Δ X giữa p1 và p2 |
| Trái hoặc phải các điểm | Dọc | Δ Y giữa p1 và p2 |

Nhấn **H** để khóa ngang hoặc **V** để khóa dọc bất kỳ lúc nào trong giai đoạn đặt. Khi đã khóa, hướng không đổi khi bạn di chuyển con trỏ.

## Khoảng cách lệch gõ vào

Gõ một số trong khi đặt để cố định đường kích thước ở khoảng cách chính xác so với các điểm đo:

| Phím | Hành động |
|------|-----------|
| `0`–`9`, `.` | Thêm chữ số vào khoảng cách lệch |
| `Backspace` | Xóa ký tự đã gõ cuối cùng |
| `Enter` / `Space` | Đặt theo khoảng cách đã gõ |

Phía của con trỏ (trên/dưới với kích thước ngang, trái/phải với kích thước dọc) quyết định dấu — đường kích thước xuất hiện ở phía con trỏ đang đứng.

## Tham khảo phím tắt

| Phím | Hành động |
|------|-----------|
| `0`–`9`, `.`, `-` | Bắt đầu nhập tọa độ X (giai đoạn p1/p2), hoặc khoảng lệch (giai đoạn đặt) |
| `,` | Khóa X và chuyển sang nhập Y |
| `H` | Khóa hướng ngang (chỉ giai đoạn đặt) |
| `V` | Khóa hướng dọc (chỉ giai đoạn đặt) |
| `Backspace` | Xóa ký tự cuối |
| `Enter` / `Space` | Xác nhận tọa độ hoặc khoảng lệch |
| `Escape` | Hủy |

## Dimension Linear vs Dimension Aligned

| | Dimension Linear | Dimension Aligned |
|---|------|------|
| Trục | Luôn H hoặc V | Song song với đường đo |
| Đo | Chỉ thành phần X hoặc Y | Khoảng cách Euclid thực sự |
| Phím H/V | Có — khóa hướng | Không — luôn theo p1→p2 |
| Tốt nhất cho | Bố cục trực giao, mặt bằng | Đặc điểm đường chéo, vết cắt nghiêng |

## Chỉnh sửa nhãn — chế độ đơn giản

**Nhấp đúp** vào kích thước tuyến tính đã đặt để mở trình soạn thảo văn bản ở chế độ **đơn giản**. Trình soạn thảo được điền sẵn giá trị hiển thị hiện tại để bạn có thể đặt con trỏ và chỉnh sửa trực tiếp.

| Tính năng | Hành vi |
|-----------|---------|
| Bold / Italic / Font / Height | Áp dụng cho **toàn bộ nhãn** cùng một lúc |
| Định dạng theo ký tự | Không được hỗ trợ |
| `Enter` | Xác nhận giá trị và đóng trình soạn thảo |
| Nhiều dòng | Không được hỗ trợ |

Xem [Trình Soạn Thảo Văn Bản — chế độ đơn giản](../../interface/text-editor/#chế-độ-đơn-giản) để tham khảo đầy đủ.

## Nối tiếp kích thước

Để thêm các kích thước tiếp tục từ đường gióng cuối cùng, dùng [Dimension Continue](../dim-continue/) ngay sau khi đặt kích thước này.

## DXF — thực thể DIMENSION

Kích thước tuyến tính được lưu dưới dạng thực thể `DIMENSION` với `rotationDeg` được đặt là `0` (ngang) hoặc `90` (dọc). Tất cả thuộc tính được lưu trữ đầy đủ và không bị mất.

## Định dạng đơn vị và độ chính xác

Thuộc tính **Unit Format** trong cửa sổ thuộc tính chọn cách ghi số đo: Scientific, Decimal (mặc định), Engineering, Architectural, Fractional hoặc System, theo kiểu số của hệ thống bạn. **Precision** liệt kê các lựa chọn theo cách định dạng đã chọn ghi chúng — ví dụ phân số của inch trong Architectural và Fractional. Định dạng đơn vị riêng của DXF được đọc vào, và kích thước mới lấy cả hai cài đặt từ [DimensionStyle](../dimension-style/) hiện tại. Phân số được ghi trên một dòng, không xếp chồng.

## Kiểu kích thước

Kích thước mới sao chép [kiểu kích thước](../dimension-style/) hiện hành, gồm mũi tên, đường dóng, chữ, độ chính xác, căn chỉnh, khoảng cách và khung. Giá trị được sao chép lúc tạo nên thay đổi kiểu sau đó không ảnh hưởng kích thước đã có.
