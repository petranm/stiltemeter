/**
 * Web Audio API engine for classroom microphone level measurement,
 * procedural underwater ambient soundscape, and soft reward chimes.
 */

class AquariumAudioEngine {
  private audioCtx: AudioContext | null = null;
  private micStream: MediaStream | null = null;
  private analyser: AnalyserNode | null = null;
  private timeDomainData: Uint8Array<ArrayBuffer> | null = null;
  private smoothedLevel = 0;

  // Ambient underwater sound nodes
  private ambientGain: GainNode | null = null;
  private ambientSource: AudioBufferSourceNode | null = null;
  private ambientFilter: BiquadFilterNode | null = null;
  private ambientLfo: OscillatorNode | null = null;
  private bubbleTimer: number | null = null;
  private isAmbientRunning = false;

  private ensureContext(): AudioContext {
    if (!this.audioCtx) {
      const AudioContextClass =
        window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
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

  public startAmbient(volume: number): void {
    if (this.isAmbientRunning) {
      this.setAmbientVolume(volume);
      return;
    }
    const ctx = this.ensureContext();

    // Generate seamless 4-second brown/pink-tinted underwater ocean noise buffer
    const bufferSize = ctx.sampleRate * 4;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let lastOut = 0.0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      output[i] = (lastOut + 0.025 * white) / 1.025;
      lastOut = output[i];
      output[i] *= 2.8;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    noise.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 340;
    filter.Q.value = 1.2;

    // Gentle ocean swell LFO modulating filter cutoff
    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 0.14;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 130;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    masterGain.gain.linearRampToValueAtTime(Math.max(0.01, volume * 0.45), ctx.currentTime + 0.8);

    noise.connect(filter);
    filter.connect(masterGain);
    masterGain.connect(ctx.destination);

    noise.start();
    lfo.start();

    this.ambientSource = noise;
    this.ambientFilter = filter;
    this.ambientLfo = lfo;
    this.ambientGain = masterGain;
    this.isAmbientRunning = true;

    // Schedule occasional gentle underwater bubble plops
    const scheduleBubble = () => {
      if (!this.isAmbientRunning) return;
      this.playSoftBubble(volume * 0.25);
      const nextDelay = 1800 + Math.random() * 3400;
      this.bubbleTimer = window.setTimeout(scheduleBubble, nextDelay);
    };
    this.bubbleTimer = window.setTimeout(scheduleBubble, 1500);
  }

  public setAmbientVolume(volume: number): void {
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
    if (this.bubbleTimer !== null) {
      window.clearTimeout(this.bubbleTimer);
      this.bubbleTimer = null;
    }
    try {
      this.ambientSource?.stop();
      this.ambientLfo?.stop();
    } catch {
      // Ignore already stopped nodes
    }
    this.ambientSource?.disconnect();
    this.ambientFilter?.disconnect();
    this.ambientLfo?.disconnect();
    this.ambientGain?.disconnect();
    this.ambientSource = null;
    this.ambientFilter = null;
    this.ambientLfo = null;
    this.ambientGain = null;
  }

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
}

export const audioEngine = new AquariumAudioEngine();
