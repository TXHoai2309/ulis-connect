// "Hôm nay bạn thấy thế nào?" (gợi ý tập podcast) + bài hít thở 4-7-8 trong cửa sổ nhỏ.
// Hai ý làm thêm, khách đồng ý 11/12/2026 ("làm sáng tạo miễn phù hợp với page").
// Theo góp ý rà soát 11/12: không đứng thành section riêng nữa — đặt gọn trong THE PODCAST ROOM.
import React, { useEffect, useRef, useState } from 'react';
import { Wind, Play, Pause, Square, Loader2, Volume2, VolumeX, BookOpenText } from 'lucide-react';
import { moods, podcastEpisodes } from '../data/projectData';
import { trackEvent } from '../lib/analytics';
import { usePlayer, formatTime } from '../lib/player';
import Sheet from './ui/Sheet';

/** Thanh phát số podcast được gợi ý — làm giống thanh "Miêu tả dự án" bản cũ (khách yêu cầu, anh chốt 12/12):
 *  ảnh bìa · nhãn + tên số · nút phát · thanh tua · thời gian/"Sắp phát sóng" · loa · Đọc (mở chi tiết số). */
function EpisodeBar({ ep, onRead }) {
  const { playTrack, isCurrent, isPlaying, isLoading, currentTime, duration, seek, toggleMute, muted } = usePlayer();
  const current = isCurrent(ep);
  const playing = current && isPlaying;
  const progress = current && duration ? (currentTime / duration) * 100 : 0;

  return (
    <div className="flex flex-1 items-center gap-3 rounded-2xl border border-line bg-paper/90 px-2.5 py-2 shadow-soft sm:gap-4 sm:px-4 sm:py-2.5">
      <img src={ep.coverImg} alt="" className="h-10 w-10 shrink-0 rounded-xl object-cover sm:h-11 sm:w-11" loading="lazy" />
      <div className="min-w-0 flex-1 lg:w-[34%] lg:flex-none">
        <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-rosy-deep">
          <span className="h-1.5 w-1.5 rounded-full bg-coral animate-onair" />
          {ep.badge}
        </p>
        <p className="truncate text-sm font-semibold text-cocoa" title={ep.title}>
          {ep.title}
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-1.5 lg:min-w-0 lg:flex-1 lg:gap-2">
        <button
          type="button"
          onClick={() => playTrack(ep)}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-rosy-deep text-white shadow-button transition-transform hover:bg-rosy-ink active:scale-95"
          aria-label={playing ? `Tạm dừng ${ep.title}` : `Nghe ${ep.title}`}
        >
          {current && isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : playing ? <Pause className="h-5 w-5 fill-current" /> : <Play className="ml-0.5 h-5 w-5 fill-current" />}
        </button>
        <div className="hidden min-w-0 flex-1 items-center gap-3 lg:flex">
          <input
            type="range"
            min="0"
            max={current && duration ? duration : 1}
            step="0.1"
            value={current ? currentTime : 0}
            disabled={!current || !duration}
            onChange={(e) => seek(Number(e.target.value))}
            style={{ '--progress': `${progress}%` }}
            className="range w-full"
            aria-label={`Thanh thời lượng ${ep.title}`}
          />
          <span className="shrink-0 text-xs font-medium text-cocoa-muted" data-tabular-nums>
            {ep.audio ? `${formatTime(current ? currentTime : 0)} / ${current ? formatTime(duration) : '--:--'}` : 'Sắp phát sóng'}
          </span>
        </div>
        <button
          type="button"
          onClick={toggleMute}
          className="hidden h-11 w-11 shrink-0 place-items-center rounded-full text-cocoa-muted transition-colors hover:bg-blush hover:text-cocoa lg:grid"
          aria-label={muted ? 'Bật tiếng' : 'Tắt tiếng'}
        >
          {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
        </button>
        <button type="button" onClick={onRead} className="btn-ghost shrink-0 !min-h-[44px] !px-3 !py-2" aria-label={`Đọc giới thiệu ${ep.title}`}>
          <BookOpenText className="h-4 w-4" />
          <span className="hidden xl:inline">Đọc</span>
        </button>
      </div>
    </div>
  );
}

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

  // đóng cửa sổ thì dừng hẳn
  useEffect(() => () => clearInterval(timer.current), []);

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
    <div className="flex flex-col items-center text-center">
      <p className="max-w-sm text-sm sm:text-[15px] text-cocoa-muted">
        Nhịp thở 4-7-8: hít vào 4 giây, giữ 7 giây, thở ra 8 giây. Làm 3 vòng, khoảng một phút. Đây là bài thư giãn nhẹ, không thay thế tư vấn tâm lý.
      </p>

      <div className="relative my-7 grid h-48 w-48 place-items-center sm:h-52 sm:w-52" aria-live="polite">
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

/** Thanh "Hôm nay tâm trạng của bạn thế nào?" gọn, đặt trên danh sách tập trong THE PODCAST ROOM. */
export default function MoodBar({ onOpenEpisode }) {
  const [mood, setMood] = useState(null);
  const [breathOpen, setBreathOpen] = useState(false);
  const ep = mood ? podcastEpisodes.find((e) => e.moods.includes(mood.key)) : null;

  return (
    <div className="reveal mb-8 rounded-[1.75rem] border border-line bg-paper/80 p-5 shadow-soft sm:p-6">
      {/* Máy tính: tên mục + câu dẫn | nút hít thở trên cùng một hàng, các nút tâm trạng trải hết chiều ngang bên dưới.
          Điện thoại: nút hít thở xuống cuối. */}
      <div className="flex flex-col gap-4 lg:grid lg:grid-cols-[1fr_auto] lg:items-start lg:gap-x-6">
        <div className="min-w-0">
          {/* Tên mục + câu dẫn theo nhận xét khách 13/12 */}
          <p className="text-lg font-bold text-cocoa sm:text-xl">Hôm nay tâm trạng của bạn thế nào?</p>
          <p className="mt-0.5 text-sm text-cocoa-muted sm:text-[15px]">Mỗi lựa chọn là một món quà nhỏ. Hãy chọn điều gần với bạn nhất, chúng mình sẽ luôn đồng hành cùng bạn.</p>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap lg:col-span-2 lg:row-start-2" role="group" aria-label="Chọn tâm trạng">
          {moods.map((m) => (
            <button
              key={m.key}
              type="button"
              onClick={() => {
                setMood(m);
                trackEvent(`tam-trang-${m.key}`, `Chọn tâm trạng: ${m.label}`);
              }}
              aria-pressed={mood?.key === m.key}
              className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-2xl border px-2.5 py-1.5 text-left text-sm font-medium leading-snug transition-all sm:gap-2 sm:rounded-full sm:px-3.5 ${
                mood?.key === m.key ? 'border-rosy-deep bg-rosy-deep text-white shadow-button' : 'border-line bg-white text-cocoa hover:border-rosy hover:bg-blush'
              }`}
            >
              <span aria-hidden="true">{m.emoji}</span>
              {m.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setBreathOpen(true)}
          className="order-last inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start rounded-full border border-rosy/60 bg-blush px-4 text-sm font-semibold text-rosy-deep transition-colors hover:bg-white lg:order-none lg:col-start-2 lg:row-start-1"
        >
          <Wind className="h-4 w-4 shrink-0" />
          Dành một phút cho chính mình
        </button>
      </div>

      <div aria-live="polite">
        {mood && ep && (
          <div key={mood.key} className="mt-4 flex animate-fadeIn flex-col gap-3 border-t border-line pt-4">
            <p className="text-sm font-medium text-cocoa">{mood.reply}</p>
            <EpisodeBar ep={ep} onRead={() => onOpenEpisode(ep)} />
          </div>
        )}
      </div>

      <Sheet open={breathOpen} onClose={() => setBreathOpen(false)} eyebrow="Dành một phút cho chính mình" title="Chậm lại một chút nhé" size="sm">
        {breathOpen && <Breathing />}
      </Sheet>
    </div>
  );
}
