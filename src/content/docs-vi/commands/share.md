---
title: "Chia sẻ — Gửi liên kết mở một bản sao bản vẽ của bạn qua Google Drive"
description: "Cửa sổ Chia sẻ lưu bản vẽ vào Google Drive của bạn và tạo một liên kết. Bất kỳ ai có liên kết đều mở được bản sao của riêng họ trong KulmanLab, không cần đăng nhập, và bản vẽ của bạn không bao giờ thay đổi."
keywords: [chia sẻ bản vẽ CAD, chia sẻ liên kết DXF, chia sẻ bản vẽ trực tuyến, chia sẻ CAD Google Drive, gửi liên kết tệp CAD, KulmanLab chia sẻ, xem bản vẽ CAD bằng liên kết, chia sẻ bằng liên kết]
group: file
order: 5
---

# Chia sẻ

Lệnh `ChiaSẻ` tạo một liên kết đến bản vẽ hiện tại. Bật **Chia sẻ bằng liên kết** và KulmanLab lưu bản vẽ vào Google Drive của bạn rồi đưa cho bạn một liên kết; ai mở nó sẽ nhận **một bản sao của riêng họ** trong trình duyệt, không cần đăng nhập. Mọi thay đổi của họ không đến được bản vẽ của bạn.

## Cách chia sẻ một bản vẽ

1. Nhấp **Chia sẻ qua Google Drive** ở góc trên bên phải màn hình, hoặc gõ `ChiaSẻ` trong terminal. Cửa sổ **Chia sẻ** mở ra.
2. Bật **Chia sẻ bằng liên kết**. Lần đầu, Google mở cửa sổ đăng nhập xin quyền truy cập các tệp KulmanLab lưu trong Drive của bạn.
3. KulmanLab lưu bản vẽ và hiện liên kết. Nhấp **Sao chép** và gửi cho người cần xem bản vẽ.

Đóng cửa sổ bằng ✕, bằng cách nhấp ra ngoài, hoặc bằng `Escape`. Liên kết vẫn hoạt động sau khi cửa sổ đã đóng.

## Cửa sổ hiển thị gì

- **Bản vẽ.** Tên tệp, cùng số **Đối tượng**, **Lớp** và **Bố trí** và **Kích thước** của nó, để bạn thấy mình đang chia sẻ gì.
- **Chia sẻ bằng liên kết.** Công tắc. Tắt thì bản vẽ không được chia sẻ. Bật thì bất kỳ ai có liên kết đều mở được một bản sao.
- **Một giải thích ngắn.** Bản vẽ được lưu thành tệp trong thư mục KulmanLab trên Google Drive của bạn, và KulmanLab chỉ thấy được các tệp do chính nó lưu ở đó. Mọi người mở liên kết trong KulmanLab không cần đăng nhập, mỗi người nhận một bản sao riêng, và tắt chia sẻ hoặc xóa tệp sẽ khiến liên kết không mở được bản vẽ nữa.
- **Trạng thái đồng bộ và liên kết,** khi chia sẻ đang bật (bên dưới).

## Giữ liên kết luôn cập nhật

Liên kết mở bản vẽ **như lúc bạn đồng bộ lần cuối**, không phải như hiện tại. Khi chia sẻ đang bật, cửa sổ hiện *Đã đồng bộ với Google Drive* kèm thời gian, và so sánh tệp với bản vẽ của bạn theo nội dung:

| Thông báo | Ý nghĩa |
|---|---|
| Liên kết mở bản vẽ như hiện tại | Không có gì thay đổi kể từ lần đồng bộ cuối. |
| Bản vẽ đã thay đổi kể từ đó. Đồng bộ ngay để chia sẻ các thay đổi. | Bạn đã chỉnh sửa nó. Nút **Đồng bộ ngay** được làm nổi bật. |

Nhấp **Đồng bộ ngay** để lưu bản vẽ vào cùng tệp Drive một lần nữa. Bản thân liên kết không bao giờ đổi.

Tệp này là JSON của bản vẽ, chính là tệp mà [Quản lý xuất](../export-manager/) ghi vào Drive khi bạn xuất bản vẽ đó dưới dạng JSON, nên xuất ở đó cũng cập nhật những gì liên kết mở ra.

## Người kia thấy gì

Mở liên kết sẽ tải KulmanLab, đọc tệp từ Drive và giữ nó như một **bản vẽ mới trong trình duyệt của chính họ**. Terminal báo cho họ: *Đã mở <file> được chia sẻ với bạn: đây là bản sao của riêng bạn trong trình duyệt này, bản gốc không thay đổi.* Thanh địa chỉ trở về địa chỉ riêng của ứng dụng, và bản vẽ được lưu trong [Quản lý tệp](../file-manager/) của họ như mọi bản vẽ khác.

Liên kết dán vào một thẻ đã mở KulmanLab cũng mở bản vẽ ở đó. Nếu liên kết đã bị tắt hoặc tệp đã bị xóa, họ nhận cảnh báo *Không thể mở bản vẽ được chia sẻ nữa*, và bản vẽ gần nhất của họ mở như thường lệ. Nếu kết nối của họ lỗi, cảnh báo bảo kiểm tra kết nối và mở lại liên kết.

## Dừng chia sẻ

Tắt **Chia sẻ bằng liên kết**, hoặc xóa tệp khỏi Google Drive của bạn. Liên kết ngừng mở bản vẽ. Các bản sao mọi người đã tạo vẫn thuộc về họ.

## Khi chia sẻ không thành công

| Thông báo | Cần làm gì |
|---|---|
| Google không cho phép liên kết công khai cho tệp này | Tài khoản cơ quan và trường học thường chặn chia sẻ ra ngoài tổ chức. Hãy dùng tài khoản cá nhân, hoặc [xuất](../export-manager/) tệp rồi gửi đi. |
| Không được phép truy cập Google Drive | Bạn đã đóng hoặc từ chối cửa sổ của Google. Bật lại công tắc và cho phép truy cập. |
| Cửa sổ đăng nhập Google bị chặn | Cho phép cửa sổ bật lên cho trang này, rồi thử lại. |

## Cần biết

- Tệp trong Drive được đặt ở chế độ **bất kỳ ai có liên kết đều có thể xem**. Chỉ chia sẻ liên kết với những người nên xem bản vẽ.
- Chia sẻ cần Google. Ở những quốc gia không truy cập được Google, nút Chia sẻ và lệnh `ChiaSẻ` không hiển thị.

## Lệnh liên quan

- [Quản lý xuất](../export-manager/) — lưu DXF hoặc JSON vào máy tính hoặc Google Drive
- [Import](../import/) — mở bản vẽ từ máy tính hoặc Google Drive
- [Quản lý tệp](../file-manager/) — các bản vẽ được lưu trong trình duyệt của bạn, gồm cả bản sao được chia sẻ mà bạn đã mở
