import React, { useState } from 'react';
import { Play, Pause, Mail, BookOpenText, Loader2, Volume2, VolumeX } from 'lucide-react';
import { projectInfo, projectIntro } from '../data/projectData';
import { usePlayer, formatTime } from '../lib/player';
import Sheet from './ui/Sheet';
import Marquee from './ui/Marquee';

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
          {projectIntro.audio ? `${formatTime(current ? currentTime : 0)} / ${current ? formatTime(duration) : '--:--'}` : 'Sắp phát sóng'}
        </span>
      </div>
    </div>
  );
}

/** Máy tính: thẻ gọn trong cột chữ, ngay dưới hai nút (bản DuyBinh, anh chốt giữ 13/12) — không che ảnh bên phải. */
function IntroCard({ onRead }) {
  const { playTrack, isCurrent, isPlaying, isLoading, currentTime, duration, seek } = usePlayer();
  const hasAudio = Boolean(projectIntro.audio);
  const current = isCurrent(projectIntro);
  const playing = current && isPlaying;
  const progress = current && duration ? (currentTime / duration) * 100 : 0;
  const meta = !hasAudio ? 'Sắp phát sóng' : current && duration ? `${formatTime(currentTime)} / ${formatTime(duration)}` : 'Nghe lời giới thiệu';

  return (
    <div className="flex w-full max-w-[32rem] items-center gap-3 rounded-2xl border border-line bg-paper p-2 shadow-soft">
      <button
        type="button"
        onClick={() => playTrack(projectIntro)}
        disabled={!hasAudio}
        className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-rosy-deep text-white transition-transform hover:bg-rosy-ink active:scale-[.985] disabled:cursor-not-allowed disabled:bg-sand disabled:text-cocoa-muted"
        aria-label={!hasAudio ? 'Audio lời giới thiệu sắp phát sóng' : playing ? 'Tạm dừng lời giới thiệu' : 'Nghe lời giới thiệu dự án'}
      >
        {current && isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : playing ? <Pause className="h-5 w-5 fill-current" /> : <Play className="ml-0.5 h-5 w-5 fill-current" />}
      </button>
      <div className="min-w-0 flex-1">
        <p className="text-[14px] font-medium text-rosy-deep">
          {projectIntro.badge} <span className="text-cocoa-muted" data-tabular-nums>· {meta}</span>
        </p>
        {/* Tên bài dài hơn khung → chữ chạy ngang (khách chọn 18/12) */}
        <Marquee text={projectIntro.title} className="text-sm font-semibold text-cocoa" />
        {current && duration > 0 && (
          <input
            type="range"
            min="0"
            max={duration}
            step="0.1"
            value={currentTime}
            onChange={(e) => seek(Number(e.target.value))}
            style={{ '--progress': `${progress}%` }}
            className="range mt-1.5 w-full"
            aria-label="Thanh thời lượng lời giới thiệu"
          />
        )}
      </div>
      <button type="button" onClick={onRead} className="btn-ghost shrink-0 !min-h-[44px] !px-3 !py-2" aria-label="Đọc lời giới thiệu">
        <BookOpenText className="h-4 w-4" />
        Đọc
      </button>
    </div>
  );
}

/** Thanh phát "Miêu tả dự án" — giữ đúng kiểu thanh phát Số 01 của bản cũ (ảnh trong file Ý kiến),
 *  chỉ đổi nội dung: "Bỏ mục Số 1 thay bằng MIÊU TẢ DỰ ÁN: (Thu âm audio)".
 *  Điện thoại / máy tính bảng: nằm dưới ảnh đầu trang để không che tách trà (nhận xét khách 13/12). */
