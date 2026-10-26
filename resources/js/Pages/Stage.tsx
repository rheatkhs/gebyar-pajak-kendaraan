import React, { useState, useEffect, useRef } from 'react';
import { Head } from '@inertiajs/react';
import confetti from 'canvas-confetti';
import { 
    Trophy, 
    Maximize, 
    Minimize, 
    Volume2, 
    VolumeX, 
    Award, 
    ShieldCheck, 
    CheckCircle2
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
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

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

    // Fullscreen & audio
    const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
    const [isMuted, setIsMuted] = useState<boolean>(false);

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

    const stopSlotRoll = (finalCandidate: Participant) => {
        clearInterval(rollIntervalRef.current ?? undefined);
        rollIntervalRef.current = null;

        setIsRolling(false);
        setDisplayedTnkb(finalCandidate.tnkb);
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

    const toggleFullscreen = () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
        } else {
            document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
        }
    };

    return (
        <div className="min-h-screen w-full bg-zinc-950 text-zinc-100 flex flex-col justify-between overflow-hidden select-none font-sans">
            <Head title="Layar Panggung LED - Gebyar Pajak Kendaraan Bermotor" />

            {/* Stage Header */}
            <header className="w-full px-8 py-4 flex items-center justify-between border-b border-zinc-800 bg-zinc-900/60 backdrop-blur-md">
                <div className="flex items-center gap-3.5">
                    <div className="size-10 rounded-lg bg-primary text-primary-foreground flex items-center justify-center font-bold">
                        <Trophy className="size-5" />
                    </div>
                    <div>
                        <h2 className="text-base md:text-lg font-bold tracking-tight text-white uppercase">
                            GEBYAR PAJAK KENDARAAN BERMOTOR
                        </h2>
                        <div className="flex items-center gap-2 text-xs text-zinc-400">
                            <span>KOTA PEKALONGAN TAHUN 2026</span>
                            <span>·</span>
                            <span className="text-zinc-300">Bapenda & UPPD Samsat Kota Pekalongan</span>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    {/* Live Badge */}
                    <Badge variant="destructive" className="gap-1.5 uppercase tracking-wider text-[11px] px-2.5 py-1">
                        <span className="size-2 rounded-full bg-white animate-pulse" />
                        <span>LIVE PANGGUNG</span>
                    </Badge>

                    {/* Audio Toggle */}
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                            const muted = sound.toggleMute();
                            setIsMuted(muted);
                        }}
                        className="bg-zinc-900 border-zinc-800 text-zinc-300 hover:bg-zinc-800 hover:text-white"
                        title={isMuted ? 'Nyalakan Audio' : 'Bisukan Audio'}
                    >
                        {isMuted ? <VolumeX className="size-4 text-destructive" /> : <Volume2 className="size-4 text-emerald-400" />}
                    </Button>

                    {/* Fullscreen Button */}
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={toggleFullscreen}
                        className="bg-zinc-900 border-zinc-800 text-zinc-300 hover:bg-zinc-800 hover:text-white"
                        title="Mode Layar Penuh"
                    >
                        {isFullscreen ? <Minimize className="size-4" /> : <Maximize className="size-4" />}
                    </Button>
                </div>
            </header>

            {/* Central Stage Display */}
            <main className="flex-1 flex flex-col items-center justify-center px-6 py-8 max-w-5xl mx-auto w-full">
                
                {/* Active Prize Category & Name */}
                <div className="mb-6 text-center space-y-2">
                    <Badge variant="outline" className="text-xs uppercase tracking-widest px-3 py-1 font-semibold border-zinc-700 text-zinc-300">
                        {activePrize?.category === 'utama' ? '★ PENGUNDIAN HADIAH UTAMA ★' : 'PENGUNDIAN HADIAH HIBURAN'}
                    </Badge>
                    <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-white uppercase tracking-tight">
                        {activePrize ? activePrize.name : 'GEBYAR UNDIAN'}
                    </h1>
                </div>

                {/* Main Plate Box: Authentic Clean Indonesian Plate Design */}
                <div className="w-full max-w-3xl rounded-2xl border border-zinc-800 bg-zinc-900/80 p-8 md:p-12 text-center backdrop-blur-md shadow-2xl space-y-6">
                    
                    <div>
                        <span className="text-xs font-semibold tracking-wider uppercase text-zinc-400">
                            NOMOR PLAT KENDARAAN (TNKB)
                        </span>
                    </div>

                    {/* Plat Nomor Box */}
                    <div className={`py-6 px-8 rounded-xl border-2 transition-colors flex items-center justify-center ${
                        isRolling 
                            ? 'bg-zinc-900 border-primary' 
                            : lockedCandidate
                            ? 'bg-zinc-900 border-emerald-500'
                            : 'bg-zinc-950 border-zinc-800'
                    }`}>
                        <span className={`font-mono text-5xl md:text-7xl lg:text-8xl font-black tracking-widest ${
                            isRolling 
                                ? 'text-primary' 
                                : lockedCandidate 
                                ? 'text-emerald-400' 
                                : 'text-white'
                        }`}>
                            {displayedTnkb}
                        </span>
                    </div>

                    {/* Winner Details */}
                    <div className="border-t border-zinc-800/80 pt-6 space-y-2">
                        <div>
                            <div className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                                NAMA WAJIB PAJAK
                            </div>
                            <div className="text-2xl md:text-4xl font-extrabold text-white mt-1">
                                {displayedNama}
                            </div>
                        </div>

                        <div>
                            <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 mt-2">
                                ALAMAT
                            </div>
                            <div className="text-sm md:text-base text-zinc-400 max-w-xl mx-auto">
                                {displayedAlamat}
                            </div>
                        </div>
                    </div>

                    {/* Verification Status Pill */}
                    {isRolling ? (
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-semibold">
                            <span className="size-2 rounded-full bg-primary animate-ping" />
                            <span>SEDANG MENGACAK PEMENANG...</span>
                        </div>
                    ) : lockedCandidate && !confirmedWinner ? (
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-semibold">
                            <ShieldCheck className="size-4" />
                            <span>SEDANG DIVERIFIKASI OLEH NOTARIS & SAKSI RESMI</span>
                        </div>
                    ) : confirmedWinner ? (
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-semibold">
                            <CheckCircle2 className="size-4" />
                            <span>PEMENANG RESMI & SAH</span>
                        </div>
                    ) : null}
                </div>

            </main>

            {/* Bottom Confirmed Winners Ticker */}
            <footer className="w-full px-8 py-3 border-t border-zinc-800 bg-zinc-900/50 backdrop-blur-md flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-zinc-400 uppercase whitespace-nowrap">
                    <Award className="size-4 text-primary" />
                    <span>Pemenang Sah ({winners.length}):</span>
                </div>

                <div className="flex-1 overflow-x-auto flex items-center gap-2 no-scrollbar py-1">
                    {winners.length === 0 ? (
                        <span className="text-xs text-zinc-500">
                            Belum ada pemenang yang disahkan. Menunggu putaran undian...
                        </span>
                    ) : (
                        winners.slice(0, 8).map((win) => (
                            <div
                                key={win.id}
                                className="flex items-center gap-2 px-3 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-xs whitespace-nowrap"
                            >
                                <span className="font-mono font-bold text-primary">{win.tnkb}</span>
                                <span className="text-zinc-300 max-w-[120px] truncate">{win.nama_pemilik}</span>
                                <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
                                    {win.prize_name}
                                </Badge>
                            </div>
                        ))
                    )}
                </div>
            </footer>

            {/* Fullscreen Celebration Modal */}
            {showCelebration && confirmedWinner && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
                    <div className="max-w-xl w-full bg-zinc-900 border border-zinc-800 rounded-2xl p-8 md:p-10 text-center shadow-2xl space-y-5">
                        <div className="size-16 rounded-full bg-primary/10 text-primary mx-auto flex items-center justify-center">
                            <Trophy className="size-8" />
                        </div>

                        <div className="space-y-1">
                            <Badge variant="outline" className="text-xs uppercase border-zinc-700 text-zinc-400">
                                SELAMAT KEPADA PEMENANG
                            </Badge>
                            <h2 className="text-2xl md:text-3xl font-black text-white uppercase">
                                {confirmedWinner.prize_name}
                            </h2>
                        </div>

                        <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-6 space-y-2">
                            <div className="text-3xl md:text-5xl font-mono font-black tracking-widest text-primary">
                                {confirmedWinner.tnkb}
                            </div>
                            <div className="text-xl md:text-2xl font-bold text-white">
                                {confirmedWinner.nama_pemilik}
                            </div>
                            <div className="text-xs md:text-sm text-zinc-400 max-w-md mx-auto">
                                {confirmedWinner.alamat}
                            </div>
                        </div>

                        <div className="flex items-center justify-center gap-1.5 text-xs text-emerald-400 font-medium">
                            <CheckCircle2 className="size-4" />
                            <span>DIVERIFIKASI RESMI OLEH NOTARIS, POLISI & DINAS SOSIAL</span>
                        </div>

                        <Button
                            variant="default"
                            onClick={() => setShowCelebration(false)}
                            className="mt-2"
                        >
                            Tutup Tampilan Selebrasi
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
}
