# SPEC — ULIS Connect | U-Podcast (bản làm lại 12/2026)

> Đặc tả sản phẩm cho bản làm lại landing page ULIS Connect. Đây là nguồn yêu cầu duy nhất (các file ghi chú của người làm trước đã xoá ngày 11/12/2026).
> Không chứa thông tin hợp đồng / thanh toán (xem `GHI_CHU_DU_AN.md`, file nội bộ, không đưa lên GitHub).
> Nguồn yêu cầu: file "Ý kiến" của khách (`tai-lieu-khach/Ý kiến.docx`), bản Đề xuất ý tưởng (`tai-lieu-khach/[Nhóm 14] Đề xuất Ý tưởng .pdf`), trao đổi Zalo 10–11/12/2026.
> Cập nhật: 11/12/2026.

---

## 1. Bối cảnh & mục tiêu

ULIS Connect (U-Podcast) là dự án môn *Công nghệ thông tin và truyền thông* của Nhóm 14, Trường ĐH Ngoại ngữ – ĐHQGHN: một không gian podcast để sinh viên ULIS chia sẻ áp lực, được lắng nghe và kết nối.

Web là **sản phẩm nộp bài** và được chấm theo 8 tiêu chí (mục 3). Bản cũ có giao diện chưa hài hoà, nhiều chức năng giả và **không hiển thị được trên điện thoại** khi nhúng vào Wix.

**Mục tiêu bản làm lại**
1. Đạt đủ cả 8 tiêu chí chấm điểm, mỗi tiêu chí dễ thấy.
2. Giao diện sáng, ấm, "chữa lành" theo bộ màu khách chọn; một hệ chữ thống nhất.
3. Mọi chức năng nhìn thấy đều **chạy thật**: nghe podcast, gửi tâm sự, đăng ký tham gia.
4. Chạy tốt trên **cả điện thoại và máy tính**, kể cả khi nhúng trong Wix.

**Không làm (ngoài phạm vi)**
- Dựng lại bằng kéo thả trong trình chỉnh sửa Wix.
- Tên miền riêng trả phí, gói Wix trả phí.
- Bức tường tâm sự tự cập nhật từ Sheet (có duyệt) — chỉ làm nếu khách đặt thêm.
- Tài khoản người dùng, đăng nhập, trang quản trị.

## 2. Người dùng

| Ai | Cần gì |
|---|---|
| Sinh viên ULIS (chủ yếu dùng điện thoại) | Nghe podcast, gửi tâm sự ẩn danh, đăng ký trải nghiệm phòng thu / talkshow |
| Giảng viên chấm bài | Thấy rõ 8 tiêu chí; trang chuyên nghiệp, nội dung đáng tin |
| Nhóm 14 (không biết code) | Đọc thư và đơn đăng ký trong Google Sheet; có số liệu lượt xem/nghe cho báo cáo |

## 3. Bảng chấm điểm → nơi đáp ứng

| # | Tiêu chí | Đáp ứng ở |
|---|---|---|
| 1 | Nội dung trang khớp nội dung sản phẩm/dịch vụ | Toàn trang; nội dung lấy từ bản Đề xuất |
| 2 | Logo và khẩu hiệu phù hợp | Navbar, Trang chủ, Footer: logo ULIS Connect + "Mỗi tiếng nói, một kết nối." |
| 3 | Khu vực mô tả lợi ích | §6.3 Lợi ích (4 thẻ) |
| 4 | Hình ảnh, video liên quan | Ảnh đầu trang, ảnh tập thể, ảnh thành viên, ảnh bìa podcast, ảnh hoạt động |
| 5 | Khu vực thông tin liên lạc | §6.7 Liên hệ (điện thoại, email, địa điểm) |
| 6 | Thiết kế dễ nhìn (cấu trúc, màu, phông chữ) | §5 Hệ thiết kế |
| 7 | **Form đăng ký tham gia hoạt động** | §6.6b Form Đăng ký — phải có nút dẫn tới từ chỗ dễ thấy |
| 8 | Đánh giá phản hồi của khách hàng đã dùng | §6.5 Connection Wall |

## 4. Kiến trúc & triển khai

