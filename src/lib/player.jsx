// Trình phát audio THẬT dùng chung cho cả trang (đầu trang, Podcast Room, thanh phát mini).
// Thay cho trình phát giả của bản cũ (giọng máy đọc + tiếng ù tạo bằng code).
import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { stopAmbient } from './ambient';
import { trackEvent } from './analytics';

const PlayerContext = createContext(null);

export const formatTime = (secs) => {
  if (!Number.isFinite(secs) || secs < 0) return '--:--';
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
};

export const trackLabel = (t) =>
  t ? (t.kind === 'episode' ? `Tập ${t.episodeNumber}: ${t.title}` : t.title) : '';

export function PlayerProvider({ children }) {
  const audioRef = useRef(null);
  const [track, setTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [rate, setRateState] = useState(1);
  const [muted, setMuted] = useState(false);
  const [miniVisible, setMiniVisible] = useState(false);
  const [toast, setToast] = useState('');
  const toastTimer = useRef(null);

  const notify = useCallback((msg) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(''), 3800);
  }, []);

  const startPlayback = useCallback(
    async (t) => {
      const el = audioRef.current;
      if (!el) return;
      stopAmbient(); // nghe podcast thì tắt nhạc nền
      try {
        setIsLoading(true);
        await el.play();
        trackEvent(t.kind === 'episode' ? `nghe-so-${t.episodeNumber}` : 'nghe-gioi-thieu', `Nghe: ${trackLabel(t)}`);
      } catch {
        setIsLoading(false);
        notify('Chưa phát được audio. Bạn thử bấm lại nhé.');
      }
    },
    [notify]
  );

  /** Phát một tập (hoặc tạm dừng nếu tập đó đang phát). */
  const playTrack = useCallback(
    (t) => {
      if (!t) return;
      if (!t.audio) {
        notify(`"${trackLabel(t)}" sẽ sớm phát sóng — hẹn bạn ít hôm nữa nhé!`);
        return;
      }
      const el = audioRef.current;
      if (track && track.id === t.id) {
        if (el.paused) startPlayback(t);
        else el.pause();
        return;
      }
      setTrack(t);
      setCurrentTime(0);
      setDuration(0);
      el.src = t.audio;
      el.playbackRate = rate;
      el.load();
      setMiniVisible(true);
      startPlayback(t);
    },
    [track, rate, notify, startPlayback]
  );

  const toggle = useCallback(() => {
    if (!track) return;
    const el = audioRef.current;
    if (el.paused) startPlayback(track);
    else el.pause();
  }, [track, startPlayback]);

  const seek = useCallback((secs) => {
    const el = audioRef.current;
    if (!el || !Number.isFinite(el.duration)) return;
    el.currentTime = Math.min(Math.max(0, secs), el.duration);
    setCurrentTime(el.currentTime);
  }, []);

  const skip = useCallback((delta) => seek((audioRef.current?.currentTime || 0) + delta), [seek]);

  const setRate = useCallback((r) => {
    setRateState(r);
    if (audioRef.current) audioRef.current.playbackRate = r;
  }, []);

  const toggleMute = useCallback(() => {
    setMuted((m) => {
      if (audioRef.current) audioRef.current.muted = !m;
      return !m;
    });
  }, []);

  const closeMini = useCallback(() => {
    audioRef.current?.pause();
    setMiniVisible(false);
  }, []);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  const value = useMemo(
    () => ({
      track,
      isPlaying,
      isLoading,
      currentTime,
      duration,
      rate,
      muted,
      miniVisible,
      toast,
      playTrack,
      toggle,
      seek,
      skip,
      setRate,
      toggleMute,
      closeMini,
      notify,
      isCurrent: (t) => !!t && !!track && track.id === t.id,
    }),
    [track, isPlaying, isLoading, currentTime, duration, rate, muted, miniVisible, toast, playTrack, toggle, seek, skip, setRate, toggleMute, closeMini, notify]
  );

  return (
    <PlayerContext.Provider value={value}>
      {children}
      <audio
        ref={audioRef}
        preload="none"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => {
          setIsPlaying(false);
          setCurrentTime(0);
        }}
        onWaiting={() => setIsLoading(true)}
        onPlaying={() => setIsLoading(false)}
        onCanPlay={() => setIsLoading(false)}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onDurationChange={(e) => setDuration(e.currentTarget.duration)}
        onError={() => {
          setIsPlaying(false);
          setIsLoading(false);
          if (audioRef.current?.src) notify('Không tải được file audio. Bạn kiểm tra mạng rồi thử lại nhé.');
        }}
      />
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error('usePlayer phải nằm trong <PlayerProvider>');
  return ctx;
}
