---
title: Lưới & Bắt Điểm — Căn Chỉnh Bản Vẽ theo Lưới Đều
description: Các nút bật/tắt Lưới và Bắt Điểm trong KulmanLab CAD phủ lưới tham chiếu lên canvas và khóa chuyển động con trỏ vào các điểm lưới. Khoảng cách lưới tự động thích nghi theo mức phóng to hiện tại để luôn hiển thị các giá trị mô hình tròn.
group: interface
order: 1
---

# Lưới & Bắt Điểm

Hai nút bật/tắt trong thanh điều khiển cho phép bạn phủ lưới tham chiếu và khóa con trỏ vào các giao điểm của nó khi vẽ.

| Nút | Tác dụng |
|-----|---------|
| **Grid** (*Hiện lưới*) | Hiển thị lưới đường trên canvas |
| **Snap** (*Bắt dính lưới*) | Khóa con trỏ vào điểm lưới gần nhất khi không có bắt điểm hình học nào, và hiện các điểm đó dưới dạng chấm |

Hai nút độc lập: bạn có thể hiện lưới mà không bắt, hoặc bắt khi Grid tắt. Khi Snap bật, các chấm của nó luôn hiện.

## Bật lưới và bắt điểm

Nhấp nút **Hiện lưới** hoặc **Bắt dính lưới** trên thanh điều khiển (nút là ký hiệu; rê chuột để xem tên). Trạng thái hoạt động được tô sáng. Cài đặt được duy trì qua các phiên. Ban đầu **Lưới** bật và **Bắt Điểm** tắt. Cả hai cũng nằm trong nhóm **Lưới** của cửa sổ [Cài đặt vẽ](../../commands/object-snap-settings/), và các bắt điểm đối tượng — gồm công tắc **Bắt dính đối tượng**, **F3** — cũng được trình bày ở đó.

Khi **Bắt Điểm** được bật, lưới tự động chuyển hiển thị từ đường sang **chấm** — các chấm đánh dấu chính xác các điểm mà con trỏ sẽ bắt vào.

## Khoảng cách lưới thích nghi

Khoảng cách lưới tự động điều chỉnh khi bạn phóng to để các đường lưới luôn ở khoảng cách thoải mái trên màn hình (~40 px). Bước luôn là số "đẹp" — bội số của 1, 2 hoặc 5 ở bất kỳ lũy thừa mười nào:

| Ví dụ phóng to / tỉ lệ mô hình | Bước lưới |
|--------------------------------|----------|
| Thu nhỏ (vùng lớn) | 100, 500, 1000 … |
| Phóng to vừa | 10, 20, 50 … |
| Phóng to (chi tiết mịn) | 1, 2, 5 … |
| Rất gần | 0.1, 0.2, 0.5 … |

## Ưu tiên bắt điểm

**Các bắt điểm vào bản vẽ luôn được ưu tiên hơn lưới.** Con trỏ chỉ bắt vào điểm lưới khi nó không gần bất kỳ ứng viên bắt điểm hình học nào (điểm cuối, điểm giữa, tâm, giao điểm hoặc một bắt điểm đối tượng bạn đã bật như tiếp tuyến hay vuông góc). Bắt lưới được đánh dấu bằng dấu cộng màu nhấn, còn bắt điểm vào bản vẽ có màu xanh lục.

## Chế độ bố cục

- **Không gian mô hình** — chấm hoặc đường lấp đầy toàn bộ vùng canvas hiển thị.
- **Không gian bố cục (giấy)** — khi Snap bật, các chấm phủ hình chữ nhật giấy và khoảng cách, bắt điểm tính theo đơn vị giấy. Khi chỉ bật Grid, bản thân giấy không có lưới.
- **Khung nhìn** — khi Grid bật và Snap tắt, mỗi khung nhìn hiện đường lưới theo tọa độ mô hình ở tỉ lệ của nó.

## Quy trình làm việc điển hình

1. Bật **Lưới** và **Bắt Điểm** trước khi bắt đầu bản vẽ yêu cầu khoảng cách đều.
2. Phóng to đến mức nơi bước lưới khớp với gia số mong muốn của bạn.
3. Vẽ — con trỏ tự động bắt vào điểm lưới. Hình học hiện có vẫn bắt điểm bình thường khi bạn đến gần nó.
4. Tắt **Bắt Điểm** khi bạn cần chuyển động con trỏ tự do hoặc muốn chỉ bắt điểm vào hình học.
