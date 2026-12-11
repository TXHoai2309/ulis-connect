// Sóng âm: nhảy theo nhạc nền (khi bật) hoặc chạy hiệu ứng khi podcast đang phát.
import React, { useEffect, useRef, useState } from 'react';
import { getAmbientAnalyser, isAmbientRunning, onAmbientChange } from '../../lib/ambient';

const BASE = [30, 55, 80, 45, 95, 60, 40, 85, 65, 35, 75, 50, 90, 45, 70, 30, 60, 85, 40, 65];

export default function SoundWave({ active = false, bars = 20, className = '', barClassName = 'bg-rosy', followAmbient = true }) {
  const [ambientOn, setAmbientOn] = useState(isAmbientRunning());
  const barsRef = useRef([]);
  const heights = BASE.slice(0, bars);

  useEffect(() => (followAmbient ? onAmbientChange(setAmbientOn) : undefined), [followAmbient]);

  useEffect(() => {
    if (!followAmbient || !ambientOn) return undefined;
    const analyser = getAmbientAnalyser();
    if (!analyser) return undefined;
    const data = new Uint8Array(analyser.frequencyBinCount);
    let raf;
    const loop = () => {
      analyser.getByteFrequencyData(data);
      barsRef.current.forEach((el, i) => {
        if (!el) return;
        const v = data[(i * 2 + 1) % data.length] / 255;
        el.style.transform = `scaleY(${Math.max(0.18, Math.min(1, v * 1.6 + 0.12))})`;
      });
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => {
      cancelAnimationFrame(raf);
      barsRef.current.forEach((el) => el && (el.style.transform = ''));
    };
  }, [ambientOn, followAmbient]);

  const animate = active && !(followAmbient && ambientOn);

  return (
    <div className={`flex items-end gap-[3px] ${className}`} aria-hidden="true">
      {heights.map((h, i) => (
        <span
          key={i}
          ref={(el) => (barsRef.current[i] = el)}
          style={{ height: `${h}%`, animationDelay: `${(i % 7) * 0.12}s` }}
          className={`w-[3px] rounded-full origin-bottom transition-transform duration-150 ${barClassName} ${animate ? 'sound-bar' : ambientOn && followAmbient ? '' : 'sound-bar-idle'}`}
        />
      ))}
    </div>
  );
}
