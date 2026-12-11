import React, { useEffect, useState } from 'react';
import { Play, Pause, Mail, ArrowDown, Music2, BookOpenText, Loader2, MapPin } from 'lucide-react';
import { projectInfo, projectIntro } from '../data/projectData';
import { usePlayer, formatTime } from '../lib/player';
import { isAmbientRunning, onAmbientChange, toggleAmbient } from '../lib/ambient';
import SoundWave from './ui/SoundWave';
import Sheet from './ui/Sheet';

function IntroPlayer({ compact = false }) {
  const { playTrack, isCurrent, isPlaying, isLoading, currentTime, duration, seek } = usePlayer();
  const current = isCurrent(projectIntro);
  const playing = current && isPlaying;
  const progress = current && duration ? (currentTime / duration) * 100 : 0;

  return (
    <div className={`flex items-center gap-3 ${compact ? '' : 'sm:gap-4'}`}>
      <button
        type="button"
        onClick={() => playTrack(projectIntro)}
        className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-rosy-deep text-white shadow-button transition-transform hover:bg-rosy-ink active:scale-95"
        aria-label={playing ? 'Tạm dừng lời giới thiệu' : 'Nghe lời giới thiệu dự án'}
      >
        {current && isLoading ? (
          <Loader2 className="h-5 w-5 animate-spin" />
        ) : playing ? (
          <Pause className="h-5 w-5 fill-current" />
        ) : (
          <Play className="ml-0.5 h-5 w-5 fill-current" />
        )}
      </button>
      <div className="flex min-w-0 flex-1 items-center gap-3">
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
          aria-label="Thanh thời lượng lời giới thiệu"
        />
        <span className="shrink-0 text-xs font-medium text-cocoa-muted" data-tabular-nums>
          {projectIntro.audio ? `${formatTime(current ? currentTime : 0)} / ${current ? formatTime(duration) : '--:--'}` : 'Sắp lên sóng'}
        </span>
      </div>
    </div>
  );
}