- **Code:** React 18 + Vite 6 + Tailwind CSS 3, một trang (SPA). Nội dung chữ tập trung ở `src/data/projectData.js`.
- **Host:** GitHub Pages (repo mới, lịch sử sạch), build bằng GitHub Actions (`.github/workflows/deploy.yml`) khi push nhánh `main`.
- **Wix:** site Wix Studio **mới** trong tài khoản của nhóm (Gmail chung `ulisconnectpodcast@gmail.com`), tên site `ulisconnect`. Trang Wix chỉ chứa một khung nhúng trỏ tới link GitHub Pages:
  - cao bằng toàn bộ trang, **không cuộn 2 lớp**;
  - **đặt cho cả bản máy tính lẫn bản điện thoại** trong Wix Studio (bản cũ thiếu bản điện thoại → trắng trơn).
- **Form:** gửi tới Google Apps Script (web app) → ghi vào Google Sheet của nhóm. Không để lộ link Sheet trong code (repo công khai).
- **Audio:** file mp3 nằm trong web (`public/audio/`), tải từ GitHub Pages → không tốn băng thông Wix (gói miễn phí ~1 GB). Mỗi file nên < 30 MB.
- **Thống kê:** GoatCounter hoặc Umami (miễn phí, không cookie), có đếm sự kiện "bấm nghe tập X", "gửi tâm sự", "đăng ký".
- **Không lưu dữ liệu cá nhân** trong code/repo: không MSSV, không SĐT thành viên (trừ hotline nhóm trưởng ở phần Liên hệ), không chữ ký.

## 5. Hệ thiết kế

### 5.1 Màu (khách chọn Seashell + Rosy Brown, 11/12/2026)

Khai báo **một lần** làm token trong `tailwind.config.js`; component chỉ dùng tên token, không gõ mã màu trực tiếp.

| Token | Mã | Dùng cho |
|---|---|---|
| `shell` | `#FFF5EE` | Nền chính (Seashell) |
| `blush` | `#F6E4DE` | Nền phụ hồng be (xen kẽ các phần) |
| `sand` | `#F5E8D0` | Nền phụ vàng be |
| `rosy` | `#BC8F8F` | Màu chủ đạo: mảng màu, viền, icon (Rosy Brown) |
| `rosy-deep` | `#8A5A5A` | Chữ nhấn, nút, link — đủ tương phản trên `shell` |
| `cocoa` | `#4A3434` | Tiêu đề và chữ chính (thay màu đen) |
| `coral` | `#D9776A` | Chỉ cho đèn ON AIR và nút phát |

- Không còn khối nền tối nào (bản cũ có ~30).
- Bóng đổ pha sắc hồng (`rgba` từ `cocoa`/`rosy`), không dùng xám thuần.
- Chữ thường trên nền phải đạt tương phản **≥ 4,5:1**; chữ lớn ≥ 3:1. `rosy` gốc (~2,6 trên `shell`) **không** dùng cho chữ nhỏ.

### 5.2 Chữ
- **11/12 (anh chốt): toàn trang chỉ dùng Be Vietnam Pro**; chữ trang trí ("Your Voice,", trích dẫn) dùng Be Vietnam Pro in nghiêng, không còn Playfair Display.
- Tiêu đề: **Be Vietnam Pro** (600–800) — khách yêu cầu.
- Nội dung: Be Vietnam Pro 400–500 (một họ chữ cho cả trang).
- Chữ trang trí (quote, "Your Voice,"): **một** kiểu nghiêng có chân (gợi từ ảnh bảng màu khách gửi). Không dùng cho đoạn văn.
- **Tối đa 2 kiểu chữ** toàn trang (bản cũ 6). Bỏ chữ máy đánh (mono) cho nhãn.
- Cỡ nhỏ nhất **12px**; nội dung chính ≥ 14px (11/12: điện thoại dùng 14px cho gọn, anh chốt).

### 5.3 Phong cách
- Ấm, sáng, thủ công: lớp nhiễu giấy rất nhẹ; góc bo mềm; giấy note, băng dính washi, khung polaroid.
- Chuyển giữa các phần bằng đường cong dạng **sóng âm**, không cắt thẳng.
- Hiện dần khi cuộn tới; **tắt mọi chuyển động** khi máy bật "giảm chuyển động" (`prefers-reduced-motion`).
- **"Ấn vào mỗi mục ra 1 TAB nhỏ để tương tác"** (file Ý kiến, phần concept): các thẻ giá trị cốt lõi, lợi ích, thành viên, tập podcast, thẻ cảm nhận đều **bấm được**, mở một cửa sổ nhỏ (trên điện thoại: tấm trượt từ dưới) có thêm thông tin; đóng bằng nút ✕, bấm ra ngoài hoặc phím Esc.
- Icon nét mảnh thống nhất (lucide-react).

