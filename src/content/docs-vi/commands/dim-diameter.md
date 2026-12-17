---
title: Lệnh Dimension Diameter — Ghi Chú Đường Kính Hình Tròn và Cung
description: Lệnh Dimension Diameter đặt kích thước đường kính (có tiền tố ký hiệu đường kính) qua tâm của cung hoặc hình tròn. Di chuyển con trỏ để xoay đường kích thước theo bất kỳ góc nào. Hỗ trợ DXF đầy đủ dưới dạng thực thể DIMENSION đường kính.
group: markup
order: 8
---

# Dimension Diameter

Lệnh `DimensionDiameter` (bí danh `ddi`) đặt kích thước đường kính lên một cung hoặc hình tròn. Khi con trỏ ở trong đường tròn, đường kích thước trải qua toàn bộ đường kính giữa hai điểm đối diện qua tâm. Khi con trỏ ở ngoài, nó trở thành đường dẫn từ điểm gần nhất trên cung đến nhãn. Nhãn là `⌀<giá trị>`. Để chỉ ghi chú bán kính từ tâm đến một cạnh, dùng [Dimension Radius](../dim-radius/).

## Cấu trúc kích thước đường kính

- **Đường kích thước** — khi nhãn ở trong, trải qua toàn bộ đường kính với mũi tên ở cả hai điểm trên cung; khi nhãn ở ngoài, là đường dẫn một mũi tên tại điểm gần nhất trên cung.
- **Điểm cung gần** — điểm trên chu vi phía con trỏ (nơi nhãn văn bản đặt).
- **Điểm cung xa** — điểm đối diện trực kính.
- **Nhãn** — `⌀` theo sau là giá trị đường kính.

## Đặt kích thước đường kính

1. Gõ `DimensionDiameter` (hoặc `ddi`) trong terminal hoặc nhấp nút **Dimension Diameter** trên thanh công cụ.
2. **Nhấp một cung hoặc hình tròn** để chọn nó.
3. **Di chuyển con trỏ** để xoay đường kích thước theo góc mong muốn.
4. **Nhấp** để đặt kích thước.

Chỉ các thực thể **Cung** và **Hình tròn** mới có thể được chọn.

## Tham khảo phím tắt

| Phím | Hành động |
|------|-----------|
| `Escape` | Hủy |

## Dimension Diameter vs Dimension Radius

| | Dimension Diameter | Dimension Radius |
|---|------|------|
| Đo | Đường kính đầy đủ (2 × bán kính) | Bán kính (tâm đến cạnh) |
| Đường kích thước | Cạnh → cạnh qua tâm, hoặc đường dẫn từ cung khi nhãn ở ngoài | Đường dẫn hướng tâm từ cung đến nhãn |
| Tiền tố nhãn | `⌀` | `R` |
| Mũi tên | Hai khi nhãn ở trong, một khi ở ngoài | Một (ở điểm cung) |
| Tốt nhất cho | Kích thước lỗ tròn hoặc trục đầy đủ | Ghi chú một mặt của đặc điểm cong |

## Chỉnh sửa nhãn — chế độ đơn giản

**Nhấp đúp** vào kích thước đường kính đã đặt để mở trình soạn thảo văn bản ở chế độ **đơn giản**. Trình soạn thảo được điền sẵn giá trị hiển thị hiện tại (ví dụ: `⌀10.00`) để bạn có thể đặt con trỏ và chỉnh sửa trực tiếp.

| Tính năng | Hành vi |
|-----------|---------|
| Bold / Italic / Font / Height | Áp dụng cho **toàn bộ nhãn** cùng một lúc |
| Định dạng theo ký tự | Không được hỗ trợ |
| `Enter` | Xác nhận giá trị và đóng trình soạn thảo |
| Nhiều dòng | Không được hỗ trợ |

Xem [Trình Soạn Thảo Văn Bản — chế độ đơn giản](../../interface/text-editor/#chế-độ-đơn-giản) để tham khảo đầy đủ.

## DXF — thực thể DIMENSION đường kính

Kích thước đường kính được lưu dưới dạng thực thể `DIMENSION` với hình học loại đường kính, lưu trữ cả hai vị trí điểm cung và giá trị đường kính đo được (2 × bán kính). Tất cả thuộc tính được lưu trữ đầy đủ và không bị mất khi xuất nhập DXF.

## Định dạng đơn vị và độ chính xác

Thuộc tính **Unit Format** trong cửa sổ thuộc tính chọn cách ghi số đo: Scientific, Decimal (mặc định), Engineering, Architectural, Fractional hoặc System, theo kiểu số của hệ thống bạn. **Precision** liệt kê các lựa chọn theo cách định dạng đã chọn ghi chúng — ví dụ phân số của inch trong Architectural và Fractional. Định dạng đơn vị riêng của DXF được đọc vào, và kích thước mới lấy cả hai cài đặt từ [DimensionStyle](../dimension-style/) hiện tại. Phân số được ghi trên một dòng, không xếp chồng.

## Kiểu kích thước

Kích thước mới sao chép [kiểu kích thước](../dimension-style/) hiện hành, gồm mũi tên, đường dóng, chữ, độ chính xác, căn chỉnh, khoảng cách và khung. Giá trị được sao chép lúc tạo nên thay đổi kiểu sau đó không ảnh hưởng kích thước đã có.
