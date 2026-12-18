import React, { useEffect, useState } from 'react';
import { Menu, Mail, CalendarHeart, ChevronRight } from 'lucide-react';
import Sheet from './ui/Sheet';

// Thứ tự menu theo file Ý kiến: Trang chủ | Về dự án | Lợi ích | Các tập Podcast | Cảm nhận ULISers | Liên hệ + nút "Gửi tâm sự"
export const navLinks = [
  { label: 'Trang chủ', href: '#hero' },
  { label: 'Về dự án', href: '#about' },
  { label: 'Lợi ích', href: '#benefits' },
  { label: 'Các tập Podcast', href: '#podcast' },
  { label: 'Cảm nhận ULISers', href: '#connection-wall' },
  { label: 'Liên hệ', href: '#footer' },
];

export default function Navbar({ onOpenVoice, onOpenRegister }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('#hero');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Đánh dấu mục đang xem
  useEffect(() => {
    const sections = navLinks.map((l) => document.querySelector(l.href)).filter(Boolean);
    if (!('IntersectionObserver' in window) || !sections.length) return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled ? 'border-b border-line bg-shell/85 py-2 shadow-soft backdrop-blur-xl' : 'border-b border-transparent bg-shell/60 py-3 backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <a href="#hero" className="group flex shrink-0 items-center gap-2.5" aria-label="ULIS Connect — về đầu trang">
            <img src="./assets/logo-rosy.svg" alt="" className="h-12 w-auto transition-transform duration-300 group-hover:scale-105" />
            <span className="flex flex-col leading-tight">
              <span className="flex items-center gap-1.5">
                <span className="text-sm sm:text-[16px] font-extrabold uppercase tracking-wide text-cocoa">ULIS Connect</span>
                <span className="hidden rounded-full border border-rosy/50 bg-blush px-2 py-0.5 text-xs font-semibold text-rosy-deep sm:inline-block lg:hidden 2xl:inline-block">
                  U-Podcast
                </span>
              </span>
              <span className="hidden text-xs text-cocoa-muted md:block lg:hidden xl:block">Mỗi tiếng nói, một kết nối</span>
            </span>
          </a>

          <nav aria-label="Điều hướng chính" className="hidden items-center gap-0.5 rounded-full border border-line bg-paper/70 p-1 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                aria-current={active === link.href ? 'true' : undefined}
                className={`whitespace-nowrap rounded-full px-2.5 py-2 text-sm 2xl:px-3.5 font-medium transition-colors ${
                  active === link.href ? 'bg-rosy-deep text-white' : 'text-cocoa-muted hover:bg-blush hover:text-cocoa'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenRegister}
              className="hidden items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold text-rosy-deep transition-colors hover:bg-blush xl:inline-flex"
            >
              <CalendarHeart className="h-4 w-4" />
              Đăng ký tham gia
            </button>
            <button type="button" onClick={onOpenVoice} className="btn-primary hidden !px-5 !py-2.5 sm:inline-flex">
              Gửi tâm sự
              <Mail className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="grid h-11 w-11 place-items-center rounded-full border border-line bg-paper text-cocoa transition-colors hover:bg-blush lg:hidden"
              aria-label="Mở menu"
              aria-expanded={menuOpen}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Menu điện thoại: tấm trượt từ dưới lên */}
      <Sheet open={menuOpen} onClose={() => setMenuOpen(false)} title="ULIS Connect" eyebrow="Menu" size="sm" bodyClassName="px-4 pb-8 pt-3 sm:px-6">
        <nav aria-label="Điều hướng (điện thoại)" className="space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                // đóng menu trước rồi mới cuộn (khi menu mở, trang phía sau đang bị khoá cuộn)
                e.preventDefault();
                setMenuOpen(false);
                setTimeout(() => {
                  document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                  history.replaceState(null, '', link.href);
                }, 60);
              }}
              className={`flex min-h-[48px] items-center justify-between rounded-2xl px-4 text-base font-medium transition-colors ${
                active === link.href ? 'bg-blush text-cocoa' : 'text-cocoa-muted hover:bg-blush/60'
              }`}
            >
              {link.label}
              <ChevronRight className="h-4 w-4 text-rosy" />
            </a>
          ))}
        </nav>
        <div className="mt-5 grid gap-2.5 border-t border-line pt-5">
          <button
            type="button"
            className="btn-primary w-full"
            onClick={() => {
              setMenuOpen(false);
              onOpenVoice();
            }}
          >
            <Mail className="h-4 w-4" />
            Gửi tâm sự
          </button>
          <button
            type="button"
            className="btn-ghost w-full"
            onClick={() => {
              setMenuOpen(false);
              onOpenRegister();
            }}
          >
            <CalendarHeart className="h-4 w-4" />
            Đăng ký tham gia hoạt động
          </button>
        </div>
      </Sheet>
    </>
  );
}