### 5.4 Điện thoại
- Thiết kế cho màn 375px trước.
- Nút **"Gửi tâm sự" nổi** (tròn, biểu tượng thư) cố định góc dưới.
- Menu mở dạng tấm trượt từ dưới lên.
- Thẻ thành viên, thẻ podcast, giấy note **vuốt ngang**, có mũi tên + số thứ tự (vd 1/7). Thẻ Lợi ích và Hoạt động **xếp dọc**.
- Vùng bấm ≥ 44×44px. Không tràn ngang.
- Trang ngắn hơn rõ rệt so với bản cũ (~17 màn hình).

### 5.5 Ngôn ngữ
Tiếng Việt là chính. Chỉ giữ tiếng Anh ở các tên riêng file Ý kiến dùng: *ULIS Connect, U-Podcast, ON AIR, THE PODCAST ROOM, THE CONNECTION WALL, A LITTLE SPACE, A BIG CONNECTION., Your Voice, Our Connection.*

## 6. Các phần của trang

Menu (thứ tự bắt buộc): **Trang chủ | Về dự án | Lợi ích | Các số Podcast | Cảm nhận ULISers | Liên hệ** + nút nổi bật **"Gửi tâm sự"**.

### 6.1 Thanh điều hướng
- Dính trên cùng, nền `shell` mờ kính khi cuộn.
- Logo ULIS Connect | U-Podcast; các mục cuộn tới đúng phần; mục đang xem được đánh dấu.

### 6.2 Trang chủ (Hero) — 2 cột bất đối xứng
- **Nhạc nền** (file Ý kiến: *"sóng âm chuyển động theo nhạc nền"*, ghi "có thể" → tuỳ chọn): nút bật/tắt nhạc nền nhỏ ở Hero, **mặc định tắt** (trình duyệt chặn tự phát tiếng; tự phát cũng gây khó chịu). Nhạc lo-fi không lời, giấy phép miễn phí (Pixabay Music / YouTube Audio Library), file nhẹ, lặp lại. Khi bật: sóng âm nhảy theo nhạc; tự tắt khi người dùng bấm nghe podcast.
- **Trái:** nhãn ON AIR nhấp nháy + sóng âm chuyển động; tiêu đề *"Your Voice, Our Connection."*; khẩu hiệu *"Mỗi tiếng nói, một kết nối."*; mô tả ngắn; 2 nút **[Khám phá các số podcast]** (nút chính) và **[Gửi tâm sự]** (nút viền) — bấm thì cuộn tới đúng phần.
- **Phải:** ảnh phòng thu **sáng, ấm** (Unsplash/Pexels, giấy phép dùng miễn phí), lớp phủ `shell` mờ dần từ trái.
- **Miêu tả dự án** (*"Bỏ mục Số 1 thay bằng MIÊU TẢ DỰ ÁN (Thu âm audio)"*): thay thanh phát "Số 01" ở cuối Hero bằng thanh phát audio miêu tả dự án + đoạn văn miêu tả. ✅ **Khách xác nhận 11/12.**

### 6.3 Về dự án
- Tiêu đề **"A LITTLE SPACE, A BIG CONNECTION."** — phụ đề **"LẮNG NGHE – CHIA SẺ – KẾT NỐI"**.
- Đoạn giới thiệu (lấy nguyên văn file Ý kiến) + 1 câu quote nổi bật.
- Ảnh: **ảnh tập thể 7 thành viên** trong khung polaroid.
- Khối **"Tại sao chúng ta nên được lắng nghe?"**: 91,4% (học tập là nguồn áp lực) · 67,2% (thường xuyên cần được lắng nghe) · nguồn "Khảo sát 70 sinh viên ULIS của dự án" · nút "Xem biểu đồ" mở **4** biểu đồ khảo sát theo mục 6 bản Đề xuất: Câu 1 mức độ căng thẳng (65,7% đồng ý/hoàn toàn đồng ý — `survey_pressure.png`, khách gửi lại 11/12), nguồn áp lực, nhu cầu được lắng nghe, mức sẵn sàng nghe podcast.
- **Mọi số liệu trên web lấy từ mục 6 bản Đề xuất** (khách chốt 11/12): 65,7% thường xuyên căng thẳng · 5,7% không gặp áp lực · nguồn áp lực: học tập 91,4%, công việc/định hướng 85,7%, bản thân 58,6%, tài chính 55,7%, các mối quan hệ 41,4%, môi trường sống 27,1% · 67,2% thường xuyên/rất thường xuyên cần được lắng nghe · 47,1% sẵn sàng/rất sẵn sàng nghe podcast · 50% tuỳ chủ đề và cách thể hiện.
- 3 giá trị cốt lõi có icon: Lắng nghe – Chia sẻ – Kết nối.
- **Đội ngũ 7 thành viên:** ảnh tròn thật, họ tên, vai trò, ngành; nhóm trưởng có huy hiệu. **Không hiện MSSV.**

