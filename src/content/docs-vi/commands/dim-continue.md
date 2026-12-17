---
title: Lệnh Dimension Continue — Nối Tiếp Chuỗi Kích Thước
description: Lệnh Dimension Continue kéo dài chuỗi kích thước từ đường gióng thứ hai của kích thước cuối cùng đã đặt. Tự động kế thừa góc, khoảng lệch, kích thước mũi tên và chiều cao văn bản từ kích thước cơ sở. Hoạt động với cả kích thước tuyến tính và căn chỉnh.
group: markup
order: 6
---

# Dimension Continue

Lệnh `DimensionContinue` (bí danh `dco`) nối tiếp các kích thước mới từ **đường gióng thứ hai** của một kích thước hiện có. Mỗi đoạn mới được đặt dọc theo cùng trục đo và cùng khoảng lệch đường kích thước với kích thước cơ sở. Mũi tên, kích cỡ, độ dài đường gióng, độ chính xác và định dạng đơn vị được sao chép tự động từ kích thước cơ sở; phông chữ, đậm, nghiêng, khung và khoảng cách chữ thì không.

## Bắt đầu chuỗi

1. Gõ `dimcontinue` trong terminal hoặc nhấp nút **Dimension Continue** trên thanh công cụ.
2. **Cơ sở được chọn sẵn cho bạn** — kích thước thẳng hoặc nghiêng cuối cùng trong bản vẽ, không cần nhấp.
3. **Chỉ khi bản vẽ không có kích thước nào như vậy** bạn mới được yêu cầu nhấp một kích thước cơ sở.
4. **Nhấp điểm gốc gióng tiếp theo** — bản xem trước hiển thị kích thước mới khi di chuyển con trỏ. Hoặc gõ `X,Y` rồi nhấn **Enter** để nhập tọa độ chính xác.
5. Tiếp tục nhấp (hoặc gõ) để kéo dài chuỗi.
6. Nhấn **Enter**, **Space** hoặc **Escape** để kết thúc chuỗi.

## Chuỗi kích thước trông thế nào

```
  |←— 3.00 —→|←— 2.50 —→|←— 4.00 —→|
  |           |           |           |
  ●           ●           ●           ●
  p1        p2 (ext2 gốc   p3           p4
           → điểm đầu mới)
```

Mỗi đoạn là một thực thể `DIMENSION` riêng. Chúng có cùng vị trí đường kích thước và hướng đo.

## Thuộc tính kế thừa từ kích thước cơ sở

| Thuộc tính | Kế thừa |
|-----------|---------|
| Hướng/góc đo | Có — khóa cho toàn bộ chuỗi |
| Khoảng lệch đường kích thước | Có |
| Kích thước mũi tên | Có |
| Chiều cao văn bản | Có — chiều cao từ kiểu của cơ sở, không phải chiều cao đã đổi trên nó sau đó |
| Khoảng lệch và phần vượt của đường gióng | Có |
| Căn chỉnh văn bản | Có |
| Mũi tên | Có |
| Độ chính xác và định dạng đơn vị | Có |
| Phông chữ, đậm, nghiêng | Không — chữ mặc định thường |
| Khung và khoảng cách chữ | Không — không khung, khoảng cách mặc định |
| Màu, kiểu đường, độ dày nét | Có |
| Lớp | Không — dùng lớp hiện tại |

## Khóa hướng đo

Hướng đo của chuỗi được **cố định theo góc của kích thước cơ sở**:

- Cơ sở tuyến tính (H) → tất cả phần tiếp theo đo khoảng cách ngang (Δ X).
- Cơ sở tuyến tính (V) → tất cả phần tiếp theo đo khoảng cách dọc (Δ Y).
- Cơ sở căn chỉnh bất kỳ góc nào → tất cả phần tiếp theo đo theo cùng góc đó.

## Tham khảo phím tắt

| Phím | Hành động |
|------|-----------|
| `0`–`9`, `.`, `-` | Bắt đầu nhập tọa độ X |
| `,` | Khóa X và chuyển sang nhập Y |
| `Backspace` | Xóa ký tự cuối |
| `Enter` | Xác nhận tọa độ đã gõ, hoặc kết thúc chuỗi nếu không có nhập liệu |
| `Space` / `Escape` | Kết thúc chuỗi |

Bạn không thể đổi hướng giữa chuỗi. Hãy bắt đầu [Dimension Linear](../dim-linear/) hoặc [Dimension Aligned](../dim-aligned/) mới để đo theo hướng khác.

## So với bắt đầu kích thước mới

| | Dimension Continue | Dimension Linear / Aligned |
|---|-------------------|--------------------------|
| Điểm đầu | Cố định tại ext2 của cơ sở cuối | Nhấp ở bất kỳ đâu |
| Góc | Khóa theo cơ sở | Tự do |
| Khoảng lệch | Kế thừa từ cơ sở | Đặt bằng con trỏ hoặc gõ |
| Kiểu | Phần lớn kế thừa từ cơ sở | Kiểu hiện hành |
| Tốt nhất cho | Đo cộng dồn dọc một hàng | Kích thước đầu tiên hoặc đổi hướng |

## Chỉnh sửa nhãn sau khi đặt — chế độ đơn giản

**Nhấp đúp** vào bất kỳ kích thước nào trong chuỗi để mở trình soạn thảo văn bản ở chế độ **đơn giản**. Mỗi đoạn là độc lập và có thể được chỉnh sửa riêng lẻ.

| Tính năng | Hành vi |
|-----------|---------|
| Bold / Italic / Font / Height | Áp dụng cho **toàn bộ nhãn** cùng một lúc |
| Định dạng theo ký tự | Không được hỗ trợ |
| `Enter` | Xác nhận giá trị và đóng trình soạn thảo |
| Nhiều dòng | Không được hỗ trợ |

Xem [Trình Soạn Thảo Văn Bản — chế độ đơn giản](../../interface/text-editor/#chế-độ-đơn-giản) để tham khảo đầy đủ.

## DXF — thực thể DIMENSION

Mỗi đoạn trong chuỗi được lưu dưới dạng thực thể `DIMENSION` độc lập trong tệp DXF. Chúng không được liên kết trong tệp — chúng chia sẻ thuộc tính vì được tạo từ cùng một cơ sở, nhưng mỗi cái có thể được chỉnh sửa độc lập sau khi đặt.

## Kiểu kích thước

Kích thước đầu tiên trong chuỗi thường sao chép [kiểu kích thước](../dimension-style/) hiện hành. Mỗi phần tiếp theo sao chép các thuộc tính kể trên từ kích thước gốc thay vì từ kiểu hiện hành, kể cả khi kiểu hiện hành thay đổi giữa chừng.
