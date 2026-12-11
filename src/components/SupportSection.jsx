// Dải "Bạn đang thấy quá tải?" — tách riêng ngay dưới Hòm thư cho dễ đọc (anh chốt 11/12).
// Không có trong file Ý kiến; nhóm thêm vì trang nói về sức khoẻ tinh thần. Số liên hệ: supportContacts trong projectData.js.
import React from 'react';
import { LifeBuoy, Phone, MapPin } from 'lucide-react';
import { supportContacts } from '../data/projectData';

export default function SupportSection() {
  return (
    <section id="ho-tro" aria-labelledby="ho-tro-title" className="bg-blush pb-14 sm:pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] bg-shell p-6 shadow-soft sm:p-8">
          <div className="md:flex md:items-center md:gap-8">
            <h2 id="ho-tro-title" className="flex shrink-0 items-center gap-3 text-xl font-bold text-cocoa sm:text-2xl">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-blush text-rosy-deep" aria-hidden="true">
                <LifeBuoy className="h-5 w-5" />
              </span>
              Bạn đang thấy quá tải?
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-cocoa-muted md:mt-0">
              Hòm thư không phải kênh khẩn cấp. Nếu bạn đang gặp khủng hoảng hoặc có ý nghĩ làm hại bản thân, hãy liên hệ ngay:
            </p>
          </div>
          <ul className="mt-5 grid gap-3 sm:grid-cols-3 sm:mt-6">
            {supportContacts.map((c) => {
              const inner = (
                <>
                  <span className="text-sm leading-snug text-cocoa-muted">{c.name}</span>
                  {c.href ? (
                    <span className="flex items-center gap-2 whitespace-nowrap text-2xl font-extrabold tracking-tight text-rosy-deep" data-tabular-nums>
                      <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
                      {c.detail}
                    </span>
                  ) : (
                    <span className="flex items-start gap-2 text-sm font-semibold leading-snug text-cocoa">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-rosy-deep" aria-hidden="true" />
                      {c.detail}
                    </span>
                  )}
                </>
              );
              const box = 'flex h-full flex-col justify-between gap-3 rounded-2xl bg-paper p-4 sm:p-5';
              return (
                <li key={c.name}>
                  {c.href ? (
                    <a href={c.href} className={`${box} transition-colors hover:bg-white`} aria-label={`Gọi ${c.name}: ${c.detail}`}>
                      {inner}
                    </a>
                  ) : (
                    <div className={box}>{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
