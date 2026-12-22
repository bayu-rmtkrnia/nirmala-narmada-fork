// Background music, ported from the old site's js/sound.js: a soft pentatonic gamelan pattern
// (gong, bonang, saron, kempul) synthesised with Web Audio, so there is no audio file to ship
// and nothing to license. An analyser on the output lets the UI follow the music's loudness.

type Engine = {
  start: () => void;
  stop: () => void;
  /** Current loudness, roughly 0..1. */
  level: () => number;
};

const SCALE = [293.7, 329.6, 392, 440, 523.3, 587.3, 659.3, 784];
const MELODY = [0, 2, 3, 2, 4, 3, 2, 1, 2, 3, 5, 4, 3, 2, 1, 0, 2, 4, 5, 6, 5, 4, 3, 2, 3, 2, 1, 2, 3, 1, 0, -1];
const BEAT = 0.36;

export function createGamelan(): Engine | null {
  const AC =
    window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return null;

  const ctx = new AC();
  const master = ctx.createGain();
  master.gain.value = 0.9;
  const analyser = ctx.createAnalyser();
  analyser.fftSize = 256;
  analyser.smoothingTimeConstant = 0.8;
  master.connect(analyser);
  analyser.connect(ctx.destination);

  // Simple echo.
  const delay = ctx.createDelay();
  delay.delayTime.value = 0.32;
  const feedback = ctx.createGain();
  feedback.gain.value = 0.28;
  delay.connect(feedback);
  feedback.connect(delay);
  const wet = ctx.createGain();
  wet.gain.value = 0.35;
  delay.connect(wet);
  wet.connect(master);

  const music = ctx.createGain();
  music.gain.value = 0;
  music.connect(master);
  music.connect(delay);

  // Metallic note (bonang/saron): sine plus inharmonic overtones, quick decay.
  const metal = (f: number, t: number, dur = 1.2, vol = 0.18) => {
    for (const [m, a] of [
      [1, 1],
      [2.76, 0.35],
      [5.4, 0.12],
    ]) {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sine";
      o.frequency.value = f * m;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(vol * a, t + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur / m);
      o.connect(g);
      g.connect(music);
      o.start(t);
      o.stop(t + dur + 0.05);
    }
  };

  const gong = (t: number) => {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.32, t + 0.04);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 4.5);
    g.connect(music);
    for (const f of [73.4, 74.6]) {
      const o = ctx.createOscillator();
      o.type = "sine";
      o.frequency.value = f;
      o.connect(g);
      o.start(t);
      o.stop(t + 4.6);
    }
  };

  let playing = false;
  let timer: ReturnType<typeof setInterval> | undefined;
  let step = 0;
  let nextT = 0;

  const schedule = () => {
    while (nextT < ctx.currentTime + 0.6) {
      const note = MELODY[step % MELODY.length];
      if (step % 16 === 0) gong(nextT);
      if (note >= 0) metal(SCALE[note], nextT, 1.4, 0.13);
      if (step % 2 === 0) metal(SCALE[note >= 0 ? note : 0] * 2, nextT + BEAT / 2, 0.5, 0.045); // bonang imbal
      if (step % 4 === 2) metal(146.8, nextT, 1.8, 0.08); // kempul
      nextT += BEAT;
      step++;
    }
  };

  const onVisibility = () => {
    if (!playing) return;
    if (document.hidden) void ctx.suspend();
    else void ctx.resume();
  };
  document.addEventListener("visibilitychange", onVisibility);

  const samples = new Uint8Array(analyser.fftSize);

  return {
    start() {
      if (playing) return;
      void ctx.resume();
      playing = true;
      nextT = ctx.currentTime + 0.1;
      step = 0;
      music.gain.cancelScheduledValues(ctx.currentTime);
      music.gain.setTargetAtTime(0.8, ctx.currentTime, 0.6);
      clearInterval(timer);
      timer = setInterval(schedule, 120);
      schedule();
    },
    stop() {
      if (!playing) return;
      playing = false;
      music.gain.setTargetAtTime(0, ctx.currentTime, 0.3);
      setTimeout(() => {
        if (!playing) clearInterval(timer);
      }, 1200);
    },
    level() {
      analyser.getByteTimeDomainData(samples);
      let sum = 0;
      for (const s of samples) {
        const v = (s - 128) / 128;
        sum += v * v;
      }
      return Math.min(1, Math.sqrt(sum / samples.length) * 4);
    },
  };
}
