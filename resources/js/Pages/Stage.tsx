import React, { useState, useEffect, useRef } from 'react';
import { Head } from '@inertiajs/react';
import confetti from 'canvas-confetti';
import { 
    Trophy, 
    ShieldCheck, 
    CheckCircle,
    Sparkle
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
    const [displayedTnkb, setDisplayedTnkb] = useState<string>('G ---- --');
    const [displayedNama, setDisplayedNama] = useState<string>('SIAP PENGUNDIAN');
    const [displayedAlamat, setDisplayedAlamat] = useState<string>('KOTA PEKALONGAN');

    // Locked candidate & confirmed winner
    const [lockedCandidate, setLockedCandidate] = useState<Participant | null>(null);
    const [confirmedWinner, setConfirmedWinner] = useState<Winner | null>(null);
    const [showCelebration, setShowCelebration] = useState<boolean>(false);

    const parsedPlate = parseTnkb(displayedTnkb);
    const winPlate = confirmedWinner ? parseTnkb(confirmedWinner.tnkb) : { prefix: 'G', number: '----', suffix: '--' };

    // Slot machine internal animation ref
    const rollIntervalRef = useRef<number | null>(null);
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
        setLockedCandidate(null);
        setConfirmedWinner(null);
        setShowCelebration(false);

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
                setDisplayedNama(randomPick.nama_pemilik);
                setDisplayedAlamat(randomPick.alamat);
            }

            if (tickCounter % 2 === 0) {
                sound.playTick(1.0 + (tickCounter % 5) * 0.1);
            }
        }, 45);
    };

    const stopSlotRoll = (finalCandidate: Participant) => {
        clearInterval(rollIntervalRef.current ?? undefined);
        rollIntervalRef.current = null;

        setIsRolling(false);
        setDisplayedTnkb(formatTnkb(finalCandidate.tnkb));
        setDisplayedNama(finalCandidate.nama_pemilik);
        setDisplayedAlamat(finalCandidate.alamat);
        setLockedCandidate(finalCandidate);

        sound.stopDrumroll();
        sound.playLockChime();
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
                setIsRolling(false);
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
        };
    }, []);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
                if (showCelebration) {
                    setShowCelebration(false);
                }
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [showCelebration]);

    return (
        <div className="min-h-screen w-full bg-slate-100 text-slate-900 flex flex-col items-center justify-center p-6 md:p-12 select-none font-sans overflow-hidden relative bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white via-slate-50 to-slate-100">
            <Head title="Layar Panggung - Gebyar Pajak Kendaraan Bermotor Kota Pekalongan" />

            {/* Ambient Background Glows */}
            <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[350px] bg-gradient-to-b from-primary/15 via-amber-400/5 to-transparent rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-gradient-to-t from-slate-200/60 to-transparent rounded-full blur-3xl pointer-events-none" />

            {/* Central Stage Showcase Display */}
            <main className="relative z-10 flex-1 flex flex-col items-center justify-center my-auto max-w-5xl mx-auto w-full">
                
                {/* Active Prize Category & Name */}
                <div className="mb-6 text-center space-y-2">
                    <Badge 
                        variant="outline" 
                        className={`text-sm md:text-base uppercase tracking-widest px-6 py-1.5 font-black rounded-full shadow-xs ${
                            activePrize?.category === 'utama'
                                ? 'bg-red-600 text-white border-red-700 shadow-red-500/20'
                                : 'bg-amber-500 text-white border-amber-600 shadow-amber-500/20'
                        }`}
                    >
                        <Sparkle size={16} weight="fill" className="mr-2 inline-block" />
                        {activePrize?.category === 'utama' ? '★ PENGUNDIAN HADIAH UTAMA ★' : '★ PENGUNDIAN HADIAH HIBURAN ★'}
                    </Badge>

                    <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-slate-950 uppercase tracking-tight drop-shadow-xs">
                        {activePrize ? activePrize.name : 'SIAP PENGUNDIAN'}
                    </h2>
                </div>

                {/* Main Plate Showcase Container Card */}
                {/* Main Plate Showcase Container Card with Fixed Stable Height */}
                <div className="w-full rounded-[2.5rem] border-2 border-slate-200/90 bg-white/95 p-8 md:p-12 text-center shadow-2xl shadow-slate-200/80 backdrop-blur-md relative overflow-hidden flex flex-col justify-between min-h-[580px] md:min-h-[640px]">
                    
                    <div className="flex items-center justify-between px-3 text-xs md:text-sm font-bold tracking-wider uppercase text-slate-500 h-6">
                        <span>TANDA NOMOR KENDARAAN BERMOTOR (TNKB)</span>
                        <span className="text-slate-400 font-mono text-xs">KOTA PEKALONGAN</span>
                    </div>

                    {/* Authentic Indonesian License Plate (TNKB) with Fixed Height */}
                    <div className={`h-28 md:h-36 px-6 md:px-14 rounded-2xl md:rounded-3xl border-4 transition-all duration-200 flex items-center justify-center relative shadow-2xl my-auto ${
                        isRolling 
                            ? 'bg-slate-950 border-primary shadow-primary/20 ring-8 ring-primary/20 text-amber-300 scale-[1.01]' 
                            : lockedCandidate
                            ? 'bg-slate-950 border-emerald-500 shadow-emerald-500/20 ring-8 ring-emerald-500/20 text-emerald-400 scale-[1.01]'
                            : 'bg-slate-950 border-slate-800 shadow-xl text-white'
                    }`}>
                        {/* Authentic 3-Slot Plate Layout (Fixed columns: Prefix, Number, Suffix) */}
                        <div className="flex items-center justify-center gap-3 md:gap-6 font-mono text-5xl md:text-7xl lg:text-8xl font-black tabular-nums tracking-wider drop-shadow-md w-full">
                            {/* 1. Regional Prefix Slot (e.g. G) - Fixed Width */}
                            <span className="w-16 md:w-24 text-center shrink-0">
                                {parsedPlate.prefix}
                            </span>

                            {/* 2. Registration Number Slot (e.g. 8731) - Fixed Width */}
                            <span className="w-44 md:w-64 lg:w-72 text-center shrink-0 tabular-nums tracking-widest">
                                {parsedPlate.number}
                            </span>

                            {/* 3. Series Suffix Slot (e.g. ML, ABC, A) - Fixed Width */}
                            <span className="w-28 md:w-44 lg:w-48 text-center shrink-0 tracking-wider">
                                {parsedPlate.suffix}
                            </span>
                        </div>
                    </div>

                    {/* Winner Details with Fixed Height Containers to prevent vertical jitter */}
                    <div className="border-t border-slate-100 pt-5 space-y-3">
                        <div>
                            <div className="text-xs md:text-sm font-bold uppercase tracking-wider text-slate-400">
                                NAMA WAJIB PAJAK
                            </div>
                            <div className="h-16 md:h-20 flex items-center justify-center px-4">
                                <div className="text-3xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight truncate max-w-full">
                                    {displayedNama}
                                </div>
                            </div>
                        </div>

                        <div>
                            <div className="text-[11px] md:text-xs font-bold uppercase tracking-wider text-slate-400">
                                ALAMAT TERCATAT
                            </div>
                            <div className="h-14 md:h-16 flex items-center justify-center max-w-2xl mx-auto px-4">
                                <div className="text-sm md:text-lg text-slate-600 font-semibold line-clamp-2 uppercase text-center leading-snug">
                                    {displayedAlamat}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Verification Status Pill with Fixed Height Container */}
                    <div className="h-12 flex items-center justify-center">
                        {isRolling ? (
                            <div className="inline-flex items-center gap-2.5 px-6 py-2 rounded-full bg-primary/10 text-primary border border-primary/30 text-xs md:text-sm font-black animate-pulse shadow-xs">
                                <span className="size-2.5 rounded-full bg-primary animate-ping" />
                                <span>SEDANG MENGACAK PEMENANG (CSPRNG)...</span>
                            </div>
                        ) : lockedCandidate && !confirmedWinner ? (
                            <div className="inline-flex items-center gap-2.5 px-6 py-2 rounded-full bg-amber-50 text-amber-700 border-2 border-amber-300 text-xs md:text-sm font-black shadow-xs">
                                <ShieldCheck size={20} weight="fill" className="text-amber-600" />
                                <span>SEDANG DIVERIFIKASI OLEH NOTARIS, POLISI & DINAS SOSIAL</span>
                            </div>
                        ) : confirmedWinner ? (
                            <div className="inline-flex items-center gap-3 px-7 py-2.5 rounded-full bg-emerald-50 text-emerald-700 border-2 border-emerald-400 text-sm md:text-base font-black shadow-md animate-bounce">
                                <CheckCircle size={22} weight="fill" className="text-emerald-600" />
                                <span>PEMENANG RESMI & SAH</span>
                            </div>
                        ) : (
                            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-slate-100 text-slate-500 border border-slate-200 text-xs font-bold">
                                <span>SIAP DIUNDI OLEH OPERATOR</span>
                            </div>
                        )}
                    </div>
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
                        <div className="inline-flex items-center gap-2 px-5 py-1.5 rounded-full bg-white/90 border border-amber-200 shadow-xs text-xs md:text-sm font-extrabold uppercase tracking-wider text-slate-800">
                            <Sparkle size={18} weight="fill" className="text-amber-500 animate-spin" />
                            <span>GEBYAR PAJAK KENDARAAN BERMOTOR 2026 · KOTA PEKALONGAN</span>
                        </div>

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
                        <div className="bg-slate-950 text-white rounded-[2rem] md:rounded-[2.5rem] py-8 md:py-12 px-8 md:px-16 border-4 md:border-[6px] border-amber-400 shadow-2xl ring-8 md:ring-[12px] ring-amber-400/25 relative overflow-hidden transition-all">
                            {/* Decorative Corner Screws */}
                            <div className="absolute top-4 left-4 size-3 md:size-4 rounded-full bg-slate-800 border-2 border-slate-600" />
                            <div className="absolute top-4 right-4 size-3 md:size-4 rounded-full bg-slate-800 border-2 border-slate-600" />
                            <div className="absolute bottom-4 left-4 size-3 md:size-4 rounded-full bg-slate-800 border-2 border-slate-600" />
                            <div className="absolute bottom-4 right-4 size-3 md:size-4 rounded-full bg-slate-800 border-2 border-slate-600" />

                            <div className="text-xs md:text-sm font-bold uppercase tracking-widest text-slate-400 mb-2 font-mono">
                                NOMOR PLAT KENDARAAN PEMENANG
                            </div>

                            {/* 3-Slot Plate Layout for Winner */}
                            <div className="flex items-center justify-center gap-4 md:gap-8 font-mono text-5xl md:text-7xl lg:text-8xl font-black tabular-nums tracking-wider text-amber-300 drop-shadow-lg w-full">
                                <span className="w-16 md:w-24 text-center shrink-0">
                                    {winPlate.prefix}
                                </span>
                                <span className="w-48 md:w-72 lg:w-80 text-center shrink-0 tabular-nums tracking-widest">
                                    {winPlate.number}
                                </span>
                                <span className="w-28 md:w-48 lg:w-56 text-center shrink-0 tracking-wider">
                                    {winPlate.suffix}
                                </span>
                            </div>
                        </div>

                        {/* Winner Personal Details */}
                        <div className="space-y-2 pt-2">
                            <div className="text-xs md:text-sm font-extrabold uppercase tracking-widest text-slate-400">
                                WAJIB PAJAK PEMENANG
                            </div>
                            <div className="text-4xl md:text-6xl lg:text-7xl font-black text-slate-900 tracking-tight">
                                {confirmedWinner.nama_pemilik}
                            </div>
                            <div className="text-lg md:text-2xl font-bold text-slate-600 max-w-2xl mx-auto uppercase">
                                {confirmedWinner.alamat}
                            </div>
                        </div>
                    </div>

                    {/* Bottom Legal Seal & Verification Notice */}
                    <div className="relative z-10 text-center space-y-2 pb-2">
                        <div className="inline-flex items-center gap-2.5 px-8 py-2.5 rounded-full bg-emerald-50 border-2 border-emerald-400 text-emerald-800 text-xs md:text-sm font-black shadow-md">
                            <CheckCircle size={20} weight="fill" className="text-emerald-600" />
                            <span>DIVERIFIKASI RESMI OLEH NOTARIS, POLRESTA PEKALONGAN & DINAS SOSIAL</span>
                        </div>
                        <p className="text-[11px] text-slate-400 font-medium">
                            Klik di mana saja atau tekan Spasi untuk kembali ke layar panggung
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
}
