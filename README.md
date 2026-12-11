# ULIS Connect | U-Podcast

Landing page của dự án **ULIS Connect** — không gian podcast lắng nghe, chia sẻ và kết nối tâm lý cho sinh viên Trường Đại học Ngoại ngữ – ĐHQGHN (Nhóm 14, lớp Công nghệ thông tin và truyền thông).

- Đặc tả: [`SPEC.md`](SPEC.md)
- Sửa nội dung (không cần biết code): [`tai-lieu-ban-giao/HUONG_DAN_SUA_WEB.md`](tai-lieu-ban-giao/HUONG_DAN_SUA_WEB.md)
- Nối form vào Google Sheet: [`tai-lieu-ban-giao/HUONG_DAN_NOI_FORM.md`](tai-lieu-ban-giao/HUONG_DAN_NOI_FORM.md)
- Nhúng vào Wix Studio: [`tai-lieu-ban-giao/HUONG_DAN_WIX.md`](tai-lieu-ban-giao/HUONG_DAN_WIX.md)

## Chạy trên máy

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # xuất ra dist/
```

## Cấu trúc

| Đường dẫn | Nội dung |
|---|---|
| `src/config.js` | Cấu hình: link web, link form (Apps Script), mã thống kê, mạng xã hội |
| `src/data/projectData.js` | Toàn bộ chữ trên web |
| `src/components/` | Các phần của trang |
| `src/lib/player.jsx` | Trình phát audio dùng chung |
| `src/lib/ambient.js` | Nhạc nền tạo bằng Web Audio (không dùng file nhạc) |
| `src/lib/forms.js` | Gửi form → Google Apps Script |
| `public/assets/` | Ảnh (đã nén .webp) |
| `public/audio/` | File audio podcast (`so-01.mp3` …) |
| `apps-script/Code.gs` | Mã Google Apps Script nhận dữ liệu form |
| `scripts/` | `npm run images` (nén/cắt ảnh), `npm run qr` (mã QR), `make-og-image.mjs` (ảnh chia sẻ link) |

## Đăng web

Push lên nhánh `main` → GitHub Actions (`.github/workflows/deploy.yml`) tự build và đăng lên GitHub Pages.
Lần đầu: repo → **Settings → Pages → Source: GitHub Actions**.

## Nguyên tắc

- Màu & chữ chỉ dùng token trong `tailwind.config.js` (SPEC §5).
- Không đưa lên repo: MSSV, số điện thoại thành viên, chữ ký, link Google Sheet, tài liệu gốc của khách (`tai-lieu-khach/` đã nằm trong `.gitignore`).
