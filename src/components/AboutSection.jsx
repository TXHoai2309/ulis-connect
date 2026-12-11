import React, { useRef, useState } from 'react';
import { Headphones, MessageCircleHeart, Users, BarChart3, Star, ArrowRight, Quote } from 'lucide-react';
import { aboutContent, coreValues, members, surveyStats } from '../data/projectData';
import Sheet from './ui/Sheet';
import CarouselDots from './ui/CarouselDots';

const valueIcons = { listen: Headphones, share: MessageCircleHeart, connect: Users };

const initials = (name) =>
  name
    .split(' ')
    .slice(-2)
    .map((w) => w[0])
    .join('');

function Avatar({ member, size = 'md' }) {
  const box = size === 'lg' ? 'h-36 w-36' : 'h-28 w-28 lg:h-24 lg:w-24 xl:h-[7.25rem] xl:w-[7.25rem]';
  return (
    <div className={`relative mx-auto ${box}`}>
      <div className="h-full w-full overflow-hidden rounded-full border-[3px] border-rosy bg-blush p-[3px]">
        {member.photo ? (
          <img src={member.photo} alt={`Ảnh ${member.name}`} className="h-full w-full rounded-full object-cover" loading="lazy" />
        ) : (
          <div className="grid h-full w-full place-items-center rounded-full bg-sand text-2xl font-extrabold text-rosy-deep">{initials(member.name)}</div>
        )}
      </div>
      {member.isLeader && (
        <span className="absolute -right-1 top-1 inline-flex items-center gap-1 rounded-full bg-rosy-deep px-2 py-1 text-xs font-bold text-white shadow-soft" title="Nhóm trưởng">
          <Star className="h-3 w-3 fill-current" />
          <span className="sr-only">Nhóm trưởng</span>
        </span>
      )}
    </div>
  );
}