export default function Hero({ onOpenVoice }) {
  const { isPlaying } = usePlayer();
  const [ambientOn, setAmbientOn] = useState(isAmbientRunning());
  const [introOpen, setIntroOpen] = useState(false);

  useEffect(() => onAmbientChange(setAmbientOn), []);

  return (
    <section id="hero" className="grain relative overflow-hidden bg-shell">
      {/* Mảng màu mềm phía sau */}
      <div className="pointer-events-none absolute -right-32 -top-24 h-[30rem] w-[30rem] rounded-full bg-blush blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-40 -left-24 h-[26rem] w-[26rem] rounded-full bg-sand blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-10 pt-8 sm:px-6 sm:pt-12 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:pb-14 lg:pt-16">
        {/* Bên trái: nội dung */}
        <div className="lg:col-span-7">
          <div className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-full border border-line bg-paper/80 px-4 py-2 shadow-soft backdrop-blur">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-rosy-deep">
              <span className="h-2.5 w-2.5 rounded-full bg-coral animate-onair" />
              On Air
            </span>
            <span className="hidden h-4 w-px bg-line sm:block" />
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-cocoa-muted">A podcast space for ULIS students</span>
          </div>

          <p className="mt-6 text-base font-extrabold uppercase tracking-[0.22em] text-cocoa sm:text-lg">ULIS Connect.</p>
          <h1 className="mt-2 text-[2.65rem] font-extrabold leading-[1.04] tracking-tight sm:text-6xl lg:text-[4.4rem]">
            <span className="font-accent font-semibold italic text-rosy-deep">Your Voice,</span>
            <br />
            Our Connection.
          </h1>

          <p className="mt-5 text-lg font-bold text-rosy-deep sm:text-xl">{projectInfo.slogan}</p>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-cocoa-muted sm:text-base">{projectInfo.heroIntro}</p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#podcast" className="btn-primary">
              Khám phá các số podcast
              <Play className="h-4 w-4 fill-current" />
            </a>
            <button type="button" onClick={onOpenVoice} className="btn-ghost">
              Gửi tâm sự
              <Mail className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href="#about" className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-cocoa-muted transition-colors hover:text-cocoa">
              Cuộn để khám phá
              <ArrowDown className="h-4 w-4 animate-bounce text-rosy-deep" />
            </a>
            <div className="flex items-center gap-3">
              <SoundWave active={isPlaying} bars={18} className="h-7" />
              <button
                type="button"
                onClick={() => setAmbientOn(toggleAmbient())}
                aria-pressed={ambientOn}
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold transition-colors ${
                  ambientOn ? 'border-rosy-deep bg-rosy-deep text-white' : 'border-line bg-paper/80 text-cocoa-muted hover:border-rosy hover:text-cocoa'
                }`}
              >
                <Music2 className="h-3.5 w-3.5" />
                {ambientOn ? 'Tắt nhạc nền' : 'Bật nhạc nền'}
              </button>
            </div>
          </div>
        </div>

        {/* Bên phải: ảnh phòng thu trong khung vòm */}
        <div className="relative mx-auto w-full max-w-sm sm:max-w-md lg:col-span-5 lg:max-w-none">
          <div className="relative aspect-[4/5] max-h-[19rem] w-full overflow-hidden rounded-t-full rounded-b-[2.5rem] border-[6px] border-paper shadow-lift sm:max-h-none">
            <img src="./assets/hero-studio.webp" alt="Góc phòng thu podcast ấm cúng với micro và tai nghe" className="h-full w-full object-cover object-[60%_center]" fetchpriority="high" />
            <div className="absolute inset-0 bg-gradient-to-t from-cocoa/30 via-transparent to-rosy/10" aria-hidden="true" />
          </div>

          {/* Biển ON AIR phát sáng */}
          <div className="absolute -left-2 top-10 animate-floaty rounded-2xl border border-coral/40 bg-paper/95 px-4 py-2.5 shadow-lift sm:-left-6">
            <span className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-[0.22em] text-rosy-deep">
              <span className="h-3 w-3 rounded-full bg-coral animate-onair" />
              On Air
            </span>
          </div>

          {/* Đĩa than quay khi đang phát */}
          <div
            className={`absolute -bottom-5 -right-2 grid h-24 w-24 place-items-center rounded-full bg-cocoa shadow-lift sm:-right-5 sm:h-28 sm:w-28 ${isPlaying ? 'animate-spinSlow' : ''}`}
            style={{ backgroundImage: 'repeating-radial-gradient(circle, #4a3434 0 2px, #5c4242 2px 4px)' }}
            aria-hidden="true"
          >
            <span className="grid h-9 w-9 place-items-center rounded-full bg-rosy text-xs font-extrabold text-white sm:h-10 sm:w-10">U</span>
          </div>

          <div className="absolute -bottom-4 left-4 flex items-center gap-1.5 rounded-full bg-paper/95 px-3.5 py-2 text-xs font-semibold text-cocoa shadow-soft">
            <MapPin className="h-3.5 w-3.5 text-rosy-deep" />
            Phòng thu Tầng 3 – Tòa A6
          </div>
        </div>
      </div>

      {/* Miêu tả dự án (thay cho thanh phát "Số 01" — khách xác nhận 11/12) */}
      <div className="relative mx-auto max-w-6xl px-4 pb-10 sm:px-6 lg:px-8 lg:pb-14">
        <div className="card flex flex-col gap-4 p-4 sm:p-5 md:flex-row md:items-center md:gap-6">
          <div className="flex min-w-0 items-center gap-3.5 md:w-[42%]">
            <img src={projectIntro.coverImg} alt="Nhóm 14 thực hiện dự án ULIS Connect" className="h-14 w-14 shrink-0 rounded-2xl object-cover" loading="lazy" />
            <div className="min-w-0">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-rosy-deep">
                <span className="h-2 w-2 rounded-full bg-coral animate-onair" />
                {projectIntro.badge}
              </p>
              <p className="mt-0.5 text-[15px] font-semibold leading-snug text-cocoa">{projectIntro.title}</p>
            </div>
          </div>
          <div className="flex flex-1 items-center gap-3">
            <div className="flex-1">
              <IntroPlayer />
            </div>
            <button
              type="button"
              onClick={() => setIntroOpen(true)}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full border border-line px-4 text-sm font-semibold text-rosy-deep transition-colors hover:bg-blush"
            >
              <BookOpenText className="h-4 w-4" />
              <span className="hidden sm:inline">Đọc lời giới thiệu</span>
              <span className="sm:hidden">Đọc</span>
            </button>
          </div>
        </div>
      </div>

      <Sheet open={introOpen} onClose={() => setIntroOpen(false)} eyebrow="Miêu tả dự án" title="ULIS Connect — một góc nhỏ để được lắng nghe" size="lg">
        <img src="./assets/team-group.webp" alt="7 thành viên Nhóm 14 trước biểu tượng ULIS" className="mb-6 aspect-[16/9] w-full rounded-2xl object-cover" loading="lazy" />
        <div className="mb-6 rounded-2xl bg-blush/60 p-4">
          <IntroPlayer compact />
        </div>
        <div className="space-y-4 text-[15px] leading-relaxed text-cocoa">
          {projectIntro.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
      </Sheet>
    </section>
  );
}
