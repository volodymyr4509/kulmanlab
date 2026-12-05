---
title: "Lệnh Stretch — Di Chuyển Một Phần Hình và Giữ Nguyên Phần Còn Lại"
description: "Lệnh Stretch di chuyển các điểm của đối tượng đã chọn nằm trong khung chọn và giữ nguyên các điểm khác, nhờ đó đường thẳng, đa tuyến, hình chữ nhật, cung, spline hoặc mẫu tô thay đổi hình dạng."
keywords: ["lệnh stretch CAD", "kéo giãn đối tượng CAD", "kéo giãn bằng khung giao cắt", "kéo giãn đỉnh đa tuyến", "mở rộng hình chữ nhật CAD", "kulmanlab"]
group: edit
order: 7
---

# Stretch

Lệnh `KéoGiãn` di chuyển các điểm của đối tượng đã chọn nằm **bên trong khung bạn dùng để chọn chúng**, và giữ nguyên phần còn lại. Dùng nó để kéo dài một phần, mở rộng hình chữ nhật hoặc dời một đầu của bản vẽ mà không cần vẽ lại.

## Kéo giãn đối tượng

1. Gõ `KéoGiãn` (hoặc chỉ `s`) trong terminal, hoặc chọn **Stretch** từ menu thả xuống trong bảng Edit.
2. **Chọn bằng khung kéo sang trái** (chọn giao cắt) quanh các điểm bạn muốn di chuyển. Bạn có thể thêm nhiều khung; nhấn **Enter** hoặc **Space** để xác nhận.
3. **Nhấp điểm cơ sở**, hoặc gõ `X,Y` rồi nhấn **Enter**.
4. **Nhấp điểm đích**. Các điểm trong khung di chuyển theo khoảng cách từ điểm cơ sở đến điểm đích, và bản xem trước cho thấy kết quả trước khi bạn nhấp.

Đối tượng nằm trọn trong một khung sẽ di chuyển nguyên khối, giống như với [Move](../move/). Đối tượng bạn chọn bằng cách nhấp cũng vậy. Để thay đổi hình dạng, khung phải lấy một số điểm của nó và để các điểm khác ở ngoài.

## Chọn trước

Nếu bạn chọn đối tượng bằng khung hoặc dây chọn tự do rồi chạy `KéoGiãn`, lệnh sẽ dùng các vùng đó và chuyển thẳng đến điểm cơ sở. Nếu vùng chọn chứa thứ gì đó không do khung hay lần nhấp nào tạo ra — sau khi Chọn tất cả, hoặc sau một chỉnh sửa — vùng chọn bị xóa và bạn được yêu cầu chọn lại.

## Những gì di chuyển

| Đối tượng | Stretch làm gì |
|--------|-------------------|
| [Line](../line/) | Di chuyển mỗi đầu mút nằm bên trong |
| [Polyline](../polyline/) và [Rectangle](../rectangle/) | Di chuyển các đỉnh bên trong; đoạn cung giữ nguyên độ phình (bulge), nên đoạn nằm giữa một đỉnh đã di chuyển và một đỉnh không di chuyển sẽ đổi hình dạng |
| [Arc](../arc/) và cung elip | Khi một đầu nằm trong, di chuyển đầu đó và giữ nguyên góc quay của cung; khi cả hai nằm trong, di chuyển cả cung. Cung elip còn giữ nguyên hướng và tỷ lệ các trục |
| Spline | Di chuyển các điểm khớp bên trong, hoặc các điểm điều khiển nếu spline không có điểm khớp |
| Vùng tô đặc | Di chuyển các góc bên trong |
| [Hatch](../hatch/) | Di chuyển các góc biên bên trong, hoặc đi theo các hình được kéo giãn cùng nó — xem bên dưới |
| [Circle](../circle/) và [Ellipse](../ellipse/) đầy đủ | Di chuyển nguyên khối khi tâm nằm trong |
| [Text](../text/), [Point](../point/) và tham chiếu khối | Di chuyển nguyên khối khi điểm chèn nằm trong |
| Kích thước [tuyến tính](../dim-linear/) và [căn chỉnh](../dim-aligned/) | Di chuyển các điểm đo bên trong và hiển thị giá trị mới. Đường kích thước di chuyển khi một đầu của nó nằm trong. Văn bản nằm ngoài khung giữ nguyên vị trí so với điểm giữa của đường |
| Kích thước [bán kính](../dim-radius/), [đường kính](../dim-diameter/) và [góc](../dim-angular/) | Di chuyển từng điểm định nghĩa và văn bản nằm bên trong, rồi đo lại |
| [Leaders](../leader/) | Di chuyển các đầu mũi tên bên trong. Văn bản và đoạn đỡ của nó di chuyển cùng nhau khi một trong hai nằm trong |

## Kéo giãn mẫu tô cùng các hình của nó

Chọn mẫu tô cùng với các đối tượng tạo thành biên của nó, các cạnh của mẫu tô sẽ đi theo chúng:

- Cạnh nằm trên một đối tượng được kéo giãn sẽ đi theo đối tượng đó. Hai cạnh như vậy gặp nhau tại nơi các đối tượng của chúng giờ giao nhau.
- Cạnh có đối tượng đứng yên sẽ không bị uốn: góc di chuyển dọc theo đối tượng, nên cạnh trên đường tròn vẫn nằm trên đường tròn.
- Cạnh không nằm trên đối tượng nào được kéo giãn sẽ di chuyển theo các góc của chính nó.

Họa tiết chỉ di chuyển khi toàn bộ biên nằm trong các khung.

Không thể chọn đối tượng trên layer bị đóng băng hoặc bị khóa, nên chúng không bị thay đổi.

## Hướng và khoảng cách

Ở bước điểm đích, hướng khóa theo bước theo dõi góc đặt bằng **ANGL**, giống như trong [Move](../move/). Khi đang khóa, gõ khoảng cách rồi nhấn **Enter** để kéo giãn đúng khoảng đó.

## Tham khảo phím tắt

| Phím | Hành động |
|------|-----------|
| `Enter` / `Space` | Xác nhận lựa chọn |
| `0`–`9`, `.`, `-` | Gõ tọa độ X, hoặc khoảng cách khi hướng bị khóa |
| `,` | Khóa X và chuyển sang nhập Y |
| `Backspace` | Xóa ký tự cuối |
| `Enter` | Xác nhận tọa độ hoặc khoảng cách đã gõ |
| `Escape` | Hủy |

Các đối tượng vẫn được chọn sau khi kéo giãn. [Undo](../undo/) hoàn tác toàn bộ thao tác kéo giãn.

---

*Liên quan: [Move](../move/) để di chuyển cả đối tượng, [Scale](../scale/) để thay đổi kích thước, và [Extend](../extend/) để kéo dài đường đến một biên.*
