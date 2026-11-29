import React, { useState, useEffect, useRef } from 'react';
import { Head, router } from '@inertiajs/react';
import confetti from 'canvas-confetti';
import axios from 'axios';
import { 
    Trophy, 
    CheckCircle,
    XCircle,
    CircleNotch,
    Play,
    Stop
} from '@phosphor-icons/react';
import type { 
    StagePageProps, 
    Prize, 
    Participant, 
    Winner, 
    BroadcastMessage,
    WinnerType,
    DrawState 
} from '@/types';
import { sync } from '@/utils/sync';
import { sound } from '@/utils/audio';

export interface NextDrawInfo {
    unit_number: number;
    total_units: number;
    winner_type: WinnerType;
    winner_type_label: string;
    is_complete: boolean;
}

export function getNextDrawState(prize: Prize | null, allWinners: Winner[]): NextDrawInfo | null {
    if (!prize) return null;
    const totalUnits = prize.total_quantity;
    const requiredTypes: WinnerType[] =
        prize.category === 'utama'
            ? ['utama', 'cadangan_1', 'cadangan_2']
            : ['utama', 'cadangan_1'];

    const prizeWinners = allWinners.filter((w) => w.prize_id === prize.id && w.is_confirmed !== false);

    for (let u = 1; u <= totalUnits; u++) {
        const drawnTypes = prizeWinners
            .filter((w) => (w.unit_number || 1) === u)
            .map((w) => w.winner_type || 'utama');

        for (const reqType of requiredTypes) {
            if (!drawnTypes.includes(reqType)) {
                const labelMap: Record<WinnerType, string> = {
                    utama: 'PEMENANG UTAMA',
                    cadangan_1: 'CADANGAN 1',
                    cadangan_2: 'CADANGAN 2',
                };
                return {
                    unit_number: u,
                    total_units: totalUnits,
                    winner_type: reqType,
                    winner_type_label: labelMap[reqType],
                    is_complete: false,
                };
            }
        }
    }

    return {
        unit_number: totalUnits,
        total_units: totalUnits,
        winner_type: 'utama',
        winner_type_label: 'SEMUA KUOTA TELAH DIUNDI',
        is_complete: true,
    };
}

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
    const [activePrize, setActivePrize] = useState<Prize | null>(() => {
        if (typeof window !== 'undefined') {
            const savedId = window.sessionStorage.getItem('stage_active_prize_id');
            if (savedId) {
                const matched = initialPrizes.find((p: Prize) => p.id === Number(savedId));
                if (matched) {
                    return matched;
                }
            }
        }
        return initialPrizes.find((p: Prize) => p.remaining_quantity > 0 && p.is_active) || initialPrizes[0] || null;
    });

    useEffect(() => {
        setPrizes(initialPrizes);
        setActivePrize((prev) => {
            const targetId =
                typeof window !== 'undefined' && window.sessionStorage.getItem('stage_active_prize_id')
                    ? Number(window.sessionStorage.getItem('stage_active_prize_id'))
                    : prev?.id;
            if (targetId) {
                const freshMatch = initialPrizes.find((p) => p.id === targetId);
                if (freshMatch) {
                    return freshMatch;
                }
            }
            return initialPrizes.find((p) => p.remaining_quantity > 0 && p.is_active) || initialPrizes[0] || null;
        });
    }, [initialPrizes]);

    // Roll state
    const [isRolling, setIsRolling] = useState<boolean>(false);
    const [displayedTnkb, setDisplayedTnkb] = useState<string>('G ---- --');
    const [displayedNama, setDisplayedNama] = useState<string>('SIAP PENGUNDIAN');
    const [displayedAlamat, setDisplayedAlamat] = useState<string>('KOTA PEKALONGAN');

    // Locked candidate & confirmed winner
    const [lockedCandidate, setLockedCandidate] = useState<Participant | null>(null);
    const [confirmedWinner, setConfirmedWinner] = useState<Winner | null>(null);
    const [showCelebration, setShowCelebration] = useState<boolean>(false);
    const [stageLoading, setStageLoading] = useState<boolean>(false);
    const [confirmingStage, setConfirmingStage] = useState<boolean>(false);
    const [isPrizeMenuOpen, setIsPrizeMenuOpen] = useState<boolean>(false);
    const prizeDropdownRef = useRef<HTMLDivElement | null>(null);

    // Slot machine internal animation ref
    const rollIntervalRef = useRef<number | null>(null);
    const targetCandidateRef = useRef<Participant | null>(null);
    const auditSignatureRef = useRef<string>('');
    const samplePoolRef = useRef<Participant[]>([]);

    const handleSelectPrizeItem = (selected: Prize) => {
        if (isRolling || lockedCandidate || confirmingStage) return;

        setActivePrize(selected);
        setIsPrizeMenuOpen(false);
        if (typeof window !== 'undefined') {
            window.sessionStorage.setItem('stage_active_prize_id', String(selected.id));
        }
        setLockedCandidate(null);
        setConfirmedWinner(null);
        setShowCelebration(false);
        auditSignatureRef.current = '';
        setDisplayedTnkb('G ---- --');
        setDisplayedNama('SIAP PENGUNDIAN');
        setDisplayedAlamat('KOTA PEKALONGAN');

        sync.send({
            type: 'SELECT_PRIZE',
            payload: { prize: selected },
        });
    };

    useEffect(() => {
        if (!isPrizeMenuOpen) return;

        const handleClickOutside = (event: MouseEvent) => {
            if (prizeDropdownRef.current && !prizeDropdownRef.current.contains(event.target as Node)) {
                setIsPrizeMenuOpen(false);
            }
        };
        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setIsPrizeMenuOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        window.addEventListener('keydown', handleEscape);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            window.removeEventListener('keydown', handleEscape);
        };
    }, [isPrizeMenuOpen]);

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
                    audit_signature: string;
                };
            }>('/stage/draw', {
                prize_id: activePrize.id,
            });

            if (resp.data.success) {
                const drawResult = resp.data.data;
                const candidate = drawResult.candidate;
                const samplePool = drawResult.sample_pool;
                const auditSignature = drawResult.audit_signature || '';

                targetCandidateRef.current = candidate;
                auditSignatureRef.current = auditSignature;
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
                        auditSignature,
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
                prize: activePrize || undefined,
                auditSignature: auditSignatureRef.current || undefined,
            },
        });
    };

    const handleStageConfirmWinner = async () => {
        if (!lockedCandidate || !activePrize || confirmingStage) return;

        setConfirmingStage(true);
        try {
            const defaultWitnesses = [
                { agency: 'Dinas Sosial', name: 'Dinas Sosial Kota Pekalongan' },
                { agency: 'Notaris', name: 'Notaris PPAT' },
                { agency: 'Kepolisian', name: 'Polres Pekalongan Kota' },
                { agency: 'Panitia', name: 'Panitia Samsat / BPKAD' },
            ];
            const formattedNotes =
                'Disahkan Dewan Saksi: Dinas Sosial (Dinas Sosial Kota Pekalongan), Notaris (Notaris PPAT), Kepolisian (Polres Pekalongan Kota), Panitia (Panitia Samsat / BPKAD).';

            const resp = await axios.post<{ success: boolean; winner: Winner; message: string }>('/stage/confirm', {
                prize_id: activePrize.id,
                participant_id: lockedCandidate.id,
                audit_signature: auditSignatureRef.current,
                notes: formattedNotes,
                witnesses: defaultWitnesses,
            });

            if (resp.data.success && resp.data.winner) {
                const newWinner = resp.data.winner;

                setPrizes((prev) =>
                    prev.map((p) =>
                        p.id === newWinner.prize_id
                            ? (newWinner.prize || p)
                            : p
                    )
                );
                setActivePrize((prev) =>
                    prev && prev.id === newWinner.prize_id
                        ? (newWinner.prize || prev)
                        : prev
                );
                setWinners((prev) => [newWinner, ...prev]);

                // Broadcast confirmed winner to /stage/winners and /admin/operator in real-time
                sync.send({
                    type: 'CONFIRM_WINNER',
                    payload: { winner: newWinner },
                });

                // Redirect to the public audience winners table
                router.visit('/stage/winners');
            }
        } catch (err: unknown) {
            console.error('Stage confirm failed:', err);
        } finally {
            setConfirmingStage(false);
        }
    };

    const handleStageRejectCandidate = () => {
        if (confirmingStage) return;

        setLockedCandidate(null);
        setConfirmedWinner(null);
        setShowCelebration(false);
        auditSignatureRef.current = '';
        setDisplayedTnkb('G ---- --');
        setDisplayedNama('SIAP PENGUNDIAN');
        setDisplayedAlamat('KOTA PEKALONGAN');

        sync.send({ type: 'RESET_DISPLAY' });
    };

    const handleDismissCelebration = () => {
        setShowCelebration(false);
        setLockedCandidate(null);
        setConfirmedWinner(null);
        auditSignatureRef.current = '';
        setDisplayedTnkb('G ---- --');
        setDisplayedNama('SIAP PENGUNDIAN');
        setDisplayedAlamat('KOTA PEKALONGAN');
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

    const triggerStopRevealConfetti = () => {
        fireCelebrationConfetti();
        // Side cannon bursts for immediate festive stage effect on stop
        confetti({
            particleCount: 80,
            angle: 60,
            spread: 65,
            origin: { x: 0.05, y: 0.65 },
            colors: ['#f59e0b', '#fbbf24', '#10b981', '#ef4444', '#3b82f6'],
            zIndex: 9999,
        });
        confetti({
            particleCount: 80,
            angle: 120,
            spread: 65,
            origin: { x: 0.95, y: 0.65 },
            colors: ['#f59e0b', '#fbbf24', '#10b981', '#ef4444', '#3b82f6'],
            zIndex: 9999,
        });
        setTimeout(() => {
            fireCelebrationConfetti();
        }, 650);
    };

    const startSlotRoll = (target: Participant, pool: Participant[]) => {
        targetCandidateRef.current = target;
        samplePoolRef.current = Array.isArray(pool) ? pool : [];
        setIsRolling(true);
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

        setIsRolling(false);
        setDisplayedTnkb(formatTnkb(finalCandidate.tnkb));
        setDisplayedNama(finalCandidate.nama_pemilik);
        setDisplayedAlamat(finalCandidate.alamat);
        setLockedCandidate(finalCandidate);

        try {
            sound.stopDrumroll();
            sound.playLockChime();
        } catch {
            // Audio Autoplay policy fallback
        }

        triggerStopRevealConfetti();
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
                if (msg.payload.auditSignature) {
                    auditSignatureRef.current = msg.payload.auditSignature;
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
                if (msg.payload.auditSignature) {
                    auditSignatureRef.current = msg.payload.auditSignature;
                }
                if (msg.payload.candidate) {
                    stopSlotRoll(msg.payload.candidate);
                }
            } else if (msg.type === 'CONFIRM_WINNER') {
                const win = msg.payload.winner;
                setWinners(prev => [win, ...prev]);
                setPrizes(prev =>
                    prev.map(p =>
                        p.id === win.prize_id
                            ? { ...p, remaining_quantity: Math.max(0, p.remaining_quantity - 1) }
                            : p
                    )
                );
                setActivePrize(prev =>
                    prev && prev.id === win.prize_id
                        ? { ...prev, remaining_quantity: Math.max(0, prev.remaining_quantity - 1) }
                        : prev
                );
                setLockedCandidate(null);
                setConfirmedWinner(null);
                setShowCelebration(false);
                auditSignatureRef.current = '';
                setDisplayedTnkb('G ---- --');
                setDisplayedNama('SIAP PENGUNDIAN');
                setDisplayedAlamat('KOTA PEKALONGAN');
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
                auditSignatureRef.current = '';
                setDisplayedTnkb('G ---- --');
                setDisplayedNama('SIAP PENGUNDIAN');
                setDisplayedAlamat('KOTA PEKALONGAN');
                sound.stopDrumroll();
            }
        });

        sync.send({ type: 'STAGE_PONG', payload: { isConnected: true } });

        return () => {
            sync.disconnectSSE();
            unsubscribe();
            clearInterval(rollIntervalRef.current ?? undefined);
        };
    }, []);
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === ' ' || e.key === 'Enter') {
                e.preventDefault();
                if (showCelebration) {
                    handleDismissCelebration();
                } else if (!isRolling && activePrize && !lockedCandidate) {
                    handleStageStartRoll();
                } else if (isRolling) {
                    handleStageStopRoll();
                }
            } else if (!isRolling && (e.key === 'r' || e.key === 'R')) {
                e.preventDefault();
                router.visit('/stage/resto-hotel-kkpd');
            } else if (!showCelebration && !isRolling && lockedCandidate && !confirmedWinner && !confirmingStage) {
                if (e.key === 's' || e.key === 'S') {
                    e.preventDefault();
                    handleStageConfirmWinner();
                } else if (e.key === 't' || e.key === 'T') {
                    e.preventDefault();
                    handleStageRejectCandidate();
                }
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [showCelebration, isRolling, activePrize, lockedCandidate, confirmedWinner, confirmingStage]);

    const nextDraw = getNextDrawState(activePrize, winners);

    return (
        <div
            className={`h-dvh max-h-dvh w-full text-slate-950 flex flex-col justify-between px-6 py-6 sm:px-10 sm:py-8 md:px-14 md:py-10 select-none font-sans overflow-hidden relative selection:bg-amber-400 selection:text-slate-950 transition-colors duration-300 ${
                lockedCandidate
                    ? 'bg-amber-50/40 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-100/75 via-slate-50 to-slate-100'
                    : 'bg-slate-50'
            }`}
        >
            <Head title="Layar Undian - Gebyar Pajak Kendaraan Bermotor Kota Pekalongan" />

            {/* Subtle Architectural Background Grid & Surface Depth */}
            <div
                className="absolute inset-0 pointer-events-none opacity-45"
                style={{
                    backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
                    backgroundSize: '24px 24px',
                }}
            />
            <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-white via-white/80 to-transparent pointer-events-none" />
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-100/90 to-transparent pointer-events-none" />

            {/* Festive Ambient Spotlight When Stopped on Winner Candidate */}
            {lockedCandidate && (
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[450px] bg-amber-400/20 rounded-full blur-3xl pointer-events-none animate-pulse" />
            )}

            {/* Central Stage Showcase Display */}
            <main className="relative z-10 flex-1 flex flex-col items-center justify-between max-w-5xl mx-auto w-full my-auto py-2 sm:py-4 max-h-[820px]">
                
                {/* 1. Primary Focal Point: Event Header & Interactive Boxed Prize Title Selector */}
                <header className="text-center space-y-3 shrink-0 flex flex-col items-center">
                    <p className="text-xs sm:text-base md:text-lg font-extrabold tracking-wider uppercase text-slate-700">
                        Gebyar Pajak Kendaraan Bermotor Kota Pekalongan Tahun 2026
                    </p>

                    <div ref={prizeDropdownRef} className="relative inline-flex flex-col items-center">
                        <button
                            type="button"
                            onClick={() => {
                                if (!isRolling && !lockedCandidate && !confirmingStage) {
                                    setIsPrizeMenuOpen((prev) => !prev);
                                }
                            }}
                            disabled={isRolling || Boolean(lockedCandidate) || confirmingStage}
                            aria-haspopup="listbox"
                            aria-expanded={isPrizeMenuOpen}
                            className={`group inline-flex flex-col items-center justify-center rounded-2xl bg-white border-2 px-7 py-3.5 sm:px-10 sm:py-4 transition-all duration-150 ${
                                isPrizeMenuOpen
                                    ? 'border-slate-950 ring-4 ring-slate-950/10 shadow-[0_16px_36px_-8px_rgba(15,23,42,0.14)]'
                                    : 'border-slate-200/90 hover:border-slate-400 shadow-[0_10px_28px_-8px_rgba(15,23,42,0.08)]'
                            } ${
                                isRolling || lockedCandidate || confirmingStage
                                    ? 'cursor-default'
                                    : 'cursor-pointer active:scale-[0.99]'
                            }`}
                        >
                            <div className="inline-flex items-center justify-center">
                                <h1 className="text-2xl sm:text-4xl md:text-5xl font-black text-slate-950 uppercase tracking-tight leading-none">
                                    {activePrize ? activePrize.name : 'SIAP PENGUNDIAN'}
                                </h1>
                            </div>

                            {activePrize && nextDraw && (
                                <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm font-extrabold uppercase tracking-wider tabular-nums">
                                    {nextDraw.is_complete ? (
                                        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-slate-200 text-slate-700">
                                            <CheckCircle size={14} weight="fill" className="text-slate-600" />
                                            <span>Semua Kuota Telah Selesai Diundi</span>
                                        </span>
                                    ) : (
                                        <>
                                            <span
                                                className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-white shadow-2xs ${
                                                    nextDraw.winner_type === 'utama'
                                                        ? 'bg-emerald-600'
                                                        : nextDraw.winner_type === 'cadangan_1'
                                                        ? 'bg-sky-600'
                                                        : 'bg-purple-600'
                                                }`}
                                            >
                                                <span>{nextDraw.winner_type_label}</span>
                                                {nextDraw.total_units > 1 && (
                                                    <span className="opacity-90">• Unit {nextDraw.unit_number} dari {nextDraw.total_units}</span>
                                                )}
                                            </span>

                                            <span
                                                className={`inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full border ${
                                                    activePrize.remaining_quantity > 0
                                                        ? 'bg-amber-50 border-amber-300/80 text-amber-950'
                                                        : 'bg-rose-50 border-rose-200 text-rose-700'
                                                }`}
                                            >
                                                <Trophy
                                                    size={14}
                                                    weight="fill"
                                                    className={activePrize.remaining_quantity > 0 ? 'text-amber-500' : 'text-rose-500'}
                                                />
                                                <span>
                                                    Sisa: {activePrize.remaining_quantity} / {activePrize.total_quantity} Unit
                                                </span>
                                            </span>
                                        </>
                                    )}
                                </div>
                            )}
                        </button>

                        {/* Custom High-Contrast Dropdown Menu for Prize Selection */}
                        {isPrizeMenuOpen && prizes.length > 0 && (
                            <div
                                role="listbox"
                                aria-label="Pilih Hadiah Undian"
                                className="absolute top-full left-1/2 -translate-x-1/2 mt-2.5 z-50 w-[90vw] max-w-md sm:max-w-lg rounded-2xl bg-white border-2 border-slate-200 shadow-[0_24px_48px_-12px_rgba(15,23,42,0.22)] p-2 space-y-1 animate-fadeIn text-left"
                            >
                                {prizes.map((prize) => {
                                    const isSelected = activePrize?.id === prize.id;
                                    const pState = getNextDrawState(prize, winners);
                                    const isDone = pState?.is_complete ?? false;

                                    return (
                                        <button
                                            key={prize.id}
                                            type="button"
                                            role="option"
                                            aria-selected={isSelected}
                                            onClick={() => handleSelectPrizeItem(prize)}
                                            className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl transition-colors cursor-pointer ${
                                                isSelected
                                                    ? 'bg-slate-950 text-white'
                                                    : 'hover:bg-slate-100 text-slate-900'
                                            }`}
                                        >
                                            <div className="flex flex-col text-left">
                                                <span className="font-black text-sm sm:text-base uppercase tracking-tight truncate">
                                                    {prize.name}
                                                </span>
                                                <span className="text-[11px] font-semibold opacity-75">
                                                    {isDone
                                                        ? 'Selesai diundi'
                                                        : `Target: ${pState?.winner_type_label} ${pState && pState.total_units > 1 ? `(Unit ${pState.unit_number})` : ''}`}
                                                </span>
                                            </div>
                                            <span
                                                className={`shrink-0 inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-extrabold uppercase tracking-wider tabular-nums ${
                                                    isSelected
                                                        ? !isDone
                                                            ? 'bg-amber-400 text-slate-950'
                                                            : 'bg-slate-700 text-white'
                                                        : !isDone
                                                        ? 'bg-amber-50 border border-amber-300 text-amber-950'
                                                        : 'bg-slate-100 border border-slate-200 text-slate-500'
                                                }`}
                                            >
                                                Sisa {prize.remaining_quantity} / {prize.total_quantity}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </header>

                {/* 2. Centerpiece Artifact: Authentic Indonesian License Plate (TNKB Plaque) */}
                <section className="w-full max-w-3xl flex flex-col items-center justify-center shrink-0 my-auto py-2">
                    <div
                        className={`w-full rounded-2xl sm:rounded-3xl p-2 sm:p-2.5 transition-all duration-200 bg-[#0B0F17] ${
                            isRolling
                                ? 'ring-4 ring-amber-400/50 scale-[1.01] shadow-[0_24px_48px_-12px_rgba(15,23,42,0.32)]'
                                : lockedCandidate
                                ? 'ring-8 ring-amber-400/35 scale-[1.02] shadow-[0_28px_60px_-12px_rgba(245,158,11,0.45),0_4px_16px_-2px_rgba(15,23,42,0.25)]'
                                : 'ring-1 ring-slate-900/10 shadow-[0_24px_48px_-12px_rgba(15,23,42,0.32),0_4px_12px_-2px_rgba(15,23,42,0.18)]'
                        }`}
                    >
                        {/* Inner Embossed Aluminum Rim */}
                        <div
                            className={`w-full rounded-xl sm:rounded-2xl border-2 px-4 sm:px-8 md:px-12 py-5 sm:py-7 md:py-9 relative flex flex-col items-center justify-center transition-colors duration-200 ${
                                isRolling
                                    ? 'border-amber-400 bg-[#0F1420] text-amber-300'
                                    : lockedCandidate
                                    ? 'border-amber-400 bg-[#0F1420] text-amber-300'
                                    : 'border-white/85 bg-[#0B0F17] text-white'
                            }`}
                        >
                            {/* Authentic Plate Mounting Bolts */}
                            <span className="absolute top-3 left-4 h-2 w-2 rounded-full bg-slate-700 border border-slate-500/60" aria-hidden="true" />
                            <span className="absolute top-3 right-4 h-2 w-2 rounded-full bg-slate-700 border border-slate-500/60" aria-hidden="true" />
                            <span className="absolute bottom-3 left-4 h-2 w-2 rounded-full bg-slate-700 border border-slate-500/60" aria-hidden="true" />
                            <span className="absolute bottom-3 right-4 h-2 w-2 rounded-full bg-slate-700 border border-slate-500/60" aria-hidden="true" />

                            {/* 3-Slot Plate Layout (Fixed Columns: Prefix, Number, Suffix) */}
                            <div className="flex items-center justify-center gap-3 sm:gap-6 md:gap-10 font-mono text-4xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-black tabular-nums whitespace-nowrap select-none leading-none py-1">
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
                </section>

                {/* 3. Candidate Readout & Stage Action Buttons */}
                <footer className="w-full max-w-3xl flex flex-col items-center justify-center text-center gap-4 shrink-0 min-h-[88px]">
                    {/* Locked Candidate Details (Festive Winner Showcase Card) */}
                    {lockedCandidate && (
                        <div className="w-full max-w-2xl rounded-2xl bg-white border-2 border-amber-400 shadow-[0_20px_50px_-12px_rgba(245,158,11,0.3)] ring-4 ring-amber-400/15 px-6 py-4 sm:py-5 text-center space-y-1.5 animate-fadeIn">
                            {nextDraw && !nextDraw.is_complete && (
                                <div className="flex justify-center mb-0.5">
                                    <span
                                        className={`inline-flex items-center gap-1.5 px-3.5 py-0.5 rounded-full text-xs font-black uppercase tracking-wider text-white shadow-2xs ${
                                            nextDraw.winner_type === 'utama'
                                                ? 'bg-emerald-600'
                                                : nextDraw.winner_type === 'cadangan_1'
                                                ? 'bg-sky-600'
                                                : 'bg-purple-600'
                                        }`}
                                    >
                                        <span>{nextDraw.winner_type_label}</span>
                                        {nextDraw.total_units > 1 && (
                                            <span>• UNIT {nextDraw.unit_number} DARI {nextDraw.total_units}</span>
                                        )}
                                    </span>
                                </div>
                            )}
                            <div className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-950 tracking-tight leading-snug line-clamp-1">
                                {lockedCandidate.nama_pemilik}
                            </div>
                            <div className="text-xs sm:text-sm md:text-base font-bold text-slate-600 uppercase tracking-wide line-clamp-1">
                                {lockedCandidate.alamat}
                            </div>
                        </div>
                    )}

                    {/* Stage Controls: Putar / Berhenti / Sah & Tidak Sah */}
                    {!showCelebration && activePrize && (
                        <div className="flex items-center justify-center">
                            {!isRolling && !lockedCandidate ? (
                                <button
                                    onClick={handleStageStartRoll}
                                    disabled={stageLoading || (nextDraw?.is_complete ?? false)}
                                    type="button"
                                    aria-label="Putar Undian"
                                    className="inline-flex items-center justify-center gap-3 rounded-full bg-slate-950 hover:bg-slate-800 active:scale-[0.98] text-white font-black text-lg sm:text-xl tracking-wider uppercase px-10 py-4 sm:px-14 sm:py-5 shadow-[0_14px_28px_-6px_rgba(15,23,42,0.35)] border border-slate-800 transition-all duration-150 cursor-pointer disabled:opacity-40 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-950"
                                >
                                    {stageLoading ? (
                                        <CircleNotch size={24} weight="bold" className="animate-spin text-amber-400 shrink-0" />
                                    ) : (
                                        <Play size={24} weight="fill" className="text-amber-400 shrink-0" />
                                    )}
                                    <span>
                                        {stageLoading
                                            ? 'MEMPROSES...'
                                            : nextDraw?.is_complete
                                            ? 'KUOTA SELESAI'
                                            : `PUTAR: ${nextDraw?.winner_type_label || 'UNDIAN'}${
                                                  nextDraw && nextDraw.total_units > 1
                                                      ? ` (UNIT ${nextDraw.unit_number})`
                                                      : ''
                                              }`}
                                    </span>
                                </button>
                            ) : isRolling ? (
                                <button
                                    onClick={handleStageStopRoll}
                                    type="button"
                                    aria-label="Hentikan Undian"
                                    className="inline-flex items-center justify-center gap-3 rounded-full bg-rose-600 hover:bg-rose-500 active:scale-[0.98] text-white font-black text-lg sm:text-xl tracking-wider uppercase px-10 py-4 sm:px-14 sm:py-5 shadow-[0_14px_28px_-6px_rgba(225,29,72,0.45)] border border-rose-500 transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-600"
                                >
                                    <Stop size={24} weight="fill" className="text-white shrink-0" />
                                    <span>BERHENTI</span>
                                </button>
                            ) : lockedCandidate && !confirmedWinner ? (
                                <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 animate-fadeIn">
                                    <button
                                        onClick={handleStageRejectCandidate}
                                        disabled={confirmingStage}
                                        type="button"
                                        aria-label="Tidak Sah"
                                        className="inline-flex items-center justify-center gap-2.5 rounded-full bg-white hover:bg-rose-50 active:scale-[0.98] text-rose-600 border-2 border-rose-200 hover:border-rose-300 font-black text-base sm:text-lg tracking-wider uppercase px-8 py-3.5 sm:px-10 sm:py-4 shadow-sm transition-all duration-150 cursor-pointer disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-600"
                                    >
                                        <XCircle size={22} weight="fill" className="text-rose-600 shrink-0" />
                                        <span>TIDAK SAH</span>
                                    </button>
                                    <button
                                        onClick={handleStageConfirmWinner}
                                        disabled={confirmingStage}
                                        type="button"
                                        aria-label="Sah"
                                        className="inline-flex items-center justify-center gap-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 active:scale-[0.98] text-white border-2 border-emerald-600 font-black text-base sm:text-lg tracking-wider uppercase px-8 py-3.5 sm:px-10 sm:py-4 shadow-[0_12px_24px_-6px_rgba(5,150,105,0.4)] transition-all duration-150 cursor-pointer disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-600"
                                    >
                                        {confirmingStage ? (
                                            <CircleNotch size={22} weight="bold" className="animate-spin text-white shrink-0" />
                                        ) : (
                                            <CheckCircle size={22} weight="fill" className="text-white shrink-0" />
                                        )}
                                        <span>
                                            {confirmingStage
                                                ? 'MENGESAHKAN...'
                                                : `SAHKAN ${nextDraw?.winner_type_label || 'PEMENANG'}`}
                                        </span>
                                    </button>
                                </div>
                            ) : null}
                        </div>
                    )}
                </footer>
            </main>

            {/* Fullscreen Public Stage Celebration Display (Grand Takeover) */}
            {showCelebration && confirmedWinner && (
                <div 
                    onClick={handleDismissCelebration}
                    className="fixed inset-0 z-50 flex flex-col items-center justify-between px-6 py-8 md:px-14 md:py-12 select-none overflow-hidden cursor-pointer bg-slate-50 animate-fadeIn"
                >
                    {/* Top Section: Prize Announcement Heading First */}
                    <div className="relative z-10 text-center space-y-3">
                        <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-950 uppercase tracking-tight leading-none">
                            {confirmedWinner.prize_name}
                        </h2>
                        <div className="inline-flex items-center gap-2 bg-amber-500 text-slate-950 text-xs sm:text-sm font-black uppercase tracking-wider px-5 py-1.5 rounded-full shadow-sm">
                            <Trophy size={16} weight="fill" />
                            <span>Selamat Kepada Pemenang Sah</span>
                        </div>
                    </div>

                    {/* Center Section: Grand Plate & Winner Showcase */}
                    <div className="relative z-10 w-full max-w-3xl my-auto text-center space-y-6">
                        {/* Authentic Indonesian License Plate (TNKB) */}
                        <div className="bg-[#0B0F17] rounded-2xl sm:rounded-3xl p-2 sm:p-2.5 shadow-[0_24px_48px_-12px_rgba(15,23,42,0.35)] ring-4 ring-amber-400/50">
                            <div className="rounded-xl sm:rounded-2xl border-2 border-amber-400 py-5 sm:py-7 md:py-9 px-4 sm:px-8 md:px-12 relative overflow-hidden">
                                <div className="flex items-center justify-center gap-3 sm:gap-6 md:gap-10 font-mono text-4xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-black tabular-nums text-amber-300 whitespace-nowrap select-none leading-none">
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
                        </div>

                        {/* Winner Personal Details */}
                        <div className="bg-white border border-slate-200/90 rounded-2xl px-6 py-5 shadow-[0_12px_28px_-8px_rgba(15,23,42,0.08)] space-y-1.5 max-w-2xl mx-auto">
                            <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-950 tracking-tight line-clamp-2">
                                {confirmedWinner.nama_pemilik}
                            </h3>
                            <p className="text-sm sm:text-base md:text-lg font-semibold text-slate-600 uppercase">
                                {confirmedWinner.alamat}
                            </p>
                        </div>
                    </div>

                    {/* Bottom Legal Seal */}
                    <div className="relative z-10 text-center">
                        <div className="inline-flex items-center gap-2.5 px-6 py-2 rounded-full bg-emerald-50 border border-emerald-400 text-emerald-900 text-xs sm:text-sm font-black shadow-2xs">
                            <CheckCircle size={18} weight="fill" className="text-emerald-600" />
                            <span>PEMENANG RESMI & SAH</span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
