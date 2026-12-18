// Bộ điều khiển trình phát đầy đủ (dùng trong cửa sổ chi tiết tập).
import React from 'react';
import { Play, Pause, RotateCcw, RotateCw, Volume2, VolumeX, Loader2, Clock3 } from 'lucide-react';
import { usePlayer, formatTime } from '../lib/player';

export default function PlayerControls({ track }) {
  const { playTrack, isCurrent, isPlaying, isLoading, currentTime, duration, seek, skip, rate, setRate, muted, toggleMute } = usePlayer();
  const current = isCurrent(track);
  const playing = current && isPlaying;
  const ready = !!track.audio;
  const progress = current && duration ? (currentTime / duration) * 100 : 0;

  if (!ready) {
    return (
      <div className="flex items-center gap-3 rounded-2xl border border-dashed border-rosy/60 bg-blush/50 p-4">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-paper text-rosy-deep">
          <Clock3 className="h-5 w-5" />
        </span>
        <p className="text-sm sm:text-[16px] text-cocoa">
          <strong className="font-semibold">Sắp phát sóng.</strong> Audio của tập này đang được nhóm hoàn thiện — hẹn bạn ít hôm nữa nhé!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4 rounded-2xl bg-blush/60 p-4 sm:p-5">
      <div className="flex items-center gap-3">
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
          aria-label="Thanh thời lượng"
        />
        <span className="shrink-0 text-sm font-medium text-cocoa-muted" data-tabular-nums>
          {formatTime(current ? currentTime : 0)} / {current ? formatTime(duration) : '--:--'}
        </span>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 rounded-full bg-paper p-1" role="group" aria-label="Tốc độ phát">
          {[0.75, 1, 1.25, 1.5].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRate(r)}
              aria-pressed={rate === r}
              className={`min-h-[44px] min-w-[44px] rounded-full px-2 text-sm font-semibold transition-colors ${rate === r ? 'bg-rosy-deep text-white' : 'text-cocoa-muted hover:text-cocoa'}`}
            >
              {r}x
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => skip(-15)} disabled={!current} className="grid h-11 w-11 place-items-center rounded-full text-cocoa transition-colors hover:bg-paper disabled:opacity-40" aria-label="Tua lại 15 giây">
            <RotateCcw className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => playTrack(track)}
            className="grid h-14 w-14 place-items-center rounded-full bg-rosy-deep text-white shadow-button transition-transform hover:bg-rosy-ink active:scale-95"
            aria-label={playing ? 'Tạm dừng' : 'Phát'}
          >
            {current && isLoading ? <Loader2 className="h-6 w-6 animate-spin" /> : playing ? <Pause className="h-6 w-6 fill-current" /> : <Play className="ml-0.5 h-6 w-6 fill-current" />}
          </button>
          <button type="button" onClick={() => skip(15)} disabled={!current} className="grid h-11 w-11 place-items-center rounded-full text-cocoa transition-colors hover:bg-paper disabled:opacity-40" aria-label="Tua tới 15 giây">
            <RotateCw className="h-5 w-5" />
          </button>
        </div>
        <button type="button" onClick={toggleMute} className="grid h-11 w-11 place-items-center rounded-full text-cocoa transition-colors hover:bg-paper" aria-label={muted ? 'Bật tiếng' : 'Tắt tiếng'}>
          {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
        </button>
      </div>
    </div>
  );
}
