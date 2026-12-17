---
title: Lệnh Dimension Radius — Ghi Chú Bán Kính Cung và Hình Tròn
description: Lệnh Dimension Radius đặt kích thước bán kính có tiền tố R lên một cung hoặc hình tròn. Nhấp thực thể, sau đó di chuyển con trỏ để định hướng đường kích thước từ tâm đến chu vi. Hỗ trợ DXF đầy đủ dưới dạng thực thể DIMENSION bán kính.
group: markup
order: 7
---

# Dimension Radius

Lệnh `DimensionRadius` (bí danh `dra`) đặt kích thước bán kính lên một cung hoặc hình tròn. Mũi tên nằm trên chu vi theo hướng từ tâm đến con trỏ, và một đường dẫn hướng tâm nối nó với nhãn, ở trong hoặc ngoài đường tròn. Nhãn là `R<giá trị>`. Để ghi chú toàn bộ đường kính thay thế, dùng [Dimension Diameter](../dim-diameter/).

## Cấu trúc kích thước bán kính

- **Đường kích thước** — đường dẫn hướng tâm từ mũi tên trên cung đến con trỏ, với một đoạn ngang ngắn mang nhãn.
- **Nhãn** — `R` theo sau là giá trị bán kính.

## Đặt kích thước bán kính

1. Gõ `DimensionRadius` (hoặc `dra`) trong terminal hoặc nhấp nút **Dimension Radius** trên thanh công cụ.
2. **Nhấp một cung hoặc hình tròn** để chọn nó.
3. **Di chuyển con trỏ** để định hướng đường kích thước — điểm cung theo dõi hướng con trỏ từ tâm.
4. **Nhấp** để đặt kích thước.

Chỉ các thực thể **Cung** và **Hình tròn** mới có thể được chọn. Nhấp vào bất kỳ loại thực thể nào khác sẽ không có hiệu lực.

## Tham khảo phím tắt

| Phím | Hành động |
|------|-----------|
| `Escape` | Hủy |

## Dimension Radius vs Dimension Diameter

| | Dimension Radius | Dimension Diameter |
|---|------|------|
| Đo | Bán kính (tâm đến cạnh) | Đường kính (cạnh đến cạnh qua tâm) |
| Đường kích thước | Đường dẫn hướng tâm từ cung đến nhãn | Ngang đường tròn qua tâm, hoặc đường dẫn từ cung khi nhãn ở ngoài |
| Tiền tố nhãn | `R` | `⌀` |
| Mũi tên | Một (ở điểm cung) | Hai khi nhãn ở trong, một khi ở ngoài |
| Tốt nhất cho | Ghi chú một mặt của đặc điểm cong | Ghi chú kích thước tròn đầy đủ |

## Chỉnh sửa nhãn — chế độ đơn giản

**Nhấp đúp** vào kích thước bán kính đã đặt để mở trình soạn thảo văn bản ở chế độ **đơn giản**. Trình soạn thảo được điền sẵn giá trị hiển thị hiện tại (ví dụ: `R5.00`) để bạn có thể đặt con trỏ và chỉnh sửa trực tiếp.

| Tính năng | Hành vi |
|-----------|---------|
| Bold / Italic / Font / Height | Áp dụng cho **toàn bộ nhãn** cùng một lúc |
| Định dạng theo ký tự | Không được hỗ trợ |
| `Enter` | Xác nhận giá trị và đóng trình soạn thảo |
| Nhiều dòng | Không được hỗ trợ |

Xem [Trình Soạn Thảo Văn Bản — chế độ đơn giản](../../interface/text-editor/#chế-độ-đơn-giản) để tham khảo đầy đủ.

## DXF — thực thể DIMENSION bán kính

Kích thước bán kính được lưu dưới dạng thực thể `DIMENSION` với hình học loại bán kính, lưu trữ tọa độ tâm, vị trí điểm cung và giá trị bán kính đo được. Tất cả thuộc tính được lưu trữ đầy đủ và không bị mất.

## Định dạng đơn vị và độ chính xác

Thuộc tính **Unit Format** trong cửa sổ thuộc tính chọn cách ghi số đo: Scientific, Decimal (mặc định), Engineering, Architectural, Fractional hoặc System, theo kiểu số của hệ thống bạn. **Precision** liệt kê các lựa chọn theo cách định dạng đã chọn ghi chúng — ví dụ phân số của inch trong Architectural và Fractional. Định dạng đơn vị riêng của DXF được đọc vào, và kích thước mới lấy cả hai cài đặt từ [DimensionStyle](../dimension-style/) hiện tại. Phân số được ghi trên một dòng, không xếp chồng.

## Kiểu kích thước

Kích thước mới sao chép [kiểu kích thước](../dimension-style/) hiện hành, gồm mũi tên, đường dóng, chữ, độ chính xác, căn chỉnh, khoảng cách và khung. Giá trị được sao chép lúc tạo nên thay đổi kiểu sau đó không ảnh hưởng kích thước đã có.
