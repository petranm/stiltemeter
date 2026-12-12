import { EnvironmentId, EnvironmentTheme } from '../types/aquarium';

/**
 * Web Audio API engine for classroom microphone level measurement,
 * environment- and theme-tailored procedural ambient soundscapes
 * (ocean reef, crackling hearth, enchanted forest, cozy cat café),
 * and soft environment-matched reward chimes.
 */

class AquariumAudioEngine {
  private audioCtx: AudioContext | null = null;
  private micStream: MediaStream | null = null;
  private analyser: AnalyserNode | null = null;
  private timeDomainData: Uint8Array<ArrayBuffer> | null = null;
  private smoothedLevel = 0;

  // Ambient soundscape graph
  private ambientGain: GainNode | null = null;
  private activeNodes: AudioNode[] = [];
  private activeSources: AudioScheduledSourceNode[] = [];
  private ambientTimers: number[] = [];
  private isAmbientRunning = false;
  private currentEnv: EnvironmentId | null = null;
  private currentTheme: EnvironmentTheme | null = null;
  private currentVolume = 0.35;

  private ensureContext(): AudioContext {
    if (!this.audioCtx) {
      const AudioContextClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.audioCtx = new AudioContextClass();
    }
    if (this.audioCtx.state === 'suspended') {
      void this.audioCtx.resume();
    }
    return this.audioCtx;
  }

