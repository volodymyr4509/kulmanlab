---
title: Lệnh Polyline — Vẽ Đường Dẫn Nhiều Đoạn Thành Một Thực Thể
description: Lệnh Polyline vẽ bất kỳ số lượng đoạn thẳng hoặc đoạn cung nối nhau được lưu dưới dạng một thực thể LWPOLYLINE. Bật chế độ Arc bằng phím A để vẽ đoạn cung tiếp tuyến liên tục. Điểm kéo đỉnh và điểm giữa đoạn cho phép định hình lại bất kỳ phần nào của đường dẫn sau khi tạo.
group: shapes
order: 2
---

# Polyline

Lệnh `ĐaTuyến` vẽ một đường dẫn liên kết gồm bất kỳ số lượng đoạn thẳng hoặc đoạn cung nào, tất cả được lưu dưới dạng một thực thể `LWPOLYLINE` duy nhất. Vì toàn bộ đường dẫn là một đối tượng, chọn nó sẽ chọn mọi đoạn cùng lúc — di chuyển, xoay hoặc chia tỉ lệ toàn bộ hình dạng trong một thao tác. Đây là điểm khác biệt chính so với [Line](../line/) nối tiếp, nơi mỗi đoạn là thực thể độc lập.

Đường đa đoạn cũng có thể **khép kín**: lệnh [Rectangle](../rectangle/) dùng cùng thực thể `LWPOLYLINE` với cờ đóng được bật.

## Vẽ đường đa đoạn

1. Gõ `ĐaTuyến` trong terminal hoặc nhấp nút **Polyline** trên thanh công cụ.
2. **Nhấp điểm đầu tiên**, hoặc gõ `X,Y` rồi nhấn **Enter**.
3. **Nhấp từng điểm tiếp theo** — mỗi lần nhấp thêm một đoạn. Có thể nhập tọa độ ở mỗi bước.
4. Nhấn **Enter** hoặc **Space** để kết thúc (yêu cầu ít nhất 2 điểm đã đặt).

```
  ●──────●
  1      2
          \
           \  đoạn 3 (đang vẽ — con trỏ ở đây)
            ●  ← nhấp để thêm, Enter/Space để kết thúc
```

Nhấn **Escape** bất kỳ lúc nào để loại bỏ tất cả điểm đã đặt và thoát lệnh.

## Đóng và Hoàn tác

- **Hoàn tác** (`H`), từ đoạn đầu tiên trở đi, bỏ đoạn cuối và tiếp tục từ đỉnh trước đó.
- **Đóng** (`D`), từ đoạn thứ hai trở đi, vẽ thêm một đoạn về đỉnh đầu tiên và kết thúc thành đa tuyến khép kín. Ở chế độ Cung, đoạn đóng là một cung tiếp tuyến với đoạn cuối.

Chữ cái theo ngôn ngữ giao diện.

## Vẽ một đoạn cung

Nhấn **C** bất kỳ lúc nào sau đỉnh đầu tiên để bật/tắt chế độ Cung — cùng kiểu tùy chọn nội tuyến mà tùy chọn Sao chép của [Rotate](../rotate/) sử dụng. Lời nhắc hiển thị trạng thái hiện tại là `[Cung=bật]` / `[Cung=tắt]`; nhấn **C** lần nữa sẽ chuyển nó trở lại, để đoạn thẳng và đoạn cung có thể tự do trộn lẫn trong một đường đa đoạn.

Khi chế độ Arc bật, mỗi đoạn mới là một cung tiếp tuyến liên tục — nó bắt đầu tiếp tuyến với đoạn ngay trước đó (hướng của đoạn thẳng trước, hoặc tiếp tuyến cuối của cung trước); đoạn đầu tiên mặc định hướng về phía đông, vì không có gì để tiếp tuyến với nó.

```
  ●──────●
  1      2  ← nhấn C: [Cung=bật]
          ╲
           ╲   đoạn cung (đang vẽ)
            ●  ← nhấp để thêm
```

Chuyển về `[Cung=tắt]` sẽ vẽ tiếp đoạn thẳng từ đỉnh cuối, và bạn có thể bật lại cho cung khác — không giới hạn số lần chuyển trong một đa tuyến.

## Nhập tọa độ