export default function AboutSection() {
  const [chartsOpen, setChartsOpen] = useState(false);
  const [openValue, setOpenValue] = useState(null);
  const [openMember, setOpenMember] = useState(null);
  const teamRef = useRef(null);

  return (
    <section id="about" className="relative bg-shell py-9 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Bên trái ảnh — bên phải giới thiệu (file Ý kiến, Section 2) */}
        <div className="grid items-center gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="reveal lg:col-span-5">
            <figure className="relative mx-auto max-w-[16rem] -rotate-2 sm:max-w-md rounded-md bg-paper p-3.5 pb-5 shadow-lift transition-transform duration-500 hover:rotate-0">
              <div className="washi absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 rotate-2 rounded-sm" aria-hidden="true" />
              <img src="./assets/team-group.webp" alt="7 thành viên Nhóm 14 trước biểu tượng ULIS" className="aspect-[4/3] w-full object-cover" loading="lazy" />
              <figcaption className="mt-3.5 whitespace-nowrap text-center font-accent text-lg italic text-rosy-deep sm:text-xl">Listen. Share. Connect ♡</figcaption>
            </figure>
          </div>

          <div className="reveal lg:col-span-7">
            <p className="eyebrow">
              <span className="h-2 w-2 rounded-full bg-coral" />
              Về dự án
            </p>
            <h2 className="section-title mt-3">{aboutContent.title}</h2>
            <p className="mt-2 text-sm font-bold uppercase tracking-[0.24em] text-rosy-deep">{aboutContent.subtitle}</p>
            <p className="mt-5 text-sm sm:text-base leading-relaxed text-cocoa-muted">{aboutContent.intro}</p>
            <blockquote className="mt-6 flex gap-3 rounded-2xl border-l-4 border-rosy bg-blush/70 px-5 py-4">
              <Quote className="h-5 w-5 shrink-0 text-rosy-deep" aria-hidden="true" />
              <p className="font-accent text-xl italic leading-snug text-cocoa">{aboutContent.quote}</p>
            </blockquote>
          </div>
        </div>

        {/* 3 giá trị cốt lõi — bấm để xem thêm */}
        <div className="mt-10 grid gap-3 sm:mt-16 md:grid-cols-3 md:gap-5">
          {coreValues.map((v) => {
            const Icon = valueIcons[v.key];
            return (
              <button
                key={v.key}
                type="button"
                onClick={() => setOpenValue(v)}
                className="card tappable group flex items-center gap-4 p-4 text-left md:block md:p-7"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-blush text-rosy-deep transition-colors group-hover:bg-rosy-deep group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </span>
                <span className="block min-w-0 flex-1">
                  <span className="block text-lg font-bold text-cocoa md:mt-4 md:text-xl">{v.title}</span>
                  <span className="mt-0.5 block text-sm font-semibold text-rosy-deep md:mt-1">{v.subtitle}</span>
                  <span className="mt-2 hidden text-sm sm:text-[15px] leading-relaxed text-cocoa-muted md:block">{v.desc}</span>
                  <span className="mt-4 hidden items-center gap-1 text-sm font-semibold text-rosy-deep md:inline-flex">
                    Xem thêm <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </span>
                <ArrowRight className="h-5 w-5 shrink-0 text-rosy-deep md:hidden" aria-hidden="true" />
              </button>
            );
          })}
        </div>

        {/* Tại sao chúng ta nên được lắng nghe? */}
        <div className="reveal mt-12 overflow-hidden rounded-[2rem] bg-blush sm:mt-16">
          <div className="grid gap-6 p-5 sm:gap-8 sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-4">
              <p className="eyebrow">Khảo sát của dự án</p>
              <h3 className="mt-2 text-2xl font-bold leading-snug sm:text-3xl">Tại sao chúng ta nên được lắng nghe?</h3>
              <p className="mt-3 text-sm text-cocoa-muted">{surveyStats.source}</p>
              <button type="button" onClick={() => setChartsOpen(true)} className="btn-ghost mt-5 !py-3">
                <BarChart3 className="h-4 w-4" />
                Xem biểu đồ khảo sát
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-8">
              {surveyStats.highlights.map((s) => (
                <div key={s.value} className="rounded-3xl bg-paper p-4 shadow-soft sm:p-6">
                  <p className="text-4xl font-extrabold tracking-tight text-rosy-deep sm:text-6xl" data-tabular-nums>
                    {s.value}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-cocoa sm:mt-3 sm:text-[15px]">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Đội ngũ 7 thành viên */}
        <div id="team" className="mt-14 sm:mt-20">
          <div className="reveal flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">Đội ngũ phát triển dự án · 7 thành viên Nhóm 14</p>
              <h3 className="mt-2 text-2xl font-bold sm:text-3xl">Những người đứng sau mỗi tiếng nói</h3>
            </div>
            <p className="hidden max-w-md text-sm sm:text-[15px] text-cocoa-muted md:block">Những sinh viên ULIS cùng chung tâm huyết tạo nên một góc phòng thu ấm áp và an toàn cho cộng đồng.</p>
          </div>

          <div ref={teamRef} className="snap-row -mx-4 mt-6 flex gap-4 sm:mt-8 overflow-x-auto px-4 pb-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 md:grid-cols-4 lg:grid-cols-7">
            {members.map((m) => (
              <button
                key={m.name}
                type="button"
                onClick={() => setOpenMember(m)}
                className="card tappable flex w-[11.5rem] shrink-0 flex-col items-center px-4 pb-5 pt-6 text-center sm:w-auto lg:px-2 xl:px-3"
              >
                <Avatar member={m} />
                <p className="mt-4 text-sm sm:text-[15px] font-bold leading-snug text-cocoa">{m.name}</p>
                <p className="mt-1 line-clamp-3 text-sm font-medium leading-snug text-rosy-deep">{m.role}</p>
                <p className="mt-2 text-xs text-cocoa-muted">{m.major}</p>
              </button>
            ))}
          </div>
          <CarouselDots rowRef={teamRef} count={members.length} label="Chuyển giữa các thành viên" className="sm:hidden" />
        </div>
      </div>

      {/* Cửa sổ nhỏ: giá trị cốt lõi */}
      <Sheet open={!!openValue} onClose={() => setOpenValue(null)} eyebrow="Giá trị cốt lõi" title={openValue?.title} size="sm">
        {openValue && (
          <>
            <p className="text-base font-semibold text-rosy-deep">{openValue.subtitle}</p>
            <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-cocoa">{openValue.desc}</p>
            <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-cocoa-muted">{openValue.more}</p>
          </>
        )}
      </Sheet>

      {/* Cửa sổ nhỏ: thành viên */}
      <Sheet open={!!openMember} onClose={() => setOpenMember(null)} eyebrow="Thành viên Nhóm 14" title={openMember?.name} size="sm">
        {openMember && (
          <div className="text-center">
            <Avatar member={openMember} size="lg" />
            <p className="mt-5 text-lg font-bold text-rosy-deep">{openMember.role}</p>
            <p className="mt-1 text-sm sm:text-[15px] text-cocoa-muted">Ngành {openMember.major} · ULIS</p>
            {openMember.isLeader && <p className="mt-3 inline-flex rounded-full bg-blush px-3 py-1 text-sm font-semibold text-rosy-deep">Nhóm trưởng dự án</p>}
          </div>
        )}
      </Sheet>

      {/* Cửa sổ nhỏ: biểu đồ khảo sát */}
      <Sheet open={chartsOpen} onClose={() => setChartsOpen(false)} eyebrow="Dữ liệu khảo sát thực tế tại ULIS" title="Tiếng nói từ 70 sinh viên ULIS" size="xl">
        <div className="grid gap-4 md:grid-cols-2">
          {surveyStats.charts.map((c) => (
            <figure key={c.img} className="rounded-2xl border border-line bg-white p-4">
              <figcaption className="text-sm font-semibold text-cocoa">{c.title}</figcaption>
              <p className="mt-1 text-sm font-medium text-rosy-deep">{c.note}</p>
              <img src={c.img} alt={c.title} className="mt-3 w-full rounded-xl" loading="lazy" />
            </figure>
          ))}
        </div>
        <p className="mt-4 text-sm text-cocoa-muted">{surveyStats.source}</p>
      </Sheet>
    </section>
  );
}
