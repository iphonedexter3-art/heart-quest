export class AudioManager {
  constructor(settings) {
    this.ctx = null;
    this.masterGain = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.ambientGain = null;
    this.settings = settings;
    this.musicTimer = null;
    this.ambientTimer = null;
    this.noteIndex = 0;
    this.currentStage = 1;
    this.currentRegion = null;
    this.unlocked = false;
  }

  unlock() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.masterGain = this.ctx.createGain();
      this.musicGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();
      this.ambientGain = this.ctx.createGain();
      this.musicGain.connect(this.masterGain);
      this.sfxGain.connect(this.masterGain);
      this.ambientGain.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
      this.applyVolumes();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    this.unlocked = true;
    if (this.settings.musicEnabled && !this.musicTimer) this.startMusic();
    if (!this.ambientTimer) this.startAmbient();
  }

  setStageTheme(stageNum) {
    this.currentStage = stageNum || 1;
    this.currentRegion = null;
    this.noteIndex = 0;
  }

  setRegionTheme(regionId) {
    this.currentRegion = regionId || null;
    this.noteIndex = 0;
  }

  applyVolumes() {
    if (!this.ctx) return;
    const master = this.settings.muted ? 0 : this.settings.masterVolume;
    this.masterGain.gain.setTargetAtTime(master, this.ctx.currentTime, 0.02);
    this.musicGain.gain.setTargetAtTime(
      this.settings.musicEnabled ? this.settings.musicVolume * 0.28 : 0,
      this.ctx.currentTime,
      0.04
    );
    this.sfxGain.gain.setTargetAtTime(this.settings.sfxVolume * 0.45, this.ctx.currentTime, 0.02);
    this.ambientGain.gain.setTargetAtTime((this.settings.ambientVolume ?? 0.55) * 0.2, this.ctx.currentTime, 0.04);
  }

  playTone(freq, duration = 0.14, type = 'triangle', gainScale = 0.5, delay = 0, target = 'sfx') {
    if (!this.ctx || this.settings.muted) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(gainScale, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(g);
    g.connect(target === 'music' ? this.musicGain : target === 'ambient' ? this.ambientGain : this.sfxGain);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playClick() { this.playTone(620, 0.06, 'square', 0.2); }
  playFurniturePlace() { this.playTone(320, 0.08, 'triangle', 0.35); this.playTone(480, 0.09, 'triangle', 0.3, 0.04); }
  playPetHappy() { this.playTone(760, 0.08, 'sine', 0.35); this.playTone(1040, 0.12, 'sine', 0.35, 0.07); }
  playMemoryUnlock() { [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => this.playTone(f, 0.28, 'sine', 0.45, i * 0.08)); }
  playShutter() { this.playTone(1200, 0.03, 'square', 0.3); this.playTone(420, 0.05, 'triangle', 0.35, 0.03); }
  playCooking() { [440, 554.37, 659.25].forEach((f, i) => this.playTone(f, 0.12, 'triangle', 0.32, i * 0.08)); }
  playGardenWater() { this.playTone(580, 0.07, 'sine', 0.26); this.playTone(720, 0.1, 'sine', 0.26, 0.05); }
  playAchievement() { [587.33, 739.99, 880, 1174.66].forEach((f, i) => this.playTone(f, 0.24, 'triangle', 0.48, i * 0.07)); }

  playDialogueBlip(speaker = '') {
    const base = speaker.toLowerCase().includes('marwa') ? 680 : speaker.toLowerCase().includes('soufiane') ? 510 : 590;
    this.playTone(base + (Math.random() - 0.5) * 40, 0.04, 'triangle', 0.16);
  }

  playHeart(kind = 'normal') {
    if (kind === 'golden') {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => this.playTone(f, 0.16, 'triangle', 0.45, i * 0.06));
    } else if (kind === 'magical') {
      [587.33, 739.99, 880, 1174.66].forEach((f, i) => this.playTone(f, 0.22, 'sine', 0.48, i * 0.07));
    } else {
      this.playTone(587.33, 0.11, 'triangle', 0.42, 0);
      this.playTone(880, 0.16, 'triangle', 0.45, 0.07);
    }
  }

  playHug() { [392, 493.88, 587.33].forEach((f, i) => this.playTone(f, 0.35, 'sine', 0.38, i * 0.05)); }
  playKiss() { this.playTone(680, 0.07, 'sine', 0.45, 0); this.playTone(980, 0.12, 'triangle', 0.4, 0.06); this.playTone(1318.5, 0.18, 'sine', 0.32, 0.12); }
  playBlowKiss() { this.playTone(523.25, 0.09, 'sine', 0.32, 0); this.playTone(783.99, 0.14, 'sine', 0.35, 0.08); this.playTone(1046.5, 0.2, 'triangle', 0.3, 0.18); }
  playDance() { [523.25, 587.33, 659.25, 783.99, 659.25, 783.99, 880, 1046.5].forEach((f, i) => this.playTone(f, 0.12, 'triangle', 0.36, i * 0.1)); }
  playQuestComplete() { [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => this.playTone(f, 0.25, 'triangle', 0.48, i * 0.09)); }
  playDoor() { this.playTone(330, 0.08, 'square', 0.2, 0); this.playTone(440, 0.1, 'square', 0.2, 0.06); }

  startMusic() {
    if (this.musicTimer) return;
    const stageMelodies = {
      1: [523.25, 659.25, 783.99, 659.25, 587.33, 659.25, 523.25, 392.0],
      2: [440.0, 523.25, 659.25, 587.33, 493.88, 440.0, 392.0, 0],
      3: [392.0, 493.88, 587.33, 739.99, 659.25, 587.33, 493.88, 0],
      4: [523.25, 587.33, 698.46, 880.0, 783.99, 698.46, 587.33, 523.25],
      5: [523.25, 659.25, 783.99, 1046.5, 880.0, 783.99, 659.25, 587.33]
    };
    const regionMelodies = {
      sunset_coast: [392.0, 493.88, 587.33, 659.25, 587.33, 493.88, 440.0, 0],
      frosted_village: [659.25, 783.99, 880.0, 783.99, 659.25, 523.25, 587.33, 0],
      crystal_caverns: [329.63, 440.0, 523.25, 659.25, 523.25, 440.0, 392.0, 0],
      starfall_highlands: [440.0, 554.37, 659.25, 880.0, 739.99, 659.25, 554.37, 0],
      floating_gardens: [523.25, 659.25, 880.0, 987.77, 880.0, 783.99, 659.25, 0]
    };
    this.musicTimer = setInterval(() => {
      if (!this.ctx || !this.settings.musicEnabled || this.settings.muted || document.hidden) return;
      const mel = (this.currentRegion && regionMelodies[this.currentRegion]) || stageMelodies[this.currentStage] || stageMelodies[1];
      const freq = mel[this.noteIndex % mel.length];
      this.noteIndex++;
      if (freq > 0) {
        const wave = this.currentRegion === 'crystal_caverns' || this.currentRegion === 'starfall_highlands' || this.currentStage === 3 || this.currentStage === 5 ? 'sine' : 'triangle';
        this.playTone(freq, 0.44, wave, 0.25, 0, 'music');
      }
    }, 500);
  }

  startAmbient() {
    if (this.ambientTimer) return;
    this.ambientTimer = setInterval(() => {
      if (!this.ctx || this.settings.muted || document.hidden || (this.settings.ambientVolume ?? 0.55) <= 0.02) return;
      if (Math.random() < 0.55) {
        if (this.currentRegion === 'sunset_coast') {
          this.playTone(220 + Math.random() * 40, 0.7, 'sine', 0.14, 0, 'ambient');
        } else if (this.currentRegion === 'frosted_village') {
          this.playTone(1046.5 + Math.random() * 120, 0.14, 'sine', 0.12, 0, 'ambient');
        } else if (this.currentRegion === 'crystal_caverns') {
          this.playTone(660 + Math.random() * 180, 0.35, 'sine', 0.14, 0, 'ambient');
        } else {
          const chirp = 920 + Math.random() * 340;
          this.playTone(chirp, 0.06, 'sine', 0.18, 0, 'ambient');
          this.playTone(chirp * 1.15, 0.07, 'sine', 0.16, 0.08, 'ambient');
        }
      }
    }, 2600);
  }
}
