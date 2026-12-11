import React, { useState } from 'react';
import { Play, Pause, Mail, BookOpenText, Loader2, Volume2, VolumeX } from 'lucide-react';
import { projectInfo, projectIntro } from '../data/projectData';
import { usePlayer, formatTime } from '../lib/player';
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

/** Thanh phát "Miêu tả dự án" — giữ đúng kiểu thanh phát Số 01 của bản cũ (ảnh trong file Ý kiến),
 *  chỉ đổi nội dung: "Bỏ mục Số 1 thay bằng MIÊU TẢ DỰ ÁN: (Thu âm audio)". */
function IntroBar({ onRead }) {
  const { toggleMute, muted } = usePlayer();
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-line bg-paper/90 p-3 shadow-soft backdrop-blur sm:flex-row sm:items-center sm:gap-5 sm:px-4">
      <div className="flex min-w-0 items-center gap-3 sm:w-[40%] sm:shrink-0">
        <img src={projectIntro.coverImg} alt="Nhóm 14 thực hiện dự án ULIS Connect" className="h-11 w-11 shrink-0 rounded-xl object-cover" loading="lazy" />
        <div className="min-w-0">
          <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-rosy-deep">
            <span className="h-1.5 w-1.5 rounded-full bg-coral animate-onair" />
            {projectIntro.badge}
          </p>
          <p className="text-sm font-semibold leading-snug text-cocoa">
            {projectIntro.title}
          </p>
        </div>
      </div>
      <div className="flex min-w-0 flex-1 items-center gap-1.5 sm:gap-2">
        <div className="min-w-0 flex-1">
          <IntroPlayer />
        </div>
        <button
          type="button"
          onClick={toggleMute}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-cocoa-muted transition-colors hover:bg-blush hover:text-cocoa"
          aria-label={muted ? 'Bật tiếng' : 'Tắt tiếng'}
        >
          {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
        </button>
        <button type="button" onClick={onRead} className="btn-ghost shrink-0 !min-h-[44px] !px-3 !py-2" title="Đọc lời giới thiệu" aria-label="Đọc lời giới thiệu">
          <BookOpenText className="h-4 w-4" />
          <span className="hidden lg:inline">Đọc</span>
        </button>
      </div>
    </div>
  );
}

export default function Hero({ onOpenVoice }) {
  const [introOpen, setIntroOpen] = useState(false);

  return (
    <section id="hero" className="grain relative overflow-x-clip bg-shell">
      {/* Máy tính: ảnh phủ toàn bộ phần đầu trang, chữ nằm trên nửa tường trống bên trái.
          Điện thoại: ảnh thành dải tràn hai mép ngay dưới chữ. Một ảnh dùng chung cho cả hai. */}
      <div className="relative flex flex-col lg:min-h-[calc(100svh-9.25rem)] lg:justify-center">

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-5 sm:px-6 sm:pt-12 pb-[74vw] sm:pb-[50vw] lg:px-8 lg:pb-10 lg:pt-8">
          <div className="lg:max-w-[38rem]">
              <div className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-3xl border border-line bg-paper/80 px-4 py-2 shadow-soft backdrop-blur">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-rosy-deep">
                  <span className="h-2.5 w-2.5 rounded-full bg-coral animate-onair" />
                  On Air
                </span>
                <span className="hidden h-4 w-px bg-line sm:block" />
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-cocoa-muted">A podcast space for ULIS students</span>
              </div>

              <p className="mt-4 text-base font-extrabold sm:mt-6 lg:mt-5 uppercase tracking-[0.22em] text-cocoa sm:text-lg">ULIS Connect.</p>
              <h1 className="mt-2 text-[2.65rem] font-extrabold leading-[1.04] tracking-tight sm:text-6xl lg:text-[3.5rem]">
                <span className="font-accent font-semibold italic text-rosy-deep">Your Voice,</span>
                <br />
                Our Connection.
              </h1>

              <p className="mt-3 text-lg font-bold text-rosy-deep sm:mt-5 sm:text-xl lg:mt-4">{projectInfo.slogan}</p>
              <p className="mt-2 max-w-xl text-[15px] sm:mt-3 leading-relaxed text-cocoa-muted sm:text-base">{projectInfo.heroIntro}</p>

              <div className="mt-5 flex flex-wrap gap-2.5 sm:mt-7 sm:gap-3 lg:mt-6">
                <a href="#podcast" className="btn-primary !px-4 sm:!px-6">
                  Khám phá các số podcast
                  <Play className="hidden h-4 w-4 fill-current sm:block" />
                </a>
                <button type="button" onClick={onOpenVoice} className="btn-ghost !px-4 sm:!px-6">
                  Gửi tâm sự
                  <Mail className="hidden h-4 w-4 sm:block" />
                </button>
              </div>

          </div>

          {/* Thanh phát Miêu tả dự án, nằm trong phần đầu trang */}
          <div className="mt-6 sm:mt-8 lg:mt-10 lg:max-w-3xl">
            <IntroBar onRead={() => setIntroOpen(true)} />
          </div>
        </div>

        {/* Ảnh: máy tính phủ toàn bộ; điện thoại / máy tính bảng đặt sát đáy, lệch phải để giữ trọn micro + tai nghe,
            mép trên hoà vào nền Seashell nên chữ vẫn nằm trên phần tường trống */}
        <div className="absolute bottom-0 right-0 w-[180%] sm:w-[130%] lg:inset-0 lg:w-full">
          <img
            src="./assets/hero-wide.webp"
            srcSet="./assets/hero-wide-sm.webp 960w, ./assets/hero-wide.webp 1920w"
            sizes="(min-width: 1024px) 100vw, 180vw"
            alt="Góc phòng thu podcast ấm áp với micro, tai nghe và tách trà bên cửa sổ"
            className="block h-auto w-full lg:h-full lg:object-cover lg:object-[50%_72%]"
            fetchpriority="high"
          />
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#FFF5EE_0%,rgba(255,245,238,0.6)_18%,rgba(255,245,238,0)_40%)] lg:hidden" aria-hidden="true" />
        </div>
      </div>

      <Sheet open={introOpen} onClose={() => setIntroOpen(false)} eyebrow="Miêu tả dự án" title="ULIS Connect — một góc nhỏ để được lắng nghe" size="lg">
        <img src="./assets/team-group.webp" alt="7 thành viên Nhóm 14 trước biểu tượng ULIS" className="mb-6 aspect-[16/9] w-full rounded-2xl object-cover" loading="lazy" />
        {projectIntro.audio && (
          <div className="mb-6 rounded-2xl bg-blush/60 p-4">
            <IntroPlayer compact />
          </div>
        )}
        <div className="space-y-4 text-[15px] leading-relaxed text-cocoa">
          {projectIntro.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
      </Sheet>
    </section>
  );
}
