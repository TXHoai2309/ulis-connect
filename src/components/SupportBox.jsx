// Khung hỗ trợ khẩn cấp — đặt cạnh Hòm thư và sau khi gửi tâm sự (SPEC §6.6a).
import React from 'react';
import { LifeBuoy, Phone } from 'lucide-react';
import { supportContacts } from '../data/projectData';

export default function SupportBox({ className = '' }) {
  return (
    <aside className={`rounded-2xl border border-rosy/40 bg-paper p-4 sm:p-5 ${className}`} aria-label="Hỗ trợ khi bạn đang quá tải">
      <p className="flex items-center gap-2 text-[15px] font-bold text-cocoa">
        <LifeBuoy className="h-5 w-5 text-rosy-deep" />
        Bạn đang thấy quá tải?
      </p>
      <p className="mt-1.5 text-sm leading-relaxed text-cocoa-muted">
        Hòm thư không phải kênh khẩn cấp. Nếu bạn đang gặp khủng hoảng hoặc có ý nghĩ làm hại bản thân, hãy liên hệ ngay:
      </p>
      <ul className="mt-3 space-y-2">
        {supportContacts.map((c) => (
          <li key={c.name} className="flex items-start gap-2.5 text-sm">
            <Phone className="mt-0.5 h-4 w-4 shrink-0 text-rosy-deep" />
            <span>
              <span className="font-semibold text-cocoa">{c.name}: </span>
              {c.href ? (
                <a href={c.href} className="-my-3 inline-block py-3 font-semibold text-rosy-deep underline underline-offset-2">
                  {c.detail}
                </a>
              ) : (
                <span className="text-cocoa-muted">{c.detail}</span>
              )}
            </span>
          </li>
        ))}
      </ul>
    </aside>
  );
}
