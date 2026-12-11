// Phần "HÒM THƯ LẮNG NGHE" (file Ý kiến, Section 6): hình hòm thư một bên, form viết thư một bên.
// Form hiện sẵn ngay trong phần này (anh chốt 11/12); các nút "Gửi tâm sự" khác chỉ cuộn tới đây.
import React from 'react';
import SupportBox from './SupportBox';
import VoiceForm from './VoiceForm';

function MailboxArt({ className = '' }) {
  return (
    <div className={`relative ${className}`}>
      <div className="absolute inset-6 rounded-full bg-sand blur-2xl" aria-hidden="true" />
      <svg viewBox="0 0 320 340" className="relative w-full drop-shadow-xl" role="img" aria-label="Minh hoạ hòm thư lắng nghe với những lá thư">
        <ellipse cx="160" cy="322" rx="120" ry="12" fill="#4A3434" opacity="0.12" />
        <rect x="150" y="190" width="24" height="130" rx="5" fill="#8A5A5A" />
        <path d="M60 110 Q60 60 115 60 L215 60 Q270 60 270 110 L270 215 L60 215 Z" fill="#BC8F8F" />
        <path d="M60 110 Q60 60 115 60 L124 60 Q74 60 74 112 L74 215 L60 215 Z" fill="#8A5A5A" opacity="0.3" />
        <rect x="102" y="95" width="120" height="14" rx="7" fill="#4A3434" />
        <rect x="250" y="80" width="7" height="62" rx="3" fill="#4A3434" />
        <path d="M257 80 L292 90 L257 102 Z" fill="#D9776A" />
        <text x="162" y="168" textAnchor="middle" fontSize="17" fontWeight="800" fill="#FFF5EE" fontFamily="Be Vietnam Pro, sans-serif" letterSpacing="1.5">
          ULIS CONNECT
        </text>
        <text x="162" y="192" textAnchor="middle" fontSize="12" fill="#FFF5EE" opacity="0.9" fontFamily="Be Vietnam Pro, sans-serif">
          Hòm thư lắng nghe
        </text>
        <g transform="translate(118 18) rotate(-10)">
          <rect width="74" height="48" rx="6" fill="#FFFBF8" stroke="#BC8F8F" strokeWidth="2" />
          <path d="M4 6 L37 28 L70 6" fill="none" stroke="#BC8F8F" strokeWidth="2" />
          <circle cx="37" cy="30" r="6" fill="#D9776A" />
        </g>
        <g transform="translate(6 188) rotate(12)">
          <rect width="58" height="38" rx="5" fill="#F7E7C4" stroke="#BC8F8F" strokeWidth="2" />
          <path d="M3 5 L29 22 L55 5" fill="none" stroke="#BC8F8F" strokeWidth="2" />
        </g>
        <g transform="translate(250 230) rotate(-8)">
          <rect width="52" height="34" rx="5" fill="#F9DCD6" stroke="#BC8F8F" strokeWidth="2" />
          <path d="M3 5 L26 20 L49 5" fill="none" stroke="#BC8F8F" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

export default function VoiceBox() {
  return (
    <section id="voice-box" className="grain relative overflow-clip bg-blush py-11 sm:py-24">
      <div className="relative mx-auto grid max-w-6xl items-start gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="reveal lg:sticky lg:top-24 lg:col-span-5">
          <p className="eyebrow">
            <span className="h-2 w-2 rounded-full bg-coral" />
            Gửi tâm sự
          </p>
          <h2 className="section-title mt-3">HÒM THƯ LẮNG NGHE</h2>
          <p className="mt-4 font-accent text-xl italic text-rosy-deep sm:text-2xl">Nơi mọi tâm sự đều sẵn sàng được lắng nghe.</p>
          <p className="mt-3 text-base leading-relaxed text-cocoa-muted">
            Đừng ngần ngại chia sẻ bất cứ điều gì đang khiến mình băn khoăn, những câu hỏi chưa có lời giải đáp với chúng mình nhé!
          </p>
          <MailboxArt className="mx-auto mt-6 w-full max-w-[9rem] sm:max-w-[14rem] lg:mx-0 lg:mt-8 lg:max-w-[15rem]" />
          <SupportBox className="mt-8 hidden lg:block" />
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-[1.75rem] border border-line bg-shell p-5 shadow-soft sm:p-8">
            <VoiceForm />
          </div>
          <SupportBox className="mt-6 lg:hidden" />
        </div>
      </div>
    </section>
  );
}
