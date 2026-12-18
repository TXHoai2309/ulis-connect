import React, { useState } from 'react';
import { ShieldCheck, HeartHandshake, Sparkles, Mic, ArrowRight, CalendarHeart } from 'lucide-react';
import { benefitsList } from '../data/projectData';
import Sheet from './ui/Sheet';

const icons = [ShieldCheck, HeartHandshake, Sparkles, Mic];

const themes = {
  rosy: { card: 'bg-blush border-rosy-soft', tag: 'text-rosy-deep', text: 'text-cocoa-muted', title: 'text-cocoa', icon: 'bg-paper text-rosy-deep', pill: 'bg-paper/80 text-cocoa' },
  paper: { card: 'bg-paper border-line', tag: 'text-rosy-deep', text: 'text-cocoa-muted', title: 'text-cocoa', icon: 'bg-blush text-rosy-deep', pill: 'bg-blush text-cocoa' },
  sand: { card: 'bg-sand border-line', tag: 'text-rosy-deep', text: 'text-cocoa-muted', title: 'text-cocoa', icon: 'bg-paper text-rosy-deep', pill: 'bg-paper/80 text-cocoa' },
  deep: { card: 'bg-rosy-deep border-rosy-deep', tag: 'text-white/85', text: 'text-white/90', title: 'text-white', icon: 'bg-white/15 text-white', pill: 'bg-white/15 text-white' },
};

export default function BenefitsSection({ onOpenRegister }) {
  const [open, setOpen] = useState(null);

  return (
    <section id="benefits" className="relative bg-sand/40 py-9 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mb-7 flex sm:mb-10 flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">
              <span className="h-2 w-2 rounded-full bg-coral" />
              Lợi ích
            </p>
            <h2 className="section-title mt-3">Quyền lợi dành cho ULISers</h2>
          </div>
          <p className="max-w-md text-sm sm:text-[16px] leading-relaxed text-cocoa-muted">
            Bốn giá trị cốt lõi làm nên một trạm dừng tinh thần: đủ riêng tư để giãi bày tâm tư, đủ chuyên môn để tháo gỡ khúc mắc.
          </p>
        </div>

        {/* Bento 4 ô */}
        <div className="grid gap-4 md:grid-cols-12 md:gap-5">
          {benefitsList.map((item, idx) => {
            const Icon = icons[idx];
            const t = themes[item.theme];
            // Mô tả mới dài (khách 18/12) → 4 thẻ rộng bằng nhau (2 × 2) cho chữ dài tương đương, không thẻ nào trống chân
            const span = 'md:col-span-6';
            return (
              <div
                key={item.id}
                role="button"
                tabIndex={0}
                onClick={() => setOpen(item)}
                onKeyDown={(e) => e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setOpen(item))}
                className={`tappable flex flex-col justify-between gap-3 rounded-[1.75rem] border p-4 shadow-soft sm:gap-5 sm:p-6 ${span} ${t.card}`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span className={`text-[14px] font-bold uppercase tracking-[0.12em] sm:text-sm ${t.tag}`}>{item.tag}</span>
                    <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-2xl sm:h-12 sm:w-12 ${t.icon}`}>
                      <Icon className="h-6 w-6" />
                    </span>
                  </div>
                  <h3 className={`mt-1 text-lg font-bold leading-snug sm:mt-4 sm:text-2xl ${t.title}`}>{item.title}</h3>
                  <p className={`mt-2 text-[16px] leading-relaxed sm:mt-3 sm:text-base ${t.text}`}>{item.description}</p>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className={`hidden rounded-full px-3.5 py-1.5 text-sm font-semibold sm:inline-block ${t.pill}`}>{item.highlight}</span>
                  {item.cta ? (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenRegister();
                      }}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-5 text-sm font-bold text-rosy-deep shadow-soft transition-transform hover:scale-[1.03]"
                    >
                      <CalendarHeart className="h-4 w-4" />
                      Đăng ký trải nghiệm
                    </button>
                  ) : (
                    <span className={`inline-flex items-center gap-1 text-sm font-semibold ${item.theme === 'deep' ? 'text-white' : 'text-rosy-deep'}`}>
                      Xem thêm <ArrowRight className="h-4 w-4" />
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <Sheet open={!!open} onClose={() => setOpen(null)} eyebrow={open?.tag} title={open?.sheetTitle || open?.title} size="sm">
        {open && (
          <>
            {open.sheet ? (
              open.sheet.map((para, i) => (
                <p key={i} className={`text-sm sm:text-[16px] leading-relaxed text-cocoa ${i ? 'mt-3' : ''}`}>
                  {para.split(/\*\*(.+?)\*\*/).map((part, j) => (j % 2 ? <strong key={j} className="font-bold">{part}</strong> : part))}
                </p>
              ))
            ) : (
              <>
                <p className="text-sm sm:text-[16px] leading-relaxed text-cocoa">{open.description}</p>
                <p className="mt-3 text-sm sm:text-[16px] leading-relaxed text-cocoa-muted">{open.more}</p>
              </>
            )}
            {open.cta && (
              <button
                type="button"
                className="btn-primary mt-6 w-full"
                onClick={() => {
                  setOpen(null);
                  onOpenRegister();
                }}
              >
                <CalendarHeart className="h-4 w-4" />
                Đăng ký trải nghiệm phòng thu
              </button>
            )}
          </>
        )}
      </Sheet>
    </section>
  );
}
