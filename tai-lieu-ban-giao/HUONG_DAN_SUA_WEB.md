# Hướng dẫn sửa web ULIS Connect (cho nhóm, không cần biết code)

Web nằm trên GitHub. Mỗi lần sửa xong và bấm **Commit changes**, GitHub tự đưa bản mới lên web sau **khoảng 1–2 phút**. Trang Wix tự hiện bản mới, không cần đụng vào Wix.

> Mẹo: sửa từng chút một, kiểm tra web, rồi mới sửa tiếp. Nếu lỡ sửa hỏng, xem mục **"Lỡ tay làm hỏng"** ở cuối.

---

## 1. Sửa chữ trên web

Gần như toàn bộ chữ nằm trong **một file**: `src/data/projectData.js`.

1. Vào trang repo trên GitHub → mở thư mục `src` → `data` → bấm `projectData.js`.
2. Bấm biểu tượng **✏ (Edit this file)** ở góc phải.
3. Tìm đoạn chữ cần sửa (Ctrl + F), sửa **chữ nằm giữa hai dấu nháy** `'...'`.
   - ✅ `title: 'Họ ổn, còn mình thì sao?',`
   - ❌ Đừng xoá dấu `'`, dấu `,` hay dấu `{ }`.
   - Nếu trong câu có dấu nháy đơn `'`, đổi thành dấu nháy cong `’`.
4. Bấm **Commit changes…** → **Commit changes**.

| Muốn sửa | Tìm trong `projectData.js` |
|---|---|
| Khẩu hiệu, lời giới thiệu đầu trang | `projectInfo` |
| Đoạn "Miêu tả dự án" | `projectIntro` |
| Phần "Về dự án" | `aboutContent`, `coreValues` |
| Thành viên (tên, vai trò, ngành) | `members` |
| Số liệu khảo sát | `surveyStats`, `wallStats` |
| 4 thẻ Lợi ích | `benefitsList` |
| Các số podcast | `podcastEpisodes` |
| Thẻ cảm nhận (Connection Wall) | `testimonialsData` |
| Talkshow / phòng thu | `activities` |
| Liên hệ hỗ trợ khẩn cấp | `supportContacts` |

## 2. Thêm file audio podcast

1. Đổi tên file cho gọn, **không dấu, không cách**: `so-01.mp3`, `so-02.mp3`, …, `gioi-thieu.mp3`.
   (Nên dùng **mp3**, mỗi file **dưới 25 MB**. File quá nặng: nén bằng trang https://www.freeconvert.com/mp3-compressor, chọn 96 kbps.)
2. Trên GitHub, vào thư mục `public/audio` → **Add file → Upload files** → kéo file vào → **Commit changes**.
3. Mở `src/data/projectData.js`, tìm số podcast tương ứng, sửa dòng `audio: '',` thành:
   ```js
   audio: './audio/so-01.mp3',
   ```
   Đoạn **Miêu tả dự án** nằm ở `projectIntro` → `audio: './audio/gioi-thieu.mp3',`
4. **Commit changes**. Sau 1–2 phút, nhãn "Sắp lên sóng" tự đổi thành "On Air" và bấm nghe được.

**Ngày phát sóng:** web **không hiện ngày** cho tới khi nhóm chốt lịch. Chốt rồi thì ở số podcast đó sửa `releaseDate` và đổi `dateConfirmed: false` thành `dateConfirmed: true`.

**Thẻ cảm nhận (Connection Wall):** thẻ có dòng `isSample: true` sẽ hiện nhãn **"Minh hoạ"**. Khi có cảm nhận thật (người viết đồng ý cho đăng), thay chữ trong thẻ rồi xoá dòng `isSample: true,`.

## 3. Thay ảnh

- **Ảnh thành viên:** upload ảnh vuông (khuyên dùng 480×480, dạng `.jpg` hoặc `.webp`) vào `public/assets/team/`, rồi trong `members` sửa `photo: './assets/team/ten-file.jpg'`. Để `photo: ''` thì web hiện chữ viết tắt.
- **Ảnh khác** (ảnh bìa podcast, talkshow…): upload vào `public/assets/` rồi sửa đường dẫn `coverImg` / `img` tương ứng.
- Ảnh càng nhẹ web càng nhanh: nên **dưới 300 KB**/ảnh (nén tại https://squoosh.app).

## 4. Mạng xã hội, form, thống kê — file `src/config.js`

```js
social: {
  facebook: 'https://facebook.com/ten-fanpage',   // để '' thì nút tự ẩn
  tiktok: 'https://www.tiktok.com/@ten-kenh',
  spotify: '',
},
```

- `formEndpoint`: link Google Apps Script (xem `HUONG_DAN_NOI_FORM.md`). Để trống = form chỉ chạy thử, không gửi dữ liệu.
- `goatcounterCode`: mã thống kê lượt xem/lượt nghe (xem mục 5).
- `siteUrl`: địa chỉ web trên GitHub Pages (dùng cho mã QR và ảnh xem trước khi chia sẻ link).

## 5. Xem số lượt truy cập, lượt nghe (cho báo cáo)

1. Đăng ký miễn phí tại **https://www.goatcounter.com/signup** bằng Gmail nhóm. Ô *Code* đặt ví dụ `ulisconnect`.
2. Điền mã đó vào `goatcounterCode: 'ulisconnect',` trong `src/config.js` → Commit.
3. Xem số liệu tại `https://ulisconnect.goatcounter.com`:
   - Lượt xem trang
   - `nghe-so-01` … `nghe-so-04`, `nghe-gioi-thieu`: số lần bấm nghe từng số
   - `gui-tam-su`, `dang-ky-tham-gia`: số lần gửi form
   - `chia-se-so-..`, `tam-trang-..`, `goc-hit-tho`: tương tác khác

## 6. Mã QR cho poster

File QR cỡ lớn nằm trong `tai-lieu-ban-giao/qr/`:
- `qr-web-ulis-connect.png` → mở trang web
- `qr-hom-thu-lang-nghe.png` → mở thẳng phần Hòm thư
- `qr-cac-so-podcast.png` → mở thẳng phần Podcast

## Lỡ tay làm hỏng

- Web trắng trang sau khi sửa → thường do thiếu dấu `'` hoặc `,`. Vào repo → tab **Actions**: lần build lỗi có dấu ❌ đỏ, **web vẫn giữ bản cũ**, chưa hỏng gì.
- Quay lại bản trước: mở file vừa sửa → **History** → chọn lần sửa trước → sao chép nội dung cũ → dán lại → Commit.
- Hoặc nhắn bên làm web để được hỗ trợ.
