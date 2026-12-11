// Thanh phát mini cố định cuối màn hình — nghe tiếp khi cuộn sang phần khác.
import React from 'react';
import { Play, Pause, X, Loader2 } from 'lucide-react';
import { usePlayer, formatTime, trackLabel } from '../lib/player';
import SoundWave from './ui/SoundWave';

export default function MiniPlayerBar({ onOpenEpisode }) {
  const { track, miniVisible, isPlaying, isLoading, currentTime, duration, toggle, seek, closeMini } = usePlayer();
  if (!miniVisible || !track) return null;
  const progress = duration ? (currentTime / duration) * 100 : 0;

  return (
    <div className="fixed inset-x-3 bottom-3 z-40 animate-sheetUp sm:inset-x-auto sm:left-1/2 sm:w-[min(42rem,calc(100%-2rem))] sm:-translate-x-1/2" role="region" aria-label="Trình phát thu nhỏ">
      <div className="rounded-3xl border border-line bg-paper/95 p-3 shadow-lift backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => track.kind === 'episode' && onOpenEpisode(track)}
            className="flex min-w-0 flex-1 items-center gap-3 text-left"
            title="Mở chi tiết"
          >
            <img src={track.coverImg} alt="" className="h-11 w-11 shrink-0 rounded-xl object-cover" />
            <span className="min-w-0">
              <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rosy-deep">
                <SoundWave active={isPlaying} bars={5} className="h-3" barClassName="bg-coral" followAmbient={false} />
                {isPlaying ? 'Đang phát' : 'Tạm dừng'}
              </span>
              <span className="block truncate text-sm font-semibold text-cocoa">{trackLabel(track)}</span>
            </span>
          </button>
          <span className="hidden text-xs font-medium text-cocoa-muted sm:block" data-tabular-nums>
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>
          <button type="button" onClick={toggle} className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-rosy-deep text-white shadow-button" aria-label={isPlaying ? 'Tạm dừng' : 'Phát'}>
            {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : isPlaying ? <Pause className="h-5 w-5 fill-current" /> : <Play className="ml-0.5 h-5 w-5 fill-current" />}
          </button>
          <button type="button" onClick={closeMini} className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-cocoa-muted hover:bg-blush" aria-label="Đóng trình phát thu nhỏ">
            <X className="h-5 w-5" />
          </button>
        </div>
        <input
          type="range"
          min="0"
          max={duration || 1}
          step="0.1"
          value={currentTime}
          disabled={!duration}
          onChange={(e) => seek(Number(e.target.value))}
          style={{ '--progress': `${progress}%` }}
          className="range mt-2.5 w-full"
          aria-label="Thanh thời lượng"
        />
      </div>
    </div>
  );
}
