---
title: Lệnh Circle — Hình Tròn Theo Tâm, Đường Kính, 2 và 3 Điểm
description: Lệnh Circle vẽ hình tròn từ tâm và bán kính hoặc đường kính, từ hai đầu một đường kính, hoặc qua ba điểm. Điểm kéo thay đổi kích thước bằng cách kéo, và lưu DXF đầy đủ dưới dạng thực thể CIRCLE.
keywords: [lệnh circle CAD, vẽ hình tròn CAD, nhập bán kính hình tròn, thay đổi kích thước hình tròn điểm kéo, thực thể CIRCLE DXF, kulmanlab]
group: shapes
order: 4
---

# Circle

Lệnh `HìnhTròn` vẽ hình tròn theo một trong bốn cách; tâm và bán kính là cách ban đầu. Sau khi tâm được bấm, bạn có thể đặt bán kính bằng cách bấm điểm thứ hai trên canvas hoặc nhập số chính xác — cả hai tùy chọn đều hoạt động đồng thời.

## Vẽ Hình Tròn

1. Nhập `HìnhTròn` trong terminal hoặc bấm nút **Circle** trên thanh công cụ.
2. **Bấm điểm tâm**, hoặc nhập `X,Y` và nhấn **Enter** cho tọa độ chính xác.
3. Đặt bán kính — bằng cách:
   - **Bấm bất kỳ điểm** nào trên canvas — khoảng cách từ tâm trở thành bán kính, hoặc
   - **Nhập bán kính** và nhấn **Enter** cho giá trị chính xác.

Hình tròn được đặt ngay lập tức và lệnh kết thúc.

```
  tâm ●
       \  xem trước đường bán kính
        \
         ● ← bấm ở đây, hoặc nhập một số
```

## Nhập Tọa Độ Tâm

Thay vì bấm, bạn có thể nhập vị trí tâm:

1. Nhập giá trị X.
2. Nhấn `,` — terminal hiển thị `[X], [Y{con trỏ}]`.
3. Nhập giá trị Y.
4. Nhấn **Enter** để đặt tâm và chuyển sang nhập bán kính.

## Nhập Bán Kính Bằng Bàn Phím

Sau khi tâm được đặt, nhập ngay lập tức để tạo giá trị bán kính:

| Phím | Hành Động |
|------|-----------|
| `0`–`9`, `.` | Thêm chữ số vào giá trị bán kính |
| `Backspace` | Xóa ký tự cuối cùng đã nhập |
| `Enter` | Đặt hình tròn ở bán kính đã nhập |

## Các Cách Khác Để Vẽ Hình Tròn

| Cách | Thực hiện | Sau đó chọn |
|---|---|---|
| Tâm, bán kính | mặc định | tâm, rồi bán kính |
| Tâm, đường kính | nhấn `D` ở lời nhắc bán kính | tâm, rồi đường kính |
| 2 điểm | gõ `2P` ở lời nhắc đầu tiên | hai đầu của một đường kính |
| 3 điểm | gõ `3P` ở lời nhắc đầu tiên | ba điểm trên đường tròn |

Bạn cũng có thể chọn cách vẽ từ mũi tên trên nút **Hình tròn**, hoặc nhấn giữ nút. Lệnh bắt đầu theo cách đã vẽ hình tròn gần nhất, cho đến khi trang được tải lại. Ba điểm trên một đường thẳng không tạo được hình tròn, nên bạn có thể chọn lại điểm thứ ba. Chữ cái của các tùy chọn theo ngôn ngữ giao diện.

## Tham Khảo Phím Tắt

| Phím | Hành Động |
|------|-----------|
| `0`–`9`, `.`, `-` | Bắt đầu nhập tọa độ X (khi chọn điểm), hoặc chữ số bán kính (ở lời nhắc bán kính; không có `-`) |
| `,` | Khóa X và chuyển sang nhập Y (giai đoạn tâm) |
| `2P`, `3P` | Chuyển sang cách vẽ 2 điểm hoặc 3 điểm (lời nhắc đầu tiên) |
| `D` | Nhập đường kính thay cho bán kính (lời nhắc bán kính) |
| `Backspace` | Xóa ký tự cuối cùng đã nhập |
| `Enter` / `Space` | Xác nhận tọa độ hoặc bán kính đã nhập |
| `Escape` | Hủy và đặt lại |

## Chỉnh Sửa Điểm Kéo — Thay Đổi Kích Thước Bán Kính

Hình tròn được chọn có năm điểm kéo:

