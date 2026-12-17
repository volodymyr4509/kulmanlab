---
title: Lệnh LeaderStyle — Tạo và Quản Lý Kiểu Đường Dẫn Có Tên
description: Tạo và quản lý kiểu đường dẫn CAD có tên với đầu mũi tên, cỡ mũi tên, khoảng hở đoạn ngang, điểm gắn chữ, góc xoay, phông, chiều cao, định dạng và khung mặc định.
group: style
order: 7
---

# LeaderStyle

Lệnh `LeaderStyle` mở hộp thoại để tạo, sửa và chọn kiểu đường dẫn có tên. Mỗi [Leader](../leader/) mới sao chép thiết lập đường dẫn và chữ của kiểu *hiện hành* khi được tạo.

## Mở hộp thoại Kiểu đường dẫn

- Gõ `LeaderStyle` trong terminal, **hoặc**
- Nhấp tên bảng **Chú thích** để mở thiết lập, rồi nhấp nút **Kiểu đường dẫn**.

Bên trái liệt kê mọi kiểu đường dẫn nhìn thấy được. Dấu tích đánh dấu kiểu hiện hành. Nhấp một kiểu để sửa; dùng bút chì để đổi tên.

## Thiết lập đường dẫn

| Trường | Điều khiển |
|---|---|
| Điểm gắn chữ | Đoạn ngang gặp nhãn ở đâu: trên, giữa, dưới hoặc gạch chân |
| Đầu mũi tên | Ký hiệu ở mũi mỗi nhánh, chọn từ danh sách có hình |
| Cỡ mũi tên | Kích thước đầu mũi tên theo đơn vị bản vẽ |
| Khoảng hở đoạn nằm ngang | Khoảng cách giữa cuối đoạn ngang và chữ |
| Góc xoay chữ | Góc xoay nhãn tính bằng độ; để trống ô sẽ đặt lại `0` |

## Thiết lập chữ

| Trường | Điều khiển |
|---|---|
| Kiểu chữ | Điền nhanh phông, chiều cao, đậm và nghiêng từ một [TextStyle](../text-style/) có tên |
| Phông chữ | Phông cho nhãn đường dẫn mới |
| Chiều cao chữ | Chiều cao nhãn theo đơn vị bản vẽ |
| Đậm / Nghiêng | Định dạng mặc định độc lập |
| Khung chữ | Khung chữ nhật quanh nhãn |

Kiểu chữ là thao tác điền một lần, không phải liên kết trực tiếp. Đổi giá trị đã sao chép không sửa kiểu chữ nguồn, và sửa kiểu chữ sau đó không cập nhật kiểu đường dẫn.

Bản xem trước cập nhật ngay bằng cùng trình kết xuất đường dẫn đa với canvas. Giá trị thu phóng là tỉ lệ để vừa toàn bộ mũi tên, đoạn ngang và chữ.

## Tạo, đổi tên và xóa kiểu

- **Nhân bản** sao chép kiểu được chọn sang tên trống tiếp theo (`Leader1`, `Leader2`, …).
- Dùng bút chì ở hàng kiểu để đổi tên. Không thể đổi tên `Standard`.
- **Xóa** chỉ xóa kiểu được chọn khi nó không phải `Standard` hay kiểu hiện hành.

Tên phải không trống, duy nhất kể cả với các kiểu ẩn, và hợp lệ cho DXF. Tên chứa `` < > / \ " : ; ? * | , = ` `` bị từ chối, và **OK** bị vô hiệu cho đến khi mọi tên nhìn thấy được hợp lệ.

Kiểu chú thích (annotative) nhập từ DXF hiện được ẩn vì chưa hiển thị được tỉ lệ chú thích. Bản ghi của chúng vẫn được giữ trong bản vẽ.

## Đặt kiểu hiện hành

**Đặt làm hiện tại** biến kiểu được chọn thành mặc định cho các đường dẫn sau này. Danh sách cạnh **Kiểu đường dẫn** trong thiết lập bảng Chú thích cho cùng lựa chọn mà không mở hộp thoại.

Kiểu đường dẫn được sao chép lúc tạo. Đường dẫn đã có không liên kết với nó và không đổi khi sửa, đổi tên hay xóa kiểu.

## Lưu thay đổi

Không có hủy: chỉnh sửa được lưu trong lúc bạn làm — khi đổi kiểu, nhân bản, xóa, đặt hiện hành hoặc đóng hộp thoại. **OK**, nút **✕**, nhấp nền và `Escape` đều đóng và giữ thay đổi. Khi còn tên kiểu không hợp lệ thì không có gì được lưu, nên hãy sửa trước khi đóng.

| Phím | Hành động |
|---|---|
| `↑` / `↓` | Di chuyển trong danh sách kiểu khi không có trường nào được chọn |
| `Escape` | Đóng hộp thoại, giữ thay đổi |

## Tương thích DXF

KulmanLab nhập và xuất bản ghi `MLEADERSTYLE`. Tên, đầu mũi tên, cỡ mũi tên, khoảng hở đoạn ngang, chiều cao chữ, điểm gắn chữ, khung và cờ chú thích được giữ làm trường của kiểu. Khi xuất, nhóm `342` trỏ đến TextStyle có phông, đậm, nghiêng và chiều cao khớp LeaderStyle, nếu không thì `Standard`. Tham chiếu DXF này không biến thao tác điền nhanh trong ứng dụng thành liên kết trực tiếp. Góc xoay chữ không được lưu trong bản ghi kiểu. Một thiết lập điểm gắn được ghi vào cả trường trái và phải để vẫn đúng khi đường dẫn đổi phía.

## Các lệnh liên quan

| Lệnh | Tác dụng |
|---|---|
| [Leader](../leader/) | Vẽ đường dẫn đa bằng kiểu hiện hành |
| [LeaderAdd](../leader-add/) | Thêm nhánh mũi tên cho đường dẫn đã có |
| [LeaderRemove](../leader-remove/) | Xóa một nhánh khỏi đường dẫn nhiều nhánh |
| [TextStyle](../text-style/) | Cung cấp thiết lập chữ qua điền nhanh |
