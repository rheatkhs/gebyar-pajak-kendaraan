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

export default function Stage({ prizes: initialPrizes = [], confirmedWinners: initialWinners = [] }: StagePageProps) {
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
        <div className="relative min-h-screen w-full bg-background text-foreground flex flex-col justify-between overflow-hidden select-none font-sans">
            <Head title="Layar Panggung LED - Gebyar Pajak Kendaraan Bermotor" />

            {/* Background Stage Lighting Gradients matching Laravilt branding */}
            <div className="absolute inset-0 bg-radial-gradient from-primary/10 via-background to-background pointer-events-none" />
            <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[1000px] h-[450px] bg-gradient-to-b from-primary/20 via-primary/5 to-transparent blur-3xl pointer-events-none rounded-full" />
            <div className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-gradient-to-t from-primary/10 to-transparent blur-3xl pointer-events-none rounded-full" />

            {/* Stage Header */}
            <header className="relative z-10 w-full px-8 py-4 flex items-center justify-between border-b border-border/80 bg-card/75 backdrop-blur-md shadow-xs">
                <div className="flex items-center gap-3.5">
                    <div className="h-11 w-11 rounded-xl bg-primary flex items-center justify-center text-primary-foreground font-black shadow-xs">
                        <Trophy className="h-5 w-5" />
                    </div>
                    <div>
                        <h2 className="text-lg md:text-xl font-bold tracking-tight text-foreground uppercase">
                            GEBYAR PAJAK KENDARAAN BERMOTOR
                        </h2>
                        <div className="flex items-center gap-2 mt-0.5">
                            <span className="text-xs font-semibold text-muted-foreground">
                                KOTA PEKALONGAN TAHUN 2026
                            </span>
                            <span className="h-1 w-1 rounded-full bg-primary" />
                            <span className="text-xs text-primary font-medium">
                                Bappenda Kota Pekalongan & UPPD Samsat
                            </span>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-2.5">
                    {/* Live Stage Badge */}
                    <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-destructive/15 border border-destructive/30 text-destructive text-xs font-black tracking-widest uppercase shadow-xs">
                        <span className="h-2 w-2 rounded-full bg-destructive animate-ping" />
                        LIVE STAGE
                    </div>

                    {/* Mute button */}
                    <button
                        onClick={() => {
                            const muted = sound.toggleMute();
                            setIsMuted(muted);
                        }}
                        className="p-2 rounded-lg bg-secondary hover:bg-accent text-secondary-foreground border border-border transition-colors cursor-pointer"
                        title={isMuted ? 'Nyalakan Audio' : 'Bisukan Audio'}
                    >
                        {isMuted ? <VolumeX className="h-4 w-4 text-destructive" /> : <Volume2 className="h-4 w-4 text-emerald-400" />}
                    </button>

                    {/* Fullscreen Button */}
                    <button
                        onClick={toggleFullscreen}
                        className="p-2 rounded-lg bg-secondary hover:bg-accent text-secondary-foreground border border-border transition-colors cursor-pointer"
                        title="Mode Layar Penuh (F11)"
                    >
                        {isFullscreen ? <Minimize className="h-4 w-4" /> : <Maximize className="h-4 w-4" />}
                    </button>
                </div>
            </header>

            {/* Central Slot Machine & Visual Reel Display */}
            <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-4 max-w-5xl mx-auto w-full">
                
                {/* Active Prize Marquee Header */}
                <div className="mb-5 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-primary/10 border border-primary/25 text-primary text-xs md:text-sm font-bold tracking-wider uppercase shadow-xs mb-2">
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>PENGUNDIAN HADIAH</span>
                        {activePrize?.category === 'utama' && (
                            <span className="bg-primary text-primary-foreground px-2 py-0.2 rounded text-[10px] font-black">
                                UTAMA
                            </span>
                        )}
                    </div>
                    <h1 className="text-3xl md:text-5xl font-black tracking-tight text-foreground uppercase drop-shadow-sm">
                        {activePrize ? activePrize.name : 'GEBYAR UNDIAN'}
                    </h1>
                </div>

                {/* Grand Slot Machine Showcase Box styled with Laravilt tokens */}
                <div className={`w-full max-w-3xl rounded-2xl p-0.5 relative transition-all duration-500 ${
                    isRolling
                        ? 'bg-gradient-to-r from-primary via-rose-500 to-amber-500 shadow-[0_0_50px_rgba(239,68,68,0.3)] scale-[1.01]'
                        : lockedCandidate
                        ? 'bg-gradient-to-r from-emerald-500 to-teal-500 shadow-[0_0_50px_rgba(16,185,129,0.3)] scale-[1.01]'
                        : 'bg-border/60 shadow-xl'
                }`}>
                    <div className="bg-card/95 rounded-[15px] p-8 md:p-10 text-center relative overflow-hidden backdrop-blur-xl border border-border">
                        
                        {/* Decorative metallic rivets / corners */}
                        <div className="absolute top-3 left-4 text-[10px] font-mono tracking-widest text-muted-foreground uppercase flex items-center gap-1.5">
                            <span className={`h-2 w-2 rounded-full ${isRolling ? 'bg-primary animate-ping' : 'bg-emerald-400'}`} />
                            CSPRNG SECURE DRAW ENGINE
                        </div>
                        <div className="absolute top-3 right-4 text-[10px] font-mono tracking-widest text-muted-foreground uppercase">
                            KOTA PEKALONGAN
                        </div>

                        {/* Top Subtitle */}
                        <div className="mt-4 mb-2">
                            <span className="text-xs md:text-sm font-bold uppercase tracking-widest text-muted-foreground">
                                NOMOR TNKB (PLAT KENDARAAN)
                            </span>
                        </div>

                        {/* The Big TNKB Slot Digit Reel */}
                        <div className={`my-3 py-6 px-8 rounded-xl border-2 transition-all flex items-center justify-center ${
                            isRolling 
                                ? 'bg-primary/5 border-primary/60 shadow-inner' 
                                : lockedCandidate
                                ? 'bg-emerald-500/10 border-emerald-500 shadow-inner'
                                : 'bg-background/80 border-border'
                        }`}>
                            <span className={`font-mono text-5xl md:text-7xl lg:text-8xl font-black tracking-widest transition-all ${
                                isRolling 
                                    ? 'text-primary scale-105' 
                                    : lockedCandidate 
                                    ? 'text-emerald-400 drop-shadow-[0_0_30px_rgba(16,185,129,0.7)]' 
                                    : 'text-foreground'
                            }`}>
                                {displayedTnkb}
                            </span>
                        </div>

                        {/* Winner Identity Panel */}
                        <div className="mt-5 pt-5 border-t border-border/80 space-y-1.5">
                            <div>
                                <div className="text-[11px] uppercase font-bold tracking-wider text-muted-foreground mb-1">
                                    NAMA WAJIB PAJAK
                                </div>
                                <div className={`text-2xl md:text-3xl font-extrabold tracking-wide transition-all ${
                                    isRolling ? 'text-muted-foreground blur-[0.5px]' : 'text-foreground'
                                }`}>
                                    {displayedNama}
                                </div>
                            </div>

                            <div>
                                <div className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground">
                                    ALAMAT
                                </div>
                                <div className={`text-sm md:text-base font-medium max-w-2xl mx-auto transition-all ${
                                    isRolling ? 'text-muted-foreground/60' : 'text-foreground/90'
                                }`}>
                                    {displayedAlamat}
                                </div>
                            </div>
                        </div>

                        {/* Lock / Verification Badge */}
                        {lockedCandidate && !confirmedWinner && (
                            <div className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-400 text-xs md:text-sm font-bold uppercase tracking-wider animate-pulse">
                                <ShieldCheck className="h-4 w-4 text-amber-400" />
                                SEDANG DIVERIFIKASI OLEH NOTARIS & SAKSI RESMI
                            </div>
                        )}
                    </div>
                </div>

            </main>

            {/* Bottom Live Winners Carousel / Ticker */}
            <footer className="relative z-10 w-full px-8 py-3.5 border-t border-border/80 bg-card/80 backdrop-blur-md">
                <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-xs font-bold text-primary uppercase tracking-wider whitespace-nowrap">
                        <Award className="h-4 w-4 text-primary" />
                        <span>Pemenang Sah ({winners.length}):</span>
                    </div>

                    <div className="flex-1 overflow-x-auto flex items-center gap-2.5 no-scrollbar py-0.5">
                        {winners.length === 0 ? (
                            <div className="text-xs text-muted-foreground italic">
                                Belum ada pemenang yang terkunci. Menunggu instruksi operator...
                            </div>
                        ) : (
                            winners.slice(0, 10).map((win) => (
                                <div
                                    key={win.id}
                                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-secondary/80 border border-border text-xs whitespace-nowrap shadow-xs hover:border-primary/50 transition-colors"
                                >
                                    <span className="font-bold text-primary font-mono">{win.tnkb}</span>
                                    <span className="text-foreground max-w-[120px] truncate">{win.nama_pemilik}</span>
                                    <span className="text-[10px] bg-primary/15 text-primary border border-primary/20 px-1.5 py-0.2 rounded font-semibold">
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
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-md p-4 animate-fadeIn">
                    <div className="relative max-w-xl w-full bg-card border-2 border-primary/60 rounded-2xl p-8 md:p-10 text-center shadow-2xl shadow-primary/20">
                        
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary text-primary-foreground mb-4 shadow-lg shadow-primary/30 animate-bounce">
                            <Trophy className="h-8 w-8" />
                        </div>

                        <div className="text-xs md:text-sm font-bold tracking-widest uppercase text-primary mb-1">
                            SELAMAT KEPADA PEMENANG!
                        </div>
                        <h2 className="text-2xl md:text-3xl font-black text-foreground uppercase mb-5 font-sans">
                            {confirmedWinner.prize_name}
                        </h2>

                        <div className="bg-background/90 border border-border rounded-xl p-5 mb-5 shadow-inner">
                            <div className="text-3xl md:text-5xl font-black font-mono tracking-widest text-primary mb-1.5">
                                {confirmedWinner.tnkb}
                            </div>
                            <div className="text-xl md:text-2xl font-bold text-foreground mb-1">
                                {confirmedWinner.nama_pemilik}
                            </div>
                            <div className="text-xs md:text-sm text-muted-foreground max-w-md mx-auto">
                                {confirmedWinner.alamat}
                            </div>
                        </div>

                        <div className="flex items-center justify-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-5">
                            <CheckCircle className="h-4 w-4" />
                            <span>TELAH DISAHKAN & DIVERIFIKASI RESMI OLEH NOTARIS</span>
                        </div>

                        <button
                            onClick={() => setShowCelebration(false)}
                            className="px-5 py-2.5 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs md:text-sm shadow-xs transition-transform active:scale-95 cursor-pointer"
                        >
                            Tutup Tampilan Selebrasi
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
