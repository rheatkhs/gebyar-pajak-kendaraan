import React, { useState, useEffect, useRef } from 'react';
import { Head } from '@inertiajs/react';
import confetti from 'canvas-confetti';
import { 
    Trophy, 
    Maximize, 
    Minimize, 
    Volume2, 
    VolumeX, 
    Sparkles, 
    Award, 
    ShieldCheck, 
    CheckCircle,
    Car
} from 'lucide-react';
import type { 
    StagePageProps, 
    Prize, 
    Participant, 
    Winner, 
    BroadcastMessage 
} from '@/types';
import { sync } from '@/utils/sync';
import { sound } from '@/utils/audio';

export default function Stage({ prizes: initialPrizes, confirmedWinners: initialWinners }: StagePageProps) {
    const [prizes, setPrizes] = useState<Prize[]>(initialPrizes);
    const [winners, setWinners] = useState<Winner[]>(initialWinners);
    const [activePrize, setActivePrize] = useState<Prize | null>(
        initialPrizes.find(p => p.remaining_quantity > 0 && p.is_active) || initialPrizes[0] || null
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

    // Fullscreen & audio
    const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
    const [isMuted, setIsMuted] = useState<boolean>(false);

    // Slot machine internal animation ref
    const rollIntervalRef = useRef<number | null>(null);
    const targetCandidateRef = useRef<Participant | null>(null);
    const samplePoolRef = useRef<Participant[]>([]);

    // Confetti cannon helper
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
            colors: ['#f59e0b', '#fbbf24', '#ffffff', '#10b981'],
        });
        fire(0.2, {
            spread: 60,
            colors: ['#f59e0b', '#d97706', '#3b82f6'],
        });
        fire(0.35, {
            spread: 100,
            decay: 0.91,
            scalar: 0.8,
            colors: ['#f59e0b', '#ffffff', '#ef4444'],
        });
        fire(0.1, {
            spread: 120,
            startVelocity: 25,
            decay: 0.92,
            colors: ['#f59e0b', '#10b981', '#6366f1'],
        });
        fire(0.1, {
            spread: 120,
            startVelocity: 45,
            colors: ['#ffffff', '#fbbf24'],
        });
    };

    // Continuous celebration bursts
    const triggerBigCelebration = () => {
        fireCelebrationConfetti();
        const timer1 = setTimeout(fireCelebrationConfetti, 1000);
        const timer2 = setTimeout(fireCelebrationConfetti, 2200);
        return () => {
            clearTimeout(timer1);
            clearTimeout(timer2);
        };
    };

    // Rapid Reel Slot Machine ticker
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
                // Semi-randomize digits for slot machine visual frenzy
                const randomDigit = Math.floor(1000 + Math.random() * 9000);
                const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
                const randSuffix = letters[Math.floor(Math.random() * 26)] + letters[Math.floor(Math.random() * 26)];
                
                setDisplayedTnkb(tickCounter % 3 === 0 ? randomPick.tnkb : `G ${randomDigit} ${randSuffix}`);
                setDisplayedNama(randomPick.nama_pemilik);
                setDisplayedAlamat(randomPick.alamat);
            }

            if (tickCounter % 2 === 0) {
                sound.playTick(1.0 + (tickCounter % 5) * 0.1);
            }
        }, 45);
    };

    // Decelerate and lock on the exact target
    const stopSlotRoll = (finalCandidate: Participant) => {
        clearInterval(rollIntervalRef.current ?? undefined);
        rollIntervalRef.current = null;

        // Final lock step
        setIsRolling(false);
        setDisplayedTnkb(finalCandidate.tnkb);
        setDisplayedNama(finalCandidate.nama_pemilik);
        setDisplayedAlamat(finalCandidate.alamat);
        setLockedCandidate(finalCandidate);

        sound.stopDrumroll();
        sound.playLockChime();
    };

    // Listen to Operator Broadcast messages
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

        // Announce ready to operator
        sync.send({ type: 'STAGE_PONG', payload: { isConnected: true } });

        return () => {
            unsubscribe();
            clearInterval(rollIntervalRef.current ?? undefined);
        };
    }, []);

    // Fullscreen toggle handler
    const toggleFullscreen = () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
        } else {
            document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
        }
    };

    return (
        <div className="relative min-h-screen w-full bg-slate-950 text-slate-100 flex flex-col justify-between overflow-hidden select-none font-sans">
            <Head title="Layar Panggung LED - Gebyar Pajak Kendaraan Bermotor" />

            {/* Background Stage Lighting Gradients & Texture */}
            <div className="absolute inset-0 bg-radial-gradient from-amber-600/15 via-slate-950 to-slate-950 pointer-events-none" />
            <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[1000px] h-[450px] bg-gradient-to-b from-amber-500/25 via-amber-700/10 to-transparent blur-3xl pointer-events-none rounded-full" />
            <div className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-gradient-to-t from-blue-600/10 to-transparent blur-3xl pointer-events-none rounded-full" />

            {/* Stage Header */}
            <header className="relative z-10 w-full px-8 py-5 flex items-center justify-between border-b border-amber-500/20 bg-slate-950/60 backdrop-blur-md">
                <div className="flex items-center gap-4">
                    <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-amber-400 via-amber-500 to-amber-700 p-0.5 shadow-xl shadow-amber-500/20 flex items-center justify-center">
                        <div className="h-full w-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                            <Trophy className="h-7 w-7 text-amber-400 animate-pulse" />
                        </div>
                    </div>
                    <div>
                        <h2 className="text-xl md:text-2xl font-black tracking-wider uppercase text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-100 font-display">
                            GEBYAR PAJAK KENDARAAN BERMOTOR
                        </h2>
                        <div className="flex items-center gap-2 mt-0.5">
                            <span className="text-xs md:text-sm font-semibold tracking-wide text-slate-300">
                                KOTA PEKALONGAN TAHUN 2026
                            </span>
                            <span className="h-1 w-1 rounded-full bg-amber-400" />
                            <span className="text-xs text-amber-400/80 font-medium">
                                Bappenda Kota Pekalongan & UPPD Samsat
                            </span>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    {/* Live Badge */}
                    <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-500/20 border border-rose-500/40 text-rose-400 text-xs font-black tracking-widest uppercase shadow-md shadow-rose-500/10">
                        <span className="h-2 w-2 rounded-full bg-rose-500 animate-ping" />
                        LIVE STAGE
                    </div>

                    {/* Mute button */}
                    <button
                        onClick={() => {
                            const muted = sound.toggleMute();
                            setIsMuted(muted);
                        }}
                        className="p-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 border border-slate-800 transition-colors"
                        title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
                    >
                        {isMuted ? <VolumeX className="h-5 w-5 text-rose-400" /> : <Volume2 className="h-5 w-5 text-emerald-400" />}
                    </button>

                    {/* Fullscreen Button */}
                    <button
                        onClick={toggleFullscreen}
                        className="p-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 border border-slate-800 transition-colors"
                        title="Mode Layar Penuh (F11)"
                    >
                        {isFullscreen ? <Minimize className="h-5 w-5" /> : <Maximize className="h-5 w-5" />}
                    </button>
                </div>
            </header>

            {/* Central Slot Machine & Visual Reel Display */}
            <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-4 max-w-6xl mx-auto w-full">
                
                {/* Active Prize Marquee Header */}
                <div className="mb-6 text-center">
                    <div className="inline-flex items-center gap-2 px-5 py-1.5 rounded-full bg-gradient-to-r from-amber-500/20 via-amber-400/30 to-amber-500/20 border border-amber-400/40 text-amber-300 text-sm md:text-base font-black tracking-widest uppercase shadow-lg shadow-amber-500/10 mb-2">
                        <Sparkles className="h-4 w-4 text-amber-400" />
                        <span>PENGUNDIAN HADIAH</span>
                        {activePrize?.category === 'utama' && (
                            <span className="bg-amber-400 text-slate-950 px-2 py-0.5 rounded text-xs font-black">
                                UTAMA
                            </span>
                        )}
                    </div>
                    <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white uppercase drop-shadow-md">
                        {activePrize ? activePrize.name : 'GEBYAR UNDIAN'}
                    </h1>
                </div>

                {/* Grand Slot Machine Showcase Box */}
                <div className={`w-full max-w-4xl rounded-3xl p-1 relative transition-all duration-500 ${
                    isRolling
                        ? 'bg-gradient-to-b from-amber-400 via-amber-500 to-amber-600 glow-amber scale-[1.01]'
                        : lockedCandidate
                        ? 'bg-gradient-to-b from-emerald-400 via-emerald-500 to-emerald-600 shadow-2xl shadow-emerald-500/30 scale-[1.01]'
                        : 'bg-gradient-to-b from-slate-700 via-slate-800 to-slate-900 shadow-2xl'
                }`}>
                    <div className="bg-slate-950/95 rounded-[22px] p-6 md:p-10 text-center relative overflow-hidden backdrop-blur-xl border border-slate-800/80">
                        
                        {/* Decorative metallic rivets / corners */}
                        <div className="absolute top-3 left-4 text-[10px] font-mono tracking-widest text-slate-500 uppercase flex items-center gap-1.5">
                            <span className={`h-2 w-2 rounded-full ${isRolling ? 'bg-amber-400 animate-ping' : 'bg-emerald-400'}`} />
                            CSPRNG SECURE DRAW ENGINE
                        </div>
                        <div className="absolute top-3 right-4 text-[10px] font-mono tracking-widest text-slate-500 uppercase">
                            KOTA PEKALONGAN
                        </div>

                        {/* Top Subtitle */}
                        <div className="mt-4 mb-3">
                            <span className="text-xs md:text-sm font-bold uppercase tracking-widest text-slate-400">
                                NOMOR TNKB (PLAT KENDARAAN)
                            </span>
                        </div>

                        {/* The Big TNKB Slot Digit Reel */}
                        <div className={`my-2 py-4 px-6 rounded-2xl border-2 transition-all flex items-center justify-center ${
                            isRolling 
                                ? 'bg-amber-950/20 border-amber-500/80 shadow-inner shadow-amber-500/20' 
                                : lockedCandidate
                                ? 'bg-emerald-950/20 border-emerald-400 shadow-xl shadow-emerald-500/20'
                                : 'bg-slate-900/60 border-slate-800'
                        }`}>
                            <span className={`font-mono text-5xl md:text-7xl lg:text-8xl font-black tracking-widest transition-all ${
                                isRolling 
                                    ? 'text-amber-400 scale-105' 
                                    : lockedCandidate 
                                    ? 'text-transparent bg-clip-text bg-gradient-to-r from-emerald-200 via-emerald-400 to-white drop-shadow-[0_0_35px_rgba(16,185,129,0.8)]' 
                                    : 'text-slate-300'
                            }`}>
                                {displayedTnkb}
                            </span>
                        </div>

                        {/* Winner Identity Panel */}
                        <div className="mt-6 pt-6 border-t border-slate-800/80 space-y-2">
                            <div>
                                <div className="text-xs uppercase font-bold tracking-wider text-slate-400 mb-1">
                                    NAMA WAJIB PAJAK
                                </div>
                                <div className={`text-2xl md:text-4xl font-extrabold tracking-wide transition-all ${
                                    isRolling ? 'text-slate-300 blur-[0.5px]' : 'text-white'
                                }`}>
                                    {displayedNama}
                                </div>
                            </div>

                            <div>
                                <div className="text-xs uppercase font-bold tracking-wider text-slate-500 mb-0.5">
                                    ALAMAT
                                </div>
                                <div className={`text-sm md:text-base font-medium max-w-2xl mx-auto transition-all ${
                                    isRolling ? 'text-slate-500' : 'text-amber-200/90'
                                }`}>
                                    {displayedAlamat}
                                </div>
                            </div>
                        </div>

                        {/* Lock / Verification Badge */}
                        {lockedCandidate && !confirmedWinner && (
                            <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs md:text-sm font-black uppercase tracking-wider animate-pulse">
                                <ShieldCheck className="h-4 w-4 text-amber-400" />
                                SEDANG DIVERIFIKASI OLEH NOTARIS & SAKSI RESMI
                            </div>
                        )}
                    </div>
                </div>

            </main>

            {/* Bottom Live Winners Carousel / Ticker */}
            <footer className="relative z-10 w-full px-8 py-4 border-t border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
                <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-xs font-black text-amber-400 uppercase tracking-wider whitespace-nowrap">
                        <Award className="h-4 w-4 text-amber-400" />
                        <span>Pemenang Sah ({winners.length}):</span>
                    </div>

                    <div className="flex-1 overflow-x-auto flex items-center gap-3 no-scrollbar py-1">
                        {winners.length === 0 ? (
                            <div className="text-xs text-slate-500 italic">
                                Belum ada pemenang yang terkunci. Menunggu instruksi operator...
                            </div>
                        ) : (
                            winners.slice(0, 10).map((win) => (
                                <div
                                    key={win.id}
                                    className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs whitespace-nowrap shadow-sm hover:border-amber-500/50 transition-colors"
                                >
                                    <span className="font-bold text-amber-300 font-mono">{win.tnkb}</span>
                                    <span className="text-slate-300 max-w-[120px] truncate">{win.nama_pemilik}</span>
                                    <span className="text-[10px] bg-amber-500/20 text-amber-400 px-1.5 py-0.5 rounded font-semibold">
                                        {win.prize_name}
                                    </span>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </footer>

            {/* Fullscreen Celebration Modal Overlay */}
            {showCelebration && confirmedWinner && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-fadeIn">
                    <div className="relative max-w-2xl w-full bg-gradient-to-b from-slate-900 to-slate-950 border-2 border-amber-400/80 rounded-3xl p-8 md:p-12 text-center shadow-[0_0_80px_rgba(245,158,11,0.5)] glow-amber">
                        
                        <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br from-amber-400 via-amber-500 to-amber-700 text-slate-950 mb-4 shadow-2xl shadow-amber-500/40 animate-bounce">
                            <Trophy className="h-10 w-10 fill-slate-950" />
                        </div>

                        <div className="text-sm md:text-base font-black tracking-widest uppercase text-amber-400 mb-1">
                            SELAMAT KEPADA PEMENANG!
                        </div>
                        <h2 className="text-2xl md:text-3xl font-black text-white uppercase mb-6 font-display">
                            {confirmedWinner.prize_name}
                        </h2>

                        <div className="bg-slate-950/80 border border-amber-500/40 rounded-2xl p-6 mb-6 shadow-inner">
                            <div className="text-4xl md:text-6xl font-black font-mono tracking-widest text-amber-400 mb-2">
                                {confirmedWinner.tnkb}
                            </div>
                            <div className="text-2xl md:text-3xl font-bold text-white mb-2">
                                {confirmedWinner.nama_pemilik}
                            </div>
                            <div className="text-sm md:text-base text-slate-300 max-w-lg mx-auto">
                                {confirmedWinner.alamat}
                            </div>
                        </div>

                        <div className="flex items-center justify-center gap-2 text-emerald-400 text-xs md:text-sm font-bold uppercase tracking-wider mb-6">
                            <CheckCircle className="h-5 w-5" />
                            <span>TELAH DISAHKAN & DIVERIFIKASI RESMI OLEH NOTARIS</span>
                        </div>

                        <button
                            onClick={() => setShowCelebration(false)}
                            className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs md:text-sm shadow-lg transition-transform active:scale-95"
                        >
                            Tutup Tampilan Selebrasi
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
