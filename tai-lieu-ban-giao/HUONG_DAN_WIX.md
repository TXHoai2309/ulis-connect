# Đưa web lên Wix Studio (nhúng khung)

Site Wix của nhóm: workspace **"ULIS Connect podcast"**, site **"My Site 3"** (đổi tên thành **ULIS Connect**).
Web thật nằm trên GitHub Pages; trang Wix chỉ chứa **một khung nhúng** hiển thị web đó.

> Vì sao không dựng thẳng trong Wix: phong cách khách muốn giữ được làm bằng code; dựng lại bằng kéo thả vừa lâu vừa khó giống. Gói Wix miễn phí cũng không cho chèn mã vào trang.
> Lỗi của bản cũ cần tránh: khung cao cố định 768px → cuộn 2 lớp; **không đặt khung cho bản điện thoại** → mở bằng điện thoại thấy trắng trơn.

---

## 1. Chuẩn bị
- Link web GitHub Pages đã chạy (ví dụ `https://<tài-khoản>.github.io/ulis-connect/`).
- Đăng nhập Wix bằng tài khoản đã được mời làm Admin.

## 2. Dọn trang Home
1. Mở site → **Edit Site** (trình chỉnh sửa Wix Studio).
2. Xoá hết các phần mẫu trên trang Home (chọn từng section → Delete), chỉ giữ **1 section trống**.
3. Ẩn header và footer mặc định của Wix (chọn header → ẩn / xoá nội dung; tương tự với footer) để không chèn thêm thanh nào phía trên web.

## 3. Thêm khung nhúng
1. **Add Elements (+) → Embed Code → Embed a Site** (nhúng một trang web theo địa chỉ).
2. Bấm **Enter Website Address / Change Website** → dán link GitHub Pages → **Apply**.
3. Đặt kích thước:
   - Chiều rộng: **100%** (stretch hết chiều ngang, bỏ lề).
   - Chiều cao: **100vh** (đơn vị *vh* = cao bằng màn hình). Section chứa khung cũng đặt **100vh**, lề = 0.
   - Như vậy trang Wix không cuộn, chỉ web bên trong cuộn → **một lớp cuộn duy nhất**.

## 4. Kiểm tra bản điện thoại (quan trọng)
1. Chuyển sang breakpoint **Mobile** (biểu tượng điện thoại trên thanh trên cùng).
2. Đảm bảo khung nhúng **đang hiện** (không bị *Hide on this breakpoint*) và cũng đặt **100% × 100vh**.
3. Làm tương tự với breakpoint **Tablet**.

## 5. Đăng
1. **Publish**. Lần đầu Wix hỏi tên miền miễn phí → đặt phần cuối là `ulisconnect` (dạng `<tên-tài-khoản>.wixstudio.com/ulisconnect`).
2. **Không** bấm *Kết nối miền tùy chỉnh* / *Nâng cấp* (trả phí).
3. Tuỳ chọn, miễn phí: Dashboard → **Được tìm thấy trên Google** → điền tên site *ULIS Connect | U-Podcast* và mô tả ngắn.

## 6. Kiểm tra sau khi đăng
- Mở link Wix trên **máy tính**: thấy đủ web, cuộn mượt, không có thanh cuộn thứ hai.
- Mở link Wix trên **điện thoại thật** (iPhone + Android nếu có): không trắng trang, bấm được menu, nghe được podcast, gửi được form.
- Thanh "Được xây dựng trên Wix Studio" ở trên cùng là của gói miễn phí, không bỏ được.

## Khi đổi link GitHub Pages (ví dụ chuyển repo sang tài khoản khác)
Mở lại Wix → chọn khung nhúng → **Change Website** → dán link mới → **Publish**.
Đồng thời sửa `siteUrl` trong `src/config.js`, chạy `npm run qr` và `node scripts/make-og-image.mjs` để mã QR và ảnh chia sẻ trỏ đúng link mới.
