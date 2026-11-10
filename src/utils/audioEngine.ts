// Procedural Web Audio API Sound Engine & Voice Coordinator

class AudioEngine {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;
  private isMusicPlaying: boolean = false;
  private musicGain: GainNode | null = null;
  private musicOscillators: OscillatorNode[] = [];
  private speechSynthesisActive: boolean = false;
  private currentUtterance: SpeechSynthesisUtterance | null = null;
  private mouthOpenness: number = 0;
  private listeners: ((openness: number) => void)[] = [];
  private stateListeners: ((state: 'idle' | 'listening' | 'thinking' | 'speaking') => void)[] = [];
  private currentState: 'idle' | 'listening' | 'thinking' | 'speaking' = 'idle';

  private initContext() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public subscribeMouth(callback: (openness: number) => void) {
    this.listeners.push(callback);
    return () => {
      this.listeners = this.listeners.filter(cb => cb !== callback);
    };
  }

  public subscribeState(callback: (state: 'idle' | 'listening' | 'thinking' | 'speaking') => void) {
    this.stateListeners.push(callback);
    callback(this.currentState);
    return () => {
      this.stateListeners = this.stateListeners.filter(cb => cb !== callback);
    };
  }

  public setState(state: 'idle' | 'listening' | 'thinking' | 'speaking') {
    this.currentState = state;
    this.stateListeners.forEach(cb => cb(state));
  }

  public getState() {
    return this.currentState;
  }

  private notifyMouth(val: number) {
    this.mouthOpenness = val;
    this.listeners.forEach(cb => cb(val));
  }

  // Futuristic UI Sound Effects
  public playBeep(freq: number = 880, duration: number = 0.05) {
    if (this.isMuted) return;
    try {
      this.initContext();
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.5, this.ctx.currentTime + duration);
      
      gain.gain.setValueAtTime(0.04, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch (e) {
      // AudioContext policy catch
    }
  }

  public playSuccess() {
    if (this.isMuted) return;
    try {
      this.initContext();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      [523.25, 659.25, 783.99, 1046.50].forEach((freq, i) => {
        const osc = this.ctx!.createOscillator();
        const gain = this.ctx!.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.08);
        gain.gain.setValueAtTime(0.04, now + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.2);
        osc.connect(gain);
        gain.connect(this.ctx!.destination);
        osc.start(now + i * 0.08);
        osc.stop(now + i * 0.08 + 0.25);
      });
    } catch (e) {}
  }

