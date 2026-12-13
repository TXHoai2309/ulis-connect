import React from 'react';
import { BookOpen, Briefcase, UserRound, Wallet, Users, House, Ellipsis } from 'lucide-react';

// Biểu đồ khảo sát vẽ bằng code, thay ảnh chụp Google Forms (anh chốt 13/12).
// Dạng biểu đồ chọn theo skill dataviz (choosing-a-form.md):
//   diverging — thang đồng ý ↔ không đồng ý, xoay quanh "trung lập"
//   ranked    — các lý do xếp từ cao xuống, một màu, nhấn 2 lý do đầu
//   split     — một thanh chia phần cho một tổng duy nhất
// Màu: hai nhánh đã chạy validate_palette.js --ordinal (đạt). Chữ luôn dùng màu chữ của web, không dùng màu dữ liệu.
const TONES = {
  deep: { bg: '#8A5A5A', ink: '#FFFFFF' },
  rosy: { bg: '#C48A8A', ink: '#FFFFFF' },
  neutral: { bg: '#E3DBD6', ink: '#4A3434' },
  'neutral-light': { bg: '#EFEAE6', ink: '#4A3434' },
  cool: { bg: '#8FB0C7', ink: '#1F2F3A' },
  'cool-deep': { bg: '#4F7A99', ink: '#FFFFFF' },
};

const ICONS = { study: BookOpen, work: Briefcase, self: UserRound, money: Wallet, people: Users, home: House, other: Ellipsis };

const pctNum = (count, total) => Math.round((count / total) * 1000) / 10;
const pct = (count, total) => `${String(pctNum(count, total)).replace('.', ',')}%`;

/** Ô nhắc nổi khi rê chuột / bấm Tab vào một phần của biểu đồ. */
function Tip({ children }) {
  return (
    <span
      role="tooltip"
      className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 hidden -translate-x-1/2 whitespace-nowrap rounded-lg bg-cocoa px-2.5 py-1.5 text-xs font-medium text-white shadow-lift group-hover:block group-focus-visible:block"
    >
      {children}
    </span>
  );
}

