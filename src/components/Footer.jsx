// Liên hệ — Footer 3 cột (file Ý kiến, Section 7).
import React from 'react';
import { MapPin, Phone, Mail, UserRound, ArrowUp, CalendarHeart, Headphones } from 'lucide-react';
import { projectInfo } from '../data/projectData';
import { siteConfig } from '../config';

const socialLabels = { facebook: 'Fanpage Facebook', tiktok: 'TikTok U-Podcast', spotify: 'Spotify U-Podcast' };

export default function Footer({ onOpenRegister }) {
  const socials = Object.entries(siteConfig.social).filter(([, url]) => url);

  return (
    <footer id="footer" className="relative bg-cocoa text-shell">
      {/* Chân trang hình chữ nhật, bỏ đường uốn lượn phía trên (nhận xét khách 12/12) */}
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-12 sm:px-6 lg:px-8 lg:pb-7 lg:pt-12">
        <div className="grid gap-8 border-b md:gap-10 border-white/15 pb-12 md:grid-cols-12 lg:pb-8">
          {/* Cột 1 — Nhận diện & đơn vị thực hiện */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <img src="./assets/logo.svg" alt="" className="h-16 w-auto brightness-0 invert lg:h-12" />
              <div>
                <p className="flex items-center gap-2 text-lg font-extrabold uppercase tracking-wide text-white lg:text-base">
                  ULIS Connect
                  <span className="rounded-full border border-white/30 px-2 py-0.5 text-xs font-semibold normal-case tracking-normal text-white/90">U-Podcast</span>
                </p>
                <p className="font-accent text-sm sm:text-base italic text-rosy-soft">Your stories, Our empathy</p>
              </div>
            </div>
            <dl className="mt-6 space-y-4 text-sm leading-relaxed text-white/90 sm:text-base lg:mt-5 lg:space-y-3 lg:text-[16px]">
              <div>
                <dt className="font-semibold text-white">Đơn vị thực hiện</dt>
                <dd>{projectInfo.group}</dd>
              </div>
              <div>
                <dt className="font-semibold text-white">Đơn vị phối hợp & bảo trợ chuyên môn</dt>
                <dd>
                  <ul className="mt-1 space-y-1 border-l-2 border-rosy pl-3">
                    {projectInfo.partners.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
          </div>

          {/* Cột 2 — Liên lạc trực tiếp */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-white">Thông tin liên lạc</h3>
            <ul className="mt-5 space-y-4 text-sm leading-relaxed text-white/90 sm:text-base lg:mt-4 lg:space-y-3 lg:text-[16px]">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-rosy-soft" />
                <span>
                  <strong className="block font-semibold text-white">Phòng thu trực tiếp</strong>
                  {projectInfo.location.studio} ({projectInfo.location.address})
                </span>
              </li>
              <li className="flex gap-3">
                <UserRound className="mt-0.5 h-5 w-5 shrink-0 text-rosy-soft" />
                <span>
                  <strong className="font-semibold text-white">Người phụ trách (Nhóm trưởng):</strong> {projectInfo.leader.name}
                </span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-rosy-soft" />
                <a href={projectInfo.leader.phoneHref} className="-my-2.5 py-2.5 hover:text-white">
                  Hotline / Zalo: <strong className="font-semibold text-white">{projectInfo.leader.phone}</strong>
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-rosy-soft" />
                <a href={`mailto:${projectInfo.leader.email}`} className="-my-2.5 break-all py-2.5 hover:text-white">
                  Email: <strong className="font-semibold text-white">{projectInfo.leader.email}</strong>
                </a>
              </li>
            </ul>
          </div>

          {/* Cột 3 — Mạng xã hội (chỉ hiện kênh có thật) + mã QR */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-white">Kết nối cùng chúng mình</h3>
            {socials.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2.5">
                {socials.map(([key, url]) => (
                  <a key={key} href={url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center rounded-full border border-white/25 px-4 text-sm font-semibold text-white transition-colors hover:bg-white/10">
                    {socialLabels[key]}
                  </a>
                ))}
              </div>
            )}
            <div className="mt-5 hidden items-center gap-4 rounded-2xl bg-white/10 p-3 md:flex md:flex-col md:items-start xl:flex-row xl:items-center">
              <img src="./assets/qr-web.png" alt="Mã QR mở web ULIS Connect" className="h-24 w-24 shrink-0 rounded-xl bg-white p-1.5 lg:h-20 lg:w-20" loading="lazy" />
              <p className="text-sm leading-snug text-white/85">Quét mã để mở ULIS Connect trên điện thoại, hoặc chia sẻ cho bạn bè.</p>
            </div>
            <button type="button" onClick={() => onOpenRegister()} className="mt-4 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-rosy-soft underline underline-offset-4 hover:text-white">
              <CalendarHeart className="h-4 w-4" />
              Đăng ký tham gia hoạt động
            </button>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-5 pt-8 sm:flex-row lg:pt-6">
          <p className="text-center font-accent text-xl italic text-rosy-soft sm:text-left sm:text-3xl lg:text-2xl">Mỗi câu chuyện đều xứng đáng được lắng nghe.</p>
          <div className="flex items-center gap-4">
            <span className="text-sm text-white/80">© 2026 ULIS Connect · Nhóm 14</span>
            <a href="#hero" className="grid h-11 w-11 place-items-center rounded-full border border-white/25 text-white transition-colors hover:bg-white/10" aria-label="Lên đầu trang">
              <ArrowUp className="h-5 w-5" />
            </a>
          </div>
        </div>

        {/* Bảo quyền audio — dòng cuối cùng của trang (khách muốn thêm 18/12, anh chọn để ở chân trang) */}
        <p className="mt-6 flex gap-2.5 rounded-2xl bg-white/[0.06] px-4 py-3 text-sm leading-relaxed text-white/75 lg:mt-5">
          <Headphones className="mt-0.5 h-4 w-4 shrink-0 text-rosy-soft" aria-hidden="true" />
          <span>
            <strong className="font-semibold text-white/90">{projectInfo.audioCopyright.title}:</strong> {projectInfo.audioCopyright.text}
          </span>
        </p>
      </div>
    </footer>
  );
}
