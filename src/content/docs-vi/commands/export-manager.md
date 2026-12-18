---
title: "Export Manager — Lưu Bản vẽ dưới dạng DXF hoặc JSON vào máy tính hoặc Google Drive"
description: "Lưu bản vẽ hiện tại dưới dạng DXF hoặc JSON, vào máy tính hoặc Google Drive của riêng bạn, đánh dấu loại thực thể và kiểu nào được đưa vào. Cả hai đều chứa hình học, văn bản, kích thước, đường dẫn, mặt cắt, solid và tham chiếu khối, cùng layer và kiểu đường."
keywords: [xuất DXF, lưu DXF vào Google Drive, xuất sang Google Drive, xuất tệp CAD, tải DXF trình duyệt, lưu DXF trực tuyến, xuất JSON CAD, xuất KulmanLab, tải tệp CAD, xuất DXF, lưu bản vẽ vào tệp, tải DXF]
group: file
order: 6
---

# Export Manager

Lệnh `QuảnLýXuất` lưu bản vẽ hiện tại dưới dạng **DXF** để tương thích với các công cụ CAD khác hoặc **JSON** để lưu trọn vẹn bên trong KulmanLab CAD. Tệp được tải xuống máy tính của bạn, hoặc vào một thư mục KulmanLab trong [Google Drive](#lưu-vào-google-drive) của riêng bạn. Một danh sách tích chọn quyết định những gì đưa vào tệp.

## Cách xuất

1. Nhấp nút **Export** trên thanh công cụ (biểu tượng tải xuống) trong bảng tệp, hoặc gõ `QuảnLýXuất` trong terminal.
2. Cửa sổ **Quản lý xuất** mở ra. Bên trái là các thẻ **Định dạng** và **Lưu vào**; bên phải, dưới **Chọn nội dung cần xuất**, là danh sách các loại đối tượng của bản vẽ và danh sách các kiểu, mỗi hàng có ô tích và số lượng. Một dòng phía trên cho biết, chẳng hạn, *12 trên 12 đối tượng*.
3. Chọn **DXF** hoặc **JSON** trong **Định dạng**, và xem danh sách **Đơn vị** bên cạnh.
4. Trong **Lưu vào**, chọn **Máy tính này** hoặc **Google Drive**.
5. Bỏ tích những gì bạn muốn để ra ngoài. Ban đầu mọi thứ đều được tích.
6. Bấm **Xuất**. Cửa sổ đóng lại khi tệp đã được tải xuống hoặc lưu vào Drive.

Nhấn `Escape`, bấm **Hủy** hoặc ✕, hoặc bấm ra ngoài cửa sổ để đóng mà không xuất. Cửa sổ giữ nguyên một kích thước dù bạn chọn định dạng hay nơi lưu nào. **Định dạng** và **Lưu vào** được nhớ cho lần sau; người dùng lần đầu bắt đầu với JSON và Google Drive.

## Chọn thứ sẽ xuất ra

Danh sách **Đối tượng** có một hàng cho mỗi loại mà bản vẽ thực sự chứa, trong số:

Lines · Circles · Arcs · Ellipses · Polylines · Splines · Points · Text · Radius Dimensions · Diameter Dimensions · Angular Dimensions · Linear Dimensions · Leaders · Hatches · Solids · Block References

Danh sách **Kiểu** có ba hàng: kiểu chữ, kiểu đường dẫn và kiểu kích thước. Bỏ tích một hàng sẽ chỉ để lại trong tệp các kiểu có sẵn của nó, như `Standard`.

- **Một lựa chọn dùng cho cả hai định dạng.** Những gì bạn bỏ tích sẽ bị loại ra dù định dạng là **JSON** hay **DXF**.
- **Ô tích ở tiêu đề danh sách** tích hoặc bỏ tích toàn bộ danh sách.
- **Các con số là ảnh chụp tại thời điểm đó.** Chúng được lấy khi cửa sổ mở. Đóng rồi mở lại để làm mới.
- **Danh sách Entity chỉ tính model space.** Nó đếm và lọc các đối tượng model space. Mọi thứ vẽ trên layout hoặc bên trong định nghĩa khối đều được ghi vào tệp bất kể các ô đánh dấu.
- **Không có gì bị xóa.** Việc bỏ tích chỉ định hình tệp xuất ra; bản thân bản vẽ vẫn nguyên vẹn.

**Linear Dimensions** bao gồm kích thước thẳng, canh theo phương và nối tiếp: cùng một loại đối tượng do ba lệnh khác nhau tạo ra. Bán kính, đường kính và góc mỗi thứ có hàng riêng.

Để làm tệp cắt, bỏ tích Text, các hàng kích thước, Leaders và Hatches rồi xuất dưới dạng **DXF** — model space chỉ còn hình học để cắt, xem [chuẩn bị DXF cho cắt laser](/vi/blog/prepare-dxf-for-laser-cutting/).

## Chọn định dạng

Công tắc **Định dạng** ở đầu cột bên trái chọn loại tệp cho nút **Xuất** duy nhất.

| Định dạng | Phần mở rộng | Tốt nhất cho | Hạn chế |
|-----------|--------------|--------------|---------|
| **JSON** *(gốc)* | `.json` | Lưu công việc để mở lại trong KulmanLab CAD | Không tương thích với các công cụ CAD khác |
| **DXF** | `.dxf` | Chia sẻ với FreeCAD, LibreCAD, v.v. | Giữ lại được bao nhiêu tùy phần mềm nhận |

**Khi nào dùng JSON:** bất cứ khi nào bạn muốn lưu một bản sao đầy đủ của công việc. JSON là định dạng gốc của KulmanLab và bảo toàn chính xác mọi thực thể — bao gồm kích thước, đường dẫn, hatch và tất cả dữ liệu lớp.

**Khi nào dùng DXF:** khi bạn cần chuyển giao bản vẽ cho ai đó đang sử dụng ứng dụng CAD khác. Tệp xuất ra sử dụng định dạng DXF AC1032 và có thể mở được trong hầu hết các công cụ tương thích DXF.

## Lưu vào Google Drive

Trong **Lưu vào**, chọn **Google Drive** để đặt tệp vào Drive của riêng bạn thay vì tải xuống. Một ghi chú dưới lựa chọn cho biết tệp sẽ đi đâu.

- **Một thư mục KulmanLab.** Tệp nằm trong thư mục tên KulmanLab trên Drive của bạn. KulmanLab chỉ xin Google quyền truy cập vào các tệp do chính nó lưu (quyền `drive.file`), nên nó không thể truy cập bất cứ thứ gì khác trong Drive của bạn.
- **Lưu lại sẽ cập nhật tệp.** Xuất lại cùng bản vẽ ở cùng định dạng sẽ ghi đè tệp Drive của nó thay vì thêm một bản sao. DXF và JSON của một bản vẽ là hai tệp riêng biệt.
- **Đăng nhập.** Lần đầu, Google mở cửa sổ đăng nhập xin quyền truy cập đó. Sau đó KulmanLab dùng lại quyền truy cập khi nó còn hiệu lực, nên bạn ít bị hỏi hơn. Bạn có thể gỡ quyền truy cập của nó bất cứ lúc nào trong phần quyền của tài khoản Google.
- **Khi xong.** Terminal báo *Đã lưu vào Google Drive* kèm tên tệp.

Nếu lưu không thành công, một thông báo hiện cạnh **Xuất** và cửa sổ vẫn mở để bạn thử lại:

| Thông báo | Cần làm gì |
|---|---|
| Không được phép truy cập Google Drive | Bạn đã đóng hoặc từ chối cửa sổ của Google. Xuất lại và cho phép truy cập. |
| Cửa sổ đăng nhập Google bị chặn | Cho phép cửa sổ bật lên cho trang này, rồi thử lại. |
| Không thể lưu vào Google Drive | Kiểm tra kết nối rồi thử lại. |

Chọn **Máy tính này** thay vào đó thì trình duyệt tải tệp xuống, thường vào thư mục Tải xuống, và mỗi lần xuất tạo một tệp mới.

:::note Không có sẵn ở mọi nơi
Không thể truy cập Google từ một số quốc gia. Ở đó thẻ **Lưu vào** bị ẩn và Export Manager chỉ tải xuống.
:::

## Những gì được xuất theo từng định dạng

### Xuất JSON

Mỗi loại thực thể đều được bao gồm:

- Lines, Circles, Arcs, Ellipses, Polylines, Splines, Points
- Text
- Kích thước (linear, aligned, continued, radius, diameter, góc)
- Leaders (multileader)
- Hatches, bao gồm mẫu, tỷ lệ, góc và điểm gốc của chúng
- Layers và Linetypes
- Layout cùng viewport, và các kiểu chữ, kiểu đường dẫn, kiểu kích thước
- Solid và tham chiếu khối, cùng các khối mà chúng vẽ

### Xuất DXF

Mỗi loại thực thể đều được bao gồm:

- Lines, Circles, Arcs, Ellipses, Polylines (được xuất dưới dạng `LWPOLYLINE`), Splines, Points
- Text
- Kích thước (linear, aligned, continued, radius, diameter, góc)
- Leaders (multileader)
- Hatches, bao gồm mẫu, tỷ lệ, góc và điểm gốc của chúng
- Layers và Linetypes
- Layout, cùng tên, khổ giấy và thứ tự tab, mọi thứ vẽ trên từng layout, và các viewport kèm tỉ lệ và khóa — nhờ vậy layout trở lại nguyên vẹn khi mở lại tệp
- Solid dưới dạng `SOLID`, tham chiếu khối dưới dạng `INSERT` kèm giá trị thuộc tính; các khối được ghi thành định nghĩa khối

Tệp được ghi ở dạng DXF AC1032, nên bản vẽ xuất từ KulmanLab sẽ mở ra với phần chú giải còn nguyên trong các công cụ đọc được DXF khác, thay vì đến nơi chỉ còn hình học trơ.

Còn mỗi phần mềm nhận sẽ xử lý nó ra sao thì vẫn khác nhau — mức hỗ trợ DXF không giống nhau giữa các công cụ, và một bản cũ có thể bỏ qua những đối tượng mà bản mới đọc được. Nếu bản vẽ buộc phải trông y hệt ở mọi nơi, hãy dùng [Print Manager](../print-manager/) để chụp lại thành PDF hoặc ảnh.

## Đơn vị

Danh sách **Đơn vị** dưới **Định dạng** cho biết DXF khai báo đơn vị nào: Milimét (mặc định), Xentimét, Mét, Inch, Feet hoặc Không đơn vị. Các con số được ghi đúng như đã vẽ; chỉ đơn vị khai báo thay đổi, và đó là thứ máy cắt laser hoặc công cụ CAD khác đọc để xác định kích thước chi tiết. Danh sách cũng hiện cho JSON, nhưng chỉ DXF mới được ghi theo một đơn vị.

Danh sách bắt đầu từ hàng **Đơn vị** trong [Tùy chọn](../options/) mỗi lần Export Manager mở; đơn vị chọn ở đây chỉ dùng cho lần xuất đó, và lần sau lại bắt đầu từ Tùy chọn.

## Tên tệp xuất

Tệp được đặt tên theo tệp bản vẽ hiện tại (ví dụ `myplan.json`), với phần mở rộng đổi cho khớp với định dạng đã chọn, dù được tải xuống hay lưu vào Drive. Bản vẽ chưa từng được đặt tên sẽ xuất ra thành `drawing.dxf` hoặc `drawing.json`.

## Sự khác biệt giữa Export Manager và Print Manager

| Tính năng | Export Manager | Print Manager |
|-----------|-----------------|-----------------|
| Đầu ra | Tệp nguồn vector (.dxf / .json) | Hình ảnh raster (.png / .jpeg / .webp / .pdf) |
| Có thể chỉnh sửa trong công cụ khác | Có (DXF) | Không |
| Bảo toàn layers & linetypes | Có | Không (kết xuất phẳng) |
| Lưu giữ kích thước & leaders | Có | Có |

Dùng **Export Manager** khi bạn cần một tệp có thể chỉnh sửa. Dùng [Print Manager](../print-manager/) khi bạn cần một ảnh chụp nhanh trực quan.

## Các lệnh liên quan

- [Import](../import/) — mở tệp DXF hoặc JSON, từ máy tính hoặc Google Drive
- [Chia sẻ](../share/) — tạo liên kết mở một bản sao của bản vẽ
- [Print Manager](../print-manager/) — xuất canvas dưới dạng hình ảnh PNG, JPEG, WebP hoặc PDF
- [File Manager](../file-manager/) — duyệt các bản vẽ đã lưu trong bộ nhớ trình duyệt