Thay vì nhấp, gõ vị trí chính xác cho bất kỳ đỉnh nào: gõ X, nhấn `,`, gõ Y, nhấn **Enter**.

## Khóa góc và độ dài đoạn chính xác

Logic khóa góc giống lệnh [Line](../line/#khóa-góc-và-nhập-độ-dài-chính-xác) được áp dụng giữa hai điểm liên tiếp bất kỳ. Khi khóa theo trục:

| Phím | Hành động |
|------|-----------|
| `0`–`9`, `.` | Thêm chữ số vào độ dài đoạn |
| `-` | Độ dài âm — đảo ngược hướng dọc theo trục (chỉ là ký tự đầu tiên) |
| `Backspace` | Xóa ký tự cuối |
| `Enter` | Đặt điểm tiếp theo tại khoảng cách đã gõ |

Độ dài đang gõ hiện trên lời nhắc theo thời gian thực. Nhấp khi đang khóa sẽ chiếu lên trục để đỉnh mới nằm đúng trên trục.

## Chỉnh sửa điểm kéo — đỉnh và điểm giữa đoạn

Một đường đa đoạn được chọn có hai loại điểm kéo:

| Điểm kéo | Vị trí | Tác dụng |
|----------|--------|---------|
| **Đỉnh** | Tại mỗi điểm đã đặt | Kéo để định vị lại đỉnh đó; tất cả đoạn nối tiếp kéo dài theo |
| **Điểm giữa đoạn** | Trung tâm của mỗi đoạn | Trên đoạn thẳng, kéo để dịch chuyển **cả hai** điểm cuối cùng nhau, giữ độ dài và góc; trên đoạn cung, nó uốn cung |

Điểm kéo giữa đoạn cho phép bạn trượt một đoạn thẳng riêng lẻ sang bên mà không thay đổi độ dài của nó. Trên [Line](../line/), điểm kéo giữa kích hoạt lệnh Move cho cả thực thể.

Kéo một đỉnh đầu mút của **đoạn cung** sẽ đổi hình cung, giữ nguyên bulge (góc ôm) và khớp lại qua vị trí mới. Kéo điểm giữa của nó sẽ uốn cung: hai đỉnh đầu mút giữ nguyên và cung đi qua điểm được kéo.

Không có điểm kéo "di chuyển cả đa tuyến". Để dời cả đường, dùng lệnh [Move](../move/).

## Chọn đa tuyến

| Phương pháp | Hành vi |
|-------------|---------|
| **Nhấp** | Chọn đa tuyến nếu nhấp trong khoảng bắt của bất kỳ đoạn nào |
| **Kéo sang phải** (nghiêm ngặt) | Toàn bộ đường đi, kể cả cung, phải nằm trong khung |
| **Kéo sang trái** (giao cắt) | Bất kỳ đoạn nào cắt đường viền khung sẽ chọn cả đa tuyến |

## Các lệnh chỉnh sửa được hỗ trợ

Đường đa đoạn hỗ trợ mọi phép biến đổi chung, cùng với offset, trim, extend, fillet và chamfer (với chamfer, chỉ đoạn thẳng mới được tính):

| Lệnh | Tác dụng với đường đa đoạn |
|------|---------------------------|
| [Move](../move/) | Dịch chuyển mọi đỉnh cùng một lượng |
| [Copy](../copy/) | Tạo đa tuyến giống hệt tại vị trí mới |
| [Rotate](../rotate/) | Xoay mọi đỉnh quanh điểm cơ sở |
| [Mirror](../mirror/) | Phản chiếu mọi đỉnh qua trục |
| [Scale](../scale/) | Chia tỉ lệ đều mọi đỉnh từ điểm cơ sở |
| [Offset](../offset/) | Tạo đa tuyến song song — đoạn cung nhận bán kính mới, như [Arc](../arc/) độc lập |
| [Trim](../trim/) | Bỏ phần đa tuyến giữa hai giao điểm, cả đoạn thẳng lẫn cung |
| [Extend](../extend/) | Kéo dài đoạn đầu hoặc cuối tới biên tiếp theo — đoạn cung ở đầu mút lớn dần theo đường tròn của nó |
| [Fillet](../fillet/) | Bo tròn góc giữa hai đoạn **liền kề**, thẳng hoặc cung, bằng một cung tiếp tuyến được chèn vào polyline như một đoạn bulge mới |
| [Chamfer](../chamfer/) | Vát góc giữa hai đoạn thẳng liền kề |
| [Explode](../explode/) | Tách polyline thành các thực thể đường thẳng và cung độc lập, mỗi đoạn một thực thể |
| [Delete](../delete/) | Xóa polyline khỏi bản vẽ |

Fillet một đoạn polyline với thứ gì đó khác ngoài đoạn liền kề của chính nó sẽ không còn là một chỉnh sửa đơn giản tại chỗ nữa — xem [Fillet](../fillet/) để biết kết quả (hợp nhất thành một polyline mới, được nối bằng cung fillet).

## Tham khảo phím tắt

| Phím | Hành động |
|------|-----------|
| `0`–`9`, `.`, `-` | Bắt đầu nhập tọa độ X, hoặc độ dài đoạn khi góc bị khóa |
| `C` | Bật/tắt chế độ Cung cho đoạn tiếp theo (sau đỉnh đầu tiên, không có nhập liệu đang chờ) |
| `H` | Hoàn tác đoạn cuối (từ đoạn đầu tiên, khi không đang nhập) |
| `D` | Đóng đa tuyến và kết thúc (từ đoạn thứ hai, khi không đang nhập) |
| `,` | Khóa X và chuyển sang nhập Y |
| `Backspace` | Xóa ký tự cuối |
| `Enter` | Xác nhận tọa độ hoặc độ dài, hoặc kết thúc đường đa đoạn nếu không có nhập liệu và ≥ 2 điểm tồn tại |
| `Space` | Kết thúc đường đa đoạn |
| `Escape` | Loại bỏ tất cả điểm và thoát |

## Thuộc tính

Khi chọn một đa tuyến, bảng thuộc tính hiển thị:

**Chung**

| Thuộc tính | Mặc định | Ý nghĩa |
|------------|----------|---------|
| Color | 256 (ByLayer) | Chỉ số màu ACI |
| Layer | `0` | Gán lớp |
| Linetype | ByLayer | Kiểu đường nét có tên |
| Linetype Scale | 1 | Hệ số tỉ lệ trên kiểu đường nét |
| Lineweight | ByLayer | Độ rộng nét trên màn hình và khi in |

**Hình học**

| Thuộc tính | Ý nghĩa |
|------------|---------|
| Closed | Đỉnh cuối có nối về đỉnh đầu hay không |
| Vertices | Danh sách tọa độ mọi đỉnh |

## Polyline vs Line — khi nào dùng cái nào

| | Polyline | Line |
|---|------|------|
| Số lượng thực thể | Một `LWPOLYLINE` cho toàn bộ đường dẫn | Một `LINE` cho mỗi đoạn |
| Hình dạng đóng | Có (cờ đóng) | Không |
| Đoạn cung | Có, theo từng đoạn qua tùy chọn `Cung` | Không — cần một thực thể [Arc](../arc/) riêng |
| Trim / Extend | Có | Có — từng đoạn |
| Tốt nhất cho | Đường viền, vật thể bạn giữ nguyên | Đường xây dựng, hình học bạn sẽ cắt |
| Điểm kéo giữa đoạn | Dịch chuyển cả đoạn | Kích hoạt Move cho thực thể |

## DXF — thực thể LWPOLYLINE

Đường đa đoạn được lưu dưới dạng thực thể `LWPOLYLINE` trong tệp DXF. Tất cả thuộc tính — tọa độ đỉnh, cờ đóng, màu sắc, lớp, kiểu đường, tỉ lệ kiểu đường và độ dày nét — được lưu trữ đầy đủ và không bị mất.

Mỗi đỉnh còn mang giá trị **bulge** (mã nhóm DXF 42) — 0 cho đoạn thẳng, hoặc giá trị có dấu cho đoạn cong (dương quét ngược chiều kim đồng hồ). Bulge được lưu trọn vẹn, nên đa tuyến có cung nhập từ DXF của ứng dụng khác hiển thị, chọn, chỉnh điểm kéo, cắt, kéo dài và tô mặt cắt giống hệt đa tuyến vẽ ở đây.
