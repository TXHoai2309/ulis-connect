// Đưa người dùng tới ô còn thiếu. Nút gửi luôn dính ở đáy form nên nếu không cuộn,
// dòng báo lỗi có thể nằm khuất và người dùng tưởng nút bị hỏng.
export function focusField(id) {
  requestAnimationFrame(() => {
    const el = document.getElementById(id);
    if (!el) return;
    el.focus({ preventScroll: true });
    el.scrollIntoView({ block: 'center' });
  });
}
