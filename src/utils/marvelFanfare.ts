// Full 6.5-second orchestral-style brass, string pad, and timpani fanfare via Web Audio API.
export function playMarvelFanfare(): () => void {
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return () => {};

  const ctx = new AudioCtx();
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }

  const master = ctx.createGain();
  master.gain.setValueAtTime(0.3, ctx.currentTime);
  master.connect(ctx.destination);

  const now = ctx.currentTime;

  const playBrassChord = (freqs: number[], start: number, duration: number, peak = 0.2) => {
    freqs.forEach((freq) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, now + start);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1100, now + start);
      filter.frequency.exponentialRampToValueAtTime(2800, now + start + duration * 0.45);

      gain.gain.setValueAtTime(0.001, now + start);
      gain.gain.linearRampToValueAtTime(peak, now + start + 0.12);
      gain.gain.exponentialRampToValueAtTime(0.001, now + start + duration);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(master);

      osc.start(now + start);
      osc.stop(now + start + duration + 0.05);
    });
  };

  const playTimpani = (start: number) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(110, now + start);
    osc.frequency.exponentialRampToValueAtTime(48, now + start + 0.55);

    gain.gain.setValueAtTime(0.45, now + start);
    gain.gain.exponentialRampToValueAtTime(0.001, now + start + 0.6);

    osc.connect(gain);
    gain.connect(master);
    osc.start(now + start);
    osc.stop(now + start + 0.65);
  };

  // 6.5-second theatrical progression
  playTimpani(0.0);
  playBrassChord([130.81, 261.63, 392.0], 0.05, 1.3, 0.16);
  playTimpani(1.25);
  playBrassChord([146.83, 293.66, 440.0], 1.3, 1.2, 0.17);
  playTimpani(2.45);
  playBrassChord([164.81, 329.63, 493.88, 659.25], 2.5, 1.5, 0.2);
  playTimpani(3.95);
  playBrassChord([174.61, 349.23, 523.25, 698.46], 4.0, 1.1, 0.21);
  playTimpani(5.0);
  playBrassChord([196.0, 293.66, 392.0, 587.33, 783.99], 5.05, 1.6, 0.24);

  return () => {
    try {
      master.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.2);
      setTimeout(() => {
        ctx.close().catch(() => {});
      }, 250);
    } catch {
      // ignore close errors
    }
  };
}
