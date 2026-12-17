---
title: Lệnh Mirror — Phản Chiếu Thực Thể Qua Trục Hai Điểm
description: Lệnh Mirror phản chiếu các thực thể đã chọn qua đường gương được xác định bởi hai lần nhấp. Mặc định giữ bản gốc và thêm bản sao phản chiếu. Trục có thể theo bất kỳ góc nào và khóa theo bước theo dõi góc.
group: edit
order: 4
---

# Mirror

Lệnh `ĐốiXứng` phản chiếu các thực thể đã chọn qua trục hai điểm. Mặc định lệnh giữ bản gốc và thêm bản sao phản chiếu; khi tắt **Sao chép**, nó lật các đối tượng đã chọn tại chỗ.

## Hai cách bắt đầu

**Chọn trước, sau đó đối xứng** — chọn thực thể trước, rồi kích hoạt:

1. Chọn một hoặc nhiều thực thể trên canvas.
2. Gõ `ĐốiXứng` trong terminal hoặc nhấp nút **Mirror** trên thanh công cụ.
3. **Nhấp điểm đầu tiên** của trục gương, hoặc gõ `X,Y` rồi nhấn **Enter**.
4. **Nhấp điểm thứ hai** — các bản sao được phản chiếu được đặt và lệnh kết thúc.

**Kích hoạt, sau đó chọn** — bắt đầu lệnh khi không có gì được chọn:

1. Gõ `ĐốiXứng` hoặc nhấp nút thanh công cụ.
2. **Chọn đối tượng** — nhấp để bật/tắt, hoặc kéo để chọn theo vùng.
3. Nhấn **Enter** hoặc **Space** để xác nhận lựa chọn.
4. **Nhấp điểm đầu tiên**, sau đó **nhấp điểm thứ hai** của trục gương.

Bản xem trước trực tiếp của các bản sao theo con trỏ khi bạn đặt điểm trục thứ hai.

## Tùy chọn Sao chép

Cả hai lời nhắc trục đều hiển thị `[Sao chép=bật]`. Gõ `S` để chuyển: khi `tắt`, bản gốc được thay bằng ảnh phản chiếu thay vì được giữ lại. Mirror luôn bắt đầu với Sao chép đang bật. Chữ cái theo ngôn ngữ giao diện.

## Trục gương

Trục là đường vô hạn qua hai điểm được nhấp. Nó có thể theo bất kỳ góc nào:

- Di chuyển con trỏ gần một **hướng theo dõi góc** (mặc định bước 45°) và trục khóa theo góc đó — tiện cho phản chiếu ngang, dọc hoặc chéo gọn gàng.
- Nhấp ngoài vùng bắt để có trục góc tự do.

## Nhập tọa độ

Ở một trong hai bước điểm trục, gõ vị trí chính xác thay vì nhấp: gõ X, nhấn `,`, gõ Y, nhấn **Enter**.

## Tham khảo phím tắt

| Phím | Hành động |
|------|-----------|
| `Enter` / `Space` | Xác nhận lựa chọn |
| `0`–`9`, `.`, `-` | Bắt đầu nhập tọa độ X |
| `,` | Khóa X và chuyển sang nhập Y |
| `Backspace` | Xóa ký tự cuối |
| `Enter` | Xác nhận tọa độ đã gõ |
| `S` | Bật hoặc tắt Sao chép (lời nhắc trục) |
| `Escape` | Hủy và đặt lại |

## Chọn trong lệnh

| Phương pháp | Hành vi |
|-------------|---------|
| **Nhấp** | Bật/tắt thực thể dưới con trỏ |
| **Kéo sang phải** (nghiêm ngặt) | Thêm thực thể nằm trọn trong khung |
| **Kéo sang trái** (giao cắt) | Thêm thực thể giao với khung |
| **Enter** / **Space** | Xác nhận lựa chọn |

## Những gì được phản chiếu

| Thực thể | Thay đổi gì |
|----------|------------|
| Đường thẳng | Cả hai điểm cuối được phản chiếu |
| Hình tròn | Tâm được phản chiếu; bán kính không đổi |
| Cung | Tâm được phản chiếu; góc bắt đầu và kết thúc được tính lại |
| Hình elip | Tâm được phản chiếu; hướng trục lớn bị đảo qua trục |
| Đường đa đoạn / Hình chữ nhật | Mỗi đỉnh được phản chiếu |
| Văn bản | Điểm neo được phản chiếu; chuỗi văn bản **không** bị đảo ngược |
| Spline | Mọi đỉnh điều khiển / điểm đi qua được phản chiếu |
| Tham chiếu khối | Được phản chiếu toàn bộ, nên chữ do khối vẽ sẽ đọc ngược; chữ thuộc tính vẫn đọc được |

## Mirror vs Copy

| | Mirror | Copy |
|---|------|------|
| Bản gốc | Được giữ, trừ khi tắt Sao chép | Luôn được giữ lại |
| Vị trí thực thể mới | Được phản chiếu qua trục | Lệch theo vector dịch chuyển |
| Tốt nhất cho | Thiết kế đối xứng, đặc điểm hai bên | Lặp lại hình học theo bất kỳ hướng nào |
