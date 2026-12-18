---
title: "Import — Mở tệp DXF hoặc JSON từ máy tính hoặc Google Drive"
description: "Dùng lệnh Import để mở tệp DXF hoặc JSON của KulmanLab từ máy tính hoặc Google Drive trong KulmanLab CAD. Hỗ trợ đường thẳng, hình tròn, cung, ellipse, polyline, spline, điểm, văn bản, kích thước, đường dẫn, mặt cắt, solid và tham chiếu khối."
group: file
order: 1
---

# Import

Lệnh **Import** tải một bản vẽ có sẵn vào KulmanLab CAD, từ máy tính của bạn hoặc từ Google Drive của bạn. Cả định dạng **DXF** tiêu chuẩn và định dạng **JSON** riêng của KulmanLab đều được hỗ trợ.

## Cách nhập tệp

1. Nhấp nút **Import** trên thanh công cụ (biểu tượng thư mục) trong bảng File ở đầu màn hình. Một menu nhỏ mở ra với hai mục: **Từ máy tính này** và **Từ Google Drive**.
2. Chọn **Từ máy tính này**, hoặc gõ `Nhập` trong terminal. Trình chọn tệp của trình duyệt mở ra. Duyệt đến tệp bản vẽ của bạn và chọn nó.
3. Bản vẽ tải lên canvas và khung nhìn tự động vừa khung tất cả thực thể. Với tệp lớn, một thanh quét chạy dưới thanh công cụ cho đến khi bản vẽ xuất hiện.

Ngoài ra, bạn có thể kéo và thả tệp trực tiếp lên canvas.

## Nhập từ Google Drive

Chọn **Từ Google Drive** trong menu Import, hoặc gõ `NhậpTừGoogleDrive` trong terminal.

1. Lần đầu, Google mở cửa sổ đăng nhập xin quyền truy cập. KulmanLab chỉ xin các tệp do chính nó mở hoặc lưu, không bao giờ xin phần còn lại của Drive.
2. Trình chọn tệp riêng của Google hiện các tệp DXF và JSON trong **My Drive** và **Shared with me**. Chọn một tệp.
3. Tệp được tải xuống và nhập đúng như một tệp từ máy tính của bạn — cùng định dạng, cùng cách đặt tên, cùng thanh tải. Bản gốc trong Drive chỉ được đọc, không bao giờ bị thay đổi.

Tệp DXF mà Drive lưu dưới một loại tệp chung sẽ không được liệt kê; hãy tải nó xuống và nhập **từ máy tính này**.

Nếu nhập không thành công, terminal cho biết lý do: *Không mở được tệp từ Google Drive — hãy kiểm tra kết nối rồi thử lại*, hoặc *Tệp này không còn trên Google Drive* khi nó đã bị di chuyển hoặc xóa. Ở nơi không thể truy cập Google, nút Import bỏ qua menu và đi thẳng đến trình chọn tệp.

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

Tệp được nhập giữ nguyên tên gốc. Nếu tên đó đã được dùng bởi một bản vẽ đã lưu khác, một hậu tố kiểu Finder/Explorer sẽ được tự động thêm vào (`myplan (2)`, `myplan (3)`, …) để mục hiện có không bao giờ bị ghi đè. Bạn có thể đổi tên tệp sau đó từ [File Manager](../file-manager/#đổi-tên-một-tệp). Bản vẽ tự động được lưu vào bộ nhớ trình duyệt (IndexedDB) sau khi nhập, xuất hiện trong bảng [File Manager](../file-manager/) và tồn tại qua các lần tải lại trang. Nếu trình duyệt không thể lưu (bộ nhớ đầy hoặc bị chặn), terminal cảnh báo một lần rằng các thay đổi sẽ mất khi đóng thẻ, và khuyên xuất bản vẽ để giữ lại công việc.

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

- [Export Manager](../export-manager/) — lưu bản vẽ hiện tại dưới dạng DXF hoặc JSON, vào máy tính hoặc Google Drive
- [Chia sẻ](../share/) — gửi liên kết mở một bản sao của bản vẽ
- [File Manager](../file-manager/) — duyệt và khôi phục bản vẽ đã lưu trong trình duyệt
- [New File](../new-file/) — bắt đầu bản vẽ trắng
