(function () {
  const NOTES = {
    C4: 261.63, Db4: 277.18, D4: 293.66, Eb4: 311.13, E4: 329.63, F4: 349.23,
    Gb4: 369.99, G4: 392.00, Ab4: 415.30, A4: 440.00, Bb4: 466.16, B4: 493.88,
    C5: 523.25, Db5: 554.37, D5: 587.33, Eb5: 622.25, E5: 659.25, F5: 698.46,
    Gb5: 739.99, G5: 783.99, Ab5: 830.61, A5: 880.00, Bb5: 932.33, B5: 987.77,
    C6: 1046.50
  };

  // Distinct musical themes per occasion (note, beats)
  const MELODIES = {
    newyear: {
      tempo: 132,
      wave: 'triangle',
      seq: [
        ['E5', 0.5], ['E5', 0.5], ['E5', 1], ['E5', 0.5], ['E5', 0.5], ['E5', 1],
        ['E5', 0.5], ['G5', 0.5], ['C5', 0.75], ['D5', 0.25], ['E5', 2],
        ['F5', 0.5], ['F5', 0.5], ['F5', 0.75], ['F5', 0.25], ['F5', 0.5], ['E5', 0.5], ['E5', 0.5], ['E5', 0.5],
        ['E5', 0.5], ['D5', 0.5], ['D5', 0.5], ['E5', 0.5], ['D5', 1], ['G5', 1.25]
      ]
    },
    ramadan: {
      tempo: 112,
      wave: 'triangle',
      seq: [
        ['A4', 0.5], ['Bb4', 0.5], ['A4', 0.5], ['G4', 0.5], ['Gb4', 1], ['G4', 0.5], ['A4', 0.5],
        ['G4', 1], ['Gb4', 0.5], ['Eb4', 0.5], ['D4', 1.5], [null, 0.5],
        ['D4', 0.5], ['Gb4', 0.5], ['G4', 0.5], ['A4', 1], ['Bb4', 0.5], ['A4', 0.5],
        ['G4', 0.5], ['Gb4', 0.5], ['G4', 1], ['Eb4', 0.5], ['D4', 1.75]
      ]
    },
    eid_fitr: {
      tempo: 136,
      wave: 'sine',
      seq: [
        ['C5', 0.5], ['E5', 0.5], ['G5', 0.5], ['A5', 0.5], ['G5', 1], ['E5', 0.5], ['G5', 0.5],
        ['F5', 0.5], ['D5', 0.5], ['E5', 0.5], ['C5', 0.5], ['D5', 1.5], [null, 0.25],
        ['E5', 0.5], ['G5', 0.5], ['A5', 0.5], ['C6', 1], ['B5', 0.5], ['A5', 0.5],
        ['G5', 1], ['E5', 0.5], ['D5', 0.5], ['C5', 2]
      ]
    },
    eid_adha: {
      tempo: 122,
      wave: 'triangle',
      seq: [
        ['G4', 0.5], ['A4', 0.5], ['Bb4', 0.5], ['A4', 0.5], ['G4', 1], ['Gb4', 0.5], ['G4', 0.5],
        ['A4', 1], ['D5', 1], ['C5', 0.5], ['Bb4', 0.5], ['A4', 1.5], [null, 0.5],
        ['Bb4', 0.5], ['A4', 0.5], ['G4', 0.5], ['Gb4', 0.5], ['G4', 1], ['Eb4', 0.5], ['D4', 0.5],
        ['Gb4', 0.5], ['G4', 0.5], ['A4', 1], ['G4', 1.75]
      ]
    },
    hijri: {
      tempo: 96,
      wave: 'sine',
      seq: [
        ['D5', 1], ['C5', 0.5], ['Bb4', 0.5], ['A4', 1.5], ['G4', 0.5],
        ['F4', 1], ['G4', 0.5], ['A4', 0.5], ['G4', 1.5], [null, 0.5],
        ['A4', 1], ['Bb4', 0.5], ['C5', 0.5], ['D5', 1.5], ['C5', 0.5],
        ['Bb4', 1], ['A4', 0.5], ['G4', 0.5], ['A4', 2]
      ]
    },
    mawlid: {
      tempo: 128,
      wave: 'sine',
      seq: [
        ['G4', 0.5], ['C5', 0.5], ['C5', 0.5], ['D5', 0.5], ['E5', 1], ['D5', 0.5], ['C5', 0.5],
        ['D5', 0.5], ['E5', 0.5], ['F5', 1], ['E5', 0.5], ['D5', 0.5], ['C5', 1.5], [null, 0.25],
        ['E5', 0.5], ['G5', 0.5], ['G5', 0.5], ['F5', 0.5], ['E5', 1], ['D5', 0.5], ['C5', 0.5],
        ['D5', 0.5], ['B4', 0.5], ['C5', 2]
      ]
    },
    birthday: {
      tempo: 128,
      wave: 'sine',
      seq: [
        ['G4', 0.75], ['G4', 0.25], ['A4', 1], ['G4', 1], ['C5', 1], ['B4', 2],
        ['G4', 0.75], ['G4', 0.25], ['A4', 1], ['G4', 1], ['D5', 1], ['C5', 2],
        ['G4', 0.75], ['G4', 0.25], ['G5', 1], ['E5', 1], ['C5', 1], ['B4', 1], ['A4', 1.5], [null, 0.25],
        ['F5', 0.75], ['F5', 0.25], ['E5', 1], ['C5', 1], ['D5', 1], ['C5', 2.25]
      ]
    },
    graduation: {
      tempo: 108,
      wave: 'triangle',
      seq: [
        ['G4', 1], ['A4', 0.5], ['B4', 0.5], ['C5', 1.5], ['G4', 0.5],
        ['E5', 1.5], ['D5', 0.5], ['C5', 1], ['B4', 1],
        ['A4', 1], ['B4', 0.5], ['C5', 0.5], ['D5', 1.5], ['B4', 0.5],
        ['G5', 1.5], ['F5', 0.5], ['E5', 1], ['D5', 1], ['C5', 2]
      ]
    },
    special: {
      tempo: 98,
      wave: 'sine',
      seq: [
        ['A4', 0.75], ['C5', 0.75], ['E5', 0.75], ['A5', 1.25], ['G5', 0.75], ['E5', 0.75], ['D5', 1.5],
        ['F4', 0.75], ['A4', 0.75], ['C5', 0.75], ['E5', 1.25], ['D5', 0.75], ['C5', 0.75], ['B4', 1.5]
      ]
    }
  };

  class ZenaAudioEngine {
    constructor() {
      this.ctx = null;
      this.playing = false;
      this.occasion = 'newyear';
      this.customUrl = null;
      this.stepIndex = 0;
      this.timer = null;
      this.audioEl = null;
    }

    ensureCtx() {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!this.ctx) this.ctx = new AudioCtx();
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    playBellNote(freq, durationSec, wave = 'sine', volume = 0.075) {
      const ctx = this.ensureCtx();
      if (!ctx || !freq) return;
      const now = ctx.currentTime;

      // Fundamental warm tone
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(volume, now + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + Math.max(durationSec * 1.15, 0.35));

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + Math.max(durationSec * 1.2, 0.4));

      // Gentle music-box harmonic sparkle (+1 octave very softly)
      const over = ctx.createOscillator();
      const overGain = ctx.createGain();
      over.type = 'sine';
      over.frequency.setValueAtTime(freq * 2, now);
      overGain.gain.setValueAtTime(0.0001, now);
      overGain.gain.linearRampToValueAtTime(volume * 0.22, now + 0.015);
      overGain.gain.exponentialRampToValueAtTime(0.0005, now + 0.28);

      over.connect(overGain);
      overGain.connect(ctx.destination);
      over.start(now);
      over.stop(now + 0.3);
    }

    stopSynth() {
      if (this.timer) {
        clearTimeout(this.timer);
        this.timer = null;
      }
    }

    stopCustomAudio() {
      if (this.audioEl) {
        try {
          this.audioEl.pause();
          this.audioEl.currentTime = 0;
        } catch {}
        this.audioEl = null;
      }
    }

    scheduleNextNote() {
      if (!this.playing || this.customUrl) return;
      const theme = MELODIES[this.occasion] || MELODIES.newyear;
      const [noteName, beats] = theme.seq[this.stepIndex % theme.seq.length];
      const beatMs = (60 / theme.tempo) * 1000;
      const durMs = beats * beatMs;

      if (noteName && NOTES[noteName]) {
        this.playBellNote(NOTES[noteName], durMs / 1000, theme.wave, 0.075);
      }

      this.stepIndex = (this.stepIndex + 1) % theme.seq.length;
      this.timer = setTimeout(() => this.scheduleNextNote(), durMs);
    }

    startPlayback() {
      this.stopSynth();
      this.stopCustomAudio();

      if (this.customUrl) {
        const audio = new Audio(this.customUrl);
        audio.loop = true;
        audio.volume = 0.45;
        this.audioEl = audio;
        audio.play().catch(() => {
          // Fallback to synth melody if custom link fails to play
          this.stopCustomAudio();
          this.customUrl = null;
          if (this.playing) this.scheduleNextNote();
        });
      } else {
        this.ensureCtx();
        this.stepIndex = 0;
        this.scheduleNextNote();
      }
    }

    setTrack(occasionKey, customAudioUrl = null) {
      const nextOcc = occasionKey || 'newyear';
      const nextUrl = customAudioUrl ? String(customAudioUrl).trim() : null;
      const changed = nextOcc !== this.occasion || nextUrl !== this.customUrl;

      this.occasion = nextOcc;
      this.customUrl = nextUrl;

      if (this.playing && changed) {
        this.startPlayback();
      }
    }

    play() {
      if (this.playing) return true;
      this.playing = true;
      this.startPlayback();
      return true;
    }

    stop() {
      this.playing = false;
      this.stopSynth();
      this.stopCustomAudio();
      return false;
    }

    toggle() {
      return this.playing ? this.stop() : this.play();
    }

    isPlaying() {
      return this.playing;
    }

    // Sound Effects (work even if background music is muted)
    playShake() {
      const ctx = this.ensureCtx();
      if (!ctx) return;
      [0, 0.08, 0.16].forEach((offset, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(340 + i * 75, ctx.currentTime + offset);
        gain.gain.setValueAtTime(0.065, ctx.currentTime + offset);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + offset + 0.075);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + offset);
        osc.stop(ctx.currentTime + offset + 0.085);
      });
    }

    playUnwrap() {
      const ctx = this.ensureCtx();
      if (!ctx) return;
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
        setTimeout(() => this.playBellNote(freq, 0.35, 'sine', 0.085), i * 75);
      });
    }
  }

  window.ZenaAudio = new ZenaAudioEngine();
})();