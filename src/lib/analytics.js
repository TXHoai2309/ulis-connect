// Thống kê lượt xem / lượt nghe bằng GoatCounter (miễn phí, không dùng cookie).
// Bật bằng cách điền goatcounterCode trong src/config.js.
import { siteConfig } from '../config';

let loaded = false;

export function initAnalytics() {
  const code = siteConfig.goatcounterCode;
  if (!code || loaded || typeof document === 'undefined') return;
  loaded = true;
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.dataset.goatcounter = `https://${code}.goatcounter.com/count`;
  document.head.appendChild(s);
}

// Đếm một sự kiện, ví dụ trackEvent('nghe-so-01', 'Nghe Số 01').
export function trackEvent(path, title = path) {
  try {
    if (window.goatcounter && typeof window.goatcounter.count === 'function') {
      window.goatcounter.count({ path, title, event: true });
    }
  } catch {
    // thống kê không được làm hỏng trang
  }
}
