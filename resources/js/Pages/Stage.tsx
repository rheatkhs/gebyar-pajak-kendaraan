import React, { useState, useEffect, useRef } from 'react';
import { Head } from '@inertiajs/react';
import confetti from 'canvas-confetti';
import axios from 'axios';
import { Button } from '@/components/ui/button';
import { 
    Trophy, 
    ShieldCheck, 
    CheckCircle,
    Sparkle,
    Play,
    Stop
} from '@phosphor-icons/react';
import type { 
    StagePageProps, 
    Prize, 
    Participant, 
    Winner, 
    BroadcastMessage 
} from '@/types';
import { sync } from '@/utils/sync';
import { sound } from '@/utils/audio';
import { Badge } from '@/components/ui/badge';

interface ParsedPlate {
    prefix: string;
    number: string;
    suffix: string;
}

function parseTnkb(raw: string): ParsedPlate {
    if (!raw || raw.trim() === '' || raw.includes('----')) {
        return { prefix: 'G', number: '----', suffix: '--' };
    }
    const cleaned = raw.trim().replace(/\s+/g, '');
    const match = cleaned.match(/^([A-Z]{1,2})(\d+)([A-Z]+)$/i);
    if (match) {
        return {
            prefix: match[1].toUpperCase(),
            number: match[2],
            suffix: match[3].toUpperCase(),
        };
    }
    const parts = raw.trim().split(/\s+/);
    if (parts.length >= 3) {
        return {
            prefix: parts[0].toUpperCase(),
            number: parts[1],
            suffix: parts.slice(2).join('').toUpperCase(),
        };
    }
    return { prefix: 'G', number: raw, suffix: '' };
}

