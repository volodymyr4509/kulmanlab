---
title: KulmanLab CAD — Tài Liệu Tham Khảo Lệnh
description: Tài liệu tham khảo lệnh KulmanLab CAD — hướng dẫn đầy đủ về mọi lệnh vẽ, chỉnh sửa, chú thích, lớp, đo lường và tệp trong KulmanLab CAD.
keywords: [KulmanLab, KulmanLab CAD, lệnh CAD, CAD trình duyệt miễn phí, chỉnh sửa DXF trực tuyến, lệnh vẽ, kulmanlab lệnh]
group: overview
order: 1
---

# KulmanLab CAD — Tài Liệu Tham Khảo Lệnh

Chào mừng bạn đến với tài liệu tham khảo lệnh **KulmanLab CAD**. [KulmanLab CAD](https://kulmanlab.com) là công cụ CAD miễn phí chạy trên trình duyệt để vẽ, chỉnh sửa và xuất tệp DXF — không cần cài đặt. Sử dụng thanh bên để duyệt tất cả các lệnh được nhóm theo bảng điều khiển.

## Hình Dạng

| Lệnh | Chức năng |
|------|-----------|
| [Line](./commands/line/) | Vẽ đường thẳng giữa hai điểm |
| [Polyline](./commands/polyline/) | Vẽ đường đa đoạn nhiều khúc |
| [Rectangle](./commands/rectangle/) | Vẽ hình chữ nhật căn theo trục |
| [Polygon](./commands/polygon/) | Vẽ đa giác đều từ tâm hoặc cạnh |
| [Circle](./commands/circle/) | Vẽ hình tròn từ tâm và bán kính hoặc đường kính, hoặc qua hai hay ba điểm |
| [Arc](./commands/arc/) | Vẽ cung qua ba điểm, hoặc từ điểm đầu, tâm, điểm cuối, góc, độ dài, hướng hoặc bán kính |
| [Ellipse](./commands/ellipse/) | Vẽ hình elip theo tâm và hai trục |
| [Hatch](./commands/hatch/) | Tô đầy vùng bao quanh điểm đã nhấp bằng một mẫu |
| [Spline CV](./commands/spline-cv/) | Vẽ spline bằng cách đặt các điểm kiểm soát |
| [Spline Fit](./commands/spline-fit/) | Vẽ spline đi qua các điểm được bấm |
| [Point](./commands/point/) | Đặt điểm tại vị trí đã nhấp hoặc đã gõ |
| [Point Divide](./commands/point-divide/) | Đặt điểm chia một đối tượng thành các độ dài bằng nhau |
| [Point Interval](./commands/point-interval/) | Đặt điểm cách nhau một khoảng cố định dọc đối tượng |

## Chỉnh Sửa

| Lệnh | Chức năng |
|------|-----------|
| [Move](./commands/move/) | Di chuyển các đối tượng được chọn đến vị trí mới |
| [Copy](./commands/copy/) | Sao chép các đối tượng được chọn đến vị trí mới |
| [Rotate](./commands/rotate/) | Xoay các đối tượng được chọn quanh điểm cơ sở |
| [Mirror](./commands/mirror/) | Đối xứng các đối tượng được chọn qua một đường |
| [Scale](./commands/scale/) | Thay đổi tỉ lệ các đối tượng được chọn quanh điểm cơ sở |
| [Align](./commands/align/) | Dịch chuyển, xoay và tùy chọn thu phóng đối tượng bằng cặp điểm |
| [Stretch](./commands/stretch/) | Di chuyển các điểm trong khung chọn và giữ nguyên phần còn lại |
| [Delete](./commands/delete/) | Xóa các đối tượng được chọn khỏi bản vẽ |
| [Trim](./commands/trim/) | Cắt đường thẳng, cung, đường tròn, elip, đa tuyến hoặc spline tại các giao điểm |
| [Extend](./commands/extend/) | Kéo dài đường thẳng, cung, elip hoặc đa tuyến hở đến ranh giới gần nhất |
| [Offset](./commands/offset/) | Tạo bản sao song song của đối tượng ở khoảng cách cho trước |
| [Fillet](./commands/fillet/) | Bo góc giữa hai đường thẳng, cung, đường tròn hoặc đoạn polyline bằng cung tiếp tuyến |
| [Chamfer](./commands/chamfer/) | Vát góc thẳng giữa hai đường thẳng hoặc đường đa đoạn |
| [Explode](./commands/explode/) | Tách polyline thành đường thẳng và cung, hoặc khối thành những gì nó vẽ |
| [Clipboard Copy](./commands/clipboard-copy/) | Sao chép vùng chọn vào bộ nhớ tạm của hệ thống |
| [Clipboard Paste](./commands/clipboard-paste/) | Dán thực thể từ bộ nhớ tạm của hệ thống |
| [Undo](./commands/undo/) | Hoàn tác thao tác vừa thực hiện |
| [Redo](./commands/redo/) | Làm lại thao tác vừa hoàn tác |
| [Array Grid](./commands/array-grid/) | Lặp lại đối tượng trong lưới hình chữ nhật gồm hàng và cột |
| [Array Polar](./commands/array-polar/) | Lặp lại đối tượng quanh một điểm tâm |

## Chú Thích

| Lệnh | Chức năng |
|------|-----------|
| [Text](./commands/text/) | Đặt nhãn văn bản lên canvas |
| [Leader](./commands/leader/) | Vẽ chú thích đa đầu mũi tên với đầu mũi và văn bản |
| [LeaderAdd](./commands/leader-add/) | Thêm một cánh tay vào chú thích đa đầu mũi tên hiện có |
| [LeaderRemove](./commands/leader-remove/) | Xóa một cánh tay khỏi chú thích đa đầu mũi tên |
| [Dimension Linear](./commands/dim-linear/) | Thêm kích thước ngang hoặc dọc |
| [Dimension Aligned](./commands/dim-aligned/) | Thêm kích thước căn chỉnh theo hai điểm |
| [Dimension Continue](./commands/dim-continue/) | Tiếp nối kích thước mới từ kích thước cuối |
| [Dimension Radius](./commands/dim-radius/) | Thêm kích thước bán kính cho hình tròn hoặc cung |
| [Dimension Diameter](./commands/dim-diameter/) | Thêm kích thước đường kính cho hình tròn hoặc cung |
| [Dimension Angular](./commands/dim-angular/) | Thêm kích thước góc cho hai đường thẳng, cung, hoặc hình tròn |

## Lớp

| Lệnh | Chức năng |
|------|-----------|
| [LayerManager](./commands/layer-manager/) | Thêm lớp và chỉnh sửa cho từng lớp trạng thái đóng băng, khóa, in, màu sắc, độ dày và kiểu đường |
| [LayerMakeCurrent](./commands/layer-make-current/) | Đặt lớp hiện tại theo lớp của đối tượng được bấm |
| [LayerMatch](./commands/layer-match/) | Gán lại các đối tượng được chọn về lớp của đối tượng nguồn |
| [LayerIsolate](./commands/layer-isolate/) | Đóng băng tất cả các lớp trừ những lớp của đối tượng được chọn |
| [LayerUnfreezeAll](./commands/layer-unfreeze-all/) | Bỏ đóng băng tất cả các lớp trong một bước |
| [Isolate](./commands/isolate/) | Ẩn mọi thứ trừ các đối tượng bạn chọn |
| [Hide](./commands/hide/) | Ẩn các đối tượng bạn chọn |
| [Unisolate](./commands/unisolate/) | Hiện mọi thứ đã bị Isolate và Hide ẩn |

## Bố Cục

| Lệnh | Chức năng |
|------|-----------|
| [ViewportRectangle](./commands/viewport-rectangle/) | Tạo khung nhìn trong bố cục giấy bằng cách chọn hai góc |
| [ViewportCopy](./commands/viewport-copy/) | Sao chép khung nhìn sang vị trí mới |
| [PageManager](./commands/page-manager/) | Chỉnh sửa kích thước giấy và tỉ lệ cho một bố cục |

## Khối

| Lệnh | Chức năng |
|------|-----------|
| [Block Create](./commands/block-create/) | Tạo khối từ đối tượng |
| [Block Insert](./commands/block-insert/) | Đặt một khối chọn từ các bản xem trước khối của bản vẽ |

## Điều Hướng

| Lệnh | Chức năng |
|------|-----------|
| [Pan](./commands/pan/) | Bấm và kéo để di chuyển khung nhìn |
| [Zoom In](./commands/zoom-in/) | Phóng to khung nhìn |
| [Zoom Out](./commands/zoom-out/) | Thu nhỏ khung nhìn |
| [Fit](./commands/fit/) | Vừa khít tất cả đối tượng vào khung nhìn |
| [Object Snap Settings](./commands/object-snap-settings/) | Cài đặt vẽ: bắt điểm đối tượng, theo dõi, lưới và nhập liệu trong một cửa sổ |
| [Options](./commands/options/) | Giao diện, màu nhấn, phát sáng khi di chuột, ngôn ngữ và đơn vị DXF |
| [Help](./commands/help/) | Địa chỉ liên hệ và thông tin kỹ thuật cần cho báo lỗi |

## Đo Lường

| Lệnh | Chức năng |
|------|-----------|
| [Measure](./commands/measure/) | Đọc khoảng cách, độ dài, góc và diện tích quanh con trỏ |
| [Distance](./commands/distance/) | Đo khoảng cách giữa hai điểm |
| [Angle](./commands/angle/) | Đo góc giữa ba điểm |
| [Area](./commands/area/) | Đo diện tích và chu vi của đa giác |

## Kiểu

| Lệnh | Chức năng |
|------|-----------|
| [Match Properties](./commands/match-properties/) | Sao chép màu sắc, lớp và các thuộc tính khác từ một đối tượng sang đối tượng khác |
| [Font Manager](./commands/font-manager/) | Duyệt, chọn và tải lên phông chữ TTF tùy chỉnh |
| [FontAdd](./commands/font-add/) | Tải lên phông chữ TTF tùy chỉnh trực tiếp từ terminal |
| [Hatch Manager](./commands/hatch-manager/) | Duyệt thư viện mẫu hatch và tải lên tệp .pat |
| [HatchAdd](./commands/hatch-add/) | Tải lên tệp mẫu .pat từ terminal |
| [TextStyle](./commands/text-style/) | Tạo và quản lý kiểu chữ có tên cho văn bản mới |
| [LeaderStyle](./commands/leader-style/) | Tạo và quản lý kiểu đường dẫn nhiều nhánh có tên |
| [DimensionStyle](./commands/dimension-style/) | Tạo và quản lý kiểu có tên cho kích thước mới |

## Tệp

| Lệnh | Chức năng |
|------|-----------|
| [Import](./commands/import/) | Mở tệp bản vẽ DXF hoặc JSON, từ máy tính hoặc Google Drive |
| [New File](./commands/new-file/) | Bắt đầu bản vẽ trống mới |
| [File Manager](./commands/file-manager/) | Duyệt, đổi tên, hoặc xóa bản vẽ đã lưu trong trình duyệt của bạn |
| [Print Manager](./commands/print-manager/) | Xuất vùng bản vẽ dưới dạng hình ảnh hoặc PDF |
| [Share](./commands/share/) | Tạo liên kết mở một bản sao của bản vẽ, qua Google Drive |
| [Export Manager](./commands/export-manager/) | Lưu bản vẽ dưới dạng DXF hoặc JSON, vào máy tính hoặc Google Drive |
| [WipeStorage](./commands/wipestorage/) | Xóa tất cả bản vẽ khỏi bộ nhớ trình duyệt |

## Khôi Phục

Nếu ứng dụng bị lỗi khi khởi động (ví dụ: sau khi làm việc với tọa độ rất lớn), bạn có thể xóa tất cả dữ liệu được lưu trữ cục bộ bằng cách thêm `?resetKulmanLocalStorage` vào URL:

```
https://kulmanlab.com/?resetKulmanLocalStorage
```

Thao tác này xóa mọi thứ khỏi cơ sở dữ liệu cục bộ của trình duyệt và mở bản vẽ mẫu mà ứng dụng khởi đầu. Tham số `?resetKulmanLocalStorage` tự xóa khỏi URL sau đó. Chỉ sử dụng tính năng này như biện pháp cuối cùng khi [WipeStorage](./commands/wipestorage/) không thể truy cập do ứng dụng không tải được.

## Cách Các Lệnh Hoạt Động

Mỗi lệnh đều tuân theo cùng một quy trình:

1. **Kích hoạt** — bấm nút thanh công cụ hoặc nhập tên lệnh trong terminal ở phía dưới màn hình.
2. **Làm theo gợi ý** — terminal hiển thị dữ liệu đầu vào tiếp theo cần nhập.
3. **Hoàn thành hoặc hủy** — hầu hết các lệnh kết thúc tự động sau đầu vào cuối cùng. Nhấn **Escape** bất kỳ lúc nào để hủy.

Lệnh gõ vào cũng nhận các bí danh ngắn tiêu chuẩn, như `L` cho Line, `C` cho Circle, `TR` cho Trim và `X` cho Explode.

## Chọn Đối Tượng

Một số lệnh chỉnh sửa (Move, Copy, Rotate, Mirror, Scale, Delete) có cùng cách chọn đối tượng:

- **Bấm** vào đối tượng để chọn hoặc bỏ chọn.
- **Hộp sang phải** (nhấp vào chỗ trống, di chuyển từ trái sang phải rồi nhấp lại) để chọn nghiêm ngặt — chỉ chọn các đối tượng hoàn toàn nằm trong hộp.
- **Hộp sang trái** (phải sang trái) để chọn cắt ngang — chọn bất kỳ đối tượng nào chạm vào hộp.
- Nhấn **Enter** hoặc **Space** để xác nhận chọn và tiến hành bước tiếp theo.

Khi không có lệnh nào đang chạy, bạn cũng có thể chọn bằng **lasso**: nhấn vào một chỗ trống rồi kéo quanh những gì muốn chọn. Vẽ theo chiều kim đồng hồ thì chỉ lấy những gì nằm hoàn toàn bên trong; ngược chiều thì lấy cả những gì nó chạm vào. Mặc định tính năng này tắt: bật nó bằng nút **Lasso** trên thanh điều khiển.