### 6.4 Lợi ích — "Bạn nhận được gì tại đây?" (bento 4 ô)
1. Không gian an toàn & Bảo mật (ẩn danh nếu bạn chọn) — file Ý kiến ghi "bảo mật tuyệt đối / ẩn danh 100%"; nói nhẹ lại 11/12 vì web không bảo đảm được mức tuyệt đối
2. Được lắng nghe & Thấu hiểu không phán xét
3. Góc nhìn đồng hành từ Chuyên gia & Cộng đồng (Khoa TL-GDKP, Trung tâm UPC)
4. Trải nghiệm Phòng thu Podcast thực tế (Tầng 3 – Tòa A6) → **nút "Đăng ký trải nghiệm"** mở Form Đăng ký (§6.6b)

### 6.5 Các số Podcast — "THE PODCAST ROOM"
- Phụ đề: *"Những câu chuyện gần gũi, những tâm tư chưa từng được kể."*
- **Số 01 là tập nổi bật** (khung lớn nhất, ảnh bìa trong khung đĩa than quay khi đang phát); Số 02–04 dạng thẻ.
  1. "Tân sinh viên: Những lần đầu mới mẻ hay lạc lõng?"
  2. "Họ ổn, còn mình thì sao?"
  3. "Tuy gần mà xa…?"
  4. "Gia nhập thị trường lao động sớm có phải là điều đúng đắn?"
- Bấm thẻ → cửa sổ chi tiết: ảnh bìa, tên tập, chủ đề, mô tả, thanh phát, nút chia sẻ, các mốc nội dung **bấm để nghe từ đoạn đó**.
- **Không ghi tên host / khách mời / diễn giả** (khách 11/12: chưa mời chuyên gia nên nhóm chưa muốn nêu tên). Xoá các tên bịa trong `projectData.js` (trường `host`, `guest`, và tên chuyên gia trong `fullTranscript`).
- Mốc nội dung (`[mm:ss] …`) của bản cũ là bịa → chỉ làm tính năng mốc thời gian **khi có audio thật** và đặt mốc theo audio; chưa có thì ẩn.
- **Thanh phát mini** cố định cuối màn hình khi đang nghe; nghe tiếp khi cuộn sang phần khác.
- **Trình phát thật** (`<audio>`): phát/dừng, tua, thời lượng thật, tốc độ, tắt tiếng. **Bỏ hẳn** giọng máy đọc và tiếng ù tạo bằng code của bản cũ.

- **Ngày phát sóng** chỉ hiện khi `dateConfirmed: true`; tập chưa có audio không bao giờ hiện ngày đã qua.

### 6.6 Cảm nhận ULISers — "THE CONNECTION WALL: YOU ARE NOT ALONE."
- Phụ đề: *"Bạn không phải người duy nhất đang trải qua những điều đó."* — nhãn trên: *"Sau những số ON AIR, ULISers và Chuyên gia nói gì?"*
- Kiểu **giấy note pastel ghim trên nền vải lanh sáng** (theo ảnh mẫu Dribbble trong file Ý kiến), mỗi tờ nghiêng nhẹ, rê chuột thì nhấc lên.
- 5 thẻ đúng file Ý kiến: 2 sinh viên ẩn danh K60 (5 sao + nhãn "Đã gửi tâm sự ẩn danh"), 1 sinh viên K59 có tên (5 sao, nêu tập yêu thích), 1 góc nhìn chuyên gia, 1 góc nhìn giảng viên Khoa TL-GDKP / UPC. Hai thẻ chuyên gia/giảng viên **chỉ ghi chức danh chung, không ghi họ tên**.
- **Thẻ số liệu tách riêng:** dùng **số liệu khảo sát thật** ở mục 6 bản Đề xuất (khách chốt 11/12), ví dụ: 70 sinh viên tham gia khảo sát · 67,2% cần được lắng nghe · 47,1% sẵn sàng nghe podcast. **Bỏ** số bịa của bản cũ (1.450+ lượt nghe, 86+ thư, 98,6% hài lòng).

