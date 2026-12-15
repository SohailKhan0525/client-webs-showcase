export const notes = ["C4", "D4", "E4", "F4", "G4", "A4", "B4", "C5"] as const;

export type Patch = {
  name: string;
  steps: number[];
  wave: OscillatorType;
  cutoff: number;
  decay: number;
  echo: number;
  bpm: number;
  swing: number;
};

export const patches: Patch[] = [
  {
    name: "Aurora",
    steps: [0, 4, 6, -1, 2, 4, 7, -1, 5, 2, 4, 6, 3, -1, 2, 1],
    wave: "triangle",
    cutoff: 3200,
    decay: 1.05,
    echo: 0.44,
    bpm: 96,
    swing: 0.08,
  },
  {
    name: "Cascade",
    steps: [1, 5, 7, 5, 4, -1, 2, 0, 1, 5, 7, 5, 4, 2, 3, -1],
    wave: "sawtooth",
    cutoff: 1600,
    decay: 0.52,
    echo: 0.32,
    bpm: 128,
    swing: 0.18,
  },
  {
    name: "Velvet",
    steps: [5, -1, 2, 4, 0, -1, 2, -1, 3, 5, 7, -1, 6, -1, 4, 2],
    wave: "sine",
    cutoff: 1200,
    decay: 1.4,
    echo: 0.52,
    bpm: 76,
    swing: 0.22,
  },
];

const semitones = [0, 2, 4, 5, 7, 9, 11, 12];
const stepTime = (patch: Patch, step: number) =>
  (30 / patch.bpm) * (1 + (step % 2 === 0 ? patch.swing : -patch.swing));

function master(context: BaseAudioContext) {
  const gain = context.createGain();
  const limiter = context.createDynamicsCompressor();
  limiter.threshold.value = -12;
  limiter.knee.value = 10;
  limiter.ratio.value = 8;
  limiter.attack.value = 0.003;
  limiter.release.value = 0.12;
  limiter.connect(gain).connect(context.destination);
  return { input: limiter, gain };
}

/** Shared voice graph keeps the live player, keyboard and bounced loop in sync. */
function voice(output: AudioNode, patch: Patch, key: number, at: number, step: number) {
  if (!(key in semitones)) return;
  const ctx = output.context;
  const hz = 440 * 2 ** ((semitones[key] - 9) / 12);
  const accent = step % 4 === 0 ? 1 : step % 2 === 0 ? 0.88 : 0.74;
  const end = at + patch.decay;
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.Q.value = 0.4;
  filter.frequency.setValueAtTime(patch.cutoff, at);
  filter.frequency.exponentialRampToValueAtTime(patch.cutoff * 0.38, end);

  const amp = ctx.createGain();
  const attack = Math.min(0.018, patch.decay / 10);
  amp.gain.setValueAtTime(0, at);
  amp.gain.linearRampToValueAtTime(0.19 * accent, at + attack);
  amp.gain.exponentialRampToValueAtTime(0.035 * accent, at + patch.decay * 0.42);
  amp.gain.exponentialRampToValueAtTime(0.0001, end);
  filter.connect(amp).connect(output);

  function partial(wave: OscillatorType, ratio: number, cents: number, level: number, pan: number) {
    const oscillator = ctx.createOscillator();
    oscillator.type = wave;
    oscillator.frequency.value = hz * ratio;
    oscillator.detune.value = cents;
    const gain = ctx.createGain();
    gain.gain.value = level;
    const stereo = ctx.createStereoPanner();
    stereo.pan.value = pan;
    oscillator.connect(gain).connect(stereo).connect(filter);
    oscillator.start(at);
    oscillator.stop(end);
  }

  partial(patch.wave, 1, -5, 0.49, -0.48);
  partial(patch.wave, 1, 5, 0.49, 0.48);
  partial("sine", 0.5, 0, 0.46, 0);
  partial("sine", 2, 3, 0.16, 0.28);
  if (step % 4 === 0) partial("sine", 0.25, 0, 0.35, 0);

  // Finite alternating taps keep the release bounded and make exact loop tails possible.
  if (patch.echo > 0) {
    for (let i = 1; i <= 3; i++) {
      const tap = ctx.createDelay(2.5);
      tap.delayTime.value = (45 / patch.bpm) * i;
      const wet = ctx.createGain();
      wet.gain.value = patch.echo * 0.68 * 0.52 ** (i - 1);
      const stereo = ctx.createStereoPanner();
      stereo.pan.value = i % 2 === 1 ? -0.58 : 0.58;
      amp.connect(tap).connect(wet).connect(stereo).connect(output);
    }
  }
}