| Điểm Kéo | Vị Trí | Chức Năng |
|----------|--------|-----------|
| **Tâm** | Điểm tâm | Di chuyển toàn bộ hình tròn; bán kính không thay đổi |
| **Trái** | Điểm ngoài cùng bên trái | Kéo để đặt bán kính mới = khoảng cách đến tâm |
| **Phải** | Điểm ngoài cùng bên phải | Kéo để đặt bán kính mới = khoảng cách đến tâm |
| **Trên** | Điểm cao nhất | Kéo để đặt bán kính mới = khoảng cách đến tâm |
| **Dưới** | Điểm thấp nhất | Kéo để đặt bán kính mới = khoảng cách đến tâm |

Tất cả bốn điểm kéo hướng chính hoạt động giống nhau — bán kính mới bằng khoảng cách từ tâm đến vị trí kéo. Tâm giữ nguyên.

## Chọn Hình Tròn

| Phương Pháp | Hành Vi |
|-------------|---------|
| **Bấm** | Chọn nếu bấm gần đường chu vi |
| **Kéo phải** (nghiêm ngặt) | Toàn bộ hộp giới hạn (tâm ± bán kính) phải nằm trong hộp |
| **Kéo trái** (cắt ngang) | Bất kỳ phần nào của chu vi giao với hoặc tiếp xúc ranh giới hộp |

## Lệnh Chỉnh Sửa Được Hỗ Trợ

| Lệnh | Tác Động Lên Hình Tròn |
|------|------------------------|
| [Move](../move/) | Dịch chuyển tâm; bán kính không thay đổi |
| [Copy](../copy/) | Tạo hình tròn giống hệt ở tâm mới |
| [Rotate](../rotate/) | Xoay tâm quanh điểm cơ sở; bán kính không thay đổi |
| [Mirror](../mirror/) | Phản chiếu tâm qua trục đối xứng; bán kính không thay đổi |
| [Scale](../scale/) | Thay đổi tỉ lệ vị trí tâm và nhân bán kính với hệ số tỉ lệ |
| [Offset](../offset/) | Tạo hình tròn đồng tâm ở bán kính lớn hơn hoặc nhỏ hơn |
| [Trim](../trim/) | Cắt bỏ một phần giữa các giao điểm, để lại cung |
| [Fillet](../fillet/) | Nối đường tròn với thực thể khác bằng một cung tiếp tuyến |
| [Delete](../delete/) | Xóa hình tròn |

## Thuộc Tính

**Chung**

| Thuộc Tính | Mặc Định | Ý Nghĩa |
|-----------|----------|---------|
| Color | 256 (ByLayer) | Chỉ số màu ACI |
| Layer | `0` | Gán lớp |
| Linetype | ByLayer | Kiểu đường nét có tên |
| Linetype Scale | 1 | Hệ số tỉ lệ trên kiểu đường nét |
| Lineweight | ByLayer | Độ rộng nét trên màn hình và khi in |

**Hình Học**

| Thuộc Tính | Ý Nghĩa |
|-----------|---------|
| Center X / Center Y | Tọa độ điểm tâm |
| Radius | Bán kính hình tròn theo đơn vị bản vẽ |

## Circle vs Arc — Khi Nào Dùng Cái Nào

| | Circle | Arc |
|---|--------|-----|
| Khoảng | Đầy đủ 360° | Một phần — xác định bởi góc bắt đầu và kết thúc |
| Cách vẽ | Tâm + bán kính | Ba điểm trên đường cong, hoặc [các cách khác](../arc/) |
| Giá trị gõ vào | Bán kính hoặc đường kính | Góc, độ dài dây cung, bán kính hoặc hướng, tùy cách vẽ |
| Điểm kéo thay đổi kích thước | 4 điểm hướng chính | Điểm đầu và cuối |
| Đo kích thước | Bán kính: [Dim Radius](../dim-radius/) · Đường kính: [Dim Diameter](../dim-diameter/) | [Dim Radius](../dim-radius/) · [Dim Diameter](../dim-diameter/) |
| Tốt nhất cho | Lỗ tròn đầy đủ, đặc điểm tròn | Bo góc, đường cong một phần |

## DXF — Thực Thể CIRCLE

Hình tròn được lưu dưới dạng thực thể `CIRCLE` trong tệp DXF. Tọa độ tâm, bán kính, màu sắc, lớp, kiểu đường, tỉ lệ kiểu đường và độ dày nét đều truyền đầy đủ không mất mát.
