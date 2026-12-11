// =====================================================================
//  CẤU HÌNH WEB ULIS CONNECT — chỉ cần sửa file này khi bàn giao.
//  (Mọi giá trị ở đây đều công khai trên web, KHÔNG để mật khẩu vào đây.)
// =====================================================================

export const siteConfig = {
  // Địa chỉ web trên GitHub Pages, có dấu "/" ở cuối.
  // Dùng cho ảnh xem trước khi chia sẻ link và mã QR.
  siteUrl: 'https://txhoai2309.github.io/ulis-connect/',

  // Link "Web app" của Google Apps Script (nhận dữ liệu 2 form → Google Sheet).
  // Cách tạo: xem tai-lieu-ban-giao/HUONG_DAN_NOI_FORM.md
  // Để trống "" = bản demo: form vẫn chạy hiệu ứng nhưng KHÔNG gửi dữ liệu đi đâu.
  formEndpoint: 'https://script.google.com/macros/s/AKfycbxh9eBlvqZJ1ad9SgteRMWfJlM4VA1VCibML3Yk7nLTJbEheRWobqs41bZQwk0egGh8/exec',

  // Mã GoatCounter để đếm lượt xem / lượt nghe (ví dụ "ulisconnect").
  // Để trống "" = tắt thống kê.
  goatcounterCode: '',

  // Mạng xã hội — chỉ điền kênh có thật. Để trống "" thì nút sẽ tự ẩn.
  social: {
    facebook: '',
    tiktok: '',
    spotify: '',
  },
};
