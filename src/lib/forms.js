// Gửi dữ liệu form về Google Sheet qua Google Apps Script (xem apps-script/Code.gs).
// Chỉ trả về 'sent' khi Apps Script THẬT SỰ trả lời "ok" (đã ghi vào Sheet).
import { siteConfig } from '../config';

const TIMEOUT_MS = 20000; // Apps Script lần đầu có thể chạy chậm vài giây
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/**
 * @param {'tam-su' | 'dang-ky'} sheet  tab nhận dữ liệu
 * @param {Record<string, string>} data  các trường của form
 * @returns {Promise<'sent' | 'demo' | 'invalid' | 'timeout' | 'error'>}
 *   sent    = đã ghi vào Google Sheet
 *   demo    = web chưa nối Google Sheet, KHÔNG gửi đi đâu
 *   invalid = Apps Script từ chối vì dữ liệu sai định dạng
 *   timeout = hết giờ chờ, không rõ đã ghi hay chưa
 */
export async function submitForm(sheet, data) {
  const endpoint = siteConfig.formEndpoint;

  if (!endpoint) {
    await wait(700);
    return 'demo';
  }

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    // URLSearchParams = "simple request" nên trình duyệt không hỏi trước (preflight);
    // Apps Script (Anyone) trả lời kèm Access-Control-Allow-Origin: * nên đọc được kết quả.
    const res = await fetch(endpoint, { method: 'POST', body: new URLSearchParams({ sheet, ...data }), signal: ctrl.signal });
    const text = (await res.text()).trim();
    if (res.ok && text === 'ok') return 'sent';
    return text === 'invalid' ? 'invalid' : 'error';
  } catch (err) {
    return err?.name === 'AbortError' ? 'timeout' : 'error';
  } finally {
    clearTimeout(timer);
  }
}
