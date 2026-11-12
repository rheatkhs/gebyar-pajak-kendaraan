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

    const handleStageStartRoll = async () => {
        if (!activePrize || isRolling || lockedCandidate) return;

        setStageLoading(true);
        try {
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
                sound.startDrumroll();
                startSlotRoll(candidate, samplePool);

                sync.send({
                    type: 'START_ROLL',
                    payload: {
                        prize: activePrize,
                        candidate,
                        samplePool,
                    },
                });
            }
        } catch (err: unknown) {
            console.error('Stage draw failed:', err);
        } finally {
            setStageLoading(false);
        }
    };

    const handleStageStopRoll = () => {
        if (!isRolling) return;
        const candidateToLock = targetCandidateRef.current;
        if (!candidateToLock) return;

        stopSlotRoll(candidateToLock);
        sync.send({
            type: 'STOP_ROLL',
            payload: {
                candidate: candidateToLock,
            },
        });
    };
    const parsedPlate = parseTnkb(displayedTnkb);
    const winPlate = confirmedWinner ? parseTnkb(confirmedWinner.tnkb) : { prefix: 'G', number: '----', suffix: '--' };

    // Slot machine internal animation ref
    const rollIntervalRef = useRef<number | null>(null);
    const decelTimeoutRef = useRef<number | null>(null);
    const targetCandidateRef = useRef<Participant | null>(null);
    const samplePoolRef = useRef<Participant[]>([]);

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
        samplePoolRef.current = pool;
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
            const poolSize = samplePoolRef.current.length;
            if (poolSize > 0) {
                const randomPick = samplePoolRef.current[Math.floor(Math.random() * poolSize)];
                const randomDigit = Math.floor(1000 + Math.random() * 9000);
                const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
                const randSuffixLen = Math.random() > 0.3 ? 2 : (Math.random() > 0.5 ? 3 : 1);
                let randSuffix = '';
                for (let i = 0; i < randSuffixLen; i++) {
                    randSuffix += letters[Math.floor(Math.random() * 26)];
                }
                setDisplayedTnkb(tickCounter % 3 === 0 ? formatTnkb(randomPick.tnkb) : `G ${randomDigit} ${randSuffix}`);
            }
            if (tickCounter % 2 === 0) {
                sound.playTick(1.0 + (tickCounter % 5) * 0.1);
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

                sound.stopDrumroll();
                sound.playLockChime();
                decelTimeoutRef.current = null;
                return;
            }

            const pitchMultiplier = Math.max(0.65, 1.25 - (stepIndex / totalSteps) * 0.55);
            sound.playTick(pitchMultiplier);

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
                setActivePrize(msg.payload.prize);
                targetCandidateRef.current = msg.payload.candidate;
                sound.startDrumroll();
                startSlotRoll(msg.payload.candidate, msg.payload.samplePool);
            } else if (msg.type === 'STOP_ROLL') {
                stopSlotRoll(msg.payload.candidate);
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

            {/* Top Official Event Ribbon */}
            <header className="absolute top-0 inset-x-0 z-20 bg-white/90 backdrop-blur-md border-b border-slate-200/85 px-6 py-3 flex items-center justify-between shadow-xs">
                <div className="flex items-center gap-3">
                    <img src="/images/logo-pekalongan.png" alt="Logo Pekalongan" className="size-10 object-contain" />
                    <div>
                        <div className="text-xs font-black uppercase tracking-wider text-slate-900">
                            Pemerintah Kota Pekalongan &bull; BPKAD & SAMSAT
                        </div>
                        <div className="text-[11px] font-semibold text-primary">
                            Gebyar Pajak Kendaraan Bermotor Tahun {new Date().getFullYear()}
                        </div>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-300 text-xs font-bold px-3 py-1 animate-pulse">
                        ● LIVE STAGE BROADCAST
                    </Badge>
                </div>
            </header>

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

                    {/* Podium Stage Controls (Start / Stop for Officials / Spacebar) */}
                    {!showCelebration && activePrize && (
                        <div className="pt-2 flex items-center justify-center gap-4">
                            {!isRolling && !lockedCandidate ? (
                                <Button
                                    onClick={handleStageStartRoll}
                                    disabled={stageLoading || (activePrize.remaining_quantity ?? 0) <= 0}
                                    size="lg"
                                    className="px-12 py-7 text-xl font-black rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white shadow-xl hover:shadow-2xl transition-all scale-100 hover:scale-105 cursor-pointer disabled:opacity-50"
                                >
                                    <Play size={24} weight="fill" className="mr-2" />
                                    <span>{stageLoading ? '...' : 'MULAI'}</span>
                                </Button>
                            ) : isRolling ? (
                                <Button
                                    onClick={handleStageStopRoll}
                                    size="lg"
                                    className="px-12 py-7 text-xl font-black rounded-2xl bg-rose-600 hover:bg-rose-500 text-white shadow-xl hover:shadow-2xl transition-all scale-100 hover:scale-105 animate-pulse cursor-pointer"
                                >
                                    <Stop size={24} weight="fill" className="mr-2" />
                                    <span>STOP</span>
                                </Button>
                            ) : (
                                <div className="px-6 py-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-700 text-xs md:text-sm font-bold">
                                    Kandidat terkunci. Menunggu pengesahan resmi oleh Operator di balik meja.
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

            {/* Bottom Running Text Ticker */}
            <footer className="absolute bottom-0 inset-x-0 z-20 bg-slate-900 text-slate-300 py-2 px-4 text-xs font-medium border-t border-slate-800 flex items-center gap-3 overflow-hidden shadow-inner">
                <div className="flex items-center gap-1.5 font-bold text-amber-400 shrink-0 px-2.5 py-0.5 rounded bg-amber-400/10 border border-amber-400/20 text-[11px]">
                    <span>INFO RESMI:</span>
                </div>
                <div className="flex-1 overflow-hidden relative whitespace-nowrap">
                    <div className="inline-block animate-marquee text-slate-300 font-medium text-xs">
                        ★ Pengundian Hadiah Gebyar Pajak Kendaraan Bermotor Kota Pekalongan diselenggarakan secara transparan dan berkeadilan menggunakan teknologi kriptografi CSPRNG &bull; Setiap nomor TNKB memiliki probabilitas acak yang sama &bull; Pajak Anda untuk Pembangunan Kota Pekalongan ★
                    </div>
                </div>
            </footer>

            <style>{`
                @keyframes marquee {
                    0% { transform: translateX(100%); }
                    100% { transform: translateX(-100%); }
                }
                .animate-marquee {
                    display: inline-block;
                    animation: marquee 32s linear infinite;
                }
            `}</style>
        </div>
    );
}
