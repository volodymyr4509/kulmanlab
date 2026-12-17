---
title: Lệnh Arc — Vẽ Cung Ba Điểm Sử Dụng Phương Pháp Circumcircle
description: Lệnh Arc vẽ cung tròn qua ba điểm, hoặc theo chín cách khác từ điểm đầu, tâm, điểm cuối, góc, độ dài, hướng hoặc bán kính. Điểm kéo đầu và cuối cho phép kéo các điểm cuối cung sang góc và bán kính mới. Lưu DXF đầy đủ dưới dạng thực thể ARC.
keywords: [lệnh cung CAD, cung ba điểm CAD, circumcircle arc, vẽ cung CAD, thực thể ARC DXF, chỉnh sửa điểm kéo cung, kulmanlab]
group: shapes
order: 5
---

# Arc

Mặc định, lệnh `CungTròn` vẽ cung tròn qua ba điểm bạn bấm. Cung đó được tính toán là circumcircle duy nhất đi qua cả ba điểm — không cần chỉ định tâm hay bán kính trực tiếp. Cung chạy từ lần bấm đầu tiên đến lần bấm thứ ba, đi qua điểm thứ hai.

## Vẽ Cung

1. Nhập `CungTròn` trong terminal hoặc bấm nút **Arc** trên thanh công cụ.
2. **Bấm điểm đầu tiên** — một đầu của cung. Hoặc nhập `X,Y` và nhấn **Enter** cho tọa độ chính xác.
3. **Bấm điểm thứ hai** — điểm mà cung phải đi qua (kiểm soát độ cong và hướng). Nhập tọa độ cũng được.
4. **Bấm điểm thứ ba** — đầu kia của cung. Cung được đặt và lệnh kết thúc. Nhập tọa độ cũng được.

```
           ● (bấm lần 2 — điểm giữa trên đường cong)
          / \
         /   \
        ●     ●
     lần 1   lần 3
```

Xem trước đường thẳng kết nối hai lần bấm đầu tiên trong khi bạn định vị lần thứ ba. Từ lần bấm thứ hai trở đi, xem trước cung trực tiếp theo dõi con trỏ.

> **Điểm thẳng hàng**: nếu cả ba điểm nằm trên một đường thẳng, cung không thể được tính toán không có thực thể nào được đặt và lệnh kết thúc. Chạy lại `arc` với điểm thứ hai nằm ngoài đường thẳng.

## Các cách khác để vẽ cung

Nút mũi tên trên nút **Cung tròn** (hoặc nhấn giữ nút) liệt kê mọi cách, mỗi cách có một biểu tượng: **3 điểm**; **Điểm đầu, tâm, điểm cuối / góc / chiều dài**; **Điểm đầu, điểm cuối, góc / hướng / bán kính**; và **Tâm, điểm đầu, điểm cuối / góc / chiều dài**. Chọn một cách sẽ bắt đầu cung theo cách đó, và nút sau đó hiển thị cách ấy. Lệnh bắt đầu theo cách đã vẽ cung gần nhất, cho đến khi trang được tải lại.

Ba điểm là mặc định. Ở một số lời nhắc, terminal hiển thị các tùy chọn trong ngoặc vuông, như `[Tâm=tắt]` — gõ chữ cái của tùy chọn để bật (`[Tâm=bật]`) và gõ lại để tắt. Kết hợp lại, chúng vẽ cung theo sáu cách nữa:

| Phương pháp | Bật | Bước cuối |
|---|---|---|
| Điểm đầu, tâm, điểm cuối | `T` | điểm cuối |
| Điểm đầu, tâm, góc | `T`, `G` | góc |
| Điểm đầu, tâm, chiều dài | `T`, `D` | độ dài dây cung |
| Điểm đầu, điểm cuối, góc | `C` | góc |
| Điểm đầu, điểm cuối, hướng | `C`, `H` | hướng tiếp tuyến |
| Điểm đầu, điểm cuối, bán kính | `C`, `B` | bán kính |

- Ở bước cuối của mọi phương pháp trừ Điểm đầu, tâm, điểm cuối, gõ một số rồi nhấn **Enter** hoặc **Space**, hoặc di chuyển con trỏ và nhấp — con trỏ được đọc như số đó (một hướng cho góc hoặc hướng tiếp tuyến, một khoảng cách cho độ dài dây cung hoặc bán kính).
- Góc dương đi ngược chiều kim đồng hồ từ điểm đầu, góc âm theo chiều kim đồng hồ. Góc 0° hoặc các vòng đầy đủ không tạo ra cung và terminal sẽ báo.
- Độ dài dây cung hoặc bán kính dương đi đường ngắn, số âm đi đường dài. Dây cung dài hơn đường kính hoặc bán kính nhỏ hơn nửa dây cung bị từ chối và terminal nêu giới hạn.
- Cách Điểm đầu, tâm, điểm cuối chỉ dùng hướng của điểm cuối tính từ tâm: cung đi ngược chiều kim đồng hồ từ điểm đầu đến nơi hướng đó cắt đường tròn. Hướng tiếp tuyến là hướng, tính bằng độ từ trục X, mà cung rời điểm đầu của nó.
- Để chọn tâm trước điểm đầu, gõ `T` ở lời nhắc đầu tiên.
- Chữ cái của các tùy chọn theo ngôn ngữ giao diện.

