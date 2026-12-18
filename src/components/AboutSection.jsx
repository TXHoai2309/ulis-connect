import React, { useRef, useState } from 'react';
import { Headphones, MessageCircleHeart, Users, BarChart3, Star, ArrowRight, Sparkles } from 'lucide-react';
import { aboutContent, coreValues, members, surveyStats } from '../data/projectData';
import SurveyChart from './SurveyChart';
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
    <section id="about" className="relative bg-shell py-9 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Bố cục 3 cột theo ảnh anh gửi 12/12: giới thiệu · ảnh polaroid · thẻ số liệu khảo sát */}
        {/* Mục này KHÔNG dùng class "reveal" (chữ trượt lên khi cuộn) — anh yêu cầu bỏ 13/12, chỉ riêng mục Về dự án */}
        <div className="grid items-center gap-8 sm:gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <p className="eyebrow">
              <span className="h-2 w-2 rounded-full bg-coral" />
              {aboutContent.eyebrow}
            </p>
            <h2 className="section-title mt-4 !leading-[1.08] lg:!text-[2.25rem]">
              {/* Xuống dòng sau dấu phẩy: "A Comforting Space," / "Meaningful Moments Together." */}
              {aboutContent.title.split(', ').map((part, i, arr) => (
                <span key={part} className="block">{i < arr.length - 1 ? `${part},` : part}</span>
              ))}
            </h2>
            {/* Bản dịch tiếng Việt cỡ nhỏ dưới tiêu đề (khách 18/12) */}
            <p className="mt-2.5 font-accent text-sm italic leading-snug text-rosy-deep sm:text-base">{aboutContent.titleVi}</p>
            <p className="mt-5 text-[16px] leading-relaxed text-cocoa-muted sm:text-base">
              <strong className="font-bold text-cocoa">ULIS Connect</strong> {aboutContent.intro}
            </p>
            <blockquote className="mt-6 border-l-2 border-rosy-deep pl-4">
              <p className="font-accent text-lg italic leading-snug text-cocoa">“{aboutContent.quote}”</p>
            </blockquote>
            <a href="#benefits" className="btn-primary mt-7">
              Xem quyền lợi của bạn
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="lg:col-span-4">
            <figure className="relative mx-auto max-w-[18rem] rotate-1 rounded-md bg-paper p-3.5 pb-5 shadow-lift transition-transform duration-500 hover:rotate-0 sm:max-w-md">
              <div className="washi absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-1 rounded-sm" aria-hidden="true" />
              <img src="./assets/team-cover.webp" alt="7 thành viên Nhóm 14 trước biển ULIS – Đại học Ngoại ngữ" className="aspect-[5/4] w-full object-cover" loading="lazy" />
              <figcaption className="mt-3.5 whitespace-nowrap text-center font-accent text-lg italic text-cocoa sm:text-xl">Listen. Share. Connect ♡</figcaption>
            </figure>
          </div>

          {/* Tại sao chúng ta cần được lắng nghe? — số liệu giữ nguyên font, chữ mô tả to (anh chốt 12/12).
              13/12: thu gọn thẻ (tiêu đề 1 dòng, bớt khoảng đệm) để cao gần bằng cột chữ, ba cột cân nhau. */}
          <div className="md:col-span-2 lg:col-span-4">
            <div className="rounded-[2rem] border border-line bg-paper/70 p-6 shadow-soft">
              <div className="flex items-center justify-between gap-3 border-b border-line pb-3.5">
                <h3 className="text-[14px] font-bold uppercase tracking-[0.1em] text-cocoa sm:text-sm">{surveyStats.heading}</h3>
                <Sparkles className="h-5 w-5 shrink-0 text-rosy-deep" aria-hidden="true" />
              </div>
              <div className="divide-y divide-line">
                {surveyStats.highlights.map((s) => (
                  <div key={s.value} className="py-4">
                    <p className="text-5xl font-extrabold leading-none tracking-tight text-rosy-deep sm:text-[3.25rem]" data-tabular-nums>
                      {s.value}
                    </p>
                    <p className="mt-2 text-[16px] leading-snug text-cocoa sm:text-[18px]">{s.label}</p>
                  </div>
                ))}
              </div>
              <p className="border-t border-line pt-3.5 text-[14px] italic leading-snug text-cocoa-muted">{surveyStats.source}</p>
              <button type="button" onClick={() => setChartsOpen(true)} className="mt-1 -mb-2 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-rosy-deep hover:underline">
                <BarChart3 className="h-4 w-4" />
                Xem biểu đồ
              </button>
            </div>
          </div>
        </div>

        {/* 3 giá trị cốt lõi — bấm để xem thêm */}
        <div className="mt-10 grid gap-3 sm:mt-12 md:grid-cols-3 md:gap-5">
          {coreValues.map((v) => {
            const Icon = valueIcons[v.key];
            return (
              <button
                key={v.key}
                type="button"
                onClick={() => setOpenValue(v)}
                className="card tappable group flex items-center gap-4 p-4 text-left md:block md:p-6"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-blush text-rosy-deep transition-colors group-hover:bg-rosy-deep group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </span>
                <span className="block min-w-0 flex-1">
                  <span className="block text-lg font-bold text-cocoa md:mt-4 md:text-xl">{v.title}</span>
                  <span className="mt-0.5 block text-sm font-semibold text-rosy-deep md:mt-1">{v.subtitle}</span>
                  <span className="mt-2 hidden text-sm sm:text-[16px] leading-relaxed text-cocoa-muted md:block">{v.desc}</span>
                  <span className="mt-4 hidden items-center gap-1 text-sm font-semibold text-rosy-deep md:inline-flex">
                    Xem thêm <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </span>
                <ArrowRight className="h-5 w-5 shrink-0 text-rosy-deep md:hidden" aria-hidden="true" />
              </button>
            );
          })}
        </div>

        {/* Đội ngũ 7 thành viên */}
        <div id="team" className="mt-14 sm:mt-16">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">Đội ngũ phát triển dự án · 7 thành viên Nhóm 14</p>
              <h3 className="mt-2 text-2xl font-bold sm:text-3xl">Những cá nhân tạo nên mỗi tiếng nói</h3>
            </div>
            <p className="hidden max-w-md text-sm sm:text-[16px] text-cocoa-muted md:block">Những sinh viên ULIS cùng chung tâm huyết tạo nên một góc phòng thu ấm áp và an toàn cho cộng đồng.</p>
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
                <p className="mt-4 text-sm sm:text-[16px] font-bold leading-snug text-cocoa">{m.name}</p>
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
            {openValue.detail ? (
              // Nội dung chi tiết theo nhận xét khách 12/12: các ý có tiêu đề in đậm, đánh số nếu cần
              <ol className="mt-3 space-y-3 text-sm leading-relaxed sm:text-[16px]">
                {openValue.detail.items.map((it, i) => (
                  <li key={it.text.slice(0, 24)} className={`flex gap-2.5 ${it.muted ? 'text-cocoa-muted' : 'text-cocoa'}`}>
                    {openValue.detail.numbered && (
                      <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-rosy-deep text-xs font-bold text-white">{i + 1}</span>
                    )}
                    <p>
                      {it.label && <strong className="font-semibold text-cocoa">{it.label}: </strong>}
                      {it.text}
                    </p>
                  </li>
                ))}
              </ol>
            ) : (
              <>
                <p className="mt-3 text-sm sm:text-[16px] leading-relaxed text-cocoa">{openValue.desc}</p>
                <p className="mt-3 text-sm sm:text-[16px] leading-relaxed text-cocoa-muted">{openValue.more}</p>
              </>
            )}
          </>
        )}
      </Sheet>

      {/* Cửa sổ nhỏ: thành viên */}
      <Sheet open={!!openMember} onClose={() => setOpenMember(null)} eyebrow="Thành viên Nhóm 14" title={openMember?.name} size="sm">
        {openMember && (
          <div className="text-center">
            <Avatar member={openMember} size="lg" />
            <p className="mt-5 text-lg font-bold text-rosy-deep">{openMember.role}</p>
            <p className="mt-1 text-sm sm:text-[16px] text-cocoa-muted">Ngành {openMember.major} · ULIS</p>
            {openMember.isLeader && <p className="mt-3 inline-flex rounded-full bg-blush px-3 py-1 text-sm font-semibold text-rosy-deep">Nhóm trưởng dự án</p>}
          </div>
        )}
      </Sheet>

      {/* Cửa sổ nhỏ: biểu đồ khảo sát */}
      <Sheet open={chartsOpen} onClose={() => setChartsOpen(false)} eyebrow="Dữ liệu khảo sát thực tế tại ULIS" title="Tiếng nói từ 70 sinh viên ULIS" size="xl">
        <div className="grid gap-4 md:grid-cols-2">
          {surveyStats.charts.map((c) => (
            <SurveyChart key={c.id} chart={c} total={surveyStats.total} />
          ))}
        </div>
        <p className="mt-4 text-sm text-cocoa-muted">{surveyStats.source}</p>
      </Sheet>
    </section>
  );
}
