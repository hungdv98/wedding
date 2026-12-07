# Thiệp cưới online (trang tĩnh, chạy trên GitHub Pages)

Trang một cột, chủ đề tranh hoa màu nước trên nền trắng, điểm màu hồng đất và đỏ rượu. Có hai bản: mời khách nhà trai và mời khách nhà gái. Không cần build, không có thư viện ngoài.

## Cấu trúc

```
nha-trai.html   bản mời khách nhà trai  (body data-side="groom")
nha-gai.html    bản mời khách nhà gái   (body data-side="bride")
index.html      chỉ chuyển hướng sang nha-trai.html
config.js       toàn bộ nội dung, dùng chung cho cả hai bản
app.js          khung trang + mã xử lý, dùng chung
style.css       giao diện, dùng chung
images/         share-nha-trai.jpg, share-nha-gai.jpg (ảnh xem trước khi chia sẻ) và ảnh cưới tự thêm
```

Hai file html chỉ khác nhau ở `data-side` và các thẻ `<meta>` chia sẻ. Mọi thứ còn lại sửa một lần là cả hai bản cùng đổi.

## Hai bản khác nhau ở đâu

| | nha-trai.html | nha-gai.html |
|---|---|---|
| Buổi lễ, ngày giờ, địa điểm | `sides.groom` | `sides.bride` |
| Tên đứng trước | chú rể | cô dâu |
| Gia đình đứng bên trái | nhà trai | nhà gái |
| Câu báo tin | "Gia đình nhà trai trân trọng báo tin lễ thành hôn..." | "Gia đình nhà gái trân trọng báo tin lễ vu quy..." |

Tên buổi lễ trong câu báo tin lấy từ `event.title` của từng bên. Nếu hai nhà tổ chức chung một buổi, điền cùng ngày giờ và địa điểm cho cả hai mục.

## Sửa nội dung

Mở `config.js`:

- `sides.<bên>.event.datetime`: giờ Việt Nam, dạng `2026-12-27T16:30:00+07:00`. Thứ trong tuần, lịch tháng và ngày âm lịch được tính từ giá trị này. Muốn tự ghi ngày âm thì điền `lunarText`.
- `sides.<bên>.event.hours`: thời lượng dự kiến, dùng cho nút "Lưu vào lịch".
- `sides.<bên>.venue.mapQuery`: chuỗi tìm trên Google Maps. Dùng tên địa điểm thật hoặc toạ độ `"vĩ độ,kinh độ"` để ghim chính xác.
- `gallery`: danh sách đường dẫn ảnh, ví dụ `["images/1.jpg", "images/2.jpg"]`. Nên nén ảnh xuống dưới 300 KB mỗi tấm. Để `[]` thì mục Ảnh cưới tự ẩn.
- `music`: tên file nhạc đặt cạnh các file html, ví dụ `"music.mp3"`. Để `""` thì không có nút nhạc.
- `photos`: ảnh tuỳ chọn. `cover` phủ kín bìa (ảnh dọc, hai người ở nửa trên); `main` là ảnh lớn dưới dòng "Save the Date"; `groom`, `bride` là chân dung cạnh phần hai họ; `trio` là ba ảnh trong phần Thư mời (cần đủ cả ba). Để `""` thì thiệp dùng tranh màu nước thay thế.
- Ảnh đang dùng (trong `images/web/`): `DSC01184.jpg` (bìa), `1.jpg` (ảnh chính), `2.jpg` (chú rể), `DSC09463.jpg` (cô dâu), `4.jpg`–`6.jpg` (ba ảnh trong Thư mời), và sáu ảnh album liệt kê trong `gallery`. Đây là bản nén từ ảnh gốc: bìa rộng 1280 px, ảnh chính và album 1080 px, còn lại 720 px, JPEG chất lượng 82, đã bỏ EXIF. Ảnh gốc trong `images/` bị `.gitignore` loại khỏi repo.
- `quote`: câu trích viết tay dưới ngày cưới; `monogram`: chữ lồng trong ô vòm khi chưa có ảnh chính (để trống thì lấy chữ cái đầu của hai tên).
- `sides.<bên>.schedule` (tuỳ chọn): lịch trình trong ngày, ví dụ `[{ time: "11h00", label: "Đón khách" }, { time: "11h30", label: "Khai tiệc" }]`.
- Mời đích danh: thêm `?to=` vào link, ví dụ `.../nha-gai.html?to=Chú+Thím+Ba`.

Ảnh xem trước khi dán link vào Zalo/Messenger lấy từ các thẻ `<meta>` đầu mỗi file html (các ứng dụng này không chạy JavaScript), nên phải sửa tay cho khớp `config.js`. `og:image` phải là URL đầy đủ, ảnh 1200×630. Hai ảnh `images/share-*.jpg` có sẵn tên và ngày in cứng trong ảnh: đổi tên hoặc ngày thì phải làm lại ảnh.

## Xem thử trên máy

Mở thẳng `nha-trai.html` hoặc `nha-gai.html` bằng trình duyệt, hoặc:

```
python -m http.server 8000
```

rồi vào `http://localhost:8000/nha-trai.html`.

## Đưa lên GitHub Pages

1. Tạo repository mới trên GitHub (public).
2. Đưa toàn bộ file trong thư mục này lên nhánh `main`, đặt ở thư mục gốc.
3. Vào Settings → Pages → Source: "Deploy from a branch" → chọn `main`, thư mục `/ (root)` → Save.
4. Chờ khoảng một phút. Link gửi khách:
   - `https://<user>.github.io/<repo>/nha-trai.html`
   - `https://<user>.github.io/<repo>/nha-gai.html`

```
git init && git add . && git commit -m "Thiep cuoi"
git branch -M main
git remote add origin https://github.com/<user>/<repo>.git
git push -u origin main
```

## Giới hạn và rủi ro

- Hai bản nằm chung một site: khách nhà trai đổi tên file trên thanh địa chỉ là xem được bản nhà gái và ngược lại. Nếu cần tách hẳn, dùng hai repository.
- Repository public nghĩa là `config.js` (tên bố mẹ, địa chỉ tư gia) và ảnh ai cũng đọc được. Tham số `?to=` hiển thị bất kỳ tên nào người ta gõ vào link.
- Bản đồ lấy từ Google Maps, phông chữ từ Google Fonts. Dịch vụ nào ngừng thì phần đó không hiện, các phần còn lại vẫn chạy.
- "Lưu vào lịch" tải một file `.ics`. Trình duyệt nhúng trong Zalo/Messenger có thể chặn tải file; khi đó dùng nút "Google Calendar" hoặc mở thiệp bằng trình duyệt của máy.
- Trình duyệt chặn tự phát nhạc; nhạc chỉ bật sau khi khách bấm "Mở thiệp", và tự dừng khi khách rời tab.
- Ngày âm lịch tính theo thuật toán Hồ Ngọc Đức (múi giờ +7). Hãy đối chiếu với lịch giấy trước khi gửi thiệp.
- Dùng nhạc và ảnh mà bạn có quyền sử dụng.
