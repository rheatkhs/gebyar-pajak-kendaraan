declare global {
    interface Window {
        webkitAudioContext?: typeof AudioContext;
    }
}

class SoundEngine {
    private ctx: AudioContext | null = null;
    private isMuted: boolean = false;
    private drumrollTimer: number | null = null;
    private rollAudio: HTMLAudioElement | null = null;
    private stopAudio: HTMLAudioElement | null = null;
    private fanfareAudio: HTMLAudioElement | null = null;
    private rollFadeTimer: number | null = null;

    constructor() {
        if (typeof window !== 'undefined') {
            this.initAudioElements();
        }
    }

    private initAudioElements() {
        try {
            this.rollAudio = new Audio('/audio/roll-loop.mp3?v=6');
            this.rollAudio.loop = true;
            this.rollAudio.preload = 'auto';
            this.rollAudio.volume = 0.55;

            this.stopAudio = new Audio('/audio/roll-stop.mp3?v=6');
            this.stopAudio.preload = 'auto';
            this.stopAudio.volume = 1.0;

            this.fanfareAudio = new Audio('/audio/winner-fanfare.mp3?v=6');
            this.fanfareAudio.preload = 'auto';
            this.fanfareAudio.volume = 1.0;
        } catch {
            // Fallback to Web Audio synthesizer if HTMLAudioElement is unavailable
        }
    }

    private getContext(): AudioContext | null {
        if (typeof window === 'undefined') return null;
        if (!this.ctx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (AudioCtx) {
                this.ctx = new AudioCtx();
            }
        }
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
        return this.ctx;
    }

    public toggleMute(): boolean {
        this.isMuted = !this.isMuted;
        if (this.isMuted) {
            this.stopDrumroll();
            this.stopAllAudioElements();
        }
        return this.isMuted;
    }

    private stopAllAudioElements() {
        [this.rollAudio, this.stopAudio, this.fanfareAudio].forEach((audio) => {
            if (audio) {
                try {
                    audio.pause();
                    audio.currentTime = 0;
                } catch {
                    // ignore
                }
            }
        });
    }

    public getMuted(): boolean {
        return this.isMuted;
    }

    /**
     * Mechanical reel tick sound (used only if drumroll MP3 is not actively playing).
     */
    public playTick(pitchMultiplier: number = 1.0) {
        if (this.isMuted) return;
        if (this.rollAudio && !this.rollAudio.paused) return;

        const ctx = this.getContext();
        if (!ctx) return;

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(450 * pitchMultiplier, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(120, ctx.currentTime + 0.04);

        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + 0.045);
    }

    /**
     * Plays the looping drumroll MP3 extracted from YouTube (HaRvhg-R9QQ).
     */
    public startDrumroll() {
        if (this.isMuted) return;
        this.stopDrumroll();

        if (!this.rollAudio && typeof window !== 'undefined') {
            this.initAudioElements();
        }

        if (this.stopAudio) {
            try {
                this.stopAudio.pause();
                this.stopAudio.currentTime = 0;
            } catch {
                // ignore
            }
        }

        if (this.rollAudio) {
            try {
                if (this.rollFadeTimer !== null) {
                    clearInterval(this.rollFadeTimer);
                    this.rollFadeTimer = null;
                }
                this.rollAudio.volume = 0.55;
                this.rollAudio.currentTime = 0;
                const playPromise = this.rollAudio.play();
                if (playPromise !== undefined) {
                    playPromise.catch(() => {
                        this.startSynthDrumrollFallback();
                    });
                    return;
                }
            } catch {
                // Fallback to synth
            }
        }

        this.startSynthDrumrollFallback();
    }

    private startSynthDrumrollFallback() {
        const ctx = this.getContext();
        if (!ctx) return;

        let interval = 80;
        const runHit = () => {
            if (this.isMuted) return;
            const nowCtx = this.getContext();
            if (!nowCtx) return;

            const bufferSize = nowCtx.sampleRate * 0.05;
            const buffer = nowCtx.createBuffer(1, bufferSize, nowCtx.sampleRate);
            const data = buffer.getChannelData(0);
            for (let i = 0; i < bufferSize; i++) {
                data[i] = Math.random() * 2 - 1;
            }

            const noise = nowCtx.createBufferSource();
            noise.buffer = buffer;

            const filter = nowCtx.createBiquadFilter();
            filter.type = 'highpass';
            filter.frequency.value = 800;

            const gain = nowCtx.createGain();
            gain.gain.setValueAtTime(0.2, nowCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, nowCtx.currentTime + 0.04);

            noise.connect(filter);
            filter.connect(gain);
            gain.connect(nowCtx.destination);

            noise.start();

            if (interval > 40) {
                interval -= 1;
            }
            this.drumrollTimer = window.setTimeout(runHit, interval);
        };

        runHit();
    }

