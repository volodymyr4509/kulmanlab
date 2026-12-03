---
title: Scale — Thay Đổi Kích Thước Thực Thể Đồng Đều Quanh Điểm Cơ Sở
description: Lệnh Scale thay đổi kích thước đồng đều các thực thể đã chọn quanh điểm cơ sở cố định. Gõ hệ số hoặc đặt bằng cách di chuyển con trỏ, có xem trước trực tiếp. Hệ số lớn hơn 1 phóng to; nhỏ hơn 1 thu nhỏ. Mọi loại thực thể đều được hỗ trợ.
group: edit
order: 5
---

# Scale

Lệnh `ThuPhóng` thay đổi kích thước các thực thể đã chọn đồng đều quanh điểm cơ sở. Tất cả khoảng cách từ điểm cơ sở được nhân với hệ số tỉ lệ — hệ số `2` tăng gấp đôi tất cả kích thước, `0.5` giảm một nửa chúng. Bạn có thể gõ hệ số hoặc đặt nó bằng con trỏ.

## Hai cách bắt đầu

**Chọn trước, sau đó chia tỉ lệ** — chọn thực thể trước, rồi kích hoạt:

1. Chọn một hoặc nhiều thực thể trên canvas.
2. Gõ `ThuPhóng` trong terminal hoặc nhấp nút **Scale** trên thanh công cụ.
3. **Nhấp điểm cơ sở** — điểm cố định không di chuyển trong quá trình chia tỉ lệ.
4. **Di chuyển con trỏ và nhấp** để đặt hệ số, hoặc **gõ hệ số** rồi nhấn **Enter**.

**Kích hoạt, sau đó chọn** — bắt đầu lệnh khi không có gì được chọn:

1. Gõ `ThuPhóng` hoặc nhấp nút thanh công cụ.
2. **Chọn đối tượng** — nhấp để bật/tắt, hoặc kéo để chọn theo vùng.
3. Nhấn **Enter** hoặc **Space** để xác nhận lựa chọn.
4. **Nhấp điểm cơ sở** (có thể nhập tọa độ), sau đó kéo hoặc gõ hệ số.

```
  Điểm gốc ●            Điểm gốc ●
        [thực thể]  →         [thực thể lớn hơn]
  hệ số = 2 → khoảng cách từ ● được nhân đôi
```

## Gõ hệ số tỉ lệ

Sau khi đặt điểm cơ sở, terminal hiển thị `Nhập hệ số tỷ lệ hoặc [Sao chép=tắt]:` và chờ nhập từ bàn phím:

| Phím | Hành động |
|------|-----------|
| `0`–`9`, `.` | Thêm chữ số vào hệ số |
| `Backspace` | Xóa ký tự cuối |
| `S` | Bật hoặc tắt Sao chép |
| `Enter` / `Space` | Áp dụng hệ số đã gõ |

Hệ số phải là số dương; dấu trừ bị bỏ qua. Các giá trị thường dùng:

| Hệ số | Tác dụng |
|-------|---------|
| `2` | Tăng gấp đôi tất cả kích thước |
| `0.5` | Giảm một nửa tất cả kích thước |
| `1.5` | Tăng 50% |

Vùng chọn được xem trước ở kích thước mới khi bạn di chuyển con trỏ hoặc gõ. Khi kéo, hệ số bằng 1 khi con trỏ cách điểm cơ sở một nửa cạnh dài hơn của vùng chọn và bằng 2 ở gấp đôi khoảng cách đó; lời nhắc hiển thị hệ số.

## Tùy chọn Sao chép

Ở lời nhắc hệ số, gõ `S` để chuyển `[Sao chép=tắt]` thành `[Sao chép=bật]`: các đối tượng đã thu phóng được thêm dưới dạng bản sao còn bản gốc giữ nguyên. Mỗi lần Scale bắt đầu với Sao chép tắt.

## Chọn trong lệnh

| Phương pháp | Hành vi |
|-------------|---------|
| **Nhấp** | Bật/tắt thực thể dưới con trỏ |
| **Kéo sang phải** (nghiêm ngặt) | Thêm thực thể nằm trọn trong khung |
| **Kéo sang trái** (giao cắt) | Thêm thực thể giao với khung |
| **Enter** / **Space** | Xác nhận lựa chọn |

## Những gì được chia tỉ lệ

| Thực thể | Thay đổi gì |
|----------|------------|
| Đường thẳng | Cả hai điểm cuối được chia tỉ lệ từ điểm cơ sở |
| Hình tròn | Tâm được chia tỉ lệ; bán kính được nhân với hệ số |
| Cung | Tâm được chia tỉ lệ; bán kính được nhân; góc không đổi |
| Hình elip | Tâm được chia tỉ lệ; cả hai bán trục được nhân |
| Đường đa đoạn / Hình chữ nhật | Mỗi đỉnh được chia tỉ lệ từ điểm cơ sở |
| Văn bản | Điểm neo được chia tỉ lệ; chiều cao được nhân với hệ số |
| Spline | Tất cả điểm kiểm soát / điểm khớp được chia tỉ lệ |

## Tham khảo phím tắt

| Phím | Hành động |
|------|-----------|
| `Enter` / `Space` | Xác nhận lựa chọn |
| `0`–`9`, `.`, `-` | Bắt đầu nhập tọa độ X (giai đoạn điểm cơ sở) |
| `0`–`9`, `.` | Gõ hệ số tỉ lệ (giai đoạn hệ số) |
| `,` | Khóa X và chuyển sang nhập Y (giai đoạn điểm cơ sở) |
| `S` | Bật hoặc tắt Sao chép (giai đoạn hệ số) |
| `Backspace` | Xóa ký tự cuối |
| `Enter` | Xác nhận tọa độ hoặc áp dụng tỉ lệ |
| `Escape` | Hủy và đặt lại |
