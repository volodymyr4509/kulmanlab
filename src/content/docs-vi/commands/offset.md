---
title: Lệnh Offset — Tạo Bản Sao Song Song ở Khoảng Cách Cố Định
description: Lệnh Offset tạo bản sao song song của Đường thẳng, Hình tròn, Cung, Hình elip, Đường đa đoạn hoặc Spline ở khoảng cách đã gõ. Khoảng cách được nhập một lần và tái sử dụng cho nhiều lần offset. Nhấp phía xác định hướng bản sao xuất hiện.
group: edit
order: 11
---

# Offset

Lệnh `SongSong` tạo bản sao song song của một thực thể ở khoảng cách vuông góc cố định, hoặc dời thực thể đến đó. Bạn gõ khoảng cách một lần, sau đó nhấp thực thể và chọn một bên — lệnh vẫn sẵn sàng theo cùng khoảng cách để bạn có thể offset nhiều đối tượng trong một phiên.

Các loại thực thể được hỗ trợ: **Đường thẳng, Hình tròn, Cung, Hình elip, Đường đa đoạn** (bao gồm Hình chữ nhật) và **Spline**.

Lời nhắc khoảng cách hiển thị `[Sao chép=bật]`. Gõ `S` để tắt, khi đó mỗi lần offset thay chỗ đối tượng bạn chọn thay vì được thêm bên cạnh; nó bật lại vào lần sau bạn khởi động Offset. Khoảng cách dùng lần cuối được điền sẵn: nhấn **Enter** để dùng, hoặc cứ gõ giá trị mới.

Offset của spline được vẽ thành một spline mượt mới đi qua các điểm cách bản gốc đúng khoảng cách đã đặt. Chỗ đường cong uốn quá gắt so với khoảng cách đó, các vòng lặp bị cắt bỏ, nên kết quả có thể gồm vài đoạn.

## Sử dụng offset

1. Gõ `SongSong` trong terminal hoặc nhấp nút **Offset** trên thanh công cụ.
2. **Gõ khoảng cách offset** và nhấn **Enter** hoặc **Space**.
3. **Nhấp thực thể** để offset — nếu loại thực thể không được hỗ trợ, thông báo lỗi xuất hiện và bạn có thể nhấp thực thể khác.
4. **Di chuyển con trỏ** sang phía nơi bản sao xuất hiện — bản xem trước trực tiếp theo dõi.
5. **Nhấp** để đặt bản sao offset.

Sau mỗi lần đặt, lệnh quay lại bước 3 theo **cùng khoảng cách**, sẵn sàng cho lần offset tiếp theo. Nhấn **Enter** hoặc **Space** khi rảnh để kết thúc lệnh, hoặc **Escape** để hủy lệnh.

## Hành vi offset theo thực thể

| Thực thể | Cách tính offset |
|----------|----------------|
| **Đường thẳng** | Đường song song dịch chuyển vuông góc với hướng ban đầu |
| **Hình tròn** | Hình tròn đồng tâm; nhấp bên ngoài → bán kính lớn hơn, bên trong → nhỏ hơn |
| **Cung** | Cung đồng tâm ở bán kính mới; cùng khoảng cung góc |
| **Hình elip** | Cả hai bán trục tăng hoặc giảm theo cùng khoảng cách |
| **Đường đa đoạn** | Mỗi đoạn được offset độc lập; các đoạn offset liền kề được viền mép tại góc. Chỗ polyline hẹp hơn khoảng cách, kết quả có thể thành nhiều mảnh hoặc không có gì |
| **Spline** | Đường cong chạy song song với bản gốc ở khoảng cách offset |

Với **Hình tròn**, **Cung** và **Hình elip**: nếu offset vào trong làm bán kính hoặc bán trục về 0 hoặc nhỏ hơn thì offset không được áp dụng.

## Tham khảo phím tắt

| Phím | Hành động |
|------|-----------|
| `0`–`9`, `.` | Thêm chữ số vào giá trị khoảng cách |
| `S` | Bật hoặc tắt Sao chép (lời nhắc khoảng cách) |
| `Backspace` | Xóa ký tự cuối |
| `Enter` / `Space` (khi đang nhập khoảng cách) | Xác nhận khoảng cách đã gõ và chuyển sang chọn thực thể |
| `Enter` / `Space` (khi rảnh, chờ thực thể tiếp theo) | Kết thúc lệnh Offset |
| `Escape` | Hủy lệnh |

## Lưu ý quy trình

Khoảng cách được giữ trong suốt khi lệnh chạy, và được đề xuất lại lần sau bạn khởi động lệnh. Nhờ vậy việc offset nhiều thực thể cùng khoảng cách rất nhanh — gõ một lần, rồi lần lượt nhấp thực thể và chọn phía.

## Offset vs Copy

| | Offset | Copy |
|---|------|------|
| Dịch chuyển | Vuông góc với hình học thực thể | Vector tùy ý (cơ sở → đích) |
| Thực thể được hỗ trợ | Đường thẳng, Hình tròn, Cung, Hình elip, Đường đa đoạn, Spline | Tất cả loại thực thể |
| Nhập khoảng cách | Gõ trước khi chọn thực thể | Gõ hoặc nhấp sau khi chọn |
| Tốt nhất cho | Đường song song, hình tròn đồng tâm, đường bao trong/ngoài | Đặt bản sao tại vị trí tùy ý |
