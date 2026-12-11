// Cửa sổ nhỏ dùng chung ("Ấn vào mỗi mục ra 1 TAB nhỏ để tương tác" — file Ý kiến).
// Máy tính: hộp giữa màn hình. Điện thoại: tấm trượt lên từ dưới.
// Đóng bằng nút ✕, bấm ra ngoài hoặc phím Esc; khoá cuộn trang phía sau.
import React, { useEffect, useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

const SIZES = {
  sm: 'sm:max-w-md',
  md: 'sm:max-w-xl',
  lg: 'sm:max-w-3xl',
  xl: 'sm:max-w-4xl',
};

export default function Sheet({ open, onClose, title, eyebrow, children, size = 'md', bodyClassName = 'p-6 sm:p-8 lg:py-6', hideHeader = false, scrollKey }) {
  const panelRef = useRef(null);
  const titleId = useId();

  // Giữ onClose mới nhất trong ref: onClose đổi sau mỗi lần gõ phím, nếu đưa vào danh sách phụ thuộc
  // thì hiệu ứng bên dưới chạy lại và cướp con trỏ khỏi ô đang gõ.
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    if (!open) return undefined;
    const prevFocus = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') onCloseRef.current();
      if (e.key === 'Tab' && panelRef.current) {
        const items = panelRef.current.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    const t = setTimeout(() => panelRef.current?.focus(), 30);

    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      if (prevFocus && typeof prevFocus.focus === 'function') prevFocus.focus({ preventScroll: true });
    };
  }, [open]);

  // Đổi nội dung (vd: form → lời cảm ơn) thì quay về đầu cửa sổ
  useEffect(() => {
    if (panelRef.current) panelRef.current.scrollTop = 0;
  }, [scrollKey]);

  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-6" role="presentation">
      <div className="absolute inset-0 animate-fadeIn bg-cocoa/45 backdrop-blur-[3px]" onClick={onClose} aria-hidden="true" />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        tabIndex={-1}
        className={`relative w-full ${SIZES[size]} max-h-[92dvh] scroll-pb-36 scroll-pt-28 overflow-y-auto overscroll-contain rounded-t-[1.75rem] bg-shell shadow-lift outline-none animate-sheetUp sm:rounded-[1.75rem]`}
      >
        {/* Tiêu đề + nút đóng luôn nằm trên cùng khi cuộn nội dung dài */}
        {!hideHeader && (
          <div className="sticky top-0 z-20 border-b pt-2.5 sm:pt-0 border-line bg-shell/95 backdrop-blur">
          <span className="mx-auto block h-1.5 w-12 rounded-full bg-rosy-soft sm:hidden" aria-hidden="true" />
          <div className="flex items-start justify-between gap-4 px-6 pb-4 pt-3 sm:px-8 sm:pt-6 lg:pb-3 lg:pt-5">
            <div>
              {eyebrow && <p className="eyebrow mb-1">{eyebrow}</p>}
              {title && (
                <h3 id={titleId} className="text-xl font-bold leading-snug sm:text-2xl">
                  {title}
                </h3>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              className="-mr-2 grid h-11 w-11 shrink-0 place-items-center rounded-full text-cocoa-muted transition-colors hover:bg-blush hover:text-cocoa"
              aria-label="Đóng"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          </div>
        )}
        {hideHeader && (
          <div className="sticky top-0 z-30 flex h-0 justify-end">
            <button
              type="button"
              onClick={onClose}
              className="mr-3 mt-3 grid h-11 w-11 shrink-0 place-items-center rounded-full bg-paper/90 text-cocoa shadow-soft transition-colors hover:bg-white"
              aria-label="Đóng"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        )}
        <div className={bodyClassName}>{children}</div>
      </div>
    </div>,
    document.body
  );
}
