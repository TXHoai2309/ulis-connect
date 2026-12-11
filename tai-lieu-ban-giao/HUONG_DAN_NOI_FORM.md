# Nối 2 form trên web vào Google Sheet của nhóm

Làm **một lần duy nhất**, khoảng **5 phút**, trên máy tính, bằng Gmail chung của nhóm (`ulisconnectpodcast@gmail.com`).
Xong bước này, mọi tâm sự và đơn đăng ký gửi từ web sẽ tự hiện trong Google Sheet của nhóm.

> Bạn **không cần** gửi mật khẩu cho ai. Chỉ cần gửi lại **đường link** ở bước 4.

---

## Bước 1 — Tạo Google Sheet

1. Đăng nhập Gmail `ulisconnectpodcast@gmail.com`.
2. Vào **https://sheets.new** → một trang tính trống hiện ra.
3. Đặt tên trang tính (góc trên bên trái), ví dụ: **ULIS Connect – Hòm thư & Đăng ký**.

## Bước 2 — Dán đoạn mã

1. Trên thanh menu của Sheet, chọn **Tiện ích mở rộng → Apps Script** (*Extensions → Apps Script*).
2. Một tab mới mở ra, có sẵn vài dòng `function myFunction() {...}`. **Xoá hết** các dòng đó.
3. Mở file `apps-script/Code.gs` (bên làm web gửi kèm), **sao chép toàn bộ** và **dán** vào.
4. Bấm biểu tượng **💾 Lưu** (hoặc Ctrl + S). Đợi dòng *"Nội dung thay đổi chưa lưu"* trên cùng biến mất rồi mới sang bước 3 — chưa lưu mà triển khai thì Google chạy bản trống.

## Bước 3 — Triển khai (Deploy)

1. Bấm nút xanh **Triển khai → Tùy chọn triển khai mới** (*Deploy → New deployment*).
2. Ở ô **Chọn loại** (bánh răng ⚙), chọn **Ứng dụng web** (*Web app*).
3. Điền:
   - **Mô tả:** `Form ULIS Connect`
   - **Thực thi với tư cách:** **Tôi** (*Me* — chính Gmail của nhóm)
   - **Người có quyền truy cập:** **Bất kỳ ai** (*Anyone*). Mặc định đang là *"Chỉ mình tôi"* — phải đổi, và **không** chọn *"Bất kỳ ai có tài khoản Google"*.
4. Bấm **Triển khai** (*Deploy*).
5. Google hỏi cấp quyền → **Cho phép truy cập** → chọn Gmail của nhóm.
   - Nếu hiện cảnh báo *"Google chưa xác minh ứng dụng này"*: bấm **Nâng cao** (*Advanced*) → **Truy cập ULIS Connect (không an toàn)**. Đây là đoạn mã của chính nhóm nên an toàn; cảnh báo này luôn hiện với mã tự viết.
   - Bấm **Cho phép** (*Allow*).

## Bước 4 — Gửi lại link

1. Sau khi triển khai, Google hiện **URL ứng dụng web** dạng
   `https://script.google.com/macros/s/AKfy....../exec`
2. Bấm **Sao chép** và **gửi link này qua Zalo** cho bên làm web.
3. (Tuỳ chọn) Dán link đó vào trình duyệt: thấy dòng *"ULIS Connect form endpoint đang hoạt động."* là đã đúng.

> ⚠️ Phải mở Apps Script **từ trong Google Sheet** (Tiện ích mở rộng → Apps Script) như bước 2. Nếu tạo dự án thẳng ở trang script.google.com thì đoạn mã không biết ghi vào Sheet nào và sẽ báo lỗi.

Bên làm web dán link vào web là xong. Lần đầu có người gửi form, Sheet sẽ tự tạo 2 tab **"Tâm sự"** và **"Đăng ký"** ở thanh dưới cùng. Tab *"Trang tính1"* có sẵn sẽ luôn trống — bình thường, có thể xoá.

---

## Dùng hằng ngày

- Mở Google Sheet để đọc thư. Cột cuối có ô ✅ **"Đã đọc" / "Đã liên hệ"** để nhóm đánh dấu.
- Muốn cả nhóm cùng đọc: bấm **Chia sẻ** trên Sheet, thêm Gmail của từng bạn (quyền *Người xem* hoặc *Người chỉnh sửa*).
- **Đừng đổi tên 2 tab "Tâm sự" và "Đăng ký"**, và đừng xoá dòng tiêu đề đầu tiên.
- Cột **"Cho kể trên podcast"**: chỉ kể lại câu chuyện của người ghi **Có**, và luôn ẩn thông tin cá nhân. Email chỉ dùng để trả lời lá thư.
- Nội dung tâm sự là **thông tin nhạy cảm**: chỉ chia sẻ Sheet cho người trong nhóm.

## Nếu sửa đoạn mã sau này

Mỗi lần sửa `Code.gs` phải **Triển khai → Quản lý triển khai → ✏ Chỉnh sửa → Phiên bản: Phiên bản mới → Triển khai** thì thay đổi mới có hiệu lực (link giữ nguyên).
