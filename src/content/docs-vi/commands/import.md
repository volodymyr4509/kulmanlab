---
title: Import — Mở Tệp DXF hoặc JSON trong KulmanLab CAD
description: "Dùng lệnh Import để mở tệp DXF hoặc JSON của KulmanLab trong KulmanLab CAD. Hỗ trợ đường thẳng, đường tròn, cung, elip, polyline, spline, điểm, văn bản, kích thước, đường dẫn, mặt cắt, solid và tham chiếu khối."
group: file
order: 1
---

# Import

Lệnh **Import** tải một bản vẽ hiện có từ hệ thống tệp cục bộ vào KulmanLab CAD. Cả định dạng **DXF** tiêu chuẩn và định dạng **JSON** của KulmanLab đều được hỗ trợ.

## Cách nhập tệp

1. Nhấp nút **Import** trên thanh công cụ (biểu tượng thư mục) trong bảng File ở đầu màn hình.
2. Hộp chọn tệp của trình duyệt mở ra. Điều hướng đến tệp bản vẽ và chọn nó.
3. Bản vẽ tải lên canvas và khung nhìn tự động vừa khung tất cả thực thể. Với tệp lớn, một thanh quét chạy dưới thanh công cụ cho đến khi bản vẽ xuất hiện.

Ngoài ra, bạn có thể kéo và thả tệp trực tiếp lên canvas.

## Định dạng tệp được hỗ trợ

| Định dạng | Phần mở rộng | Khi nào dùng |
|-----------|-------------|-------------|
| **DXF** | `.dxf` | Bản vẽ từ FreeCAD, LibreCAD hoặc các công cụ CAD khác |
| **JSON** *(gốc)* | `.json` | Bản vẽ đã lưu trước đó từ KulmanLab CAD — toàn bộ |

## Những gì được nhập từ DXF

KulmanLab phân tích các loại thực thể DXF sau:

| Loại thực thể | Mã DXF | Ghi chú |
|--------------|--------|---------|
| Đường thẳng | `LINE` |
| Hình tròn | `CIRCLE` |
| Cung | `ARC` |
| Hình elip | `ELLIPSE` |
| Đường đa đoạn | `LWPOLYLINE`, `POLYLINE` | Lưới đa giác và lưới đa mặt bị bỏ qua |
| Spline | `SPLINE` | |
| Điểm | `POINT` | |
| Văn bản | `TEXT`, `MTEXT` |
| Kích thước | `DIMENSION` |
| Đa đường dẫn | `MULTILEADER` |
| Leader | `LEADER` | Được đọc như đường dẫn đa dòng không có văn bản riêng; chú thích bên cạnh được đọc như văn bản |
| Hatch | `HATCH` | Tên, tỷ lệ và góc của mẫu được đọc; tên không có trong thư viện mẫu của bạn sẽ quay về ANSI31. Xem [Hatch](../hatch/) |
| Block Reference | `INSERT` | Vẽ đúng như tệp đã lưu: hiển thị giá trị thuộc tính, bỏ các thực thể mà trạng thái của khối động ẩn đi |
| Solid | `SOLID` | Vùng tô phẳng có ba hoặc bốn góc, như các đoạn đen của thước tỷ lệ |

Kiểu chữ, kiểu đường dẫn và kiểu kích thước cũng được nhập. Các layout cũng được nhập, mỗi layout có khổ giấy, viewport và thực thể riêng, và các tab mở theo đúng thứ tự trong tệp. Những gì vẽ trên một layout — khung tên, khung viền, ghi chú — vẫn nằm trên layout đó thay vì rơi vào model space.

Các thực thể sử dụng loại DXF không được hỗ trợ sẽ bị bỏ qua — phần còn lại của bản vẽ vẫn tải, và terminal liệt kê từng loại bị bỏ qua kèm số lượng.

## Đặt tên tệp và lưu trữ

Tệp được nhập giữ nguyên tên gốc. Nếu tên đó đã được dùng bởi một bản vẽ đã lưu khác, một hậu tố kiểu Finder/Explorer sẽ được tự động thêm vào (`myplan (2)`, `myplan (3)`, …) để mục hiện có không bao giờ bị ghi đè. Bạn có thể đổi tên tệp sau đó từ [File Manager](../file-manager/#đổi-tên-một-tệp). Bản vẽ tự động được lưu vào bộ nhớ trình duyệt (IndexedDB) sau khi nhập, xuất hiện trong bảng [File Manager](../file-manager/) và tồn tại qua các lần tải lại trang.

## Điều gì xảy ra với bản vẽ hiện tại

Import thay thế canvas hiện tại. Không có tính năng hợp nhất hoặc thêm vào. Bản vẽ đang mở đã được lưu trong bộ nhớ trình duyệt và có thể mở lại từ [File Manager](../file-manager/).

## Khi khởi động

KulmanLab tự động mở lại tệp được chỉnh sửa gần nhất khi trang tải. Nếu không có tệp đã lưu, một bản vẽ mẫu mặc định được tải.

## Xử lý sự cố

| Vấn đề | Nguyên nhân có thể | Cách khắc phục |
|--------|-----------------|--------------|
| Canvas trống sau khi nhập | Tệp chỉ chứa các loại thực thể không được đọc | Chúng bị bỏ qua — terminal liệt kê từng loại bị bỏ qua kèm số lượng, ví dụ `Không thể đọc 3DFACE: 12`. Tệp hoàn toàn không phải bản vẽ hợp lệ sẽ báo `Không thể đọc <file>: không phải tệp bản vẽ hợp lệ` |
| Nút nhập không phản hồi | Trình duyệt chặn hộp chọn tệp | Nhấp nút thêm một lần nữa |
| Kích thước trông sai | DXF từ công cụ ghi hình học kích thước không chuẩn | Xuất lại từ ứng dụng nguồn bằng phiên bản DXF hiện hành |

## Các lệnh liên quan

- [Export Manager](../export-manager/) — tải bản vẽ hiện tại dưới dạng DXF hoặc JSON
- [File Manager](../file-manager/) — duyệt và khôi phục bản vẽ đã lưu trong trình duyệt
- [New File](../new-file/) — bắt đầu bản vẽ trắng
