// Lullock's sound, made on the spot with WebAudio: a soft low pad that hums under the
// whole session, a single chime when a ring settles, and a slow swell that follows the
// breathing cue. No audio file is loaded, and the master gain fades as the scene dims,
// so the session quiets exactly as it darkens. Every call is safe when audio is off
// (headless screenshots, or a browser that refuses the context).
export function createAudio() {
  let context = null;
  let master = null;
  let padGain = null;
  let padStarted = false;

  /** Build the context on the first real gesture; browsers require one. */
  function ensure() {
    if (context !== null) return true;
    try {
      const AudioContext = window.AudioContext ?? window.webkitAudioContext;
      if (!AudioContext) return false;
      context = new AudioContext();
      master = context.createGain();
      master.gain.value = 0;
      master.connect(context.destination);
      padGain = context.createGain();
      padGain.gain.value = 0;
      padGain.connect(master);
      // Two low sines a fifth apart, through a gentle lowpass: a hum, not a melody.
      const filter = context.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 420;
      filter.connect(padGain);
      for (const frequency of [110, 164.81, 220]) {
        const voice = context.createOscillator();
        voice.type = 'sine';
        voice.frequency.value = frequency;
        voice.detune.value = (frequency === 164.81 ? 3 : -2);
        voice.connect(filter);
        voice.start();
      }
      padStarted = true;
      return true;
    } catch {
      context = null;
      return false;
    }
  }

  /** Resume (after a gesture) and let the pad breathe in at the session's dim level. */
  function begin(dim) {
    if (!ensure()) return;
    try {
      if (context.state === 'suspended') void context.resume();
      const now = context.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setTargetAtTime(1, now, 0.5);
      padGain.gain.setTargetAtTime(0.055 * (1 - 0.7 * dim), now, 1.2);
    } catch {
      // Sound stays off; the game plays on silently.
    }
  }

  /** The scene's dim level drives the volume: darker means quieter, never a sudden cut. */
  function setDim(dim) {
    if (!context || !padStarted) return;
    try {
      padGain.gain.setTargetAtTime(0.055 * (1 - 0.7 * dim), context.currentTime, 1.5);
    } catch {
      // Ignore: the picture still dims.
    }
  }

  /** One soft chime for a settled ring: a sine that blooms and fades over three seconds. */
  function chime(frequency) {
    if (!ensure()) return;
    try {
      if (context.state === 'suspended') void context.resume();
      const now = context.currentTime;
      const voice = context.createOscillator();
      voice.type = 'sine';
      voice.frequency.value = frequency;
      const gain = context.createGain();
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.16, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 3);
      voice.connect(gain);
      gain.connect(master);
      voice.start(now);
      voice.stop(now + 3.1);
    } catch {
      // Ignore: the ring still settles.
    }
  }

  /** A slow swell that follows one breath: up while breathing in, down while out. */
  function breathSwell(seconds, peak) {
    if (!ensure()) return;
    try {
      if (context.state === 'suspended') void context.resume();
      const now = context.currentTime;
      const voice = context.createOscillator();
      voice.type = 'sine';
      voice.frequency.value = 220;
      const gain = context.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(peak, now + seconds * 0.6);
      gain.gain.linearRampToValueAtTime(0.0001, now + seconds);
      voice.connect(gain);
      gain.connect(master);
      voice.start(now);
      voice.stop(now + seconds + 0.05);
    } catch {
      // Ignore: the circle still breathes.
    }
  }

  return { begin, setDim, chime, breathSwell };
}
