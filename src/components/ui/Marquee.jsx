// Chữ chạy ngang từ phải sang trái khi dài hơn khung (khách chọn 18/12 cho tên bài ở thanh "Giới thiệu dự án").
// Vừa khung thì đứng yên. Rê chuột vào thì dừng để đọc. Máy bật "giảm chuyển động" thì không chạy, cắt bằng dấu "…".
import React, { useLayoutEffect, useRef, useState } from 'react';

const GAP = 48; // khoảng trống giữa hai lượt chữ (px)
const SPEED = 40; // tốc độ chạy (px mỗi giây)

export default function Marquee({ text, className = '' }) {
  const boxRef = useRef(null);
  const textRef = useRef(null);
  const [duration, setDuration] = useState(0); // 0 = không chạy

  useLayoutEffect(() => {
    const box = boxRef.current;
    if (!box) return undefined;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    let alive = true;
    const measure = () => {
      // Đọc lại textRef mỗi lần đo: khi chuyển sang chế độ chạy, React đổi phần tử chữ bên trong
      const span = textRef.current;
      if (!alive || !span) return;
      // Bề rộng thật của chữ (khi đang chạy, mỗi lượt chữ có thêm khoảng trống GAP phía sau)
      const textWidth = span.offsetWidth - (span.dataset.pad ? GAP : 0);
      const run = !reduce?.matches && textWidth > box.clientWidth + 1;
      setDuration(run ? (textWidth + GAP) / SPEED : 0);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(box);
    document.fonts?.ready.then(measure); // font Be Vietnam Pro tải xong thì chữ đổi bề rộng
    reduce?.addEventListener?.('change', measure);
    return () => {
      alive = false;
      ro.disconnect();
      reduce?.removeEventListener?.('change', measure);
    };
  }, [text]);

  const running = duration > 0;
  return (
    <p ref={boxRef} className={`marquee ${running ? 'is-running' : 'truncate'} ${className}`} title={text}>
      {running ? (
        <span className="marquee-track" style={{ '--marquee-duration': `${duration}s`, '--marquee-gap': `${GAP}px` }}>
          <span ref={textRef} data-pad="1">{text}</span>
          <span aria-hidden="true">{text}</span>
        </span>
      ) : (
        <span ref={textRef}>{text}</span>
      )}
    </p>
  );
}
