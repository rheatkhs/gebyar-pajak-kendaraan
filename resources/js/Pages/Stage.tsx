import React, { useState, useEffect, useRef } from 'react';
import { Head } from '@inertiajs/react';
import confetti from 'canvas-confetti';
import { 
    Trophy, 
    ArrowsOut, 
    ArrowsIn, 
    SpeakerHigh, 
    SpeakerSimpleSlash, 
    Medal, 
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
        <div className="min-h-screen w-full bg-slate-100 text-slate-900 flex flex-col justify-between p-4 md:p-8 select-none font-sans overflow-hidden relative bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white via-slate-50 to-slate-100">
            <Head title="Layar Panggung - Gebyar Pajak Kendaraan Bermotor Kota Pekalongan" />

            {/* Ambient Background Glows */}
            <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[350px] bg-gradient-to-b from-primary/15 via-amber-400/5 to-transparent rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-gradient-to-t from-slate-200/60 to-transparent rounded-full blur-3xl pointer-events-none" />

            {/* Discreet Floating Stage HUD (Top Right Controls) */}
            <aside aria-label="Kontrol Layar Panggung" className="fixed top-4 right-4 z-50 flex items-center gap-2 bg-white/90 backdrop-blur-md border border-slate-200/90 p-1.5 rounded-2xl shadow-sm transition-opacity opacity-40 hover:opacity-100">
                <Badge variant="destructive" className="gap-1.5 uppercase tracking-wider text-[10px] px-2.5 py-0.5 font-bold shadow-2xs">
                    <span className="size-2 rounded-full bg-white animate-pulse" />
                    <span>LIVE</span>
                </Badge>

                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                        const muted = sound.toggleMute();
                        setIsMuted(muted);
                    }}
                    className="size-8 p-0 rounded-xl hover:bg-slate-100 text-slate-700"
                    title={isMuted ? 'Nyalakan Audio' : 'Bisukan Audio'}
                >
                    {isMuted ? (
                        <SpeakerSimpleSlash size={16} className="text-destructive" />
                    ) : (
                        <SpeakerHigh size={16} className="text-emerald-600" />
                    )}
                </Button>

                <Button
                    variant="ghost"
                    size="sm"
                    onClick={toggleFullscreen}
                    className="size-8 p-0 rounded-xl hover:bg-slate-100 text-slate-700"
                    title="Mode Layar Penuh"
                >
                    {isFullscreen ? <ArrowsIn size={16} /> : <ArrowsOut size={16} />}
                </Button>
            </aside>

            {/* Grand Stage Branding Header */}
            <header className="relative z-10 w-full text-center space-y-2 pt-2">
                <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-white/90 border border-slate-200 shadow-2xs text-xs font-bold uppercase tracking-wider text-slate-700">
                    <Trophy size={16} weight="fill" className="text-primary" />
                    <span>PEMERINTAH KOTA PEKALONGAN · BPKAD KOTA PEKALONGAN & UPPD/SAMSAT KOTA PEKALONGAN</span>
                </div>

                <div>
                    <h1 className="text-3xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight text-slate-900 drop-shadow-xs">
                        GEBYAR PAJAK KENDARAAN BERMOTOR
                    </h1>
                    <p className="text-xs md:text-sm font-extrabold uppercase tracking-widest text-primary mt-0.5">
                        PENGUNDIAN HADIAH WAJIB PAJAK TAAT TAHUN 2026
                    </p>
                </div>
            </header>

            {/* Central Stage Showcase Display */}
            <main className="relative z-10 flex-1 flex flex-col items-center justify-center my-3 max-w-4xl mx-auto w-full">
                
                {/* Active Prize Category & Name */}
                <div className="mb-4 text-center space-y-1.5">
                    <Badge 
                        variant="outline" 
                        className={`text-xs md:text-sm uppercase tracking-widest px-5 py-1 font-black rounded-full shadow-xs ${
                            activePrize?.category === 'utama'
                                ? 'bg-red-600 text-white border-red-700 shadow-red-500/20'
                                : 'bg-amber-500 text-white border-amber-600 shadow-amber-500/20'
                        }`}
                    >
                        <Sparkle size={14} weight="fill" className="mr-1.5 inline-block" />
                        {activePrize?.category === 'utama' ? '★ PENGUNDIAN HADIAH UTAMA ★' : '★ PENGUNDIAN HADIAH HIBURAN ★'}
                    </Badge>

                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-slate-950 uppercase tracking-tight drop-shadow-xs">
                        {activePrize ? activePrize.name : 'SIAP PENGUNDIAN'}
                    </h2>
                </div>

                {/* Main Plate Showcase Container Card */}
                <div className="w-full rounded-[2.5rem] border-2 border-slate-200/90 bg-white/95 p-6 md:p-12 text-center shadow-2xl shadow-slate-200/80 space-y-6 backdrop-blur-md relative overflow-hidden">
                    
                    <div className="flex items-center justify-between px-3 text-xs font-bold tracking-wider uppercase text-slate-500">
                        <span>TANDA NOMOR KENDARAAN BERMOTOR (TNKB)</span>
                        <span className="text-slate-400 font-mono text-[11px]">KOTA PEKALONGAN</span>
                    </div>

                    {/* Authentic Indonesian License Plate (TNKB) */}
                    <div className={`py-6 md:py-8 px-6 md:px-12 rounded-2xl md:rounded-3xl border-4 transition-all duration-200 flex items-center justify-center relative shadow-2xl ${
                        isRolling 
                            ? 'bg-slate-950 border-primary shadow-primary/20 ring-8 ring-primary/20 text-amber-300 scale-[1.01]' 
                            : lockedCandidate
                            ? 'bg-slate-950 border-emerald-500 shadow-emerald-500/20 ring-8 ring-emerald-500/20 text-emerald-400 scale-[1.01]'
                            : 'bg-slate-950 border-slate-800 shadow-xl text-white'
                    }`}>
                        <span className="font-mono text-5xl md:text-7xl lg:text-8xl font-black tracking-widest drop-shadow-md">
                            {displayedTnkb}
                        </span>
                    </div>

                    {/* Winner Details in Clean Bold Stage Typography */}
                    <div className="border-t border-slate-100 pt-5 space-y-3">
                        <div>
                            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                                NAMA WAJIB PAJAK
                            </div>
                            <div className="text-2xl md:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight mt-1">
                                {displayedNama}
                            </div>
                        </div>

                        <div>
                            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                ALAMAT TERCATAT
                            </div>
                            <div className="text-sm md:text-lg text-slate-600 font-semibold max-w-xl mx-auto mt-0.5 uppercase">
                                {displayedAlamat}
                            </div>
                        </div>
                    </div>

                    {/* Verification Status Pill */}
                    {isRolling ? (
                        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary/10 text-primary border border-primary/30 text-xs md:text-sm font-black animate-pulse shadow-xs">
                            <span className="size-2.5 rounded-full bg-primary animate-ping" />
                            <span>SEDANG MENGACAK PEMENANG (CSPRNG)...</span>
                        </div>
                    ) : lockedCandidate && !confirmedWinner ? (
                        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-amber-50 text-amber-700 border-2 border-amber-300 text-xs md:text-sm font-black shadow-xs">
                            <ShieldCheck size={18} weight="fill" className="text-amber-600" />
                            <span>SEDANG DIVERIFIKASI OLEH NOTARIS, POLISI & DINAS SOSIAL</span>
                        </div>
                    ) : confirmedWinner ? (
                        <div className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-emerald-50 text-emerald-700 border-2 border-emerald-400 text-sm md:text-base font-black shadow-md animate-bounce">
                            <CheckCircle size={20} weight="fill" className="text-emerald-600" />
                            <span>PEMENANG RESMI & SAH</span>
                        </div>
                    ) : null}
                </div>

            </main>

            {/* Bottom Confirmed Winners Ticker */}
            <footer className="relative z-10 w-full max-w-4xl mx-auto px-6 py-3 rounded-2xl border border-slate-200/90 bg-white/95 backdrop-blur-md flex items-center justify-between gap-4 shadow-sm">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase whitespace-nowrap">
                    <Medal size={18} weight="fill" className="text-primary" />
                    <span>Pemenang Sah ({winners.length}):</span>
                </div>

                <div className="flex-1 overflow-x-auto flex items-center gap-2.5 no-scrollbar py-0.5">
                    {winners.length === 0 ? (
                        <span className="text-xs text-slate-400 font-medium">
                            Belum ada pemenang yang disahkan. Menunggu putaran undian oleh operator...
                        </span>
                    ) : (
                        winners.slice(0, 8).map((win) => (
                            <div
                                key={win.id}
                                className="flex items-center gap-2 px-3 py-1 rounded-lg bg-slate-50 border border-slate-200 text-xs whitespace-nowrap shadow-2xs"
                            >
                                <span className="font-mono font-bold text-primary">{win.tnkb}</span>
                                <span className="text-slate-800 font-medium max-w-[130px] truncate">{win.nama_pemilik}</span>
                                <Badge variant="secondary" className="text-[10px] px-1.5 py-0 font-bold bg-slate-200/70 text-slate-700">
                                    {win.prize_name}
                                </Badge>
                            </div>
                        ))
                    )}
                </div>
            </footer>

            {/* Fullscreen Celebration Modal */}
            {showCelebration && confirmedWinner && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4 animate-fadeIn">
                    <div className="max-w-xl w-full bg-white border border-slate-200 rounded-3xl p-8 md:p-10 text-center shadow-2xl space-y-5 text-slate-900">
                        <div className="size-16 rounded-2xl bg-primary/10 text-primary mx-auto flex items-center justify-center shadow-xs">
                            <Trophy size={36} weight="fill" />
                        </div>

                        <div className="space-y-1">
                            <Badge variant="outline" className="text-xs uppercase font-bold border-amber-200 bg-amber-50 text-amber-700 px-3 py-0.5">
                                SELAMAT KEPADA PEMENANG
                            </Badge>
                            <h2 className="text-2xl md:text-4xl font-black text-slate-900 uppercase tracking-tight">
                                {confirmedWinner.prize_name}
                            </h2>
                        </div>

                        <div className="bg-slate-900 border-2 border-slate-800 rounded-2xl p-6 space-y-2 text-white shadow-xl">
                            <div className="text-4xl md:text-6xl font-mono font-black tracking-widest text-amber-300">
                                {confirmedWinner.tnkb}
                            </div>
                            <div className="text-xl md:text-2xl font-bold text-white">
                                {confirmedWinner.nama_pemilik}
                            </div>
                            <div className="text-xs md:text-sm text-slate-300 max-w-md mx-auto">
                                {confirmedWinner.alamat}
                            </div>
                        </div>

                        <div className="flex items-center justify-center gap-1.5 text-xs text-emerald-600 font-bold bg-emerald-50 border border-emerald-200 py-2 rounded-xl">
                            <CheckCircle size={16} weight="fill" />
                            <span>DIVERIFIKASI RESMI OLEH NOTARIS, KEPOLISIAN & DINAS SOSIAL</span>
                        </div>

                        <Button
                            variant="default"
                            size="lg"
                            onClick={() => setShowCelebration(false)}
                            className="w-full font-bold shadow-xs mt-2"
                        >
                            Tutup Tampilan Selebrasi
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
}