    /**
     * Ceremonial launch sound / deep sub-bass boom with golden sparkle shimmer.
     */
    public playCeremonialLaunch() {
        if (this.isMuted) return;
        const ctx = this.getContext();
        if (!ctx) return;

        try {
            // Sub-bass ceremonial impact boom
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(150, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(35, ctx.currentTime + 0.6);

            gain.gain.setValueAtTime(0.5, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);

            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.start();
            osc.stop(ctx.currentTime + 0.85);

            // Shimmer resonance chord
            [440, 554.37, 659.25, 880].forEach((freq, idx) => {
                const sOsc = ctx.createOscillator();
                const sGain = ctx.createGain();
                sOsc.type = 'triangle';
                sOsc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.04);
                sGain.gain.setValueAtTime(0.12, ctx.currentTime + idx * 0.04);
                sGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.7);
                sOsc.connect(sGain);
                sGain.connect(ctx.destination);
                sOsc.start(ctx.currentTime + idx * 0.04);
                sOsc.stop(ctx.currentTime + 0.75);
            });
        } catch {
            // ignore audio context restrictions
        }
    }

    public stopDrumroll(smoothCrossfade: boolean = false) {
        if (this.drumrollTimer !== null) {
            clearTimeout(this.drumrollTimer);
            this.drumrollTimer = null;
        }
        if (this.rollFadeTimer !== null) {
            clearInterval(this.rollFadeTimer);
            this.rollFadeTimer = null;
        }
        if (this.rollAudio) {
            if (smoothCrossfade && !this.rollAudio.paused) {
                const audio = this.rollAudio;
                let currentVol = audio.volume;
                this.rollFadeTimer = window.setInterval(() => {
                    currentVol = Math.max(0, currentVol - 0.15);
                    try {
                        audio.volume = currentVol;
                        if (currentVol <= 0.01) {
                            if (this.rollFadeTimer !== null) {
                                clearInterval(this.rollFadeTimer);
                                this.rollFadeTimer = null;
                            }
                            audio.pause();
                            audio.currentTime = 0;
                            audio.volume = 0.55;
                        }
                    } catch {
                        if (this.rollFadeTimer !== null) {
                            clearInterval(this.rollFadeTimer);
                            this.rollFadeTimer = null;
                        }
                    }
                }, 22);
            } else {
                try {
                    this.rollAudio.pause();
                    this.rollAudio.currentTime = 0;
                    this.rollAudio.volume = 0.55;
                } catch {
                    // ignore
                }
            }
        }
    }

    /**
     * Celebratory reveal sound when "BERHENTI" is pressed and a candidate is locked.
     */
    public playLockChime() {
        if (this.isMuted) return;

        if (!this.stopAudio && typeof window !== 'undefined') {
            this.initAudioElements();
        }

        // Start stopAudio first and crossfade rollAudio out over ~130ms so there is zero audio flicker
        if (this.stopAudio) {
            try {
                this.stopAudio.currentTime = 0;
                const playPromise = this.stopAudio.play();
                this.stopDrumroll(true);
                if (playPromise !== undefined) {
                    playPromise.catch(() => {
                        this.playSynthLockChimeFallback();
                    });
                    return;
                }
            } catch {
                // Fallback to synth
            }
        }

        this.stopDrumroll(false);
        this.playSynthLockChimeFallback();
    }

    private playSynthLockChimeFallback() {
        const ctx = this.getContext();
        if (!ctx) return;

        const frequencies = [523.25, 659.25, 783.99, 1046.5];
        frequencies.forEach((freq, idx) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, ctx.currentTime);

            const startTime = ctx.currentTime + idx * 0.06;
            gain.gain.setValueAtTime(0, ctx.currentTime);
            gain.gain.setValueAtTime(0.3, startTime);
            gain.gain.exponentialRampToValueAtTime(0.001, startTime + 1.2);

            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.start(startTime);
            osc.stop(startTime + 1.3);
        });
    }

    /**
     * Grand brass fanfare for winner celebration when "SAH" is pressed.
     */
    public playFanfare() {
        if (this.isMuted) return;
        this.stopDrumroll();

        if (this.stopAudio) {
            try {
                this.stopAudio.pause();
                this.stopAudio.currentTime = 0;
            } catch {
                // ignore
            }
        }

        if (!this.fanfareAudio && typeof window !== 'undefined') {
            this.initAudioElements();
        }

        if (this.fanfareAudio) {
            try {
                this.fanfareAudio.currentTime = 0;
                const playPromise = this.fanfareAudio.play();
                if (playPromise !== undefined) {
                    playPromise.catch(() => {
                        this.playSynthFanfareFallback();
                    });
                    return;
                }
            } catch {
                // Fallback to synth
            }
        }

        this.playSynthFanfareFallback();
    }

    private playSynthFanfareFallback() {
        const ctx = this.getContext();
        if (!ctx) return;

        const notes: Array<{ freq: number; start: number; duration: number }> = [
            { freq: 523.25, start: 0.0, duration: 0.2 },
            { freq: 659.25, start: 0.22, duration: 0.2 },
            { freq: 783.99, start: 0.44, duration: 0.35 },
            { freq: 1046.5, start: 0.82, duration: 2.0 },
            { freq: 1318.51, start: 0.82, duration: 2.0 },
            { freq: 1567.98, start: 0.82, duration: 2.2 },
        ];

        notes.forEach(({ freq, start, duration }) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, ctx.currentTime + start);

            const startTime = ctx.currentTime + start;
            gain.gain.setValueAtTime(0.001, ctx.currentTime);
            gain.gain.linearRampToValueAtTime(0.35, startTime + 0.03);
            gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.start(startTime);
            osc.stop(startTime + duration + 0.1);
        });
    }
}

export const sound = new SoundEngine();
