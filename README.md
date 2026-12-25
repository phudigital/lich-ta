# Lịch Ta

Mã nguồn tra lịch âm, mã nhúng và kho ảnh của [xemngay.io.vn](https://xemngay.io.vn/).

| Thư mục | Có gì |
|---|---|
| `lich/` | Bộ tính lịch Việt: đổi ngày âm dương, can chi, tiết khí, giờ hoàng đạo, chấm ngày theo việc |
| `docs/` | Phần chạy thật trên GitHub Pages: mã nhúng, ảnh, JS và CSS của blog |
| `blog/` | Nguồn giao diện blog: theme Blogger, CSS, JS giao diện |
| `php/` | Bản PHP đang chạy ở xemngay.io.vn, sẽ nghỉ khi chuyển sang Blogger |
| `tai-lieu/` | Ghi chú thuật toán và sách tham khảo |

GitHub Pages lấy thư mục `docs/` của nhánh `main`, nên `docs/abc.png` có địa chỉ `https://phudigital.github.io/lich-ta/abc.png`.

## Nhúng lịch vào website

```html
<script src="https://phudigital.github.io/lich-ta/embed.js"></script>
```

[Xem thử](https://phudigital.github.io/lich-ta/). Các thuộc tính tuỳ chọn trên thẻ `script`:

- `data-day`, `data-month`, `data-year`: ngày mở sẵn
- `data-target`: id của khung chứa lịch
- `data-width`, `data-max-width`, `data-height`, `data-radius`: kích thước và bo góc
- `data-title`, `data-auto-height`

## Tra ngày bằng JavaScript

`docs/lich.js` là bản đã ghép dữ liệu, một file, không cần thư viện.

```html
<script src="https://phudigital.github.io/lich-ta/lich.js"></script>
<script>
XN.sangAm(6, 2, 2027);    // { d: 1, m: 1, y: 2027, nhuan: 0 }
XN.sangDuong(1, 1, 2027); // { d: 6, m: 2, y: 2027 }
const n = XN.ngay(6, 2, 2027); // can chi, tiết khí, trực, sao, giờ hoàng đạo…
XN.cham(n, 'khai-truong');     // điểm và lý do cho từng việc, danh sách ở XN.VIEC
</script>
```

Nguồn: `lich/lich.js` và `lich/du-lieu.json`. Kiểm thử: `node --test lich/lich.test.mjs`.

## Ảnh

| Loại | Để ở | Địa chỉ |
|---|---|---|
| Ảnh bài viết | `docs/anh/bai-viet/` | `https://phudigital.github.io/lich-ta/anh/bai-viet/<tên file>` |
| Logo | `docs/anh/logo/` | `https://phudigital.github.io/lich-ta/anh/logo/<tên file>` |
| Ảnh, JS, CSS của theme | `docs/web/<phiên bản>/` | `https://phudigital.github.io/lich-ta/web/v1/<tên file>` |

- Tên file chữ thường, không dấu, nối bằng gạch ngang, bắt đầu bằng tên bài: `van-khan-giao-thua-mam-cung.webp`.
- Thêm ảnh ngay trên GitHub: mở `docs/anh/bai-viet/`, chọn Add file, Upload files. Khoảng một phút sau là có địa chỉ.
- Ảnh đã đưa vào bài thì đừng đổi tên hay xoá. Muốn thay thì đặt tên mới.
- Không sửa `docs/web/v1/` khi blog đang dùng. Giao diện mới thì thêm `docs/web/v2/`.
- Repo này công khai: đừng đưa mật khẩu, khoá API hay bản sao lưu vào đây.
