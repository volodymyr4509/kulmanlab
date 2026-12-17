---
title: New File — Bắt Đầu Bản Vẽ Trắng trong KulmanLab CAD
description: Lệnh New File xóa canvas và mở một bản vẽ trắng mới. Tên tệp đơn giản được tạo tự động và lưu vào bộ nhớ trình duyệt.
group: file
order: 2
---

# New File

Lệnh **New File** xóa canvas và bắt đầu một bản vẽ trắng mới. Tên tệp duy nhất được tạo tự động.

## Cách tạo tệp mới

Nhấp nút **New File** trên thanh công cụ (biểu tượng trang mới) trong bảng File. Canvas xóa ngay lập tức — không có lời nhắc hoặc hộp thoại xác nhận.

## Nội dung tệp mới

Tệp mới được tạo bắt đầu với:

- **Không có thực thể** nào trên canvas.
- **Một lớp mặc định** có tên `0` với màu trắng và kiểu đường `Continuous`.
- **Một tab layout**, `layout1`, là tờ A4 với một viewport.
- **Tên tệp được tạo**, `kulman.dxf` — hoặc `kulman (2).dxf`, `kulman (3).dxf`, … nếu tên đó đã được dùng.

Lớp, màu, kiểu đường, độ dày nét và các kiểu hiện hành trở về mặc định, bất kể bản vẽ trước đã dùng gì.
Tệp được lưu vào bộ nhớ trình duyệt tự động, xuất hiện trong [File Manager](../file-manager/), và có thể được [đổi tên](../file-manager/#đổi-tên-một-tệp) bất cứ lúc nào.

## Bản vẽ trước được giữ lại

**New File** xóa canvas mà không hỏi, nhưng không mất gì: bản vẽ đang mở đã được lưu trong bộ nhớ trình duyệt và có thể mở lại từ [File Manager](../file-manager/). Hãy [xuất](../export-manager/) nó để giữ một bản bên ngoài trình duyệt.

## Khi nào dùng New File vs Import

| Tình huống | Hành động được đề xuất |
|-----------|----------------------|
| Bắt đầu bản vẽ từ đầu | **New File** |
| Mở tệp DXF hoặc JSON hiện có | [Import](../import/) |
| Sao chép bản vẽ để làm biến thể | [Export Manager](../export-manager/) tệp hiện tại, sau đó [Import](../import/) bản sao |

## Các lệnh liên quan

- [Import](../import/) — mở bản vẽ DXF hoặc JSON hiện có
- [Export Manager](../export-manager/) — tải bản vẽ trước khi bắt đầu mới
- [File Manager](../file-manager/) — khôi phục bản vẽ trước đó từ bộ nhớ trình duyệt