- Thẻ chưa phải cảm nhận thật có `isSample: true` → web ghi nhãn "Minh hoạ".

### 6.6a Hòm thư lắng nghe
- **Form hiện sẵn trong phần** (anh chốt 11/12): trái là tiêu đề + hình hòm thư + khung hỗ trợ, phải là form; các nút "Gửi tâm sự" khác **mở cùng form đó trong cửa sổ bật lên**, không cuộn trang. Gửi xong: lá thư rơi vào hòm + lời cảm ơn + nút "Viết thư khác". (Gửi tâm sự)
- Tiêu đề **"HÒM THƯ LẮNG NGHE"**; phụ đề theo file Ý kiến; hình minh hoạ hòm thư một bên, nội dung một bên.
- Bấm nút → mở form riêng:

| Trường | Kiểu | Bắt buộc |
|---|---|---|
| Bạn muốn gửi điều gì? | Chọn: Tâm sự / Câu hỏi / Đề xuất | Có |
| Chủ đề | Chọn: Học tập / Tình bạn / Tình cảm / Gia đình / Tương lai / Khác | Có |
| Nội dung | Ô chữ lớn | Có |
| Danh tính | Ẩn danh / Để lại tên | Có |
| Nickname (nếu ẩn danh) / Tên (nếu để tên) | Chữ | Không |
| Email (nếu cần phản hồi) | Email | Không |
| Đồng ý cho nhóm xử lý nội dung | Ô đánh dấu riêng | Có |

- Gửi xong: hiệu ứng **lá thư bay vào hòm thư**, rồi hiện: *"Cảm ơn bạn đã tin tưởng ULIS CONNECT. Chúng mình trân trọng từng câu chuyện bạn gửi đến."*
- **Khung hỗ trợ khẩn cấp** ở cạnh form và sau khi gửi: nếu đang quá tải, liên hệ ngay Trung tâm UPC / đường dây hỗ trợ tâm lý (số liệu liên hệ: chờ khách xác nhận).
- Dữ liệu → Google Sheet (tab "Tâm sự") kèm thời gian gửi.

### 6.6b Form Đăng ký tham gia hoạt động (tiêu chí 7)
- Mở từ: nút ở Lợi ích (ô 4), phần Hoạt động/Talkshow, và Footer. Phải **tìm thấy được trong ≤ 1 lần bấm từ menu hoặc màn hình đầu**.
- Trường: Họ tên · Khoa/Ngành · Email hoặc SĐT liên hệ · Hoạt động muốn tham gia (Trải nghiệm phòng thu / Talkshow / Gửi câu chuyện lên sóng) · Ghi chú. **Không hỏi MSSV.**
- Dữ liệu → Google Sheet (tab "Đăng ký").
- Phần Hoạt động/Talkshow (bản cũ tên "Beyond the Screen", đổi tên tiếng Việt): **giữ** — nhóm có talkshow. Địa điểm (khách 11/12): **Trường Đại học Ngoại ngữ – ĐHQGHN, Số 2 Phạm Văn Đồng, Cầu Giấy, Hà Nội**. Ngày giờ chưa có → ghi "Thời gian: sẽ thông báo trên fanpage" và **bỏ ngày bịa "24/05/2026"** của bản cũ.

### 6.7 Liên hệ (Footer 3 cột)
- **Cột 1:** logo ULIS Connect | U-Podcast; đơn vị thực hiện "Nhóm 14 – Lớp Công nghệ thông tin và truyền thông (ULIS - VNU)"; đơn vị phối hợp: UPC, Khoa Tâm lý – Giáo dục khai phóng, Đoàn Thanh niên – Hội Sinh viên ULIS.
- **Cột 2:** phòng thu Tầng 3 – Tòa A6, Trường ĐH Ngoại ngữ – ĐHQGHN (Số 2 Phạm Văn Đồng, Cầu Giấy, Hà Nội); nhóm trưởng Phùng Lê Hiền Anh; Hotline/Zalo; Email.
- **Cột 3:** mạng xã hội — **chỉ hiện kênh có thật** (Facebook, Spotify chưa có → ẩn; TikTok nếu khách gửi link). Không có link giả.

