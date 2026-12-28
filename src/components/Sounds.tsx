import { useEffect, useRef, useState } from "react";

const options = [
  ["off", "🔇 Sounds off"],
  ["rain", "🌧️ Rain"],
  ["ocean", "🌊 Ocean"],
  ["wind", "🍃 Wind"],
  ["fire", "🔥 Fireplace"],
  ["birds", "🐦 Birds"],
  ["crickets", "🌙 Night"],
  ["chimes", "🎐 Chimes"],
];

function beep(
  ctx: AudioContext,
  from: number,
  to: number,
  delay: number,
  length: number,
  volume: number,
) {
  const t = ctx.currentTime + delay;
  const tone = ctx.createOscillator();
  const gain = ctx.createGain();
  tone.frequency.setValueAtTime(from, t);
  tone.frequency.exponentialRampToValueAtTime(to, t + length);
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(volume, t + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
  tone.connect(gain).connect(ctx.destination);
  tone.start(t);
  tone.stop(t + length);
}

function noise(
  ctx: AudioContext,
  type: BiquadFilterType,
  frequency: number,
  volume: number,
) {
  const buffer = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const source = ctx.createBufferSource();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();
  source.buffer = buffer;
  source.loop = true;
  filter.type = type;
  filter.frequency.value = frequency;
  gain.gain.value = volume;
  source.connect(filter).connect(gain).connect(ctx.destination);
  source.start();
  return { filter, gain };
}

function wave(
  ctx: AudioContext,
  target: AudioParam,
  speed: number,
  amount: number,
) {
  const lfo = ctx.createOscillator();
  const depth = ctx.createGain();
  lfo.frequency.value = speed;
  depth.gain.value = amount;
  lfo.connect(depth).connect(target);
  lfo.start();
}

function crackle(ctx: AudioContext) {
  const buffer = ctx.createBuffer(
    1,
    Math.floor(ctx.sampleRate * 0.04),
    ctx.sampleRate,
  );
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / data.length) ** 3;
  }
  const source = ctx.createBufferSource();
  const gain = ctx.createGain();
  source.buffer = buffer;
  gain.gain.value = 0.3 + Math.random() * 0.5;
  source.connect(gain).connect(ctx.destination);
  source.start();
}

function Sounds() {
  const audio = useRef<AudioContext | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const [playing, setPlaying] = useState("off");

  const stop = () => {
    window.clearInterval(timer.current);
    audio.current?.close();
    audio.current = null;
  };
  useEffect(() => stop, []);

  const play = (type: string) => {
    stop();
    setPlaying(type);
    if (type === "off") return;

    const ctx = new AudioContext();
    audio.current = ctx;
    const every = (ms: number, action: () => void) => {
      action();
      timer.current = window.setInterval(action, ms);
    };

    if (type === "rain") noise(ctx, "lowpass", 2500, 0.08);
    if (type === "ocean")
      wave(ctx, noise(ctx, "lowpass", 1100, 0.2).gain.gain, 0.12, 0.17);
    if (type === "wind")
      wave(ctx, noise(ctx, "bandpass", 600, 0.3).filter.frequency, 0.15, 300);
    if (type === "fire") {
      wave(ctx, noise(ctx, "lowpass", 900, 0.12).gain.gain, 0.4, 0.04);
      every(90, () => {
        if (Math.random() > 0.55) crackle(ctx);
      });
    }
    if (type === "birds") {
      every(1600, () => {
        const pitch = 2000 + Math.random() * 1500;
        [0, 0.18, 0.36].forEach((d) =>
          beep(ctx, pitch, pitch * 1.3, d, 0.12, 0.06),
        );
      });
    }
    if (type === "crickets") {
      every(900, () =>
        [0, 0.07, 0.14, 0.21].forEach((d) =>
          beep(ctx, 4200, 4200, d, 0.05, 0.03),
        ),
      );
    }
    if (type === "chimes") {
      const notes = [784, 880, 1047, 1175, 1319];
      every(1200, () => {
        const note = notes[Math.floor(Math.random() * notes.length)];
        beep(ctx, note, note, 0, 2.5, 0.3);
        beep(ctx, note * 2, note * 2, 0.05, 1.5, 0.1);
      });
    }
  };

  return (
    <select
      aria-label="Background sound"
      value={playing}
      onChange={(e) => play(e.target.value)}
      className="shrink-0 rounded-full border border-blush bg-white px-3 py-2 font-bold text-rose"
    >
      {options.map(([value, label]) => (
        <option key={value} value={value}>
          {label}
        </option>
      ))}
    </select>
  );
}

export default Sounds;
