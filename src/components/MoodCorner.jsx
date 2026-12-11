// "Góc dừng chân": Hôm nay bạn thấy thế nào? (gợi ý tập podcast) + Góc hít thở 4-7-8.
// Hai ý làm thêm, khách đồng ý 11/12/2026 ("làm sáng tạo miễn phù hợp với page").
import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Wind, Play, Square } from 'lucide-react';
import { moods, podcastEpisodes } from '../data/projectData';
import { trackEvent } from '../lib/analytics';

const PHASES = [
  { key: 'in', label: 'Hít vào', seconds: 4, scale: 1 },
  { key: 'hold', label: 'Giữ hơi', seconds: 7, scale: 1 },
  { key: 'out', label: 'Thở ra', seconds: 8, scale: 0.55 },
];
const CYCLES = 3;

function Breathing() {
  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState(-1);
  const [count, setCount] = useState(0);
  const [cycle, setCycle] = useState(0);
  const timer = useRef(null);

  useEffect(() => {
    if (!running) return undefined;
    const p = PHASES[phase];
    if (!p) return undefined;
    setCount(p.seconds);
    let left = p.seconds;
    timer.current = setInterval(() => {
      left -= 1;
      if (left > 0) {
        setCount(left);
        return;
      }
      clearInterval(timer.current);
      if (phase < PHASES.length - 1) setPhase(phase + 1);
      else if (cycle + 1 < CYCLES) {
        setCycle(cycle + 1);
        setPhase(0);
      } else {
        setRunning(false);
        setPhase(-2); // xong
      }
    }, 1000);
    return () => clearInterval(timer.current);
  }, [running, phase, cycle]);

  const start = () => {
    trackEvent('goc-hit-tho', 'Bắt đầu góc hít thở');
    setCycle(0);
    setPhase(0);
    setRunning(true);
  };
  const stop = () => {
    clearInterval(timer.current);
    setRunning(false);
    setPhase(-1);
  };

  const p = PHASES[phase];
  const scale = p ? p.scale : 0.55;
  const duration = p ? p.seconds : 0.6;

  return (
    <div className="card reveal flex flex-col items-center p-6 text-center sm:p-8">
      <p className="eyebrow">
        <Wind className="h-4 w-4" />
        Góc hít thở 1 phút
      </p>
      <h3 className="mt-2 text-2xl font-bold">Chậm lại một chút nhé</h3>
      <p className="mt-2 max-w-sm text-[15px] text-cocoa-muted">Nhịp thở 4-7-8: hít vào 4 giây, giữ 7 giây, thở ra 8 giây. Làm 3 vòng, khoảng một phút.</p>

      <div className="relative my-6 grid h-44 w-44 place-items-center sm:my-7 sm:h-52 sm:w-52" aria-live="polite">
        <div className="absolute inset-0 rounded-full bg-blush" />
        <div
          className="absolute inset-3 rounded-full bg-gradient-to-br from-rosy to-rosy-deep shadow-lift"
          style={{ transform: `scale(${scale})`, transition: `transform ${duration}s ease-in-out` }}
        />
        <div className="relative text-white">
          {p ? (
            <>
              <p className="text-lg font-bold">{p.label}</p>
              <p className="text-4xl font-extrabold" data-tabular-nums>
                {count}
              </p>
              <p className="text-xs font-semibold text-white/90">
                Vòng {cycle + 1}/{CYCLES}
              </p>
            </>
          ) : (
            <p className="px-6 text-sm font-semibold text-white">{phase === -2 ? 'Bạn làm tốt lắm 🤍' : 'Sẵn sàng?'}</p>
          )}
        </div>
      </div>

      {running ? (
        <button type="button" onClick={stop} className="btn-ghost">
          <Square className="h-4 w-4" />
          Dừng lại
        </button>
      ) : (
        <button type="button" onClick={start} className="btn-primary">
          <Play className="h-4 w-4 fill-current" />
          {phase === -2 ? 'Thở thêm một lần' : 'Bắt đầu hít thở'}
        </button>
      )}
    </div>
  );
}

export default function MoodCorner({ onOpenEpisode, onOpenVoice }) {
  const [mood, setMood] = useState(null);
  const ep = mood ? podcastEpisodes.find((e) => e.moods.includes(mood.key)) : null;

  return (
    <section id="goc-dung-chan" className="relative bg-shell py-14 sm:py-24" aria-label="Góc dừng chân">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="card reveal p-6 sm:p-8 lg:col-span-7">
            <p className="eyebrow">
              <span className="h-2 w-2 rounded-full bg-coral" />
              Góc dừng chân
            </p>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Hôm nay bạn thấy thế nào?</h2>
            <p className="mt-2 text-[15px] text-cocoa-muted">Chọn điều gần với bạn nhất, tụi mình gợi ý một số podcast hợp tâm trạng.</p>

            <div className="mt-6 flex flex-wrap gap-2.5" role="group" aria-label="Chọn tâm trạng">
              {moods.map((m) => (
                <button
                  key={m.key}
                  type="button"
                  onClick={() => {
                    setMood(m);
                    trackEvent(`tam-trang-${m.key}`, `Chọn tâm trạng: ${m.label}`);
                  }}
                  aria-pressed={mood?.key === m.key}
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 text-[15px] font-medium transition-all ${
                    mood?.key === m.key ? 'border-rosy-deep bg-rosy-deep text-white shadow-button' : 'border-line bg-white text-cocoa hover:border-rosy hover:bg-blush'
                  }`}
                >
                  <span aria-hidden="true">{m.emoji}</span>
                  {m.label}
                </button>
              ))}
            </div>

            <div className="mt-6 min-h-[9rem]" aria-live="polite">
              {mood && ep ? (
                <div key={mood.key} className="animate-fadeIn">
                  <p className="text-[15px] font-medium text-cocoa">{mood.reply}</p>
                  <button
                    type="button"
                    onClick={() => onOpenEpisode(ep)}
                    className="group mt-3 flex w-full items-center gap-4 rounded-2xl bg-blush/70 p-3 text-left transition-colors hover:bg-blush"
                  >
                    <img src={ep.coverImg} alt="" className="h-16 w-16 shrink-0 rounded-xl object-cover" loading="lazy" />
                    <span className="min-w-0 flex-1">
                      <span className="text-xs font-bold uppercase tracking-wider text-rosy-deep">{ep.badge}</span>
                      <span className="block font-bold leading-snug text-cocoa">{ep.title}</span>
                    </span>
                    <ArrowRight className="h-5 w-5 shrink-0 text-rosy-deep transition-transform group-hover:translate-x-1" />
                  </button>
                  <button type="button" onClick={onOpenVoice} className="mt-3 text-sm font-semibold text-rosy-deep underline underline-offset-4">
                    Hoặc kể cho tụi mình nghe trong Hòm thư →
                  </button>
                </div>
              ) : (
                <p className="rounded-2xl border border-dashed border-line p-5 text-[15px] text-cocoa-muted">Chọn một tâm trạng ở trên nhé — không có câu trả lời nào là sai cả.</p>
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <Breathing />
          </div>
        </div>
      </div>
    </section>
  );
}
