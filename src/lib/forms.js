// Gửi dữ liệu form về Google Sheet qua Google Apps Script (xem apps-script/Code.gs).
import { siteConfig } from '../config';

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export const isDemoMode = () => !siteConfig.formEndpoint;

/**
 * @param {'tam-su' | 'dang-ky'} sheet  tab nhận dữ liệu
 * @param {Record<string, string>} data  các trường của form
 * @returns {Promise<{ ok: boolean, demo?: boolean }>}
 */
export async function submitForm(sheet, data) {
  const endpoint = siteConfig.formEndpoint;

  // Bản demo: chưa nối Google Sheet → không gửi đi đâu cả.
  if (!endpoint) {
    await wait(700);
    return { ok: true, demo: true };
  }

  const body = new URLSearchParams({ sheet, ...data });
  try {
    // Apps Script không trả CORS → dùng no-cors; lỗi mạng vẫn bắt được.
    await fetch(endpoint, { method: 'POST', mode: 'no-cors', body });
    return { ok: true };
  } catch {
    return { ok: false };
  }
}
