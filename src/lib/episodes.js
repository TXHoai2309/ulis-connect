// Trạng thái phát sóng của một tập — dùng chung để mọi nơi trên web nói giống nhau.

/** Tập đã nghe được chưa? Chỉ phụ thuộc vào việc có file audio hay không. */
export const isOnAir = (ep) => !!ep.audio;

const parseDate = (s) => {
  const [d, m, y] = String(s || '').split('/').map(Number);
  return d && m && y ? new Date(y, m - 1, d) : null;
};

/**
 * Dòng ngày phát để hiện lên web, hoặc null nếu không nên hiện.
 * Ngày chỉ hiện khi nhóm đã xác nhận (dateConfirmed: true), và không bao giờ hiện
 * một ngày đã qua cho tập chưa có audio.
 */
export function releaseLabel(ep, now = new Date()) {
  const date = parseDate(ep.releaseDate);
  if (!ep.dateConfirmed || !date) return null;
  if (isOnAir(ep)) return `Phát sóng: ${ep.releaseDate}`;
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return date >= today ? `Dự kiến phát sóng: ${ep.releaseDate}` : null;
}
