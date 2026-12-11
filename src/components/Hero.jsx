import React, { useState } from 'react';
import { Play, Pause, Mail, BookOpenText, Loader2, Volume2, VolumeX } from 'lucide-react';
import { projectInfo, projectIntro } from '../data/projectData';
import { usePlayer, formatTime } from '../lib/player';
import Sheet from './ui/Sheet';

function IntroPlayer({ compact = false, slim = false }) {
  const { playTrack, isCurrent, isPlaying, isLoading, currentTime, duration, seek } = usePlayer();
  const current = isCurrent(projectIntro);
  const playing = current && isPlaying;
  const progress = current && duration ? (currentTime / duration) * 100 : 0;

  return (
    <div className={`flex items-center gap-3 ${compact ? '' : 'sm:gap-4'}`}>
      <button
        type="button"
        onClick={() => playTrack(projectIntro)}
        className={`grid shrink-0 place-items-center rounded-full bg-rosy-deep ${slim ? 'h-11 w-11' : 'h-12 w-12'} text-white shadow-button transition-transform hover:bg-rosy-ink active:scale-95`}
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
      <div className={`min-w-0 flex-1 items-center gap-3 ${slim ? 'hidden sm:flex' : 'flex'}`}>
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
    <div className="flex items-center gap-3 rounded-2xl border border-line bg-paper/90 px-2.5 py-2 shadow-soft backdrop-blur sm:gap-4 sm:px-4 sm:py-2.5">
      <img src={projectIntro.coverImg} alt="Nhóm 14 thực hiện dự án ULIS Connect" className="h-10 w-10 shrink-0 rounded-xl object-cover sm:h-11 sm:w-11" loading="lazy" />
      <div className="min-w-0 flex-1 sm:w-[34%] sm:flex-none">
        <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-rosy-deep">
          <span className="h-1.5 w-1.5 rounded-full bg-coral animate-onair" />
          {projectIntro.badge}
        </p>
        <p className="truncate text-sm font-semibold text-cocoa" title={projectIntro.title}>
          {projectIntro.title}
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-1.5 sm:min-w-0 sm:flex-1 sm:gap-2">
        <div className="sm:min-w-0 sm:flex-1">
          <IntroPlayer slim />
        </div>
        <button
          type="button"
          onClick={toggleMute}
          className="hidden h-11 w-11 shrink-0 place-items-center rounded-full text-cocoa-muted transition-colors hover:bg-blush hover:text-cocoa sm:grid"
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
      {/* Cao đủ một màn hình (trừ thanh menu). Ảnh phủ toàn bộ làm nền, chữ đè lên ảnh ở mọi cỡ màn hình;
          thanh phát Miêu tả dự án nằm sát đáy như thanh Số 01 của bản cũ. */}
      <div className="relative flex flex-col lg:min-h-[calc(100svh-4.5rem)]">
        <img
          src="./assets/hero-wide.webp"
          srcSet="./assets/hero-wide-sm.webp 960w, ./assets/hero-wide.webp 1920w"
          sizes="(min-width: 1024px) 100vw, 200vw"
          alt="Góc phòng thu podcast ấm áp với micro, tai nghe và tách trà bên cửa sổ"
          className="absolute inset-0 h-full w-full object-cover object-[72%_70%] sm:object-[80%_70%] lg:object-[50%_72%]"
          fetchpriority="high"
        />
        {/* Điện thoại, máy tính bảng: lớp Seashell phủ đều để chữ đè lên ảnh vẫn đọc rõ */}
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,245,238,0.88)_0%,rgba(255,245,238,0.78)_52%,rgba(255,245,238,0)_74%)] lg:hidden" aria-hidden="true" />

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-start px-4 pt-6 sm:px-6 sm:pt-10 lg:justify-center lg:px-8 lg:py-10">
          <div className="lg:max-w-[38rem]">
            {/* Dòng ON AIR: chữ nhỏ không khung cho gọn (nội dung theo ảnh mẫu trong file Ý kiến) */}
            <p className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs font-bold uppercase tracking-[0.08em] sm:gap-x-2 sm:tracking-[0.18em]">
              <span className="inline-flex items-center gap-2 text-rosy-deep">
                <span className="h-2 w-2 rounded-full bg-coral animate-onair" />
                On Air
              </span>
              <span className="hidden text-cocoa-muted min-[380px]:inline" aria-hidden="true">·</span>
              <span className="font-semibold tracking-[0.06em] text-cocoa-muted sm:tracking-[0.14em]">A podcast space for ULIS students</span>
            </p>

            <p className="mt-3 text-sm font-extrabold uppercase tracking-[0.22em] text-cocoa sm:mt-4 sm:text-lg">ULIS Connect.</p>
            <h1 className="mt-2 text-[2.125rem] font-extrabold leading-[1.06] tracking-tight sm:text-5xl lg:text-[3.125rem]">
              <span className="font-accent font-semibold italic text-rosy-deep">Your Voice,</span>
              <br />
              Our Connection.
            </h1>

            <p className="mt-3 text-lg font-bold text-rosy-deep sm:mt-5 sm:text-xl lg:mt-4">{projectInfo.slogan}</p>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-cocoa sm:mt-3 sm:text-base lg:text-cocoa-muted">{projectInfo.heroIntro}</p>

            <div className="mt-5 flex flex-wrap gap-2.5 sm:mt-7 sm:gap-3 lg:mt-6">
              <a href="#podcast" className="btn-primary !px-4 sm:!px-6">
                Khám phá các số podcast
                <Play className="hidden h-4 w-4 fill-current sm:block" />
              </a>
              <button type="button" onClick={onOpenVoice} className="btn-ghost !bg-paper/90 !px-4 sm:!px-6">
                Gửi tâm sự
                <Mail className="hidden h-4 w-4 sm:block" />
              </button>
            </div>
          </div>
        </div>

        {/* Điện thoại / máy tính bảng: dải ảnh rõ (micro, tai nghe) giữa hai nút và thanh phát */}
        <div className="h-[46vw] sm:h-[30vw] lg:hidden" aria-hidden="true" />

        {/* Thanh phát Miêu tả dự án — dài, thon, sát đáy phần đầu trang */}
        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-4 sm:px-6 sm:pb-6 lg:px-8">
          <IntroBar onRead={() => setIntroOpen(true)} />
        </div>
      </div>

      <Sheet open={introOpen} onClose={() => setIntroOpen(false)} eyebrow="Miêu tả dự án" title="ULIS Connect — một góc nhỏ để được lắng nghe" size="lg">
        <img src="./assets/team-group.webp" alt="7 thành viên Nhóm 14 trước biểu tượng ULIS" className="mb-6 aspect-[16/9] w-full rounded-2xl object-cover" loading="lazy" />
        {projectIntro.audio && (
          <div className="mb-6 rounded-2xl bg-blush/60 p-4">
            <IntroPlayer compact />
          </div>
        )}
        <div className="space-y-4 text-sm sm:text-[15px] leading-relaxed text-cocoa">
          {projectIntro.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
      </Sheet>
    </section>
  );
}
