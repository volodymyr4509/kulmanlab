---
title: Dimension Angular — Đo Góc Giữa Các Đường, Cung và Hình Tròn
description: "Lệnh DimensionAngular đặt chú thích kích thước góc lên các đường thẳng, cung hoặc hình tròn. Hỗ trợ ba chế độ: hai đường thẳng, khoảng cung và cung tròn."
group: markup
order: 9
---

# Dimension Angular

Lệnh `KíchThướcGóc` đặt một **chú thích kích thước góc** dạng cung lên bản vẽ. Nó đo và ghi nhãn góc giữa hai đường thẳng, khoảng của một cung, hoặc một phần của hình tròn.

## Cách kích hoạt

Nhấp nút **Dimension Angular** trên thanh công cụ trong bảng Chú thích, hoặc gõ `KíchThướcGóc` (hoặc `dan`) trong terminal.

## Ba chế độ nhập

Lần nhấp đầu tiên xác định chế độ được sử dụng:

### Hai đường thẳng

1. **Nhấp đường thẳng đầu tiên.** Vị trí con trỏ xác định phía nào của đường được dùng.
2. **Nhấp đường thẳng thứ hai.** Hai đường phải giao nhau (giao điểm được tính tự động).
3. **Nhấp để đặt** cung kích thước. Di chuyển con trỏ để chọn bán kính và phần góc nào được ghi nhãn.

Các đường song song không thể tạo kích thước góc.

### Cung

1. **Nhấp một cung.** Kích thước được tạo ngay lập tức từ góc bắt đầu đến góc kết thúc của cung.
2. **Nhấp để đặt** cung kích thước theo bán kính mong muốn.

### Hình tròn

1. **Nhấp một hình tròn.** Điểm góc đầu tiên bắt điểm vào điểm gần nhất trên hình tròn.
2. **Nhấp điểm thứ hai** trên hình tròn để xác định điểm góc thứ hai.
3. **Nhấp để đặt** cung kích thước.

## Tham khảo phím tắt

| Phím | Hành động |
|------|-----------|
| `Escape` | Hủy lệnh |

## Chi tiết hành vi

- Cung kích thước luôn được vẽ ở phía đỉnh nơi bạn đặt nó — di chuyển con trỏ qua đỉnh để chuyển sang góc bù.
- Góc đo được ghi theo định dạng đơn vị góc của kiểu hiện hành (mặc định là độ thập phân) và cập nhật trực tiếp khi bạn di chuyển con trỏ.
- Kết quả là thực thể `KíchThướcGóc` đầy đủ được lưu trên lớp hiện tại.
- Kích thước góc được xuất sang cả JSON lẫn DXF, và trong DXF được ghi dưới dạng đối tượng `DIMENSION` chuẩn.

## Chỉnh sửa nhãn — chế độ đơn giản

**Nhấp đúp** vào kích thước góc đã đặt để mở trình soạn thảo văn bản ở chế độ **đơn giản**. Trình soạn thảo được điền sẵn giá trị hiển thị hiện tại để bạn có thể đặt con trỏ và chỉnh sửa trực tiếp.

| Tính năng | Hành vi |
|-----------|---------|
| Bold / Italic / Font / Height | Áp dụng cho **toàn bộ nhãn** cùng một lúc |
| Định dạng theo ký tự | Không được hỗ trợ |
| `Enter` | Xác nhận giá trị và đóng trình soạn thảo |
| Nhiều dòng | Không được hỗ trợ |

Xem [Trình Soạn Thảo Văn Bản — chế độ đơn giản](../../interface/text-editor/#chế-độ-đơn-giản) để tham khảo đầy đủ.

## Các lệnh liên quan

- [Dimension Linear](../dim-linear/) — kích thước ngang hoặc dọc
- [Dimension Aligned](../dim-aligned/) — kích thước căn chỉnh theo hai điểm
- [Dimension Radius](../dim-radius/) — kích thước bán kính cho cung và hình tròn
- [Dimension Diameter](../dim-diameter/) — kích thước đường kính cho hình tròn

## Định dạng đơn vị và độ chính xác

Thuộc tính **Unit Format** chọn cách ghi góc: Decimal Degrees (mặc định), Deg/Min/Sec, Gradians hoặc Radians. **Precision** theo định dạng; với Deg/Min/Sec chỉ liệt kê các độ chính xác được đọc khác nhau. **Ext Line Offset** đặt khoảng hở ở đầu mỗi đường gióng và được lấy từ [DimensionStyle](../dimension-style/) khi kích thước được vẽ.

## Kiểu kích thước

Kích thước mới sao chép [kiểu kích thước](../dimension-style/) hiện hành, gồm mũi tên, đường dóng, chữ, độ chính xác, căn chỉnh, khoảng cách và khung. Giá trị được sao chép lúc tạo nên thay đổi kiểu sau đó không ảnh hưởng kích thước đã có.
