---
title: Lệnh DimensionStyle — Tạo và Quản Lý Kiểu Kích Thước Có Tên
description: Tạo và quản lý kiểu kích thước CAD có tên với mũi tên, đường gióng, dấu tâm, chữ, độ chính xác, căn chỉnh và tương thích DXF DIMSTYLE.
group: style
order: 8
---

# DimensionStyle

Lệnh `DimensionStyle` mở hộp thoại để tạo, sửa, xem trước và chọn kiểu kích thước có tên. Mỗi kích thước thẳng, căn chỉnh, bán kính, đường kính hoặc góc mới sao chép kiểu *hiện hành* khi được tạo. Kích thước đã có không liên kết với kiểu.

## Mở hộp thoại Kiểu kích thước

- Gõ `DimensionStyle` trong terminal, **hoặc**
- Nhấp tên bảng **Chú thích** để mở thiết lập, rồi nhấp nút **Kiểu kích thước**.

Bên trái liệt kê mọi kiểu kích thước nhìn thấy được. Dấu tích đánh dấu kiểu hiện hành. Nhấp một kiểu để sửa; dùng bút chì để đổi tên.

## Đường và mũi tên

| Trường | Điều khiển |
|---|---|
| Mũi tên 1 / Mũi tên 2 | Ký hiệu của hai đầu mũi tên. Có thể chọn riêng từng cái. |
| Cỡ mũi tên | Kích thước đầu mũi tên theo đơn vị bản vẽ. |
| Khoảng hở đường gióng | Khoảng cách giữa hình được đo và gốc mỗi đường gióng. |
| Độ vươn đường gióng | Mỗi đường gióng vượt quá đường kích thước bao xa. |
| Dấu tâm / Cỡ dấu tâm | `None`, `Mark` hoặc `Lines` ở tâm cho kích thước bán kính và đường kính, cùng kích thước của chúng. |

## Chữ

| Trường | Điều khiển |
|---|---|
| Kiểu chữ | Điền một lần phông, chiều cao, đậm, nghiêng và khung từ một [TextStyle](../text-style/) có tên. |
| Phông chữ / Chiều cao chữ | Phông và chiều cao nhãn cho kích thước mới. |
| Đậm / Nghiêng / Khung chữ | Định dạng nhãn và khung chữ nhật tùy chọn. |
| Khoảng cách chữ | Khoảng trống giữa đường kích thước và nhãn. |
| Căn chỉnh chữ | Một trong chín vị trí quanh đường kích thước. |
| Chữ song song đường kích thước | Xoay nhãn theo đường kích thước thay vì giữ nằm ngang. |
| Định dạng đơn vị | Cách ghi độ dài: Scientific, Decimal, Engineering, Architectural, Fractional hoặc System. |
| Độ chính xác | Độ chính xác cho giá trị thẳng, căn chỉnh, bán kính và đường kính, ghi theo cách định dạng độ dài ghi. |
| Định dạng đơn vị góc | Cách ghi góc: độ thập phân, độ/phút/giây, grad hoặc radian. |
| Độ chính xác góc | Độ chính xác cho giá trị góc, ghi theo cách định dạng góc ghi. |

Kiểu chữ là thao tác điền nhanh, không phải liên kết trực tiếp. Đổi một trường đã sao chép không sửa kiểu chữ nguồn, và sửa kiểu chữ sau đó không cập nhật kiểu kích thước.

Bản xem trước dùng cùng trình kết xuất với canvas. Chuyển giữa mẫu thẳng, bán kính, đường kính và góc để kiểm tra mũi tên, dấu tâm, vị trí chữ, độ chính xác và khung trước khi lưu.

## Tạo, đổi tên và xóa kiểu

- **Nhân bản** sao chép kiểu được chọn sang tên trống tiếp theo (`DimStyle1`, `DimStyle2`, …).
- Dùng bút chì ở hàng kiểu để đổi tên. Không thể đổi tên `Standard`.
- **Xóa** chỉ xóa kiểu được chọn khi nó không phải `Standard` hay kiểu hiện hành.

Tên phải không trống, duy nhất kể cả với các kiểu ẩn, và hợp lệ cho DXF. Tên chứa `` < > / \ " : ; ? * | , = ` `` bị từ chối, và **OK** bị vô hiệu cho đến khi mọi tên nhìn thấy được hợp lệ.

Kiểu chú thích (annotative) nhập từ DXF được ẩn vì chưa hiển thị được tỉ lệ chú thích. Bản ghi của chúng vẫn nằm trong bản vẽ và được giữ khi xuất.

## Đặt kiểu hiện hành

**Đặt làm hiện tại** biến kiểu được chọn thành mặc định cho các kích thước sau này. Danh sách cạnh **Kiểu kích thước** trong thiết lập bảng Chú thích cho cùng lựa chọn mà không mở hộp thoại.

Kiểu kích thước được sao chép lúc tạo. Sửa, đổi tên hay xóa kiểu nguồn không đổi kích thước đã có. [Dimension Continue](../dim-continue/) thay vào đó sao chép phần lớn hình thức từ kích thước gốc.

## Lưu thay đổi

Không có hủy: chỉnh sửa được lưu trong lúc bạn làm — khi đổi kiểu, nhân bản, xóa, đặt hiện hành hoặc đóng hộp thoại. **OK**, nút **✕**, nhấp nền và `Escape` đều đóng và giữ thay đổi. Khi còn tên kiểu không hợp lệ thì không có gì được lưu, nên hãy sửa trước khi đóng.

## Tương thích DXF

KulmanLab nhập và xuất bản ghi `DIMSTYLE` có tên, gồm các mũi tên riêng, cỡ mũi tên, khoảng hở và độ vươn đường gióng, chiều cao và khoảng cách chữ, điểm gắn và căn chỉnh chữ, định dạng đơn vị và độ chính xác cho độ dài và góc, loại và cỡ dấu tâm, khung, tham chiếu kiểu chữ và cờ chú thích. Khi nhập, ghi đè `DSTYLE` của thực thể được ưu tiên hơn kiểu có tên. Phông, đậm và nghiêng không phải trường của `DIMSTYLE`: chúng chỉ được khôi phục từ một kiểu chữ khớp được tham chiếu, khác `Standard`.

Khi xuất, các bản ghi `STYLE` được tham chiếu dùng chiều cao thay đổi (`40 = 0`) và giữ chiều cao cuối ở nhóm `42`. Nhờ vậy chiều cao kiểu chữ cố định không ghi đè chiều cao chữ riêng của kiểu kích thước trong ứng dụng CAD khác.

## Các lệnh liên quan

- [Dimension Linear](../dim-linear/)
- [Dimension Aligned](../dim-aligned/)
- [Dimension Continue](../dim-continue/)
- [Dimension Radius](../dim-radius/)
- [Dimension Diameter](../dim-diameter/)
- [Dimension Angular](../dim-angular/)
- [TextStyle](../text-style/)
