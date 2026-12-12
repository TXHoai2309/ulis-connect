// Cửa sổ nhỏ dùng chung ("Ấn vào mỗi mục ra 1 TAB nhỏ để tương tác" — file Ý kiến).
// Máy tính: hộp giữa màn hình. Điện thoại: tấm trượt lên từ dưới.
// Ba phần tách riêng: đầu (cố định) · thân (cuộn) · chân (cố định, ví dụ nút gửi form),
// nên chân không bao giờ đè lên ô nhập hay ô tick.
// Đóng bằng nút ✕, bấm ra ngoài hoặc phím Esc; khoá cuộn trang phía sau.
import React, { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

const SIZES = {
  sm: 'sm:max-w-md',
  md: 'sm:max-w-xl',
  letter: 'sm:max-w-[44rem]',
  lg: 'sm:max-w-3xl',
  xl: 'sm:max-w-4xl',
};

// Màn quá thấp (điện thoại xoay ngang, bàn phím ảo đang mở) thì chân không đứng riêng
// mà nằm cuối phần cuộn, để phần nhập liệu còn đủ chỗ.
const TALL_QUERY = '(min-height: 560px)';
function useTallScreen() {
  const [tall, setTall] = useState(() => typeof window === 'undefined' || window.matchMedia(TALL_QUERY).matches);
  useEffect(() => {
    const mq = window.matchMedia(TALL_QUERY);
    const update = () => setTall(mq.matches);
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return tall;
}

export default function Sheet({
  open,
  onClose,
  title,
  eyebrow,
  subtitle,
  icon: Icon,
  footer,
  children,
  size = 'md',
  bodyClassName = 'p-6 sm:px-8 sm:py-7 lg:py-6',
  hideHeader = false,
  scrollKey,
}) {
  const panelRef = useRef(null);
  const bodyRef = useRef(null);
  const titleId = useId();
  const tall = useTallScreen();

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
    if (bodyRef.current) bodyRef.current.scrollTop = 0;
  }, [scrollKey]);

  if (!open) return null;

  const docked = footer && tall;

  return createPortal(
    <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-6" role="presentation">
      <div className="absolute inset-0 animate-fadeIn bg-cocoa/45 backdrop-blur-[3px]" onClick={onClose} aria-hidden="true" />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        tabIndex={-1}
        className={`relative flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-[1.75rem] bg-shell shadow-lift outline-none animate-sheetUp sm:rounded-[1.75rem] ${SIZES[size]}`}
      >
        {!hideHeader && (
          <div className="shrink-0 border-b border-line">
            <span className="mx-auto mt-2.5 block h-1.5 w-12 rounded-full bg-rosy-soft sm:hidden" aria-hidden="true" />
            <div className="flex items-start gap-3.5 px-6 pb-4 pt-3 sm:px-8 sm:pt-6 lg:pb-4 lg:pt-5">
              {Icon && (
                <span className="mt-0.5 grid h-11 w-11 shrink-0 place-items-center rounded-full bg-blush text-rosy-deep" aria-hidden="true">
                  <Icon className="h-5 w-5" />
                </span>
              )}
              <div className="min-w-0 flex-1">
                {/* Dòng nhỏ trên tiêu đề: viết thường, không giãn chữ (nhận xét khách 12/12: "đang bị viết cách xa") */}
                {eyebrow && <p className="mb-1 text-[13px] font-medium text-rosy-deep">{eyebrow}</p>}
                {title && (
                  <h3 id={titleId} className="text-xl font-bold leading-snug sm:text-2xl">
                    {title}
                  </h3>
                )}
                {subtitle && <p className="mt-1 text-sm leading-relaxed text-cocoa-muted">{subtitle}</p>}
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
          <button
            type="button"
            onClick={onClose}
            className="absolute right-3 top-3 z-30 grid h-11 w-11 place-items-center rounded-full bg-paper/90 text-cocoa shadow-soft transition-colors hover:bg-white"
            aria-label="Đóng"
          >
            <X className="h-5 w-5" />
          </button>
        )}

        <div ref={bodyRef} className="sheet-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain scroll-py-6">
          <div className={bodyClassName}>{children}</div>
          {footer && !docked && <div className="sheet-foot border-t border-line px-6 sm:px-8">{footer}</div>}
        </div>

        {docked && <div className="sheet-foot shrink-0 border-t border-line bg-shell px-6 sm:px-8">{footer}</div>}
      </div>
    </div>,
    document.body
  );
}