## Nhập Tọa Độ

Tại bất kỳ trong ba bước nào, bạn có thể nhập vị trí chính xác thay vì bấm:

1. Nhập giá trị X.
2. Nhấn `,` — terminal hiển thị `[X], [Y{con trỏ}]`.
3. Nhập giá trị Y.
4. Nhấn **Enter** để đặt điểm.

## Tham Khảo Phím Tắt

| Phím | Hành Động |
|------|-----------|
| `0`–`9`, `.`, `-` | Bắt đầu nhập tọa độ X, hoặc gõ một số khi bước cuối cần một số |
| `,` | Khóa X và chuyển sang nhập Y |
| `Backspace` | Xóa ký tự cuối cùng đã nhập |
| `Enter` / `Space` | Xác nhận tọa độ hoặc số đã nhập |
| `T` `C` `G` `D` `H` `B` | Bật hoặc tắt tùy chọn: `T` Tâm, `C` Cuối, `G` Góc, `D` Độ dài, `H` Hướng, `B` Bán kính |
| `Escape` | Bỏ tất cả điểm đã đặt và thoát |

## Chỉnh Sửa Điểm Kéo — Điều Chỉnh Điểm Cuối và Bán Kính

Cung được chọn có ba điểm kéo:

| Điểm Kéo | Vị Trí | Chức Năng |
|----------|--------|-----------|
| **Tâm** | Tâm hình học của circumcircle | Di chuyển toàn bộ cung; bán kính và góc không thay đổi |
| **Start** | Điểm cuối tại góc bắt đầu | Kéo để đặt góc bắt đầu và bán kính mới |
| **End** | Điểm cuối tại góc kết thúc | Kéo để đặt góc kết thúc và bán kính mới |

Tâm và góc của đầu đối diện được giữ nguyên, nên đầu đối diện trượt vào hoặc ra theo bán kính mới.

## Chọn Cung

| Phương Pháp | Hành Vi |
|-------------|---------|
| **Bấm** | Chọn nếu bấm gần đường cong của cung |
| **Kéo phải** (nghiêm ngặt) | Các điểm mẫu phân bố dọc theo cung phải nằm trong hộp |
| **Kéo trái** (cắt ngang) | Bất kỳ phần nào của cung nằm trong hộp hoặc cắt qua hộp đều chọn nó |

## Lệnh Chỉnh Sửa Được Hỗ Trợ

| Lệnh | Tác Động Lên Cung |
|------|-------------------|
| [Move](../move/) | Dịch chuyển tâm; bán kính và góc không thay đổi |
| [Copy](../copy/) | Tạo cung giống hệt ở vị trí mới |
| [Rotate](../rotate/) | Xoay tâm và dịch chuyển góc bắt đầu/kết thúc theo lượng xoay |
| [Mirror](../mirror/) | Phản chiếu tâm và đảo ngược góc bắt đầu/kết thúc qua trục đối xứng |
| [Scale](../scale/) | Thay đổi tỉ lệ vị trí tâm và nhân bán kính với hệ số tỉ lệ |
| [Offset](../offset/) | Tạo cung đồng tâm ở bán kính lớn hơn hoặc nhỏ hơn, cùng khoảng góc |
| [Trim](../trim/) | Cắt bỏ một phần cung tại các giao điểm |
| [Extend](../extend/) | Kéo dài một đầu theo đường tròn của nó đến ranh giới |
| [Fillet](../fillet/) | Nối cung với thực thể khác bằng một cung tiếp tuyến |
| [Delete](../delete/) | Xóa cung |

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
| Center X / Center Y | Tâm của circumcircle |
| Radius | Bán kính của circumcircle |
| Start Angle | Góc tính theo độ nơi cung bắt đầu |
| End Angle | Góc tính theo độ nơi cung kết thúc |

## Arc vs Circle — Khi Nào Dùng Cái Nào

| | Arc | Circle |
|---|-----|--------|
| Khoảng | Một phần — từ bấm đầu đến bấm thứ ba | Đầy đủ 360° |
| Phương thức nhập | Ba điểm trên đường cong | Tâm + bán kính (bấm hoặc gõ) |
| Giá trị gõ vào | X,Y cho các điểm; góc, độ dài dây cung, bán kính hoặc hướng ở một số cách | Bán kính hoặc đường kính |
| Chỉnh sửa sau đặt | Kéo điểm kéo đầu/cuối | Kéo bất kỳ điểm kéo hướng chính |
| Tốt nhất cho | Bo góc, góc tròn, đường vòng cung | Lỗ tròn đầy đủ, đặc điểm tròn |

## DXF — Thực Thể ARC

Cung được lưu dưới dạng thực thể `ARC` trong tệp DXF, lưu trữ tọa độ tâm, bán kính, góc bắt đầu và góc kết thúc. Tất cả thuộc tính — màu sắc, lớp, kiểu đường, tỉ lệ kiểu đường và độ dày nét — truyền đầy đủ không mất mát.