function formatTnkb(tnkb: string): string {
    const p = parseTnkb(tnkb);
    if (p.number === '----') return 'G ---- --';
    return `${p.prefix} ${p.number} ${p.suffix}`.trim();
}
export default function Stage({ prizes: initialPrizes = [], confirmedWinners: initialWinners = [] }: StagePageProps) {
    const [prizes, setPrizes] = useState<Prize[]>(initialPrizes);
    const [winners, setWinners] = useState<Winner[]>(initialWinners);
    const [activePrize, setActivePrize] = useState<Prize | null>(
        initialPrizes.find((p: Prize) => p.remaining_quantity > 0 && p.is_active) || initialPrizes[0] || null
    );

    // Roll state
    const [isRolling, setIsRolling] = useState<boolean>(false);
    const [isDecelerating, setIsDecelerating] = useState<boolean>(false);
    const [displayedTnkb, setDisplayedTnkb] = useState<string>('G ---- --');
    const [displayedNama, setDisplayedNama] = useState<string>('SIAP PENGUNDIAN');
    const [displayedAlamat, setDisplayedAlamat] = useState<string>('KOTA PEKALONGAN');

    // Locked candidate & confirmed winner
    const [lockedCandidate, setLockedCandidate] = useState<Participant | null>(null);
    const [confirmedWinner, setConfirmedWinner] = useState<Winner | null>(null);
    const [showCelebration, setShowCelebration] = useState<boolean>(false);
    const [stageLoading, setStageLoading] = useState<boolean>(false);

    // Slot machine internal animation ref
    const rollIntervalRef = useRef<number | null>(null);
    const decelTimeoutRef = useRef<number | null>(null);
    const autoStopTimerRef = useRef<number | null>(null);
    const targetCandidateRef = useRef<Participant | null>(null);
    const samplePoolRef = useRef<Participant[]>([]);

    const handleStageStartRoll = async () => {
        if (!activePrize || isRolling || lockedCandidate) return;

        setStageLoading(true);
        try {
            sound.playCeremonialLaunch();

            const resp = await axios.post<{
                success: boolean;
                data: {
                    candidate: Participant;
                    sample_pool: Participant[];
                };
            }>('/operator/draw', {
                prize_id: activePrize.id,
            });

            if (resp.data.success) {
                const drawResult = resp.data.data;
                const candidate = drawResult.candidate;
                const samplePool = drawResult.sample_pool;

                targetCandidateRef.current = candidate;
                try {
                    sound.startDrumroll();
                } catch {
                    // Audio Autoplay policy fallback
                }
                startSlotRoll(candidate, samplePool);

                sync.send({
                    type: 'START_ROLL',
                    payload: {
                        prize: activePrize,
                        candidate,
                        samplePool,
                    },
                });

                // Auto-decelerate safety timer (8 seconds) if unpressed
                if (autoStopTimerRef.current) {
                    clearTimeout(autoStopTimerRef.current);
                }
                autoStopTimerRef.current = window.setTimeout(() => {
                    handleStageStopRoll();
                }, 8000);
            }
        } catch (err: unknown) {
            console.error('Stage draw failed:', err);
        } finally {
            setStageLoading(false);
        }
    };

    const handleStageStopRoll = () => {
        if (autoStopTimerRef.current) {
            clearTimeout(autoStopTimerRef.current);
            autoStopTimerRef.current = null;
        }

        if (!isRolling) return;
        const candidateToLock = targetCandidateRef.current;
        if (!candidateToLock) return;

        stopSlotRoll(candidateToLock);
        sync.send({
            type: 'STOP_ROLL',
            payload: {
                candidate: candidateToLock,
                prize: activePrize || undefined,
            },
        });
    };
    const parsedPlate = parseTnkb(displayedTnkb);
    const winPlate = confirmedWinner ? parseTnkb(confirmedWinner.tnkb) : { prefix: 'G', number: '----', suffix: '--' };

    // Confetti celebration helper
    const fireCelebrationConfetti = () => {
        const count = 250;
        const defaults = {
            origin: { y: 0.65 },
            zIndex: 9999,
        };

        const fire = (particleRatio: number, opts: confetti.Options) => {
            confetti({
                ...defaults,
                ...opts,
                particleCount: Math.floor(count * particleRatio),
            });
        };

        fire(0.25, {
            spread: 26,
            startVelocity: 55,
            colors: ['#ef4444', '#f59e0b', '#ffffff', '#10b981'],
        });
        fire(0.2, {
            spread: 60,
            colors: ['#ef4444', '#dc2626', '#3b82f6'],
        });
        fire(0.35, {
            spread: 100,
            decay: 0.91,
            scalar: 0.8,
            colors: ['#ef4444', '#ffffff', '#f59e0b'],
        });
        fire(0.1, {
            spread: 120,
            startVelocity: 25,
            decay: 0.92,
            colors: ['#ef4444', '#10b981', '#6366f1'],
        });
        fire(0.1, {
            spread: 120,
            startVelocity: 45,
            colors: ['#ffffff', '#f59e0b'],
        });
    };

    const triggerBigCelebration = () => {
        fireCelebrationConfetti();
        const timer1 = setTimeout(fireCelebrationConfetti, 1000);
        const timer2 = setTimeout(fireCelebrationConfetti, 2200);
        return () => {
            clearTimeout(timer1);
            clearTimeout(timer2);
        };
    };

    const startSlotRoll = (target: Participant, pool: Participant[]) => {
        targetCandidateRef.current = target;
        samplePoolRef.current = Array.isArray(pool) ? pool : [];
        setIsRolling(true);
        setIsDecelerating(false);
        if (decelTimeoutRef.current) {
            clearTimeout(decelTimeoutRef.current);
            decelTimeoutRef.current = null;
        }
        setLockedCandidate(null);

        let tickCounter = 0;
        clearInterval(rollIntervalRef.current ?? undefined);

        rollIntervalRef.current = window.setInterval(() => {
            tickCounter++;
            const poolList = samplePoolRef.current || [];
            const randomDigit = Math.floor(1000 + Math.random() * 9000);
            const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
            const randSuffixLen = Math.random() > 0.3 ? 2 : (Math.random() > 0.5 ? 3 : 1);
            let randSuffix = '';
            for (let i = 0; i < randSuffixLen; i++) {
                randSuffix += letters[Math.floor(Math.random() * 26)];
            }

            if (poolList.length > 0 && tickCounter % 3 === 0) {
                const randomPick = poolList[Math.floor(Math.random() * poolList.length)];
                setDisplayedTnkb(formatTnkb(randomPick.tnkb));
            } else {
                setDisplayedTnkb(`G ${randomDigit} ${randSuffix}`);
            }

            if (tickCounter % 2 === 0) {
                try {
                    sound.playTick(1.0 + (tickCounter % 5) * 0.1);
                } catch {
                    // Audio Autoplay policy fallback
                }
            }
        }, 45);
    };

    const stopSlotRoll = (finalCandidate: Participant) => {
        clearInterval(rollIntervalRef.current ?? undefined);
        rollIntervalRef.current = null;

        if (decelTimeoutRef.current) {
            clearTimeout(decelTimeoutRef.current);
            decelTimeoutRef.current = null;
        }

        setIsRolling(false);
        setIsDecelerating(true);
        setLockedCandidate(null);

        const targetParsed = parseTnkb(finalCandidate.tnkb);
        const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        const delays = [50, 52, 58, 68, 82, 102, 128, 160, 200, 250, 310, 380, 460];
        const totalSteps = delays.length;

        const executeStep = (stepIndex: number) => {
            if (stepIndex >= totalSteps) {
                setDisplayedTnkb(formatTnkb(finalCandidate.tnkb));
                setDisplayedNama(finalCandidate.nama_pemilik);
                setDisplayedAlamat(finalCandidate.alamat);
                setLockedCandidate(finalCandidate);
                setIsDecelerating(false);

                try {
                    sound.stopDrumroll();
                    sound.playLockChime();
                } catch {
                    // Audio Autoplay policy fallback
                }
                decelTimeoutRef.current = null;
                return;
            }

            try {
                const pitchMultiplier = Math.max(0.65, 1.25 - (stepIndex / totalSteps) * 0.55);
                sound.playTick(pitchMultiplier);
            } catch {
                // Audio Autoplay policy fallback
            }

            const pool = samplePoolRef.current;
            const randomPick = pool.length > 0 ? pool[Math.floor(Math.random() * pool.length)] : null;
            const randDigit = Math.floor(1000 + Math.random() * 9000);

            let intermediateTnkb = '';

            if (stepIndex < 7) {
                const randSuffixLen = Math.random() > 0.4 ? 2 : (Math.random() > 0.5 ? 3 : 1);
                let randSuffix = '';
                for (let i = 0; i < randSuffixLen; i++) {
                    randSuffix += letters[Math.floor(Math.random() * 26)];
                }
                intermediateTnkb = `${targetParsed.prefix} ${randDigit} ${randSuffix}`;
            } else if (stepIndex < 9) {
                const lead2 = targetParsed.number.slice(0, 2);
                const tail2 = Math.floor(10 + Math.random() * 90);
                const randSuffix = letters[Math.floor(Math.random() * 26)] + letters[Math.floor(Math.random() * 26)];
                intermediateTnkb = `${targetParsed.prefix} ${lead2}${tail2} ${randSuffix}`;
            } else if (stepIndex < 11) {
                const randSuffix = letters[Math.floor(Math.random() * 26)] + letters[Math.floor(Math.random() * 26)];
                intermediateTnkb = `${targetParsed.prefix} ${targetParsed.number} ${randSuffix}`;
            } else {
                intermediateTnkb = `${targetParsed.prefix} ${targetParsed.number} ${targetParsed.suffix}`;
            }
            setDisplayedTnkb(intermediateTnkb);

            decelTimeoutRef.current = window.setTimeout(() => {
                executeStep(stepIndex + 1);
            }, delays[stepIndex]);
        };

        executeStep(0);
    };

    useEffect(() => {
        sync.connectSSE();

        const unsubscribe = sync.subscribe((msg: BroadcastMessage) => {
            if (msg.type === 'STAGE_PING') {
                sync.send({ type: 'STAGE_PONG', payload: { isConnected: true } });
            } else if (msg.type === 'SELECT_PRIZE') {
                setActivePrize(msg.payload.prize);
                setLockedCandidate(null);
                setConfirmedWinner(null);
                setShowCelebration(false);
                setDisplayedTnkb('G ---- --');
                setDisplayedNama('SIAP PENGUNDIAN');
                setDisplayedAlamat('KOTA PEKALONGAN');
            } else if (msg.type === 'START_ROLL') {
                if (msg.payload.prize) {
                    setActivePrize(msg.payload.prize);
                }
                if (msg.payload.candidate) {
                    targetCandidateRef.current = msg.payload.candidate;
                    try {
                        sound.startDrumroll();
                    } catch {
                        // Audio Autoplay policy fallback
                    }
                    startSlotRoll(msg.payload.candidate, msg.payload.samplePool || []);
                }
            } else if (msg.type === 'STOP_ROLL') {
                if (autoStopTimerRef.current) {
                    clearTimeout(autoStopTimerRef.current);
                    autoStopTimerRef.current = null;
                }
                if (msg.payload.candidate) {
                    stopSlotRoll(msg.payload.candidate);
                }
            } else if (msg.type === 'CONFIRM_WINNER') {
                const win = msg.payload.winner;
                setConfirmedWinner(win);
                setShowCelebration(true);
                setWinners(prev => [win, ...prev]);
                sound.playFanfare();
                triggerBigCelebration();
            } else if (msg.type === 'CANCEL_WINNER') {
                setWinners(prev => prev.filter(w => w.id !== msg.payload.winnerId));
                setShowCelebration(false);
                setConfirmedWinner(null);
            } else if (msg.type === 'RESET_DISPLAY') {
                if (autoStopTimerRef.current) {
                    clearTimeout(autoStopTimerRef.current);
                    autoStopTimerRef.current = null;
                }
                clearInterval(rollIntervalRef.current ?? undefined);
                rollIntervalRef.current = null;
                if (decelTimeoutRef.current) {
                    clearTimeout(decelTimeoutRef.current);
                    decelTimeoutRef.current = null;
                }
                setIsRolling(false);
                setIsDecelerating(false);
                setLockedCandidate(null);
                setConfirmedWinner(null);
                setShowCelebration(false);
                setDisplayedTnkb('G ---- --');
                setDisplayedNama('SIAP PENGUNDIAN');
                setDisplayedAlamat('KOTA PEKALONGAN');
                sound.stopDrumroll();
            }
        });

        sync.send({ type: 'STAGE_PONG', payload: { isConnected: true } });

        return () => {
            if (autoStopTimerRef.current) {
                clearTimeout(autoStopTimerRef.current);
            }
            sync.disconnectSSE();
            unsubscribe();
            clearInterval(rollIntervalRef.current ?? undefined);
            if (decelTimeoutRef.current) {
                clearTimeout(decelTimeoutRef.current);
            }
        };
    }, []);
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === ' ' || e.key === 'Enter') {
                e.preventDefault();
                if (showCelebration) {
                    setShowCelebration(false);
                } else if (!isRolling && activePrize && !lockedCandidate) {
                    handleStageStartRoll();
                } else if (isRolling) {
                    handleStageStopRoll();
                }
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [showCelebration, isRolling, activePrize, lockedCandidate]);

    return (
        <div className="min-h-screen w-full bg-slate-100 text-slate-900 flex flex-col items-center justify-center p-6 md:p-12 pt-20 pb-16 select-none font-sans overflow-hidden relative bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white via-slate-50 to-slate-100">
            <Head title="Layar Undian - Gebyar Pajak Kendaraan Bermotor Kota Pekalongan" />


            {/* Rolling Stage Flash Effect Overlay */}
            {isRolling && (
                <div className="absolute inset-0 bg-primary/10 pointer-events-none animate-pulse z-0" />
            )}

            {/* Ambient Background Glows */}
            <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[350px] bg-gradient-to-b from-primary/15 via-amber-400/5 to-transparent rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-gradient-to-t from-slate-200/60 to-transparent rounded-full blur-3xl pointer-events-none" />
            {/* Central Stage Showcase Display */}
            <main className="relative z-10 flex-1 flex flex-col items-center justify-center my-auto max-w-5xl mx-auto w-full">
                
                {/* Active Prize Category & Name */}
                {/* Active Prize Name */}
                <div className="mb-6 text-center">
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-slate-950 uppercase tracking-tight drop-shadow-xs">
                        {activePrize ? activePrize.name : 'SIAP PENGUNDIAN'}
                    </h1>
                </div>

                {/* Authentic Stage Centerpiece: The Physical Vehicle Plate Plaque */}
                <div className="w-full max-w-4xl flex flex-col items-center justify-center space-y-10 my-auto">
                    
                    {/* The Authentic Indonesian License Plate (TNKB) */}
                    <div className="w-full max-w-3xl relative">
                        <div 
                            className={`w-full py-6 sm:py-8 md:py-10 px-4 sm:px-8 md:px-12 rounded-2xl md:rounded-3xl border-3 md:border-4 transition-all duration-300 relative shadow-2xl flex items-center justify-center overflow-hidden ${
                                isRolling 
                                    ? 'bg-[#0A0D14] border-primary ring-4 md:ring-8 ring-primary/20 text-amber-300 scale-[1.01]' 
                                    : isDecelerating
                                    ? 'bg-[#0A0D14] border-amber-400 ring-4 md:ring-8 ring-amber-400/30 text-amber-300 scale-[1.01]'
                                    : lockedCandidate
                                    ? 'bg-[#0A0D14] border-emerald-500 ring-4 md:ring-8 ring-emerald-500/25 text-white scale-[1.01]'
                                    : 'bg-[#0A0D14] border-slate-700/80 text-white shadow-xl'
                            }`}
                        >
                            {/* 3-Slot Plate Layout (Fixed Columns: Prefix, Number, Suffix) */}
                            <div className="flex items-center justify-center gap-3 sm:gap-6 md:gap-10 font-mono text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tabular-nums whitespace-nowrap select-none py-1">
                                <span className="w-[1.4ch] text-center shrink-0">
                                    {parsedPlate.prefix}
                                </span>
                                <span className="w-[4.6ch] text-center shrink-0 tabular-nums tracking-widest">
                                    {parsedPlate.number}
                                </span>
                                <span className="w-[3.4ch] text-center shrink-0 tracking-wider">
                                    {parsedPlate.suffix}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Winner Details & Stage Status (No repetitive bureaucratic labels) */}
                    <div className="w-full max-w-3xl flex flex-col items-center justify-center text-center space-y-3 min-h-[160px]">
                        {lockedCandidate ? (
                            <div className="space-y-2 animate-fadeIn w-full">
                                <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-950 tracking-tight leading-snug max-w-2xl mx-auto px-4 line-clamp-2">
                                    {lockedCandidate.nama_pemilik}
                                </div>
                                <div className="text-sm sm:text-base md:text-lg font-medium text-slate-600 max-w-2xl mx-auto uppercase line-clamp-2 px-4 mt-1">
                                    {lockedCandidate.alamat}
                                </div>
                                {confirmedWinner && (
                                    <div className="pt-3 animate-fadeIn">
                                        <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs sm:text-sm font-extrabold shadow-2xs">
                                            <CheckCircle size={18} weight="fill" className="text-emerald-600" />
                                            <span>PEMENANG RESMI & SAH</span>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ) : (isRolling || isDecelerating) ? (
                            <div className="space-y-2 w-full">
                                <div className="text-2xl sm:text-4xl md:text-5xl font-black text-primary tracking-tight uppercase animate-pulse">
                                    Pengundian Sedang Berlangsung...
                                </div>
                                <div className="text-xs sm:text-sm font-bold tracking-widest uppercase text-slate-400">
                                    Kota Pekalongan · Tahun 2026
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-2 w-full">
                                <div className="text-2xl sm:text-3xl font-extrabold text-slate-300 tracking-wider uppercase">
                                    Siap Memulai Pengundian
                                </div>
                                <div className="text-xs sm:text-sm font-bold tracking-widest uppercase text-slate-400">
                                    Pemerintah Kota Pekalongan
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Ceremonial VVIP Podium Controls (Walikota Pekalongan Launch Orb / Spacebar) */}
                    {!showCelebration && activePrize && (
                        <div className="pt-4 flex flex-col items-center justify-center">
                            {!isRolling && !lockedCandidate ? (
                                <div className="relative flex flex-col items-center justify-center">
                                    {/* Multi-layered Pulsing Radar Rings */}
                                    <div className="absolute -inset-4 sm:-inset-6 md:-inset-8 rounded-full bg-amber-400/20 blur-xl animate-pulse pointer-events-none" />
                                    <div className="absolute -inset-2 sm:-inset-3 md:-inset-4 rounded-full border-2 border-amber-400/40 animate-ping opacity-30 pointer-events-none" />
                                    
                                    {/* 3D Ceremonial Golden Orb Button */}
                                    <button
                                        onClick={handleStageStartRoll}
                                        disabled={stageLoading || (activePrize.remaining_quantity ?? 0) <= 0}
                                        type="button"
                                        aria-label="Putar Undian oleh Bapak Walikota Pekalongan"
                                        className="group relative flex flex-col items-center justify-center w-52 h-52 sm:w-60 sm:h-60 md:w-64 md:h-64 rounded-full p-2.5 transition-all duration-300 transform active:scale-95 hover:scale-105 select-none cursor-pointer disabled:opacity-50 disabled:pointer-events-none"
                                        style={{
                                            background: 'radial-gradient(circle at 30% 30%, #fef08a, #eab308 45%, #ca8a04 80%, #713f12 100%)',
                                            boxShadow: '0 20px 45px -10px rgba(202, 138, 4, 0.6), 0 0 30px rgba(251, 191, 36, 0.4), inset 0 3px 6px rgba(255, 255, 255, 0.8), inset 0 -6px 12px rgba(113, 63, 18, 0.8)',
                                        }}
                                    >
                                        {/* Inner Orb Dome with Glossy Sheen */}
                                        <div 
                                            className="w-full h-full rounded-full flex flex-col items-center justify-center p-4 relative overflow-hidden transition-all duration-200 group-hover:brightness-105"
                                            style={{
                                                background: 'radial-gradient(circle at 35% 25%, #fde047, #d97706 70%, #92400e 100%)',
                                                boxShadow: 'inset 0 4px 10px rgba(255, 255, 255, 0.9), inset 0 -8px 16px rgba(0, 0, 0, 0.4)',
                                            }}
                                        >
                                            {/* Top Gloss Reflection Arc */}
                                            <div className="absolute top-2 left-6 right-6 h-1/3 rounded-full bg-gradient-to-b from-white/70 via-white/20 to-transparent blur-[1px] pointer-events-none" />

                                            {/* Glowing Icon */}
                                            <div className="relative z-10 mb-1 drop-shadow-md transition-transform duration-300 group-hover:scale-110">
                                                <Sparkle size={36} weight="fill" className="text-amber-100 animate-spin" style={{ animationDuration: '8s' }} />
                                            </div>

                                            {/* Main Action Text */}
                                            <span className="relative z-10 font-black text-2xl sm:text-3xl tracking-wider uppercase text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]">
                                                {stageLoading ? 'MEMPROSES...' : 'PUTAR UNDIAN'}
                                            </span>

                                            {/* Subtitle Dedication */}
                                            <span className="relative z-10 text-[10px] sm:text-xs font-bold tracking-widest uppercase text-amber-100 mt-1 drop-shadow-sm text-center">
                                                Bapak Walikota Pekalongan
                                            </span>
                                            <span className="relative z-10 text-[9px] font-medium tracking-tight text-amber-200/80 mt-0.5">
                                                Sentuh untuk Mengundi · [Spasi]
                                            </span>
                                        </div>
                                    </button>
                                </div>
                            ) : isRolling ? (
                                <div className="relative flex flex-col items-center justify-center">
                                    {/* Pulsing Alarm Glow */}
                                    <div className="absolute -inset-4 sm:-inset-6 md:-inset-8 rounded-full bg-rose-500/25 blur-xl animate-pulse pointer-events-none" />
                                    <div className="absolute -inset-2 sm:-inset-3 md:-inset-4 rounded-full border-2 border-rose-400/40 animate-ping opacity-40 pointer-events-none" />

                                    {/* 3D Ceremonial Ruby Lock Orb */}
                                    <button
                                        onClick={handleStageStopRoll}
                                        type="button"
                                        aria-label="Kunci Nomor Undian"
                                        className="group relative flex flex-col items-center justify-center w-52 h-52 sm:w-60 sm:h-60 md:w-64 md:h-64 rounded-full p-2.5 transition-all duration-300 transform active:scale-95 hover:scale-105 select-none cursor-pointer"
                                        style={{
                                            background: 'radial-gradient(circle at 30% 30%, #fecdd3, #f43f5e 45%, #e11d48 80%, #881337 100%)',
                                            boxShadow: '0 20px 45px -10px rgba(225, 29, 72, 0.7), 0 0 35px rgba(244, 63, 94, 0.5), inset 0 3px 6px rgba(255, 255, 255, 0.8), inset 0 -6px 12px rgba(136, 19, 55, 0.8)',
                                        }}
                                    >
                                        {/* Inner Dome */}
                                        <div 
                                            className="w-full h-full rounded-full flex flex-col items-center justify-center p-4 relative overflow-hidden transition-all duration-200 group-hover:brightness-105"
                                            style={{
                                                background: 'radial-gradient(circle at 35% 25%, #fb7185, #be123c 70%, #881337 100%)',
                                                boxShadow: 'inset 0 4px 10px rgba(255, 255, 255, 0.9), inset 0 -8px 16px rgba(0, 0, 0, 0.4)',
                                            }}
                                        >
                                            {/* Top Gloss Arc */}
                                            <div className="absolute top-2 left-6 right-6 h-1/3 rounded-full bg-gradient-to-b from-white/70 via-white/20 to-transparent blur-[1px] pointer-events-none" />

                                            {/* Glowing Icon */}
                                            <div className="relative z-10 mb-1 drop-shadow-md">
                                                <Stop size={38} weight="fill" className="text-white animate-pulse" />
                                            </div>

                                            {/* Main Action Text */}
                                            <span className="relative z-10 font-black text-2xl sm:text-3xl tracking-wider uppercase text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]">
                                                HENTIKAN & KUNCI
                                            </span>

                                            {/* Subtext */}
                                            <span className="relative z-10 text-[10px] sm:text-xs font-bold tracking-widest uppercase text-rose-100 mt-1 drop-shadow-sm text-center">
                                                Sentuh untuk Mengunci
                                            </span>
                                            <span className="relative z-10 text-[9px] font-medium tracking-tight text-rose-200/80 mt-0.5">
                                                (Otomatis melambat dalam 8 detik)
                                            </span>
                                        </div>
                                    </button>
                                </div>
                            ) : (
                                <div className="px-8 py-4 rounded-2xl bg-amber-500/10 border-2 border-amber-500/40 text-amber-900 text-sm md:text-base font-extrabold shadow-lg flex items-center gap-3 animate-fadeIn max-w-xl text-center">
                                    <CheckCircle size={28} weight="fill" className="text-amber-600 shrink-0" />
                                    <span>Kandidat nomor terkunci! Menunggu verifikasi Dewan Saksi & Pengesahan Operator di meja kontrol.</span>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </main>

            {/* Fullscreen Celebration Modal */}
            {/* Fullscreen Public Stage Celebration Display (Grand Takeover) */}
            {showCelebration && confirmedWinner && (
                <div 
                    onClick={() => setShowCelebration(false)}
                    className="fixed inset-0 z-50 flex flex-col items-center justify-between p-6 md:p-14 select-none overflow-hidden cursor-pointer bg-slate-50 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-100/70 via-slate-50 to-white animate-fadeIn"
                    title="Klik di mana saja atau tekan Spasi untuk kembali"
                >
                    {/* Ambient Glows */}
                    <div className="absolute inset-0 bg-radial-[at_center] from-amber-400/15 via-transparent to-transparent pointer-events-none" />

                    {/* Top Section: Event Ribbon & Prize Announcement */}
                    <div className="relative z-10 text-center space-y-3 pt-2">
                        <div>
                            <div className="inline-block bg-gradient-to-r from-amber-500 via-amber-600 to-amber-500 text-white text-sm md:text-lg font-black uppercase tracking-widest px-8 py-2 rounded-full shadow-lg">
                                ★ SELAMAT KEPADA PEMENANG SAH ★
                            </div>
                            <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-slate-950 uppercase tracking-tight mt-3 drop-shadow-sm">
                                {confirmedWinner.prize_name}
                            </h2>
                        </div>
                    </div>

                    {/* Center Section: Grand Plate & Winner Showcase */}
                    <div className="relative z-10 w-full max-w-4xl my-auto text-center space-y-6">
                        {/* Authentic Indonesian License Plate (TNKB) */}
                        <div className="bg-slate-950 text-white rounded-2xl md:rounded-3xl py-6 sm:py-8 md:py-10 px-4 sm:px-8 md:px-12 border-3 md:border-4 border-amber-400 shadow-2xl ring-4 md:ring-8 ring-amber-400/25 relative overflow-hidden transition-all">
                            {/* 3-Slot Plate Layout for Winner */}
                            <div className="flex items-center justify-center gap-3 sm:gap-6 md:gap-10 font-mono text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tabular-nums text-amber-300 whitespace-nowrap select-none">
                                <span className="w-[1.4ch] text-center shrink-0">
                                    {winPlate.prefix}
                                </span>
                                <span className="w-[4.6ch] text-center shrink-0 tabular-nums tracking-widest">
                                    {winPlate.number}
                                </span>
                                <span className="w-[3.4ch] text-center shrink-0 tracking-wider">
                                    {winPlate.suffix}
                                </span>
                            </div>
                        </div>

                        {/* Winner Personal Details */}
                        <div className="space-y-2 pt-2">
                            <div className="text-xs md:text-sm font-extrabold uppercase tracking-widest text-slate-400">
                                WAJIB PAJAK PEMENANG
                            </div>
                            <div className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight max-w-2xl mx-auto px-4 line-clamp-2">
                                {confirmedWinner.nama_pemilik}
                            </div>
                            <div className="text-base md:text-xl font-medium text-slate-600 max-w-2xl mx-auto uppercase mt-1">
                                {confirmedWinner.alamat}
                            </div>
                        </div>
                    </div>

                    {/* Bottom Legal Seal */}
                    <div className="relative z-10 text-center space-y-2 pb-2">
                        <div className="inline-flex items-center gap-2.5 px-8 py-2.5 rounded-full bg-emerald-50 border-2 border-emerald-400 text-emerald-800 text-xs md:text-sm font-black shadow-md">
                            <CheckCircle size={20} weight="fill" className="text-emerald-600" />
                            <span>PEMENANG RESMI & SAH</span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
