---
title: Lệnh Ellipse — Vẽ Hình Elip Xoay Theo Tâm và Hai Trục
description: Lệnh Ellipse vẽ hình elip bằng ba lần nhấp — tâm, điểm cuối trục đầu tiên (theo bất kỳ hướng nào), sau đó độ dài trục thứ hai. Hai trục luôn vuông góc. Mỗi bán trục có điểm kéo riêng để thay đổi kích thước độc lập sau khi đặt. Hỗ trợ DXF đầy đủ dưới dạng thực thể ELLIPSE.
group: shapes
order: 6
---

# Ellipse

Lệnh `HìnhElip` vẽ một hình elip sử dụng ba lần nhấp: điểm tâm, điểm cuối của bán trục đầu tiên theo bất kỳ góc nào, và độ dài của bán trục thứ hai. Trục nào cũng có thể là trục dài hơn. Hai trục luôn vuông góc với nhau — hướng trục thứ hai được tự động suy ra từ trục đầu tiên.

## Vẽ hình elip

1. Gõ `HìnhElip` trong terminal hoặc nhấp nút **Ellipse** trên thanh công cụ.
2. **Nhấp điểm tâm**, hoặc gõ `X,Y` rồi nhấn **Enter** để nhập tọa độ chính xác.
3. **Nhấp điểm cuối trục đầu tiên** — đặt cả hướng và độ dài của bán trục đầu tiên.
4. **Đặt độ dài trục thứ hai** — nhấp (độ dài là khoảng cách từ con trỏ đến tâm) hoặc gõ độ dài.

```
               ● ← điểm cuối trục đầu tiên (bước 3)
              /
     tâm ●  /  ← trục đầu tiên (góc bất kỳ)
            |
            ● ← con trỏ ở đây đặt độ dài trục thứ hai (bước 4)
```

Hình elip được đặt sau bước 4 và lệnh kết thúc.

## Nhập trục — nhấp, tọa độ hoặc độ dài gõ vào

**Tâm (bước 2):** nhấp hoặc gõ `X,Y` để có vị trí chính xác.

**Điểm cuối trục đầu tiên (bước 3):** nhấp, hoặc gõ `X,Y` để có tọa độ chính xác. Khóa góc cũng bắt vào bước theo dõi góc (mặc định 45°) — khi khóa, gõ độ dài và nhấn **Enter** để đặt điểm cuối đúng khoảng cách đó.

**Trục thứ hai (bước 4):** luôn có thể gõ độ dài — không cần khóa góc. Hướng đã cố định vuông góc với trục đầu tiên; gõ chỉ đặt độ dài.

| Phím | Hành động |
|------|-----------|
| `0`–`9`, `.` | Thêm chữ số vào độ dài trục (giai đoạn trục thứ hai) |
| `Backspace` | Xóa ký tự đã gõ cuối cùng |
| `Enter` / `Space` | Đặt điểm cuối trục theo độ dài đã gõ |

## Nhập tọa độ (tâm và điểm cuối trục đầu tiên)

1. Gõ giá trị X.
2. Nhấn `,` — terminal hiển thị `[X], [Y{cursor}]`.
3. Gõ giá trị Y.
4. Nhấn **Enter** để xác nhận.

## Chỉnh sửa điểm kéo — thay đổi kích thước trục độc lập

Một hình elip đầy đủ được chọn có năm điểm kéo:

| Điểm kéo | Số lượng | Tác dụng |
|----------|----------|---------|
| **Tâm** | 1 | Di chuyển toàn bộ hình elip; cả hai trục không đổi |
| **Điểm cuối trục thứ nhất** | 2 (hai đầu đối diện của trục thứ nhất) | Kéo để đổi bán trục thứ nhất; trục thứ hai giữ độ dài |
| **Điểm cuối trục thứ hai** | 2 (hai đầu đối diện của trục thứ hai) | Kéo để đổi bán trục thứ hai; trục thứ nhất không đổi |

Hai trục độc lập — bạn có thể đổi hình dạng elip mà không cần chạy lại lệnh. Cung elip (từ [Trim](../trim/) hoặc DXF nhập vào) còn có một điểm kéo ở mỗi đầu, di chuyển đầu đó dọc theo elip.