export class Synth {
  private context?: AudioContext;
  private bus?: ReturnType<typeof master>;
  private current = patches[0];
  private analyser?: AnalyserNode;
  waveform(samples: Float32Array<ArrayBuffer>) {
    if (!this.getAnalyser()) return false;
    this.analyser!.getFloatTimeDomainData(samples);
    return true;
  }
  read(data: Uint8Array<ArrayBuffer>) {
    if (!this.getAnalyser()) return false;
    this.analyser!.getByteFrequencyData(data);
    return true;
  }
  private getAnalyser() {
    if (!this.context || !this.bus) return false;
    if (!this.analyser) {
      this.analyser = this.context.createAnalyser();
      this.analyser.fftSize = 2048;
      this.analyser.smoothingTimeConstant = 0.68;
      this.analyser.minDecibels = -82;
      this.analyser.maxDecibels = -19;
      this.bus.gain.connect(this.analyser);
    }
    return this.analyser;
  }
  private interval?: number;
  private indicators = new Set<number>();
  private session = 0;

  /** Only called from a user-initiated play or note gesture. */
  private async unlock() {
    const context = (this.context ??= new AudioContext());
    if (context.state !== "running") await context.resume();
    return context;
  }

  async start(patch: Patch, onStep: (step: number) => void): Promise<void> {
    this.stop();
    const session = this.session;
    this.current = patch;
    const context = await this.unlock();
    if (session !== this.session) return;
    const bus = (this.bus ??= master(context));
    let next = context.currentTime + 0.025;
    let step = 0;

    // The audio clock owns timing. JS wakes slightly early to queue notes and UI changes.
    const schedule = () => {
      if (session !== this.session) return;
      const now = context.currentTime;
      if (next < now) next = now + 0.015;
      while (next < now + 0.085) {
        const index = step;
        const patch = this.current;
        voice(bus.input, patch, patch.steps[index], next, index);
        const id = window.setTimeout(
          () => {
            this.indicators.delete(id);
            if (this.session === session) onStep(index);
          },
          (next - now) * 1000,
        );
        this.indicators.add(id);
        next += stepTime(patch, index);
        step = (index + 1) % 16;
      }
    };
    schedule();
    this.interval = window.setInterval(schedule, 25);
  }

  update(patch: Patch) {
    this.current = patch;
  }

  async preview(index: number, patch: Patch): Promise<void> {
    const session = this.session;
    const context = await this.unlock();
    if (session !== this.session) return;
    const bus = (this.bus ??= master(context));
    voice(bus.input, patch, index, context.currentTime, 0);
  }

  stop() {
    this.session++;
    if (this.interval !== undefined) window.clearInterval(this.interval);
    this.interval = undefined;
    this.indicators.forEach((id) => window.clearTimeout(id));
    this.indicators.clear();
    if (this.bus && this.context) {
      const now = this.context.currentTime;
      this.bus.gain.gain.setValueAtTime(1, now);
      this.bus.gain.gain.linearRampToValueAtTime(0, now + 0.022);
      if (this.analyser) this.bus.gain.disconnect(this.analyser);
      this.analyser = undefined;
      this.bus = undefined;
    }
  }

  dispose() {
    this.stop();
    void this.context?.close();
    this.context = undefined;
  }
}

export async function renderLoop(patch: Patch, repeats: 1 | 2 | 4 = 1): Promise<Blob> {
  const rate = 44100;
  const frames = Math.round((16 * 30 * rate) / patch.bpm);
  // A full warm-up pass carries the final notes and delays across the loop boundary.
  const context = new OfflineAudioContext(2, frames * 2, rate);
  const { input } = master(context);
  for (let pass = 0; pass < 2; pass++) {
    let at = (pass * frames) / rate;
    patch.steps.forEach((key, step) => {
      voice(input, patch, key, at, step);
      at += stepTime(patch, step);
    });
  }
  const buffer = await context.startRendering();
  const bytes = frames * 4 * repeats;
  const data = new DataView(new ArrayBuffer(44 + bytes));
  const label = (offset: number, text: string) => {
    for (let i = 0; i < text.length; i++) data.setUint8(offset + i, text.charCodeAt(i));
  };
  label(0, "RIFF");
  data.setUint32(4, 36 + bytes, true);
  label(8, "WAVEfmt ");
  data.setUint32(16, 16, true);
  data.setUint16(20, 1, true);
  data.setUint16(22, 2, true);
  data.setUint32(24, rate, true);
  data.setUint32(28, rate * 4, true);
  data.setUint16(32, 4, true);
  data.setUint16(34, 16, true);
  label(36, "data");
  data.setUint32(40, bytes, true);
  for (let channel = 0; channel < 2; channel++) {
    const samples = buffer.getChannelData(channel);
    for (let i = 0; i < frames; i++) {
      const sample = Math.min(1, Math.max(-1, samples[frames + i]));
      data.setInt16(44 + i * 4 + channel * 2, Math.round(sample * 32767), true);
    }
  }
  // Copy the exact rendered PCM so every join has the same loop boundary.
  const pcm = new Uint8Array(data.buffer, 44);
  for (let i = 1; i < repeats; i++) pcm.copyWithin(i * frames * 4, 0, frames * 4);
  return new Blob([data.buffer], { type: "audio/wav" });
}