function IntroBar({ onRead }) {
  const { toggleMute, muted } = usePlayer();

  return (
    <div className="flex items-center gap-3 rounded-2xl border border-line bg-paper/90 px-2.5 py-2 shadow-soft backdrop-blur sm:gap-4 sm:px-4 sm:py-2.5">
      <img src={projectIntro.coverImg} alt="Nhóm 14 thực hiện dự án ULIS Connect" className="h-10 w-10 shrink-0 rounded-xl object-cover sm:h-11 sm:w-11" loading="lazy" />
      <div className="min-w-0 flex-1 sm:w-[34%] sm:flex-none">
        <p className="flex items-center gap-1.5 text-[14px] font-medium text-rosy-deep">
          <span className="h-1.5 w-1.5 rounded-full bg-coral animate-onair" />
          {projectIntro.badge}
        </p>
        <Marquee text={projectIntro.title} className="text-sm font-semibold text-cocoa" />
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
      {/* Máy tính: khung ảnh đúng tỉ lệ ảnh gốc (1920×823) nên ảnh hiện trọn, không bị cắt micro, tai nghe,
          tách trà, bình hoa (nhận xét khách 13/12). Chữ đặt trên nửa trái là tường trống.
          Điện thoại: ảnh làm nền sau chữ, dải ảnh rõ phía dưới canh vào tai nghe – tách trà – bình hoa. */}
      {/* Chiều cao = chiều rộng × 823/1920 (≈ 42,86vw), tối thiểu 34rem để đủ chỗ cho chữ + thẻ giới thiệu ở màn 1024px */}
      <div className="relative flex flex-col lg:h-[max(34rem,42.86vw)]">
        <img
          src="./assets/hero-wide.webp"
          srcSet="./assets/hero-wide-sm.webp 960w, ./assets/hero-wide.webp 1920w"
          sizes="(min-width: 1024px) 100vw, 200vw"
          alt="Góc phòng thu podcast ấm áp với micro, tai nghe, tách trà và bình hoa bên cửa sổ"
          className="absolute inset-0 h-full w-full object-cover object-[93%_100%] sm:object-[90%_100%] lg:object-[100%_50%]"
          fetchpriority="high"
        />
        {/* Điện thoại, máy tính bảng: lớp Seashell phủ đều để chữ đè lên ảnh vẫn đọc rõ */}
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,245,238,0.9)_0%,rgba(255,245,238,0.8)_50%,rgba(255,245,238,0)_70%)] lg:hidden" aria-hidden="true" />

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-start px-4 pt-6 sm:px-6 sm:pt-10 lg:justify-center lg:px-8 lg:py-10">
          <div className="lg:max-w-[32rem] xl:max-w-[38rem]">
            {/* Dòng On air: viết thường 13px, không giãn chữ — cùng kiểu nhãn với thẻ thanh phát (anh chốt 12/12) */}
            <p className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[14px] font-medium sm:gap-x-2">
              <span className="inline-flex items-center gap-2 text-rosy-deep">
                <span className="h-2 w-2 rounded-full bg-coral animate-onair" />
                On air
              </span>
              <span className="text-cocoa-muted" aria-hidden="true">·</span>
              <span className="text-cocoa-muted">A podcast space for ULIS students</span>
            </p>

            {/* Khẩu hiệu khách chốt 16/12/2026, giữ font cũ cho đồng nhất (anh chốt 16/12) */}
            <h1 className="mt-4 text-[2.125rem] sm:mt-5 font-extrabold leading-[1.06] tracking-tight sm:text-[2.75rem] lg:text-[2.75rem]">
              <span className="font-accent font-semibold italic text-rosy-deep">Your stories,</span>
              <br />
              Our empathy
            </h1>

            <p className="mt-3 max-w-xl font-accent text-base font-medium italic leading-snug text-rosy-deep sm:text-lg">
              {projectInfo.tagline}
            </p>

            {/* Khẩu hiệu gộp vào đầu đoạn giới thiệu (in đậm) cho phần đầu trang bớt rối */}
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-cocoa sm:mt-5 sm:text-base lg:text-cocoa-muted">
              {projectInfo.heroIntro}
            </p>

            <div className="mt-5 flex flex-wrap gap-2.5 sm:mt-7 sm:gap-3 lg:mt-6">
              <a href="#podcast" className="btn-primary !px-4 max-sm:!text-[14px] sm:!px-6">
                Khám phá các tập podcast
                <Play className="hidden h-4 w-4 fill-current sm:block" />
              </a>
              <button type="button" onClick={onOpenVoice} className="btn-ghost !bg-paper/90 !px-4 max-sm:!text-[14px] sm:!px-6">
                Gửi tâm sự
                <Mail className="hidden h-4 w-4 sm:block" />
              </button>
            </div>

            {/* Máy tính: thẻ Giới thiệu dự án ngay dưới hai nút, cùng cột chữ */}
            <div className="mt-8 hidden lg:block">
              <IntroCard onRead={() => setIntroOpen(true)} />
            </div>
          </div>
        </div>

        {/* Điện thoại / máy tính bảng: dải ảnh rõ (tai nghe, tách trà, bình hoa) dưới hai nút */}
        <div className="h-[44vw] sm:h-[30vw] lg:hidden" aria-hidden="true" />
      </div>

      {/* Điện thoại / máy tính bảng: thanh Giới thiệu dự án nằm ngay dưới ảnh, không đè lên tách trà */}
      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 py-4 sm:px-6 sm:py-6 lg:hidden">
        <IntroBar onRead={() => setIntroOpen(true)} />
      </div>

      <Sheet open={introOpen} onClose={() => setIntroOpen(false)} eyebrow={projectIntro.badge} title="ULIS Connect — một góc nhỏ để được lắng nghe" size="lg">
        <img src="./assets/team-cover.webp" alt="7 thành viên Nhóm 14 trước biển ULIS – Đại học Ngoại ngữ" className="mb-6 aspect-[16/9] w-full rounded-2xl object-cover object-[50%_45%]" loading="lazy" />
        {projectIntro.audio && (
          <div className="mb-6 rounded-2xl bg-blush/60 p-4">
            <IntroPlayer compact />
          </div>
        )}
        <div className="space-y-4 text-sm sm:text-[16px] leading-relaxed text-cocoa">
          {projectIntro.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
      </Sheet>
    </section>
  );
}