## Tham khảo phím tắt

| Phím | Hành động |
|------|-----------|
| `0`–`9`, `.`, `-` | Bắt đầu nhập tọa độ X (giai đoạn tâm/trục đầu tiên) |
| `,` | Khóa X và chuyển sang nhập Y |
| `Backspace` | Xóa ký tự cuối |
| `Enter` | Xác nhận tọa độ hoặc độ dài |
| `Escape` | Hủy và đặt lại |

## Chọn hình elip

| Phương pháp | Hành vi |
|-------------|---------|
| **Nhấp** | Chọn nếu nhấp gần đường viền hình elip |
| **Kéo sang phải** (nghiêm ngặt) | Hộp giới hạn theo trục tọa độ của hình elip phải nằm trọn trong hộp chọn |
| **Kéo sang trái** (cắt ngang) | Bất kỳ phần nào của đường viền cắt qua ranh giới hộp chọn đều chọn hình elip |

## Các lệnh chỉnh sửa được hỗ trợ

| Lệnh | Tác dụng với hình elip |
|------|----------------------|
| [Move](../move/) | Dịch chuyển tâm; cả hai trục không đổi |
| [Copy](../copy/) | Tạo hình elip giống hệt tại tâm mới |
| [Rotate](../rotate/) | Xoay vị trí tâm và vector trục lớn theo cùng góc |
| [Mirror](../mirror/) | Phản chiếu tâm và tính lại hướng trục lớn |
| [Scale](../scale/) | Chia tỉ lệ vị trí tâm và nhân cả hai bán trục |
| [Offset](../offset/) | Tạo hình elip đồng tâm lệch ra ngoài hoặc vào trong |
| [Trim](../trim/) | Cắt bỏ một phần giữa các giao điểm, để lại cung elip |
| [Extend](../extend/) | Kéo dài một đầu của cung elip đến ranh giới |
| [Delete](../delete/) | Xóa hình elip |

## Thuộc tính

**Chung**

| Thuộc tính | Mặc định | Ý nghĩa |
|------------|----------|---------|
| Màu | 256 (ByLayer) | Chỉ số màu ACI |
| Lớp | `0` | Gán lớp |
| Kiểu nét | ByLayer | Kiểu đường nét có tên |
| Tỷ lệ kiểu nét | 1 | Hệ số tỉ lệ của kiểu đường nét |
| Lineweight | ByLayer | Độ rộng nét trên màn hình và khi in |

**Hình học**

| Thuộc tính | Ý nghĩa |
|------------|---------|
| Tâm X / Tâm Y | Tâm của hình elip |
| Trục lớn X / Trục lớn Y | Vector từ tâm đến điểm cuối trục thứ nhất (mã hóa cả hướng và độ dài) |
| Tỷ lệ trục | Bán trục thứ hai chia cho bán trục thứ nhất; lớn hơn 1 khi trục thứ hai dài hơn |
| Góc bắt đầu / Góc kết thúc | Góc tham số tính bằng độ; là 0°/360° với hình elip đầy đủ |

## Ellipse vs Circle — khi nào dùng cái nào

| | Ellipse | Circle |
|---|---------|--------|
| Trục | Hai bán trục độc lập theo góc bất kỳ | Một bán kính, đối xứng |
| Xoay | Có thể đặt theo góc bất kỳ | Không xoay |
| Giá trị gõ vào | Độ dài từng trục | Bán kính hoặc đường kính |
| Thay đổi kích thước bằng điểm kéo | Trục lớn và trục nhỏ độc lập | Cả bốn điểm hướng chính như nhau |
| Tốt nhất cho | Hình nhìn xiên, đặc điểm hình bầu dục, lỗ phối cảnh | Đặc điểm tròn đối xứng |

## DXF — thực thể ELLIPSE

Hình elip được lưu dưới dạng thực thể `ELLIPSE` trong tệp DXF. Định dạng lưu trữ điểm tâm, vector trục lớn đầy đủ (hướng + độ dài), và tỉ lệ trục. Nếu trục thứ hai dài hơn, nó được ghi làm trục lớn theo yêu cầu của DXF. Xoay, hình dạng và tất cả thuộc tính kiểu dáng được lưu trữ đầy đủ.
