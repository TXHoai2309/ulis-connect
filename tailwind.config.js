/** @type {import('tailwindcss').Config} */
// Bộ màu & chữ của ULIS Connect — xem SPEC.md §5.
// Component chỉ dùng tên token ở đây, KHÔNG gõ mã màu trực tiếp.
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        shell: '#FFF5EE', // Seashell — nền chính (khách chọn)
        blush: '#F6E4DE', // hồng be — nền phụ
        sand: '#F5E8D0', // vàng be — nền phụ
        rosy: {
          DEFAULT: '#BC8F8F', // Rosy Brown — màu chủ đạo (khách chọn); KHÔNG dùng cho chữ nhỏ
          soft: '#E8CFCB', // tint nhạt cho viền/khối
          deep: '#8A5A5A', // chữ nhấn, nút — tương phản ≥ 4,5 trên shell/blush/sand
          ink: '#6E4848', // hover của nút
        },
        cocoa: {
          DEFAULT: '#4A3434', // tiêu đề & chữ chính
          muted: '#6E5454', // chữ phụ (≥ 6:1 trên shell)
        },
        danger: {
          DEFAULT: '#B0413E', // chữ báo thiếu/sai thông tin — đỏ đất, cùng họ với coral, tương phản ≥ 5:1
          soft: '#FDF0EE', // nền ô đang báo lỗi
        },
        coral: '#D9776A', // chỉ cho đèn ON AIR, chấm nhấp nháy, icon phát — không dùng làm nền chữ
        line: '#EAD6CF', // viền mảnh
        paper: '#FFFBF8', // nền thẻ/giấy
        note: {
          blush: '#F9DCD6', // giấy note hồng (Connection Wall)
          sand: '#F7E7C4', // giấy note vàng be
          cream: '#FFF3E3', // giấy note kem
        },
      },
      fontFamily: {
        sans: ['"Be Vietnam Pro"', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['"Be Vietnam Pro"', 'system-ui', 'sans-serif'],
        // Chữ trang trí (quote, "Your Voice,"): cũng là Be Vietnam Pro, dùng kèm in nghiêng (anh chốt 11/12)
        accent: ['"Be Vietnam Pro"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // Khách 18/12: "tăng cỡ chữ cả page, không quá to không quá nhỏ" → chữ thân bài +1px mỗi bậc
        // (13 / 15 / 17 / 19px). Tiêu đề (xl trở lên) giữ nguyên. Cỡ nhỏ nhất của trang là 13px.
        xs: ['0.8125rem', { lineHeight: '1.2rem' }],
        sm: ['0.9375rem', { lineHeight: '1.4rem' }],
        base: ['1.0625rem', { lineHeight: '1.6rem' }],
        lg: ['1.1875rem', { lineHeight: '1.75rem' }],
      },
      // Giãn dòng "relaxed" 1.625 → 1.55: Be Vietnam Pro bè ngang, giãn dòng ít đi cho trang gọn hơn (anh chốt 13/12)
      lineHeight: {
        relaxed: '1.55',
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(74, 52, 52, 0.18), 0 4px 10px -4px rgba(74, 52, 52, 0.06)',
        card: '0 18px 40px -18px rgba(138, 90, 90, 0.35)',
        note: '0 10px 22px -10px rgba(74, 52, 52, 0.30)',
        lift: '0 24px 50px -20px rgba(138, 90, 90, 0.45)',
        button: '0 10px 24px -10px rgba(138, 90, 90, 0.65)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      animation: {
        fadeIn: 'fadeIn 0.35s ease-out both',
        sheetUp: 'sheetUp 0.35s cubic-bezier(0.22, 1, 0.36, 1) both',
        onair: 'onairPulse 1.8s ease-in-out infinite',
        letterDrop: 'letterDrop 1.1s cubic-bezier(0.22, 1, 0.36, 1) both',
        spinSlow: 'spin 9s linear infinite',
        floaty: 'floaty 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        sheetUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        onairPulse: {
          '0%, 100%': { opacity: '1', boxShadow: '0 0 0 0 rgba(217, 119, 106, 0.55)' },
          '50%': { opacity: '0.55', boxShadow: '0 0 0 6px rgba(217, 119, 106, 0)' },
        },
        letterDrop: {
          '0%': { opacity: '0', transform: 'translateY(-70px) rotate(-8deg) scale(0.9)' },
          '55%': { opacity: '1', transform: 'translateY(8px) rotate(2deg) scale(1)' },
          '75%': { transform: 'translateY(0) rotate(0deg)' },
          '100%': { opacity: '0', transform: 'translateY(46px) scale(0.6)' },
        },
        floaty: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
};