/** Chú thích: ô màu + tên + số. Đây cũng là bảng số liệu cho người không phân biệt được màu. */
function Legend({ rows, total }) {
  return (
    <ul className="mt-5 space-y-2 text-sm">
      {rows.map((r) => (
        <li key={r.label} className={`flex items-start gap-2 ${r.count === 0 ? 'opacity-60' : ''}`}>
          <span className="mt-1 h-3 w-3 shrink-0 rounded-[3px]" style={{ background: TONES[r.tone].bg }} aria-hidden="true" />
          <span className="min-w-0 flex-1 text-cocoa-muted">{r.label}</span>
          <span className="shrink-0 font-semibold text-cocoa" data-tabular-nums>
            {pct(r.count, total)}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Một khối trong thanh chia phần; in % lên khối khi đủ chỗ. */
function Segment({ r, total, width }) {
  if (r.count === 0) return null;
  const t = TONES[r.tone];
  return (
    <span
      tabIndex={0}
      className="group relative flex h-full items-center justify-center outline-none first:rounded-l-lg last:rounded-r-lg focus-visible:ring-2 focus-visible:ring-rosy-deep focus-visible:ring-offset-2"
      style={{ width: `${width}%`, background: t.bg, color: t.ink }}
      aria-label={`${r.label}: ${r.count} bạn, ${pct(r.count, total)}`}
    >
      {width >= 9 && <span className="text-xs font-bold sm:text-sm" data-tabular-nums>{pct(r.count, total)}</span>}
      <Tip>
        {r.label} · {r.count} bạn ({pct(r.count, total)})
      </Tip>
    </span>
  );
}

function Diverging({ chart, total }) {
  const neg = chart.rows.filter((r) => r.side === 'neg');
  const mid = chart.rows.find((r) => r.side === 'mid');
  const pos = chart.rows.filter((r) => r.side === 'pos');
  const sum = (rs) => rs.reduce((a, r) => a + r.count, 0);
  const left = sum(neg) + mid.count / 2;
  const span = left + sum(pos) + mid.count / 2; // = total
  const centre = (left / span) * 100;
  return (
    <div className="mt-6">
      <div className="flex justify-between text-xs font-semibold text-cocoa-muted">
        <span>← Không đồng ý {pct(sum(neg), total)}</span>
        <span>Đồng ý {pct(sum(pos), total)} →</span>
      </div>
      <div className="relative mt-2">
        <div className="flex h-12 gap-[2px]">
          {[...neg, mid, ...pos].map((r) => (
            <Segment key={r.label} r={r} total={total} width={(r.count / span) * 100} />
          ))}
        </div>
        {/* Mốc giữa ("trung lập"): hai vạch nhỏ trên và dưới thanh, không đè lên số */}
        <span className="absolute -top-2 h-2 w-0.5 -translate-x-1/2 rounded-full bg-cocoa" style={{ left: `${centre}%` }} aria-hidden="true" />
        <span className="absolute -bottom-2 h-2 w-0.5 -translate-x-1/2 rounded-full bg-cocoa" style={{ left: `${centre}%` }} aria-hidden="true" />
      </div>
      <Legend rows={chart.rows} total={total} />
    </div>
  );
}

function Ranked({ chart, total }) {
  return (
    <ul className="mt-6 space-y-3.5">
      {chart.rows.map((r) => {
        const Icon = ICONS[r.icon] || Ellipsis;
        const strong = r.tone === 'deep';
        return (
          <li key={r.label} className="flex items-center gap-3">
            <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${strong ? 'bg-rosy-deep text-white' : 'bg-blush text-rosy-deep'}`} aria-hidden="true">
              <Icon className="h-[18px] w-[18px]" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <span className={strong ? 'font-semibold text-cocoa' : 'text-cocoa-muted'}>{r.label}</span>
                <span className={`shrink-0 text-cocoa ${strong ? 'font-bold' : 'font-medium'}`} data-tabular-nums>
                  {pct(r.count, total)}
                </span>
              </div>
              <span
                tabIndex={0}
                className="group relative mt-1.5 block h-3 w-full rounded-full bg-[#F3ECE8] outline-none focus-visible:ring-2 focus-visible:ring-rosy-deep"
                aria-label={`${r.label}: ${r.count} trên ${total} bạn, ${pct(r.count, total)}`}
              >
                <span className="block h-full rounded-full" style={{ width: `max(${(r.count / total) * 100}%, 6px)`, background: TONES[r.tone].bg }} />
                <Tip>
                  {r.count}/{total} bạn chọn “{r.label}”
                </Tip>
              </span>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function Split({ chart, total }) {
  return (
    <div className="mt-6">
      <div className="flex h-14 gap-[2px]">
        {chart.rows.map((r) => (
          <Segment key={r.label} r={r} total={total} width={(r.count / total) * 100} />
        ))}
      </div>
      <Legend rows={chart.rows} total={total} />
    </div>
  );
}

const FORMS = { diverging: Diverging, ranked: Ranked, split: Split };

export default function SurveyChart({ chart, total }) {
  const Form = FORMS[chart.type] || Ranked;
  return (
    <figure className="flex h-full flex-col rounded-2xl border border-line bg-paper p-5 sm:p-6">
      <figcaption>
        <p className="text-[15px] font-semibold leading-snug text-cocoa sm:text-base">{chart.title}</p>
        <p className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1">
          <span className="text-4xl font-extrabold tracking-tight text-rosy-deep" data-tabular-nums>{chart.value}</span>
          <span className="text-sm text-cocoa-muted">{chart.note}</span>
        </p>
      </figcaption>
      <Form chart={chart} total={total} />
      {chart.hint && <p className="mt-4 text-xs text-cocoa-muted">{chart.hint}</p>}
    </figure>
  );
}
