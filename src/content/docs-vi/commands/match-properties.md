---
title: Match Properties — Sao Chép Thuộc Tính Thực Thể
description: Lệnh MatchProperties sao chép màu sắc, lớp và các thuộc tính dùng chung khác từ thực thể nguồn sang một hoặc nhiều thực thể mục tiêu. Khớp thuộc tính giống như các công cụ CAD máy tính để bàn.
group: style
order: 1
---

# Match Properties

Lệnh `SaoChépThuộcTính` sao chép **thuộc tính trực quan và lớp** từ thực thể nguồn sang một hoặc nhiều thực thể mục tiêu. Chỉ các thuộc tính được chia sẻ giữa loại thực thể nguồn và mục tiêu mới được chuyển — hình học không bao giờ bị thay đổi.

## Cách kích hoạt

Nhấp nút **Match Properties** trên thanh công cụ (biểu tượng con lăn sơn) trong bảng Nét, hoặc gõ `SaoChépThuộcTính` trong terminal.

## Quy trình làm việc

**Kích hoạt trước, sau đó chọn nguồn:**

1. Gõ `SaoChépThuộcTính` hoặc nhấp nút thanh công cụ khi không có gì được chọn trước.
2. **Nhấp thực thể nguồn** — thực thể có thuộc tính bạn muốn sao chép.
3. **Nhấp từng thực thể mục tiêu** để áp dụng thuộc tính nguồn.
4. Nhấn **Enter** hoặc **Escape** để kết thúc.

**Chọn nguồn trước, sau đó kích hoạt:**

1. Nhấp một thực thể để chọn nó.
2. Kích hoạt `SaoChépThuộcTính`. Thực thể đã chọn được dùng làm nguồn tự động.
3. Nhấp thực thể mục tiêu hoặc chọn kéo, sau đó **Enter** hoặc **Escape** để kết thúc.

## Thuộc tính được sao chép

Những gì được sao chép tùy vào điểm chung giữa nguồn và mục tiêu:

| Thuộc tính | Sao chép giữa |
|-----------|---------------|
| **Color**, **Layer** | Hai thực thể bất kỳ |
| **Lineweight**, **Linetype**, **Linetype Scale** | Hai thực thể bất kỳ trong số: đường thẳng, đa tuyến, đường tròn, cung, elip, spline, kích thước, đường dẫn — không cần cùng loại |

Khi nguồn và mục tiêu cùng loại (ví dụ đều là kích thước), các thuộc tính riêng của loại đó cũng được sao chép — chiều cao chữ, cỡ mũi tên, thiết lập đường gióng và tương tự, hoặc mẫu, tỉ lệ và góc của hatch.

Hình học (tọa độ, bán kính, chiều dài, v.v.) không bao giờ bị ảnh hưởng.

## Tham khảo phím tắt

| Phím | Hành động |
|------|-----------|
| `Enter` / `Space` | Kết thúc lệnh (sau khi đã chọn nguồn) |
| `Escape` | Kết thúc áp dụng (nếu nguồn đã đặt) hoặc hủy |

## Chi tiết hành vi

- Bản thân thực thể nguồn không bao giờ bị sửa.
- Mỗi lần nhấp hoặc kéo chọn áp dụng thuộc tính nguồn ngay — không có bước xác nhận.
- Chọn theo vùng theo quy tắc chuẩn: kéo **sang phải** để chọn nghiêm ngặt (nằm trọn), kéo **sang trái** để chọn giao cắt.
- Nhấp thực thể nguồn như mục tiêu bị bỏ qua.
- Với thực thể có văn bản, nội dung văn bản, phông chữ, in đậm và in nghiêng không bao giờ được sao chép. **Text** và **Leader** nhận chiều cao văn bản của nguồn (các đoạn có chiều cao riêng được co giãn cho khớp); **Dimension** sao chép chiều cao cùng các thuộc tính khác, nhưng không sao chép văn bản ghi đè tùy chỉnh.

## Các lệnh liên quan

- [LayerMatch](../layer-match/) — di chuyển thực thể đã chọn sang cùng lớp với nguồn (chỉ thuộc tính lớp)
- [LayerMakeCurrent](../layer-make-current/) — đặt lớp vẽ hiện tại từ thực thể được nhấp