  public async startMicrophone(): Promise<{ ok: boolean; error?: string }> {
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        return {
          ok: false,
          error: 'Deze browser ondersteunt geen microfoontoegang.',
        };
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false,
        },
      });

      const ctx = this.ensureContext();
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 1024;
      analyser.smoothingTimeConstant = 0.8;
      source.connect(analyser);

      this.micStream = stream;
      this.analyser = analyser;
      this.timeDomainData = new Uint8Array(new ArrayBuffer(analyser.fftSize));
      this.smoothedLevel = 0;

      return { ok: true };
    } catch (err) {
      const message =
        err instanceof DOMException && err.name === 'NotAllowedError'
          ? 'Geef toestemming voor de microfoon in je browser om het geluid te meten.'
          : 'Geen microfoon gevonden. Je kunt ook de test-schuifregelaar gebruiken.';
      return { ok: false, error: message };
    }
  }

  public stopMicrophone(): void {
    if (this.micStream) {
      this.micStream.getTracks().forEach((track) => track.stop());
      this.micStream = null;
    }
    this.analyser = null;
    this.timeDomainData = null;
    this.smoothedLevel = 0;
  }

  public isMicrophoneActive(): boolean {
    return this.analyser !== null && this.micStream !== null;
  }

  /**
   * Returns a smoothed classroom noise level between 0 and 100.
   * Uses logarithmic RMS scaling calibrated for speech/classroom acoustics.
   */
  public getMicrophoneLevel(): number {
    if (!this.analyser || !this.timeDomainData) return 0;

    this.analyser.getByteTimeDomainData(this.timeDomainData);
    let sumSquares = 0;
    for (let i = 0; i < this.timeDomainData.length; i++) {
      const normalized = (this.timeDomainData[i] - 128) / 128;
      sumSquares += normalized * normalized;
    }
    const rms = Math.sqrt(sumSquares / this.timeDomainData.length);

    // Map RMS (~0.002 quiet room to ~0.25 loud classroom) onto 0..100 perceptually
    const db = rms > 0.0001 ? 20 * Math.log10(rms) : -80;
    const rawLevel = Math.max(0, Math.min(100, ((db + 58) / 46) * 100));

    // Asymmetric smoothing: rises quickly on loud bursts, falls gently for calm visuals
    const alpha = rawLevel > this.smoothedLevel ? 0.35 : 0.14;
    this.smoothedLevel = this.smoothedLevel + (rawLevel - this.smoothedLevel) * alpha;
    return Math.round(this.smoothedLevel);
  }

  private createNoiseBuffer(
    ctx: AudioContext,
    durationSeconds: number,
    color: 'brown' | 'pink' | 'white'
  ): AudioBuffer {
    const bufferSize = Math.floor(ctx.sampleRate * durationSeconds);
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);

    if (color === 'white') {
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }
      return noiseBuffer;
    }

    if (color === 'pink') {
      let b0 = 0;
      let b1 = 0;
      let b2 = 0;
      let b3 = 0;
      let b4 = 0;
      let b5 = 0;
      let b6 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.969 * b2 + white * 0.153852;
        b3 = 0.8665 * b3 + white * 0.3104856;
        b4 = 0.55 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.016898;
        output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
        b6 = white * 0.115926;
      }
      return noiseBuffer;
    }

    // Smooth brown noise for warm underwater swell, fireplace rumble & soft breeze
    let lastOut = 0.0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      output[i] = (lastOut + 0.025 * white) / 1.025;
      lastOut = output[i];
      output[i] *= 2.8;
    }
    return noiseBuffer;
  }

  private scheduleRecurring(fn: () => void, minDelayMs: number, maxDelayMs: number, initialMs: number): void {
    const run = () => {
      if (!this.isAmbientRunning) return;
      fn();
      const next = minDelayMs + Math.random() * Math.max(100, maxDelayMs - minDelayMs);
      const id = window.setTimeout(run, next);
      this.ambientTimers.push(id);
    };
    const id = window.setTimeout(run, initialMs);
    this.ambientTimers.push(id);
  }

  public startAmbient(
    volume: number,
    environment: EnvironmentId = 'aquarium',
    theme: EnvironmentTheme = 'tropisch'
  ): void {
    this.currentVolume = volume;

    // If same environment & theme are already playing, smoothly update volume only
    if (
      this.isAmbientRunning &&
      this.currentEnv === environment &&
      this.currentTheme === theme
    ) {
      this.setAmbientVolume(volume);
      return;
    }

    // Switch soundscape cleanly when changing environment or theme
    if (this.isAmbientRunning) {
      this.stopAmbient();
    }

    const ctx = this.ensureContext();
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    masterGain.gain.linearRampToValueAtTime(Math.max(0.01, volume * 0.45), ctx.currentTime + 0.75);
    masterGain.connect(ctx.destination);

    this.ambientGain = masterGain;
    this.activeNodes.push(masterGain);
    this.isAmbientRunning = true;
    this.currentEnv = environment;
    this.currentTheme = theme;

    if (environment === 'pakjeshuis') {
      this.buildSantaHearthSoundscape(ctx, masterGain, theme);
    } else if (environment === 'betoverd-bos') {
      this.buildForestSoundscape(ctx, masterGain, theme);
    } else if (environment === 'kattencafe') {
      this.buildCatCafeSoundscape(ctx, masterGain, theme);
    } else {
      this.buildAquariumSoundscape(ctx, masterGain, theme);
    }
  }

  /** 1. Aquarium: ocean swell + gentle underwater bubble plops (depth tuned to theme) */
  private buildAquariumSoundscape(
    ctx: AudioContext,
    masterGain: GainNode,
    theme: EnvironmentTheme
  ): void {
    const noise = ctx.createBufferSource();
    noise.buffer = this.createNoiseBuffer(ctx, 4, 'brown');
    noise.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = theme === 'diepzee' ? 235 : theme === 'zonsondergang' ? 300 : 360;
    filter.Q.value = theme === 'diepzee' ? 1.5 : 1.15;

    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = theme === 'diepzee' ? 0.09 : 0.14;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = theme === 'diepzee' ? 85 : 130;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);

    noise.connect(filter);
    filter.connect(masterGain);
    noise.start();
    lfo.start();

    this.activeSources.push(noise, lfo);
    this.activeNodes.push(noise, filter, lfo, lfoGain);

    this.scheduleRecurring(
      () => this.playSoftBubble(this.currentVolume * 0.25),
      theme === 'diepzee' ? 2600 : 1700,
      theme === 'diepzee' ? 5200 : 3800,
      1200
    );
  }

  /** 2. Kerstman Pakjeshuis: warm crackling hearth fire + optional winter wind / soft sleigh chime */
  private buildSantaHearthSoundscape(
    ctx: AudioContext,
    masterGain: GainNode,
    theme: EnvironmentTheme
  ): void {
    // Low cozy hearth rumble
    const rumble = ctx.createBufferSource();
    rumble.buffer = this.createNoiseBuffer(ctx, 4, 'brown');
    rumble.loop = true;

    const rumbleFilter = ctx.createBiquadFilter();
    rumbleFilter.type = 'lowpass';
    rumbleFilter.frequency.value = theme === 'kaarslicht' ? 145 : 190;
    rumbleFilter.Q.value = 0.8;

    const rumbleLfo = ctx.createOscillator();
    rumbleLfo.type = 'sine';
    rumbleLfo.frequency.value = 0.45;
    const rumbleLfoGain = ctx.createGain();
    rumbleLfoGain.gain.value = 40;
    rumbleLfo.connect(rumbleLfoGain);
    rumbleLfoGain.connect(rumbleFilter.frequency);

    const rumbleGain = ctx.createGain();
    rumbleGain.gain.value = theme === 'kaarslicht' ? 0.72 : 0.95;

    rumble.connect(rumbleFilter);
    rumbleFilter.connect(rumbleGain);
    rumbleGain.connect(masterGain);
    rumble.start();
    rumbleLfo.start();

    this.activeSources.push(rumble, rumbleLfo);
    this.activeNodes.push(rumble, rumbleFilter, rumbleLfo, rumbleLfoGain, rumbleGain);

    // Winternacht theme adds a soft snowy breeze outside the frosted workshop window
    if (theme === 'winternacht') {
      const wind = ctx.createBufferSource();
      wind.buffer = this.createNoiseBuffer(ctx, 4, 'pink');
      wind.loop = true;

      const windFilter = ctx.createBiquadFilter();
      windFilter.type = 'bandpass';
      windFilter.frequency.value = 460;
      windFilter.Q.value = 2.6;

      const windLfo = ctx.createOscillator();
      windLfo.type = 'sine';
      windLfo.frequency.value = 0.11;
      const windLfoGain = ctx.createGain();
      windLfoGain.gain.value = 170;
      windLfo.connect(windLfoGain);
      windLfoGain.connect(windFilter.frequency);

      const windGain = ctx.createGain();
      windGain.gain.value = 0.24;

      wind.connect(windFilter);
      windFilter.connect(windGain);
      windGain.connect(masterGain);
      wind.start();
      windLfo.start();

      this.activeSources.push(wind, windLfo);
      this.activeNodes.push(wind, windFilter, windLfo, windLfoGain, windGain);
    }

    // Crisp cozy wood-fire crackles & ember pops (frequent high snaps + warm lower wood pops)
    const crackleMin = theme === 'kaarslicht' ? 380 : 160;
    const crackleMax = theme === 'kaarslicht' ? 1150 : 620;
    this.scheduleRecurring(() => this.playFireCrackle(), crackleMin, crackleMax, 220);
    this.scheduleRecurring(() => this.playWarmWoodPop(), 900, 2600, 650);

    // Rare gentle distant wintry celesta sparkle
    this.scheduleRecurring(() => this.playSoftWinterSparkle(), 7500, 14000, 4800);
  }

  /** 3. Betoverd Bos: gentle leaf breeze, babbling brook & songbirds (or evening crickets & owl in Maanlicht) */
  private buildForestSoundscape(
    ctx: AudioContext,
    masterGain: GainNode,
    theme: EnvironmentTheme
  ): void {
    // Soft canopy breeze through leaves
    const breeze = ctx.createBufferSource();
    breeze.buffer = this.createNoiseBuffer(ctx, 4, 'pink');
    breeze.loop = true;

    const breezeFilter = ctx.createBiquadFilter();
    breezeFilter.type = 'bandpass';
    breezeFilter.frequency.value = theme === 'herfstgoud' ? 620 : theme === 'maanlicht' ? 420 : 540;
    breezeFilter.Q.value = 1.1;

    const breezeLfo = ctx.createOscillator();
    breezeLfo.type = 'sine';
    breezeLfo.frequency.value = 0.12;
    const breezeLfoGain = ctx.createGain();
    breezeLfoGain.gain.value = 180;
    breezeLfo.connect(breezeLfoGain);
    breezeLfoGain.connect(breezeFilter.frequency);

    const breezeGain = ctx.createGain();
    breezeGain.gain.value = theme === 'herfstgoud' ? 0.44 : 0.34;

    breeze.connect(breezeFilter);
    breezeFilter.connect(breezeGain);
    breezeGain.connect(masterGain);
    breeze.start();
    breezeLfo.start();

    // Gentle babbling brook undertone
    const brook = ctx.createBufferSource();
    brook.buffer = this.createNoiseBuffer(ctx, 3, 'brown');
    brook.loop = true;

    const brookFilter = ctx.createBiquadFilter();
    brookFilter.type = 'bandpass';
    brookFilter.frequency.value = 920;
    brookFilter.Q.value = 1.6;

    const brookGain = ctx.createGain();
    brookGain.gain.value = 0.18;

    brook.connect(brookFilter);
    brookFilter.connect(brookGain);
    brookGain.connect(masterGain);
    brook.start();

    this.activeSources.push(breeze, breezeLfo, brook);
    this.activeNodes.push(
      breeze,
      breezeFilter,
      breezeLfo,
      breezeLfoGain,
      breezeGain,
      brook,
      brookFilter,
      brookGain
    );

    if (theme === 'maanlicht') {
      // Peaceful moonlight evening: soft cricket trills & occasional distant owl hoot
      this.scheduleRecurring(() => this.playSoftCricket(), 2200, 4800, 1200);
      this.scheduleRecurring(() => this.playSoftOwlHoot(), 8500, 15500, 4200);
    } else {
      // Sunlit / Autumn forest clearing: cheerful soft woodland birdsong
      this.scheduleRecurring(
        () => this.playForestBirdChirp(theme === 'herfstgoud'),
        theme === 'herfstgoud' ? 3200 : 2200,
        theme === 'herfstgoud' ? 6800 : 5200,
        1100
      );
    }
  }

  /** 4. Kattencafé: cozy rhythmic cat purring + soft café room hum (plus window rain in Regenmiddag!) */
  private buildCatCafeSoundscape(
    ctx: AudioContext,
    masterGain: GainNode,
    theme: EnvironmentTheme
  ): void {
    // Warm rhythmic cat purr (soft filtered low triangle + breath-cycle amplitude modulation)
    const purrOsc = ctx.createOscillator();
    purrOsc.type = 'triangle';
    purrOsc.frequency.value = 27;

    const purrHarmonic = ctx.createOscillator();
    purrHarmonic.type = 'sine';
    purrHarmonic.frequency.value = 54;

    const purrFilter = ctx.createBiquadFilter();
    purrFilter.type = 'lowpass';
    purrFilter.frequency.value = 115;

    const purrEnvGain = ctx.createGain();
    purrEnvGain.gain.value = 0.24;

    // Gentle inhale/exhale purr swell (~0.42 Hz = calm cat breath cycle)
    const breathLfo = ctx.createOscillator();
    breathLfo.type = 'sine';
    breathLfo.frequency.value = theme === 'avondgloed' ? 0.34 : 0.42;
    const breathDepth = ctx.createGain();
    breathDepth.gain.value = 0.14;
    breathLfo.connect(breathDepth);
    breathDepth.connect(purrEnvGain.gain);

    purrOsc.connect(purrFilter);
    purrHarmonic.connect(purrFilter);
    purrFilter.connect(purrEnvGain);
    purrEnvGain.connect(masterGain);

    purrOsc.start();
    purrHarmonic.start();
    breathLfo.start();

    this.activeSources.push(purrOsc, purrHarmonic, breathLfo);
    this.activeNodes.push(purrOsc, purrHarmonic, purrFilter, purrEnvGain, breathLfo, breathDepth);

    // Warm soft room noise bed — or soothing rain pattering on the café window in Regenmiddag!
    const room = ctx.createBufferSource();
    room.buffer = this.createNoiseBuffer(ctx, 4, 'pink');
    room.loop = true;

    const roomFilter = ctx.createBiquadFilter();
    if (theme === 'regenmiddag') {
      roomFilter.type = 'bandpass';
      roomFilter.frequency.value = 1450;
      roomFilter.Q.value = 0.55;
    } else {
      roomFilter.type = 'lowpass';
      roomFilter.frequency.value = theme === 'avondgloed' ? 280 : 380;
    }

    const roomGain = ctx.createGain();
    roomGain.gain.value = theme === 'regenmiddag' ? 0.42 : 0.18;

    room.connect(roomFilter);
    roomFilter.connect(roomGain);
    roomGain.connect(masterGain);
    room.start();

    this.activeSources.push(room);
    this.activeNodes.push(room, roomFilter, roomGain);

    if (theme === 'regenmiddag') {
      // Gentle occasional raindrop taps on the arched café windowpane
      this.scheduleRecurring(() => this.playWindowRaindrop(), 450, 1450, 600);
    } else {
      // Occasional tiny cozy teacup clink or collar bell tinkle
      this.scheduleRecurring(() => this.playSoftCollarTinkle(), 6500, 13000, 3800);
    }
  }

  public setAmbientVolume(volume: number): void {
    this.currentVolume = volume;
    if (this.ambientGain && this.audioCtx) {
      this.ambientGain.gain.setTargetAtTime(
        Math.max(0.001, volume * 0.45),
        this.audioCtx.currentTime,
        0.15
      );
    }
  }

  public stopAmbient(): void {
    this.isAmbientRunning = false;
    this.currentEnv = null;
    this.currentTheme = null;

    this.ambientTimers.forEach((id) => window.clearTimeout(id));
    this.ambientTimers = [];

    if (this.ambientGain && this.audioCtx) {
      try {
        const now = this.audioCtx.currentTime;
        this.ambientGain.gain.cancelScheduledValues(now);
        this.ambientGain.gain.setValueAtTime(0, now);
      } catch {
        // Ignore
      }
    }

    this.activeSources.forEach((src) => {
      try {
        src.stop();
      } catch {
        // Ignore already stopped nodes
      }
    });
    this.activeSources = [];

    this.activeNodes.forEach((node) => {
      try {
        node.disconnect();
      } catch {
        // Ignore already disconnected nodes
      }
    });
    this.activeNodes = [];
    this.ambientGain = null;
  }

  /* ==========================================================================
   * Procedural Ambient Accent Micro-Events
   * ========================================================================== */

  private playSoftBubble(gainLevel: number): void {
    if (!this.audioCtx || this.audioCtx.state !== 'running') return;
    const now = this.audioCtx.currentTime;
    const osc = this.audioCtx.createOscillator();
    const gain = this.audioCtx.createGain();
    const baseFreq = 320 + Math.random() * 260;

    osc.type = 'sine';
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.8, now + 0.09);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(Math.min(0.08, gainLevel), now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);

    osc.connect(gain);
    gain.connect(this.audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.12);
  }

  private playFireCrackle(): void {
    if (
      !this.isAmbientRunning ||
      this.currentEnv !== 'pakjeshuis' ||
      !this.audioCtx ||
      !this.ambientGain ||
      this.audioCtx.state !== 'running'
    ) {
      return;
    }
    const ctx = this.audioCtx;
    const now = ctx.currentTime;

    // Occasionally fire a quick double-snap like real dry firewood
    const burstCount = Math.random() > 0.65 ? 2 : 1;
    for (let b = 0; b < burstCount; b++) {
      const start = now + b * (0.04 + Math.random() * 0.05);
      const dur = 0.016 + Math.random() * 0.022;
      const len = Math.floor(ctx.sampleRate * dur);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        const env = Math.pow(1 - i / len, 3.6);
        ch[i] = (Math.random() * 2 - 1) * env;
      }

      const src = ctx.createBufferSource();
      src.buffer = buf;

      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 1600 + Math.random() * 2600;
      bp.Q.value = 1.6;

      const g = ctx.createGain();
      g.gain.value = 0.24 + Math.random() * 0.32;

      src.connect(bp);
      bp.connect(g);
      g.connect(this.ambientGain);
      src.start(start);
    }
  }

  private playWarmWoodPop(): void {
    if (
      !this.isAmbientRunning ||
      this.currentEnv !== 'pakjeshuis' ||
      !this.audioCtx ||
      !this.ambientGain ||
      this.audioCtx.state !== 'running'
    ) {
      return;
    }
    const ctx = this.audioCtx;
    const now = ctx.currentTime;

    const len = Math.floor(ctx.sampleRate * 0.055);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      const env = Math.pow(1 - i / len, 2.8);
      ch[i] = (Math.random() * 2 - 1) * env;
    }

    const src = ctx.createBufferSource();
    src.buffer = buf;

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 520 + Math.random() * 580;
    bp.Q.value = 2.2;

    const g = ctx.createGain();
    g.gain.value = 0.28 + Math.random() * 0.22;

    src.connect(bp);
    bp.connect(g);
    g.connect(this.ambientGain);
    src.start(now);
  }

  private playSoftWinterSparkle(): void {
    if (!this.audioCtx || !this.ambientGain || this.audioCtx.state !== 'running') return;
    const ctx = this.audioCtx;
    const now = ctx.currentTime;
    const notes = [1046.5, 1318.5, 1567.98];
    const freq = notes[Math.floor(Math.random() * notes.length)];

    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.055, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);

    osc.connect(g);
    g.connect(this.ambientGain);
    osc.start(now);
    osc.stop(now + 0.48);
  }

  private playForestBirdChirp(mellow: boolean): void {
    if (!this.audioCtx || !this.ambientGain || this.audioCtx.state !== 'running') return;
    const ctx = this.audioCtx;
    const now = ctx.currentTime;
    const base = (mellow ? 1750 : 2250) + Math.random() * 700;
    const chirps = Math.random() > 0.45 ? 2 : 1;

    for (let c = 0; c < chirps; c++) {
      const start = now + c * 0.14;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(base, start);
      osc.frequency.exponentialRampToValueAtTime(base * (1.22 + Math.random() * 0.15), start + 0.055);
      osc.frequency.exponentialRampToValueAtTime(base * 0.94, start + 0.11);

      g.gain.setValueAtTime(0.0001, start);
      g.gain.linearRampToValueAtTime(0.075, start + 0.018);
      g.gain.exponentialRampToValueAtTime(0.0001, start + 0.115);

      osc.connect(g);
      g.connect(this.ambientGain);
      osc.start(start);
      osc.stop(start + 0.125);
    }
  }

  private playSoftCricket(): void {
    if (!this.audioCtx || !this.ambientGain || this.audioCtx.state !== 'running') return;
    const ctx = this.audioCtx;
    const now = ctx.currentTime;
    const freq = 3650 + Math.random() * 350;

    for (let i = 0; i < 3; i++) {
      const st = now + i * 0.065;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, st);

      g.gain.setValueAtTime(0.0001, st);
      g.gain.linearRampToValueAtTime(0.032, st + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, st + 0.048);

      osc.connect(g);
      g.connect(this.ambientGain);
      osc.start(st);
      osc.stop(st + 0.052);
    }
  }

  private playSoftOwlHoot(): void {
    if (!this.audioCtx || !this.ambientGain || this.audioCtx.state !== 'running') return;
    const ctx = this.audioCtx;
    const now = ctx.currentTime;
    const hoots = [
      { offset: 0, dur: 0.24, f0: 410, f1: 385 },
      { offset: 0.34, dur: 0.42, f0: 390, f1: 335 },
    ];
    hoots.forEach(({ offset, dur, f0, f1 }) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f0, now + offset);
      osc.frequency.exponentialRampToValueAtTime(f1, now + offset + dur);

      g.gain.setValueAtTime(0.0001, now + offset);
      g.gain.linearRampToValueAtTime(0.08, now + offset + 0.06);
      g.gain.exponentialRampToValueAtTime(0.0001, now + offset + dur);

      osc.connect(g);
      g.connect(this.ambientGain!);
      osc.start(now + offset);
      osc.stop(now + offset + dur + 0.02);
    });
  }

  private playWindowRaindrop(): void {
    if (!this.audioCtx || !this.ambientGain || this.audioCtx.state !== 'running') return;
    const ctx = this.audioCtx;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    const freq = 900 + Math.random() * 1100;

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.6, now + 0.035);

    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.045, now + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);

    osc.connect(g);
    g.connect(this.ambientGain);
    osc.start(now);
    osc.stop(now + 0.045);
  }

  private playSoftCollarTinkle(): void {
    if (!this.audioCtx || !this.ambientGain || this.audioCtx.state !== 'running') return;
    const ctx = this.audioCtx;
    const now = ctx.currentTime;
    [1760, 2349].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.05);

      g.gain.setValueAtTime(0.0001, now + i * 0.05);
      g.gain.linearRampToValueAtTime(0.035, now + i * 0.05 + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.05 + 0.22);

      osc.connect(g);
      g.connect(this.ambientGain!);
      osc.start(now + i * 0.05);
      osc.stop(now + i * 0.05 + 0.24);
    });
  }

  /* ==========================================================================
   * Interactive Classroom Sound Effects (matched to each environment)
   * ========================================================================== */

  /** Soft marimba/water-drop chime when a new sea creature joins the aquarium */
  public playNewCreatureChime(): void {
    const ctx = this.ensureContext();
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99]; // C5 - E5 - G5

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.09);

      gain.gain.setValueAtTime(0.0001, now + idx * 0.09);
      gain.gain.linearRampToValueAtTime(0.09, now + idx * 0.09 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.09 + 0.55);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.09);
      osc.stop(now + idx * 0.09 + 0.6);
    });
  }

  /** Gentle wooden flute-like woodland chime when a new forest animal arrives */
  public playForestArriveChime(): void {
    const ctx = this.ensureContext();
    const now = ctx.currentTime;
    const notes = [587.33, 739.99, 880.0]; // D5 - F#5 - A5

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.095);

      gain.gain.setValueAtTime(0.0001, now + idx * 0.095);
      gain.gain.linearRampToValueAtTime(0.08, now + idx * 0.095 + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.095 + 0.52);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.095);
      osc.stop(now + idx * 0.095 + 0.56);
    });
  }

  /** Soft cozy bell-collar chime when a new cat enters the cat café */
  public playCatArriveChime(): void {
    const ctx = this.ensureContext();
    const now = ctx.currentTime;
    const notes = [698.46, 880.0, 1046.5]; // F5 - A5 - C6

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.075);

      gain.gain.setValueAtTime(0.0001, now + idx * 0.075);
      gain.gain.linearRampToValueAtTime(0.075, now + idx * 0.075 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.075 + 0.48);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.075);
      osc.stop(now + idx * 0.075 + 0.52);
    });
  }

  /** Warm singing-bowl chord when the quiet working timer finishes */
  public playSessionCompleteChime(): void {
    const ctx = this.ensureContext();
    const now = ctx.currentTime;
    const notes = [392.0, 493.88, 587.33, 783.99]; // G4 - B4 - D5 - G5

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.14);

      gain.gain.setValueAtTime(0.0001, now + idx * 0.14);
      gain.gain.linearRampToValueAtTime(0.08, now + idx * 0.14 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.14 + 1.8);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.14);
      osc.stop(now + idx * 0.14 + 1.9);
    });
  }

  /** Subtle splash pop when feeding the fish */
  public playFeedPop(): void {
    const ctx = this.ensureContext();
    this.playSoftBubble(0.07);
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
  }

  /** Crisp wooden acorn/berry scatter tap for the Enchanted Forest */
  public playForestTreatSound(): void {
    const ctx = this.ensureContext();
    const now = ctx.currentTime;
    [480, 620].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + i * 0.055);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.72, now + i * 0.055 + 0.07);

      g.gain.setValueAtTime(0.0001, now + i * 0.055);
      g.gain.linearRampToValueAtTime(0.07, now + i * 0.055 + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.055 + 0.08);

      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now + i * 0.055);
      osc.stop(now + i * 0.055 + 0.09);
    });
  }

  /** Playful yarn-ball & tiny cat-bell tinkle for Kattencafé */
  public playCatToySound(): void {
    const ctx = this.ensureContext();
    const now = ctx.currentTime;
    [1318.5, 1760].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.045);

      g.gain.setValueAtTime(0.0001, now + i * 0.045);
      g.gain.linearRampToValueAtTime(0.06, now + i * 0.045 + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.045 + 0.18);

      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now + i * 0.045);
      osc.stop(now + i * 0.045 + 0.2);
    });
  }

  /** Playful, soft cartoon boink when Santa bumps his nose against the glass */
  public playNoseBumpBoink(): void {
    const ctx = this.ensureContext();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(190, now);
    osc.frequency.exponentialRampToValueAtTime(340, now + 0.08);
    osc.frequency.exponentialRampToValueAtTime(145, now + 0.22);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.27);
  }

  /** Soft festive bell chime when Santa wraps a new present */
  public playGiftWrappedChime(): void {
    const ctx = this.ensureContext();
    const now = ctx.currentTime;
    const notes = [659.25, 783.99, 1046.5]; // E5 - G5 - C6

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);

      gain.gain.setValueAtTime(0.0001, now + idx * 0.08);
      gain.gain.linearRampToValueAtTime(0.08, now + idx * 0.08 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 0.5);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.55);
    });
  }

  /** Cozy burst of crisp wood crackles when clicking the fireplace */
  public playHearthCrackleBurst(): void {
    const ctx = this.ensureContext();
    const now = ctx.currentTime;
    for (let b = 0; b < 4; b++) {
      const start = now + b * 0.075 + Math.random() * 0.03;
      const len = Math.floor(ctx.sampleRate * 0.03);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        ch[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.0);
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 1200 + Math.random() * 2200;
      bp.Q.value = 1.6;
      const g = ctx.createGain();
      g.gain.value = 0.14 + Math.random() * 0.1;
      src.connect(bp);
      bp.connect(g);
      g.connect(ctx.destination);
      this.activeSources.push(src);
      this.activeNodes.push(src, bp, g);
      src.start(start);
    }
  }
}

export const audioEngine = new AquariumAudioEngine();
