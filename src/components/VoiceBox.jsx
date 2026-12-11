// Phần "HÒM THƯ LẮNG NGHE": hình minh hoạ hòm thư một bên, nội dung một bên (file Ý kiến, Section 6).
import React from 'react';
import { Lock, ArrowRight, Mail, HeartHandshake } from 'lucide-react';
import SupportBox from './SupportBox';

export default function VoiceBox({ onOpenVoice }) {
  return (
    <section id="voice-box" className="grain relative overflow-hidden bg-blush py-11 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 sm:gap-12 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Hình minh hoạ hòm thư lớn */}
        <div className="reveal relative mx-auto w-full max-w-[11rem] sm:max-w-sm lg:col-span-5">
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

        <div className="reveal lg:col-span-7">
          <p className="eyebrow">
            <span className="h-2 w-2 rounded-full bg-coral" />
            Gửi tâm sự
          </p>
          <h2 className="section-title mt-3">HÒM THƯ LẮNG NGHE</h2>
          <p className="mt-4 font-accent text-xl italic text-rosy-deep sm:text-2xl">Nơi mọi tâm sự đều sẵn sàng được lắng nghe.</p>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-cocoa-muted">
            Đừng ngần ngại chia sẻ bất cứ điều gì đang khiến mình băn khoăn, những câu hỏi chưa có lời giải đáp với chúng mình nhé!
          </p>

          <div className="mt-6 grid max-w-xl gap-3 sm:grid-cols-2">
            <div className="flex items-start gap-3 rounded-2xl bg-paper/80 p-4">
              <Lock className="mt-0.5 h-5 w-5 shrink-0 text-rosy-deep" />
              <p className="text-sm text-cocoa">
                <strong className="font-semibold">Ẩn danh</strong> nếu bạn muốn — không cần tên, không cần email.
              </p>
            </div>
            <div className="flex items-start gap-3 rounded-2xl bg-paper/80 p-4">
              <HeartHandshake className="mt-0.5 h-5 w-5 shrink-0 text-rosy-deep" />
              <p className="text-sm text-cocoa">
                <strong className="font-semibold">Được đọc kỹ</strong> bởi nhóm thực hiện, đồng hành cùng các đơn vị chuyên môn.
              </p>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <button type="button" onClick={onOpenVoice} className="btn-primary !px-7">
              <Mail className="h-4 w-4" />
              Viết thư gửi ULIS Connect
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <SupportBox className="mt-8 max-w-xl" />
        </div>
      </div>
    </section>
  );
}
