---
title: "Lệnh TextStyle — Tạo và Quản Lý Kiểu Chữ Có Tên"
description: "Tạo và quản lý kiểu chữ CAD có tên với phông, chiều cao, đậm, nghiêng, giãn dòng, căn chỉnh và khung mặc định. Text mới dùng kiểu hiện hành."
group: style
order: 6
---

# TextStyle

Lệnh `TextStyle` mở hộp thoại liệt kê mọi kiểu chữ có tên trong bản vẽ. Tạo kiểu, sửa định dạng và chọn kiểu nào là *hiện hành*. [Text](../text/) mới sao chép thiết lập của kiểu hiện hành khi được tạo.

## Mở hộp thoại Kiểu chữ

- Gõ `TextStyle` trong terminal, **hoặc**
- Nhấp tên bảng **Chú thích** để mở thiết lập, rồi nhấp nút **Kiểu chữ**.

Hộp thoại mở dạng cửa sổ nổi: bên trái là danh sách mọi kiểu, bên phải là thuộc tính của kiểu được chọn.

## Danh sách kiểu

Mỗi hàng hiện tên kiểu. Dấu tích đánh dấu kiểu *hiện hành* — kiểu mà Text mới dùng.

| Dấu | Ý nghĩa |
|-----|---------|
| ✓ | Đây là kiểu *hiện hành* — Text mới sao chép định dạng của nó |

Nhấp một hàng để chỉnh sửa; nhấp đúp vừa chọn **vừa** đặt làm hiện hành. Dùng bút chì cạnh tên để đổi tên tại chỗ. Không thể đổi tên `Standard`.

## Chỉnh sửa kiểu

Thuộc tính của kiểu được chọn nằm bên phải:

| Trường | Điều khiển |
|--------|------------|
| Phông chữ | Cùng danh sách mà [FontManager](../font-manager/) quản lý — phông tải lên ở đó cũng xuất hiện ở đây. |
| Chiều cao | Chiều cao chữ dương, bắt buộc. Kiểu mới và kiểu cũ có chiều cao bằng 0 hoặc âm dùng `1`; chỉ nhận giá trị lớn hơn `0`. |
| Đậm / Nghiêng | Hai nút độc lập; bản xem thử phía trên cập nhật trực tiếp. |
| Giãn dòng | Hệ số giữa các dòng. `1` là giãn dòng bình thường; số lớn hơn giãn các dòng ra. |
| Căn ngang | Căn mặc định cho Text mới: Trái, Giữa, Phải hoặc Đều. |
| Khung | Thêm khung chữ nhật quanh Text mới tạo bằng kiểu này. |

Bản xem trước vẽ một câu hai dòng bằng cùng trình kết xuất với Text trên canvas. Phông, chiều cao, đậm, nghiêng, khung, giãn dòng và căn chỉnh cập nhật ngay; chỉ số thu phóng cho biết tỉ lệ dùng để vừa khung. Căn mặc định của kiểu mới là **Trái**.

Kiểu chú thích (annotative) nhập từ DXF hiện được ẩn vì chưa hiển thị được tỉ lệ chú thích. Bản ghi của chúng vẫn được giữ, nhưng không thể chọn hay sửa trong hộp thoại này.

Tên trống, tên của kiểu khác, hoặc tên chứa ký tự mà tệp DXF không chứa được (`` < > / \ " : ; ? * | , = ` ``) bị từ chối kèm lỗi, và **OK** bị vô hiệu cho đến khi mọi tên hợp lệ.

## Tạo và xóa kiểu

- **Nhân bản** sao chép kiểu được chọn, gồm toàn bộ định dạng, sang tên trống tiếp theo (`Style1`, `Style2`, …) và chọn nó để sửa.
- **Xóa** xóa kiểu được chọn, nhưng chỉ khi nó không phải `Standard` hay kiểu hiện hành; nếu không nút bị vô hiệu.

## Đặt kiểu hiện hành

**Đặt làm hiện tại** biến kiểu được chọn thành kiểu cho Text mới, và bị vô hiệu khi kiểu đó đã là hiện hành. Cũng làm được mà không mở hộp thoại: danh sách cạnh **Kiểu chữ** trong thiết lập bảng Chú thích hiện mọi kiểu nhìn thấy được.

Kiểu là *mẫu tại thời điểm tạo*. Phông, chiều cao, đậm, nghiêng, giãn dòng, căn chỉnh và khung được sao chép vào Text mới; đối tượng không giữ liên kết với kiểu. Sửa hoặc xóa kiểu sau đó không đổi Text đã có.

## Lưu thay đổi

Không có hủy: chỉnh sửa được lưu trong lúc bạn làm — khi đổi kiểu, nhân bản, xóa, đặt hiện hành hoặc đóng hộp thoại. **OK**, nút **✕**, nhấp nền và `Escape` đều đóng và giữ thay đổi. Khi còn tên kiểu không hợp lệ thì không có gì được lưu, nên hãy sửa trước khi đóng.

## Tham khảo phím tắt

| Phím | Hành động |
|------|-----------|
| `↑` / `↓` | Di chuyển lên hoặc xuống danh sách kiểu |
| `Escape` | Đóng hộp thoại, giữ thay đổi |

## Các lệnh liên quan

| Lệnh | Tác dụng |
|------|----------|
| [Text](../text/) | Vẽ nhãn văn bản — lấy phông, đậm và chiều cao từ kiểu hiện hành |
| [FontManager](../font-manager/) | Duyệt, xem trước và tải lên phông tùy chỉnh cho trường phông của kiểu |
| [MatchProperties](../match-properties/) | Sao chép chiều cao chữ sang đối tượng khác — không sao chép phông, đậm hay nghiêng |

## Tương thích DXF

Tên, tệp phông, đậm, nghiêng và cờ chú thích thuộc bản ghi kiểu chữ DXF và được giữ khi nhập, xuất. KulmanLab ghi nhóm `40` của STYLE là `0` (chiều cao thay đổi) và chiều cao cuối ở nhóm `42`; nhờ vậy chiều cao STYLE cố định không ghi đè chiều cao chữ riêng của kiểu kích thước trong ứng dụng CAD khác. Khung, giãn dòng và căn ngang là mặc định theo từng Text của KulmanLab, không phải trường của bảng STYLE trong DXF, nên không được giữ trên kiểu có tên khi qua DXF.
