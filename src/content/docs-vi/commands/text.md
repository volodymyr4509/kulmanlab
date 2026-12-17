---
title: Lệnh Text — Đặt Nhãn MTEXT trong KulmanLab CAD
description: Lệnh Text đặt nhãn MTEXT nhiều dòng, có định dạng phong phú. Nhấp vị trí, gõ trong trình soạn thảo popup và nhấn Escape để xác nhận. Nhấp đúp bất kỳ nhãn hiện có nào để mở lại trình soạn thảo.
group: markup
order: 0
---

# Text

Lệnh `VănBản` đặt nhãn văn bản nhiều dòng. Sau khi bạn nhấp vị trí trên canvas, trình soạn thảo popup mở ở chế độ **phong phú** — bạn có thể gõ nội dung, áp dụng in đậm/in nghiêng/gạch chân/gạch ngang theo từng ký tự, thay đổi phông chữ và chiều cao, và chèn ngắt dòng. Nhấn **Escape** để xác nhận và đóng trình soạn thảo.

Xem trang [Trình Soạn Thảo Văn Bản](../../interface/text-editor/) để tham khảo đầy đủ trình soạn thảo, bao gồm so sánh chế độ **phong phú** và **đơn giản**.

## Đặt nhãn văn bản

1. Gõ `VănBản` trong terminal hoặc nhấp nút **Text** trên thanh công cụ.
2. **Nhấp vị trí neo** trên canvas. Hoặc gõ `X,Y` rồi nhấn **Enter** để nhập tọa độ chính xác.
3. **Trình soạn thảo văn bản popup** mở phía trên nhãn mới. Gõ nội dung của bạn.
4. Nhấn **Escape** để xác nhận nhãn và đóng trình soạn thảo.

Văn bản mới sao chép phông chữ, chiều cao, đậm, nghiêng, giãn dòng, căn ngang và khung từ [KiểuChữ](../text-style/) hiện hành. Kiểu `Standard` tích hợp dùng chiều cao **1 đơn vị bản vẽ** và căn trái.

## Chỉnh sửa nhãn hiện có

**Nhấp đúp** bất kỳ nhãn văn bản nào trên canvas để mở lại trình soạn thảo cho nhãn đó.

## Nhập tọa độ cho điểm neo

Thay vì nhấp, gõ vị trí chính xác:

1. Gõ giá trị X.
2. Nhấn `,` — terminal hiển thị `[X], [Y{cursor}]`.
3. Gõ giá trị Y.
4. Nhấn **Enter** để đặt điểm neo và mở trình soạn thảo.

## Tham khảo phím tắt

**Giai đoạn neo**

| Phím | Hành động |
|------|-----------|
| `0`–`9`, `.`, `-` | Bắt đầu nhập tọa độ X |
| `,` | Khóa X và chuyển sang nhập Y |
| `Backspace` | Xóa ký tự cuối |
| `Enter` | Xác nhận tọa độ đã gõ |

**Giai đoạn trình soạn thảo văn bản** (xem [Trình Soạn Thảo Văn Bản](../../interface/text-editor/) để tham khảo đầy đủ)

| Phím | Hành động |
|------|-----------|
| Bất kỳ ký tự in được | Chèn tại con trỏ |
| `Backspace` / `Delete` | Xóa ký tự lân cận hoặc lựa chọn |
| `Enter` | Chèn ngắt dòng |
| `←` / `→` | Di chuyển dấu nháy |
| `Home` / `End` | Nhảy đến đầu / cuối dòng cứng |
| `Escape` | Xác nhận và đóng trình soạn thảo |

## Chỉnh sửa điểm kéo — đổi vị trí

Nhãn được chọn có một điểm kéo tại điểm neo và các điểm kéo trên cạnh trái, phải của hộp (cạnh trùng với điểm neo thì được bỏ qua):

| Điểm kéo | Vị trí | Tác dụng |
|----------|--------|----------|
| **Neo** | Điểm gắn — trên-trái với văn bản mới | Kéo để đổi vị trí nhãn |
| **Cạnh trái / phải** | Giữa mỗi bên của hộp | Kéo để đặt chiều rộng tham chiếu dùng để ngắt từ |

## Chọn văn bản

| Phương pháp | Hành vi |
|-------------|---------|
| **Nhấp** | Chọn nếu nhấp trúng trong hộp bao đã xoay của văn bản |
| **Kéo sang phải** (nghiêm ngặt) | Cả bốn góc của hộp bao phải nằm trong vùng chọn |
| **Kéo sang trái** (giao cắt) | Chỉ cần hộp bao chồng lên vùng chọn là được chọn |

## Các lệnh chỉnh sửa được hỗ trợ

| Lệnh | Tác dụng với văn bản |
|------|---------------------|
| [Move](../move/) | Di chuyển điểm neo |
| [Copy](../copy/) | Tạo nhãn giống hệt tại vị trí mới |
| [Rotate](../rotate/) | Xoay vị trí neo và thêm góc vào Độ Xoay |
| [Mirror](../mirror/) | Phản chiếu điểm neo (chuỗi văn bản không bị lật) |
| [Scale](../scale/) | Chia tỉ lệ điểm neo và nhân chiều cao với hệ số |
| [Delete](../delete/) | Xóa nhãn |

Văn bản không hỗ trợ **Offset**, **Trim** hay **Extend**.

## Thuộc tính

Khi chọn nhãn văn bản, bảng thuộc tính hiển thị:

**Chung**

| Thuộc tính | Mặc định | Ý nghĩa |
|------------|----------|---------|
| Color | 256 (ByLayer) | Chỉ số màu ACI |
| Layer | `0` | Lớp được gán |

**Hình học**

| Thuộc tính | Ý nghĩa |
|------------|---------|
| Position X / Position Y | Tọa độ điểm neo |
| Height | Chiều cao chữ cơ sở theo đơn vị bản vẽ, sao chép từ TextStyle hiện hành lúc tạo |
| Rotation Degree | Góc xoay ngược chiều kim đồng hồ, tính bằng độ |

**Thuộc tính**

| Thuộc tính | Ý nghĩa |
|------------|---------|
| Điểm gắn | Điểm nào của hộp văn bản nằm tại vị trí: Top Left … Bottom Right |
| Căn ngang | Trái, giữa, phải hoặc căn đều trong chiều rộng tham chiếu |
| Chiều rộng tham chiếu | Chiều rộng dùng để ngắt dòng và căn đoạn; `0` nghĩa là không có chiều rộng cụ thể |
| Giãn dòng | Hệ số giữa các dòng văn bản |
| Khung | Vẽ khung chữ nhật quanh văn bản |

Văn bản không có thuộc tính Linetype, Linetype Scale hay Thickness.

## DXF — thực thể MTEXT

Nhãn được lưu dưới dạng thực thể **MTEXT**. Đậm và nghiêng dùng `\f`, gạch chân dùng `\L`/`\l`, gạch ngang dùng `\K`/`\k`, chỉ số dưới và chỉ số trên dùng cụm `\S`, còn chiều cao từng ký tự dùng `\H`. Chiều rộng tham chiếu, giãn dòng, căn đoạn, xoay và điểm đính kèm cũng được bảo toàn. Khung được xuất bằng cờ khung MTEXT và tỷ lệ viền.

## Các lệnh liên quan

| Lệnh | Tác dụng |
|------|----------|
| [TextStyle](../text-style/) | Đặt định dạng mặc định được sao chép vào Text mới tạo |
| [FontManager](../font-manager/) | Quản lý phông chữ dành cho Text và TextStyle |
