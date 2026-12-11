// Nhạc nền "phòng thu" tạo bằng Web Audio — không dùng file nhạc nên không lo bản quyền.
// Hợp âm êm, chậm, đi qua bộ lọc ấm; có bộ phân tích để sóng âm nhảy theo nhạc.
// Mặc định TẮT; chỉ bật khi người xem bấm nút (SPEC §6.2).

const CHORDS = [
  [174.61, 220.0, 261.63, 329.63], // Fmaj7
  [220.0, 261.63, 329.63, 392.0], // Am7
  [146.83, 220.0, 261.63, 349.23], // Dm7
  [233.08, 293.66, 349.23, 440.0], // Bbmaj7
];
const CHORD_SECONDS = 7;
const VOLUME = 0.055;

let ctx = null;
let master = null;
let filter = null;
let analyser = null;
let timer = null;
let chordIndex = 0;
let running = false;
const listeners = new Set();

const emit = () => listeners.forEach((fn) => fn(running));

export function onAmbientChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export const isAmbientRunning = () => running;
export const getAmbientAnalyser = () => (running ? analyser : null);

function playChord(freqs) {
  const now = ctx.currentTime;
  freqs.forEach((f, i) => {
    ['sine', 'triangle'].forEach((type, j) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.value = f * (j === 1 ? 0.5 : 1);
      osc.detune.value = (i - 1.5) * 4 + (j ? -6 : 6);
      const peak = (j ? 0.1 : 0.16) / freqs.length;
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(peak, now + 2.2);
      gain.gain.setValueAtTime(peak, now + CHORD_SECONDS - 0.5);
      gain.gain.linearRampToValueAtTime(0, now + CHORD_SECONDS + 2.4);
      osc.connect(gain).connect(filter);
      osc.start(now);
      osc.stop(now + CHORD_SECONDS + 2.6);
    });
  });
}

export function startAmbient() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;
    if (!ctx) {
      ctx = new AudioCtx();
      master = ctx.createGain();
      filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 950;
      filter.Q.value = 0.6;
      // lọc "thở" chậm cho cảm giác ấm
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = 0.07;
      lfoGain.gain.value = 260;
      lfo.connect(lfoGain).connect(filter.frequency);
      lfo.start();
      analyser = ctx.createAnalyser();
      analyser.fftSize = 64;
      analyser.smoothingTimeConstant = 0.82;
      filter.connect(master);
      master.connect(analyser);
      analyser.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume();
    if (running) return true;
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setValueAtTime(0, ctx.currentTime);
    master.gain.linearRampToValueAtTime(VOLUME, ctx.currentTime + 1.5);
    running = true;
    playChord(CHORDS[chordIndex]);
    timer = setInterval(() => {
      chordIndex = (chordIndex + 1) % CHORDS.length;
      playChord(CHORDS[chordIndex]);
    }, CHORD_SECONDS * 1000);
    emit();
    return true;
  } catch {
    return false;
  }
}

export function stopAmbient() {
  if (!running) return;
  running = false;
  clearInterval(timer);
  timer = null;
  try {
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
    master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.8);
    setTimeout(() => {
      if (!running && ctx && ctx.state === 'running') ctx.suspend().catch(() => {});
    }, 900);
  } catch {
    // bỏ qua
  }
  emit();
}

export function toggleAmbient() {
  if (running) stopAmbient();
  else startAmbient();
  return running;
}
