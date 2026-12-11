// Hoạt động trực tiếp (bản cũ: "Beyond the Screen") — nơi đặt nút Đăng ký tham gia (tiêu chí 7).
import React from 'react';
import { CalendarClock, MapPin, ArrowRight, CalendarHeart } from 'lucide-react';
import { activities, registrationOptions } from '../data/projectData';

export default function Activities({ onOpenRegister }) {
  return (
    <section id="events" className="relative bg-shell py-14 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">
              <span className="h-2 w-2 rounded-full bg-coral" />
              Hoạt động trực tiếp
            </p>
            <h2 className="section-title mt-3">Không chỉ dừng lại trên màn hình</h2>
            <p className="mt-3 max-w-2xl text-base text-cocoa-muted">Gặp nhau ngoài đời, ngồi trước micro và kể câu chuyện của chính mình.</p>
          </div>
          <button type="button" onClick={() => onOpenRegister()} className="btn-primary shrink-0 self-start md:self-auto">
            <CalendarHeart className="h-4 w-4" />
            Đăng ký tham gia
          </button>
        </div>

        <div className="snap-row -mx-4 flex gap-4 overflow-x-auto px-4 pb-3 md:mx-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 md:pb-0">
          {activities.map((a, i) => (
            <article key={a.id} className="card flex w-[85%] shrink-0 flex-col overflow-hidden md:w-auto">
              <div className="relative aspect-[16/9] overflow-hidden">
                <img src={a.img} alt={a.title} className="h-full w-full object-cover" loading="lazy" />
                <span className="absolute left-4 top-4 rounded-full bg-rosy-deep px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">{a.badge}</span>
              </div>
              <div className="flex flex-1 flex-col justify-between gap-5 p-6 sm:p-7">
                <div>
                  <h3 className="text-xl font-bold leading-snug sm:text-2xl">{a.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-cocoa-muted">{a.description}</p>
                  <ul className="mt-4 space-y-2 text-[15px] text-cocoa">
                    <li className="flex gap-2.5">
                      <CalendarClock className="mt-0.5 h-5 w-5 shrink-0 text-rosy-deep" />
                      {a.time}
                    </li>
                    <li className="flex gap-2.5">
                      <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-rosy-deep" />
                      {a.venue}
                    </li>
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenRegister(a.id === 'talkshow' ? registrationOptions[1] : registrationOptions[0])}
                  className="btn-ghost self-start"
                >
                  {i === 0 ? 'Đăng ký tham dự' : 'Đặt lịch trải nghiệm'}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
