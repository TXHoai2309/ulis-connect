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
    <section id="benefits" className="relative bg-sand/40 py-14 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">
              <span className="h-2 w-2 rounded-full bg-coral" />
              Lợi ích
            </p>
            <h2 className="section-title mt-3">Bạn nhận được gì tại đây?</h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-cocoa-muted">
            Bốn mảnh ghép tạo nên một trạm dừng tinh thần: đủ riêng tư để giãi bày, đủ chuyên môn để gỡ rối.
          </p>
        </div>

        {/* Bento 4 ô */}
        <div className="snap-row -mx-4 flex gap-4 overflow-x-auto px-4 pb-3 md:mx-0 md:grid md:grid-cols-12 md:gap-5 md:overflow-visible md:px-0 md:pb-0">
          {benefitsList.map((item, idx) => {
            const Icon = icons[idx];
            const t = themes[item.theme];
            const span = `w-[85%] shrink-0 md:w-auto ${idx === 0 || idx === 3 ? 'md:col-span-7' : 'md:col-span-5'}`;
            return (
              <div
                key={item.id}
                role="button"
                tabIndex={0}
                onClick={() => setOpen(item)}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setOpen(item))}
                className={`tappable flex flex-col justify-between gap-6 rounded-[1.75rem] border p-6 shadow-soft sm:p-8 ${span} ${t.card}`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span className={`text-xs font-bold uppercase tracking-[0.16em] ${t.tag}`}>{item.tag}</span>
                    <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl ${t.icon}`}>
                      <Icon className="h-6 w-6" />
                    </span>
                  </div>
                  <h3 className={`mt-4 text-xl font-bold leading-snug sm:text-2xl ${t.title}`}>{item.title}</h3>
                  <p className={`mt-3 text-[15px] leading-relaxed ${t.text}`}>{item.description}</p>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className={`rounded-full px-3.5 py-1.5 text-sm font-semibold ${t.pill}`}>{item.highlight}</span>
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

      <Sheet open={!!open} onClose={() => setOpen(null)} eyebrow={open?.tag} title={open?.title} size="sm">
        {open && (
          <>
            <p className="text-[15px] leading-relaxed text-cocoa">{open.description}</p>
            <p className="mt-3 text-[15px] leading-relaxed text-cocoa-muted">{open.more}</p>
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