## 7. Chức năng bổ sung (đã quyết làm)
- Thống kê lượt xem / lượt nghe (§4).
- Ảnh xem trước khi chia sẻ link (Open Graph: ảnh, tiêu đề, mô tả).
- Mã QR (web + Hòm thư) xuất PNG cho poster.
- Nén ảnh: tổng ảnh trang < 1,5 MB (bản cũ 3,7 MB); ảnh dưới màn đầu tải trễ (lazy).

- Khung hỗ trợ khẩn cấp (§6.6a).
- **"Hôm nay bạn thấy thế nào?"**: chọn cảm xúc (áp lực học, cô đơn, lo tương lai, chuyện bạn bè/tình cảm…) → gợi ý tập podcast hợp tâm trạng. **Nằm trong phần Podcast Room** (không còn là phần riêng).
- **Góc hít thở 1 phút**: vòng tròn phồng/xẹp hướng dẫn thở 4-7-8, mở bằng nút "Dành một phút cho chính mình" trong Podcast Room.

> Khách 11/12 (09:51): *"bạn giúp mình làm sáng tạo nhé miễn là phù hợp với page"* → **đồng ý cả 2 ý thêm** và cho phép sáng tạo thêm, miễn hợp không khí ấm áp, chữa lành của trang. Các ý trên làm **tặng**, không tính phí. Ý sáng tạo mới phải giữ đúng §5 và không làm trang dài/rối thêm trên điện thoại.

## 8. Nội dung còn thiếu / chờ khách

| Nội dung | Tình trạng | Tạm thời |
|---|---|---|
| Ảnh 3 thành viên (Trung Anh, Vân Anh, Tạ Phương Anh) + ảnh Việt Anh khác | Chờ | Ô ảnh chữ viết tắt |
| Audio 4 tập | Hẹn tối 12/12 | Trình phát hiện "Sắp phát sóng" |
| Audio Miêu tả dự án | Chờ | — |
| Host & khách mời từng tập | ✅ 11/12: **không nêu tên** | Bỏ hẳn trường host/khách mời |
| Vai trò 7 thành viên | ✅ 11/12: **giữ như bản cũ** | Dùng `role` trong `projectData.js` |
| Talkshow | ✅ 11/12: có, địa điểm Số 2 Phạm Văn Đồng (ULIS) | Ngày giờ: "sẽ thông báo" — hỏi lại khách |
| Số liệu | ✅ 11/12: dùng mục 6 bản Đề xuất | Bỏ số bịa |
| Xác nhận "Bỏ mục Số 1" | ✅ 11/12: đồng ý cách hiểu §6.2 | — |
| Liên hệ hỗ trợ khẩn cấp | Chờ | Trung tâm UPC |

## 9. Mốc thời gian
| Ngày | Mốc |
|---|---|
| 12/12 | **Demo**: giao diện mới (§5, §6 phần hình), ảnh thành viên đã có, link GitHub Pages |
| 13–14/12 | Audio thật, 2 form → Google Sheet, Connection Wall, hỗ trợ khẩn cấp |
| 15–16/12 | Nội dung thật, thống kê, OG, QR, sửa theo góp ý (tối đa 2 lần) |
| 16–17/12 | Site Wix mới + nhúng (máy tính & điện thoại), bàn giao |
| 19/12 | Nhóm nộp bài |

## 10. Tiêu chí hoàn thành (Definition of Done)
- [ ] Đủ 8 tiêu chí chấm điểm, mỗi cái dễ thấy (bảng §3).
- [ ] Không còn chức năng giả: audio thật, 2 form ghi được vào Google Sheet (đã thử gửi thật).
- [ ] Chạy đúng trên Chrome máy tính, Chrome Android, Safari iPhone; màn 375px không tràn ngang.
- [ ] **Trang Wix hiện đầy đủ trên điện thoại**, không cuộn 2 lớp trên máy tính.
- [ ] Chỉ dùng token màu §5.1; không còn khối nền tối; tương phản chữ ≥ 4,5:1.
- [ ] Tối đa 2 kiểu chữ; không chữ nào < 12px.
- [ ] Ảnh tổng < 1,5 MB; `npm run build` không lỗi.
- [ ] Không có MSSV, SĐT thành viên, chữ ký, link Sheet trong repo công khai.
- [ ] Không còn tên chuyên gia / khách mời bịa.
- [ ] Bàn giao: link Wix, link Sheet, hướng dẫn nối form vào Gmail nhóm, hướng dẫn sửa chữ/ảnh/audio.
