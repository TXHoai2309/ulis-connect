// Chia sẻ / sao chép liên kết. Khi web nằm trong khung nhúng (Wix), trình duyệt thường chặn
// cả navigator.share lẫn clipboard → phải có đường lùi, không được im lặng.

function legacyCopy(text) {
  const el = document.createElement('textarea');
  el.value = text;
  el.setAttribute('readonly', '');
  el.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px';
  // Đặt trong cửa sổ đang mở để không bị giữ con trỏ lại
  (document.querySelector('[role="dialog"]') || document.body).appendChild(el);
  const prev = document.activeElement;
  el.select();
  el.setSelectionRange(0, text.length);
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  el.remove();
  prev?.focus?.({ preventScroll: true });
  return ok;
}

/** @returns {Promise<'shared' | 'cancelled' | 'copied' | 'failed'>} */
export async function shareLink({ title, url }) {
  if (navigator.share) {
    try {
      await navigator.share({ title, url });
      return 'shared';
    } catch (err) {
      if (err?.name === 'AbortError') return 'cancelled'; // người dùng tự huỷ
    }
  }
  const text = `${title} — ${url}`;
  try {
    await navigator.clipboard.writeText(text);
    return 'copied';
  } catch {
    return legacyCopy(text) ? 'copied' : 'failed';
  }
}
