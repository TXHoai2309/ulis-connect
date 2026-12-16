import React, { useRef, useState } from 'react';
import { Star, ShieldCheck, ArrowRight, Sparkles, Info } from 'lucide-react';
import { testimonialsData, wallStats, surveyStats } from '../data/projectData';
import Sheet from './ui/Sheet';
import CarouselDots from './ui/CarouselDots';

const noteColors = {
  blush: 'bg-note-blush',
  sand: 'bg-note-sand',
  cream: 'bg-note-cream',
  paper: 'bg-paper',
};

// Thẻ chưa phải cảm nhận thật thì ghi rõ "Minh họa", không gắn nhãn xác thực.
const badgeOf = (card) => (card.isSample ? (card.isExpert ? 'Góc nhìn minh họa' : 'Cảm nhận minh họa') : card.badge);

function NoteCard({ card, onOpen }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(card)}
      className={`group relative flex h-full w-full flex-col justify-between gap-4 rounded-md p-6 pt-9 text-left shadow-note transition-all duration-300 hover:-translate-y-2 hover:rotate-0 hover:shadow-lift ${noteColors[card.note]} ${card.rotate}`}
    >
      <span className="pin absolute left-1/2 top-3 h-4 w-4 -translate-x-1/2 rounded-full" aria-hidden="true" />
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="flex gap-0.5 text-rosy-deep" aria-label={`Đánh giá ${card.rating} sao`}>
            {Array.from({ length: card.rating }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
            ))}
          </span>
          <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${card.isExpert ? 'bg-rosy-deep text-white' : 'bg-white/80 text-cocoa'}`}>
            {card.isSample ? <Info className="h-3.5 w-3.5" /> : <ShieldCheck className="h-3.5 w-3.5" />}
            {badgeOf(card)}
          </span>
        </div>
        <p className="mt-4 line-clamp-5 lg:line-clamp-none text-sm sm:text-[15px] leading-relaxed text-cocoa">“{card.quote}”</p>
        <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-rosy-deep lg:hidden">
          Đọc đầy đủ <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </div>
      <p className="border-t border-cocoa/10 pt-3 font-accent text-sm sm:text-base italic text-cocoa">— {card.author}</p>
    </button>
  );
}

export default function ConnectionWall({ onOpenVoice }) {
  const [open, setOpen] = useState(null);
  const rowRef = useRef(null);
  const students = testimonialsData.filter((c) => !c.isExpert);
  const experts = testimonialsData.filter((c) => c.isExpert);

  return (
    <section id="connection-wall" className="linen relative py-9 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mb-7 flex sm:mb-10 flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="eyebrow">Sau những số ON AIR, ULISers và Chuyên gia nói gì?</p>
            <h2 className="section-title mt-3">THE CONNECTION WALL: YOU ARE NOT ALONE.</h2>
            <p className="mt-3 font-accent text-xl italic text-rosy-deep">Bạn không phải người duy nhất đang trải qua những điều đó.</p>
          </div>
          <button type="button" onClick={onOpenVoice} className="btn-ghost shrink-0 self-start md:self-auto">
            Kể câu chuyện của bạn
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Bức tường bưu thiếp cảm xúc: 3 thẻ sinh viên + 2 thẻ chuyên gia/giảng viên */}
        {/* Điện thoại: vuốt ngang · Máy tính: 3 thẻ trên + 2 thẻ dưới */}
        <div ref={rowRef} className="snap-row -mx-4 flex gap-5 overflow-x-auto px-4 pb-4 pt-3 md:mx-0 md:grid md:grid-cols-6 md:gap-7 md:overflow-visible md:px-0 md:pb-0">
          {students.map((c) => (
            <div key={c.id} className="w-[82%] shrink-0 md:col-span-2 md:w-auto">
              <NoteCard card={c} onOpen={setOpen} />
            </div>
          ))}
          {experts.map((c) => (
            <div key={c.id} className="w-[82%] shrink-0 md:col-span-3 md:w-auto">
              <NoteCard card={c} onOpen={setOpen} />
            </div>
          ))}
        </div>
        <CarouselDots rowRef={rowRef} count={testimonialsData.length} label="Chuyển giữa các cảm nhận" className="md:hidden" />

        {/* Thẻ số liệu — tách riêng khỏi các thẻ trên */}
        <div className="reveal mt-10 rounded-[2rem] bg-rosy-deep p-6 text-white shadow-lift sm:mt-12 sm:p-8">
          <div className="grid gap-6 sm:gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-4 lg:pr-2">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-white/85">
                <Sparkles className="h-4 w-4" />
                Khảo sát của dự án
              </p>
              {/* Tiêu đề to hơn, chạm gần vạch chia để nối sang phần số liệu (khách 16/12) */}
              <h3 className="mt-2 text-[1.75rem] font-bold leading-tight text-white sm:text-[2.125rem] lg:text-[2.25rem]">Những con số từ Khảo sát ý kiến của ULISers</h3>
              <p className="mt-3 text-[15px] leading-snug text-white/85 sm:text-base">
                Những quan điểm được ULISers chia sẻ
                <br />
                ULIS Connect luôn sẵn sàng lắng nghe
              </p>
            </div>
            {/* Bố cục theo ảnh mẫu trong nhận xét khách 12/12: dòng nguồn ở trên; mỗi số có tiêu đề ngắn + mô tả */}
            <div className="lg:col-span-8 lg:border-l lg:border-white/30 lg:pl-8">
              <p className="text-sm text-white/80">{surveyStats.source}</p>
              <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 sm:gap-6">
                {wallStats.map((s) => (
                  <div key={s.title} className={s.isSampleSize ? 'hidden sm:block' : ''}>
                    <p className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl" data-tabular-nums>
                      {s.value}
                    </p>
                    <p className="mt-3 text-base font-bold text-white sm:text-lg">{s.title}</p>
                    <p className="mt-1 text-sm leading-snug text-white/85 sm:text-[15px]">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Sheet open={!!open} onClose={() => setOpen(null)} eyebrow={open && badgeOf(open)} title={open?.author} size="md">
        {open && (
          <>
            <span className="flex gap-0.5 text-rosy-deep" aria-label={`Đánh giá ${open.rating} sao`}>
              {Array.from({ length: open.rating }).map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-current" aria-hidden="true" />
              ))}
            </span>
            <p className="mt-4 font-accent text-xl italic leading-relaxed text-cocoa">“{open.quote}”</p>
            {open.isSample && <p className="mt-4 rounded-xl bg-sand px-3 py-2 text-sm text-cocoa">Đây là nội dung minh họa. Nhóm sẽ thay bằng cảm nhận thật của người nghe.</p>}
            <button
              type="button"
              className="btn-primary mt-6"
              onClick={() => {
                setOpen(null);
                onOpenVoice();
              }}
            >
              Gửi câu chuyện của bạn
              <ArrowRight className="h-4 w-4" />
            </button>
          </>
        )}
      </Sheet>
    </section>
  );
}
