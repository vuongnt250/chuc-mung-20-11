// Polyphonic Web Audio "Happy Birthday" music-box synthesizer
// Automatically uses an external MP3 if placed at `public/audio/chuc-mung-sinh-nhat.mp3`,
// otherwise plays a built-in warm music-box rendition of Happy Birthday.

const NOTE_FREQ = {
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  Bb4: 466.16,
  C5: 523.25,
  F3: 174.61,
  C3: 130.81,
  G3: 196.0,
  Bb3: 233.08,
};

// [note, beats, optionalChordNotes]
const MELODY = [
  ['C4', 0.75], ['C4', 0.25], ['D4', 1], ['C4', 1], ['F4', 1, ['F3', 'A4']], ['E4', 2, ['C3', 'G4']],
  ['C4', 0.75], ['C4', 0.25], ['D4', 1], ['C4', 1], ['G4', 1, ['C3', 'E4']], ['F4', 2, ['F3', 'A4']],
  ['C4', 0.75], ['C4', 0.25], ['C5', 1, ['F3', 'A4']], ['A4', 1], ['F4', 1, ['Bb3', 'D4']], ['E4', 1], ['D4', 2],
  ['Bb4', 0.75], ['Bb4', 0.25], ['A4', 1, ['F3', 'C4']], ['F4', 1], ['G4', 1, ['C3', 'E4']], ['F4', 2.5, ['F3', 'A4']],
];

const BEAT_SEC = 0.46;

export function createBirthdayMusicPlayer(mp3Url) {
  let audioEl = null;
  let useMp3 = false;
  let ctx = null;
  let masterGain = null;
  let loopTimer = null;
  let stepIndex = 0;
  let isPlaying = false;
  let disposed = false;

  const playTone = (freq, durationSec, volume = 0.14, type = 'triangle') => {
    if (!ctx || !masterGain || disposed) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec * 0.95);

    osc.connect(gain);
    gain.connect(masterGain);
    osc.start(now);
    osc.stop(now + durationSec);
  };

  const scheduleNextSynthNote = () => {
    if (!isPlaying || disposed || useMp3) return;
    const [note, beats, chord] = MELODY[stepIndex];
    const dur = beats * BEAT_SEC;

    if (NOTE_FREQ[note]) {
      playTone(NOTE_FREQ[note], dur, 0.16, 'triangle');
      playTone(NOTE_FREQ[note] * 2, dur * 0.65, 0.035, 'sine');
    }
    if (chord) {
      for (const cNote of chord) {
        if (NOTE_FREQ[cNote]) {
          playTone(NOTE_FREQ[cNote], dur * 1.15, 0.045, 'sine');
        }
      }
    }

    stepIndex = (stepIndex + 1) % MELODY.length;
    loopTimer = window.setTimeout(scheduleNextSynthNote, dur * 1000);
  };

  const startSynth = async () => {
    if (disposed) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!ctx) {
      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      masterGain.gain.value = 0.85;
      masterGain.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        // Will resume on next user interaction
      }
    }
    clearTimeout(loopTimer);
    scheduleNextSynthNote();
  };

  const start = async () => {
    if (disposed || isPlaying) return;
    isPlaying = true;

    if (mp3Url && !audioEl) {
      try {
        const res = await fetch(mp3Url, { method: 'HEAD' });
        if (res.ok) {
          useMp3 = true;
          audioEl = new Audio(mp3Url);
          audioEl.loop = true;
          audioEl.volume = 0.65;
          await audioEl.play();
          return;
        }
      } catch {
        useMp3 = false;
      }
    }

    if (useMp3 && audioEl) {
      try {
        await audioEl.play();
        return;
      } catch {
        // Fallback to synth
      }
    }

    await startSynth();
  };

  const pause = () => {
    isPlaying = false;
    clearTimeout(loopTimer);
    if (audioEl) {
      audioEl.pause();
    }
    if (ctx && ctx.state === 'running') {
      ctx.suspend().catch(() => {});
    }
  };

  const resumeIfNeeded = () => {
    if (isPlaying && !useMp3 && ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
  };

  const dispose = () => {
    disposed = true;
    isPlaying = false;
    clearTimeout(loopTimer);
    if (audioEl) {
      audioEl.pause();
      audioEl.src = '';
      audioEl = null;
    }
    if (ctx) {
      ctx.close().catch(() => {});
      ctx = null;
    }
  };

  return { start, pause, resumeIfNeeded, dispose };
}
