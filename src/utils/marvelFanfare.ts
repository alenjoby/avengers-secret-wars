// Synthesizes a triumphant orchestral-style Marvel Studios inspired fanfare via Web Audio API.
// Must be triggered from or unlocked by a user gesture per browser autoplay rules.
export function playMarvelFanfare(): () => void {
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return () => {};

  const ctx = new AudioCtx();
  const master = ctx.createGain();
  master.gain.setValueAtTime(0.28, ctx.currentTime);
  master.connect(ctx.destination);

  const now = ctx.currentTime;

  const playBrassChord = (freqs: number[], start: number, duration: number, peak = 0.22) => {
    freqs.forEach((freq) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, now + start);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1400, now + start);
      filter.frequency.exponentialRampToValueAtTime(2600, now + start + duration * 0.4);

      gain.gain.setValueAtTime(0.001, now + start);
      gain.gain.linearRampToValueAtTime(peak, now + start + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + start + duration);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(master);

      osc.start(now + start);
      osc.stop(now + start + duration + 0.05);
    });
  };

  // Heroic rising brass fanfare progression (C5 -> D5 -> E5 -> G5 resolution)
  playBrassChord([130.81, 261.63, 392.0], 0.0, 0.55, 0.16);
  playBrassChord([146.83, 293.66, 440.0], 0.45, 0.5, 0.17);
  playBrassChord([164.81, 329.63, 493.88, 659.25], 0.9, 0.7, 0.2);
  playBrassChord([196.0, 293.66, 392.0, 587.33, 783.99], 1.5, 1.35, 0.22);

  return () => {
    try {
      master.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.15);
      setTimeout(() => {
        ctx.close().catch(() => {});
      }, 200);
    } catch {
      // ignore close errors
    }
  };
}