  public playBootSound() {
    if (this.isMuted) return;
    try {
      this.initContext();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      // Sub-bass rise
      const bass = this.ctx.createOscillator();
      const bassGain = this.ctx.createGain();
      bass.type = 'triangle';
      bass.frequency.setValueAtTime(60, now);
      bass.frequency.exponentialRampToValueAtTime(160, now + 1.2);
      bassGain.gain.setValueAtTime(0.12, now);
      bassGain.gain.exponentialRampToValueAtTime(0.001, now + 1.5);
      bass.connect(bassGain);
      bassGain.connect(this.ctx.destination);
      bass.start(now);
      bass.stop(now + 1.5);

      // Sci-fi chime harmonics
      [440, 660, 880, 1320].forEach((freq, idx) => {
        const osc = this.ctx!.createOscillator();
        const gain = this.ctx!.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + 0.3 + idx * 0.1);
        gain.gain.setValueAtTime(0.03, now + 0.3 + idx * 0.1);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.6);
        osc.connect(gain);
        gain.connect(this.ctx!.destination);
        osc.start(now + 0.3 + idx * 0.1);
        osc.stop(now + 1.8);
      });
    } catch (e) {}
  }

  // Futuristic Ambient Music Generator (Synthesized Drone & Arpeggios)
  public toggleMusic(): boolean {
    this.initContext();
    if (!this.ctx) return false;

    if (this.isMusicPlaying) {
      this.stopMusic();
      return false;
    } else {
      this.startMusic();
      return true;
    }
  }

  private startMusic() {
    if (!this.ctx || this.isMuted) return;
    this.stopMusic();

    this.musicGain = this.ctx.createGain();
    this.musicGain.gain.setValueAtTime(0.015, this.ctx.currentTime);
    this.musicGain.connect(this.ctx.destination);

    // Deep ambient sine pads
    const notes = [110, 164.81, 220, 277.18]; // A minor cyber drone
    notes.forEach((freq, index) => {
      const osc = this.ctx!.createOscillator();
      const lfo = this.ctx!.createOscillator();
      const lfoGain = this.ctx!.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.ctx!.currentTime);

      // Subtle frequency modulation
      lfo.frequency.setValueAtTime(0.1 + index * 0.05, this.ctx!.currentTime);
      lfoGain.gain.setValueAtTime(1.5, this.ctx!.currentTime);
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);

      osc.connect(this.musicGain!);
      osc.start();
      lfo.start();
      this.musicOscillators.push(osc, lfo);
    });

    this.isMusicPlaying = true;
  }

  private stopMusic() {
    this.musicOscillators.forEach(osc => {
      try {
        osc.stop();
        osc.disconnect();
      } catch (e) {}
    });
    this.musicOscillators = [];
    if (this.musicGain) {
      try {
        this.musicGain.disconnect();
      } catch (e) {}
      this.musicGain = null;
    }
    this.isMusicPlaying = false;
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    if (this.isMuted) {
      if (this.isMusicPlaying) {
        this.stopMusic();
        this.isMusicPlaying = true; // remember intent
      }
      this.stopSpeech();
    } else {
      if (this.isMusicPlaying) {
        this.startMusic();
      }
    }
    return this.isMuted;
  }

  public getIsMuted(): boolean {
    return this.isMuted;
  }

  public getIsMusicPlaying(): boolean {
    return this.isMusicPlaying;
  }

  // Voice Speech Controller with Mouth Animation Synchronization
  public async speak(
    text: string, 
    onSubtitleChunk?: (chunk: string) => void,
    onFinish?: () => void
  ) {
    if (this.isMuted) {
      if (onFinish) onFinish();
      return;
    }

    this.stopSpeech();
    this.setState('speaking');

    // Try backend ElevenLabs endpoint first
    try {
      const response = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });

      const contentType = response.headers.get('content-type');
      if (response.ok && contentType && contentType.includes('audio/mpeg')) {
        const arrayBuffer = await response.arrayBuffer();
        await this.playAudioBuffer(arrayBuffer, text, onSubtitleChunk, onFinish);
        return;
      }
    } catch (e) {
      // network fallback to browser SpeechSynthesis
    }

    // High quality Web Speech Synthesis Fallback
    this.speakWithBrowserSynthesis(text, onSubtitleChunk, onFinish);
  }

  private async playAudioBuffer(
    buffer: ArrayBuffer,
    text: string,
    onSubtitleChunk?: (chunk: string) => void,
    onFinish?: () => void
  ) {
    this.initContext();
    if (!this.ctx) {
      if (onFinish) onFinish();
      return;
    }

    try {
      const audioBuffer = await this.ctx.decodeAudioData(buffer);
      const source = this.ctx.createBufferSource();
      source.buffer = audioBuffer;

      // Audio analyzer for mouth movement
      const analyser = this.ctx.createAnalyser();
      analyser.fftSize = 64;
      const dataArray = new Uint8Array(analyser.frequencyBinCount);

      source.connect(analyser);
      analyser.connect(this.ctx.destination);

      let animId: number;
      const trackMouth = () => {
        analyser.getByteFrequencyData(dataArray);
        let sum = 0;
        for (let i = 0; i < dataArray.length; i++) {
          sum += dataArray[i];
        }
        const avg = sum / dataArray.length;
        const normalized = Math.min(1, avg / 60);
        this.notifyMouth(normalized);
        if (this.currentState === 'speaking') {
          animId = requestAnimationFrame(trackMouth);
        }
      };

      source.onended = () => {
        cancelAnimationFrame(animId);
        this.notifyMouth(0);
        this.setState('idle');
        if (onFinish) onFinish();
      };

      if (onSubtitleChunk) onSubtitleChunk(text);
      source.start();
      trackMouth();
    } catch (err) {
      // Fallback if decoding fails
      this.speakWithBrowserSynthesis(text, onSubtitleChunk, onFinish);
    }
  }

  private speakWithBrowserSynthesis(
    text: string, 
    onSubtitleChunk?: (chunk: string) => void,
    onFinish?: () => void
  ) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      if (onSubtitleChunk) onSubtitleChunk(text);
      if (onFinish) onFinish();
      this.setState('idle');
      return;
    }

    window.speechSynthesis.cancel();

    // Clean markdown symbols for cleaner voice
    const cleanText = text
      .replace(/[*#_`~]/g, '')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .trim();

    const utterance = new SpeechSynthesisUtterance(cleanText);
    this.currentUtterance = utterance;

    // Pick crisp English voice
    const voices = window.speechSynthesis.getVoices();
    const englishVoice = voices.find(v => 
      v.lang.includes('en') && (v.name.includes('Google') || v.name.includes('Natural') || v.name.includes('Daniel') || v.name.includes('Samantha'))
    ) || voices.find(v => v.lang.includes('en'));

    if (englishVoice) {
      utterance.voice = englishVoice;
    }

    utterance.rate = 1.05;
    utterance.pitch = 1.1; // Sci-fi bright AI inflection

    let mouthInterval: any;

    utterance.onstart = () => {
      this.speechSynthesisActive = true;
      this.setState('speaking');
      if (onSubtitleChunk) onSubtitleChunk(text);

      // Syllable oscillation for mouth animation
      let step = 0;
      mouthInterval = setInterval(() => {
        step += 0.3;
        const simulatedVal = Math.max(0.05, Math.abs(Math.sin(step)) * 0.85);
        this.notifyMouth(simulatedVal);
      }, 70);
    };

    utterance.onend = () => {
      clearInterval(mouthInterval);
      this.speechSynthesisActive = false;
      this.notifyMouth(0);
      this.setState('idle');
      if (onFinish) onFinish();
    };

    utterance.onerror = () => {
      clearInterval(mouthInterval);
      this.speechSynthesisActive = false;
      this.notifyMouth(0);
      this.setState('idle');
      if (onFinish) onFinish();
    };

    window.speechSynthesis.speak(utterance);
  }

  public stopSpeech() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    this.speechSynthesisActive = false;
    this.notifyMouth(0);
    if (this.currentState === 'speaking') {
      this.setState('idle');
    }
  }
}

export const soundEngine = new AudioEngine();

