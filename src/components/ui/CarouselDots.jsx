// Chỉ báo cho hàng thẻ vuốt ngang trên điện thoại: ‹ ● ○ ○ 1/5 ›
import React, { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function CarouselDots({ rowRef, count, label, className = '' }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return undefined;
    const update = () => {
      const items = Array.from(row.children);
      if (!items.length) return;
      if (row.scrollLeft + row.clientWidth >= row.scrollWidth - 4) {
        setIndex(items.length - 1);
        return;
      }
      const left = row.getBoundingClientRect().left + 16;
      let best = 0;
      let bestDist = Infinity;
      items.forEach((el, i) => {
        const d = Math.abs(el.getBoundingClientRect().left - left);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      });
      setIndex(best);
    };
    update();
    row.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      row.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [rowRef]);

  const go = useCallback(
    (i) => {
      const row = rowRef.current;
      const el = row?.children[i];
      if (!el) return;
      row.scrollBy({ left: el.getBoundingClientRect().left - row.getBoundingClientRect().left - 16, behavior: 'smooth' });
    },
    [rowRef]
  );

  const btn = 'grid h-11 w-11 place-items-center rounded-full border border-line bg-paper text-rosy-deep transition-colors hover:bg-white disabled:opacity-35';

  return (
    <div className={`mt-3 flex items-center justify-center gap-4 ${className}`} role="group" aria-label={label}>
      <button type="button" className={btn} onClick={() => go(index - 1)} disabled={index === 0} aria-label="Thẻ trước">
        <ChevronLeft className="h-5 w-5" />
      </button>
      <div className="flex items-center gap-1.5" aria-hidden="true">
        {Array.from({ length: count }).map((_, i) => (
          <span key={i} className={`h-2 rounded-full transition-all duration-300 ${i === index ? 'w-5 bg-rosy-deep' : 'w-2 bg-rosy/50'}`} />
        ))}
      </div>
      <span className="text-sm font-semibold text-cocoa-muted" data-tabular-nums>
        {index + 1}/{count}
      </span>
      <button type="button" className={btn} onClick={() => go(index + 1)} disabled={index === count - 1} aria-label="Thẻ sau">
        <ChevronRight className="h-5 w-5" />
      </button>
    </div>
  );
}
