import React, { useState, useEffect } from 'react';
import { Head } from '@inertiajs/react';
import PanelLayout from '@laravilt/panel/layouts/PanelLayout';
import axios from 'axios';
import { 
    Trophy, 
    Medal,
    Faders,
    Play, 
    Stop, 
    CheckCircle, 
    ArrowCounterClockwise, 
    ArrowSquareOut, 
    FileText, 
    UploadSimple, 
    Warning, 
    Users, 
    ShieldCheck, 
    Broadcast, 
    SpeakerHigh, 
    SpeakerSimpleSlash,
    Trash,
    ArrowClockwise,
    House,
    Gift,
    Car,
    Check
} from '@phosphor-icons/react';
import type { 
    OperatorPageProps, 
    Prize, 
    Participant, 
    Winner, 
    DrawCandidateResult, 
    BroadcastMessage 
} from '@/types';
import { sync } from '@/utils/sync';
import { sound } from '@/utils/audio';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';

export default function Operator({ 
    prizes: initialPrizes = [], 
    stats: initialStats = { total_participants: 0, eligible_count: 0, winner_count: 0 }, 
    recentWinners: initialWinners = [], 
    recentLogs: initialLogs = [] 
}: OperatorPageProps) {
    const [prizes, setPrizes] = useState<Prize[]>(initialPrizes);
    const transformedBreadcrumbs = [
        { title: 'Undian Pajak', href: '#' },
        { title: 'Ruang Operator', href: '/admin/operator' },
    ];

    const [stats, setStats] = useState<OperatorPageProps['stats']>(initialStats);
    const [recentWinners, setRecentWinners] = useState<Winner[]>(initialWinners);
    const [selectedPrize, setSelectedPrize] = useState<Prize | null>(
        initialPrizes.find((p: Prize) => p.remaining_quantity > 0 && p.is_active) || initialPrizes[0] || null
    );

    // Roll state
    const [isRolling, setIsRolling] = useState<boolean>(false);
    const [currentCandidate, setCurrentCandidate] = useState<Participant | null>(null);
    const [currentAuditSignature, setCurrentAuditSignature] = useState<string>('');
    const [currentSamplePool, setCurrentSamplePool] = useState<Participant[]>([]);
    const [loadingDraw, setLoadingDraw] = useState<boolean>(false);
    const [confirmingWinner, setConfirmingWinner] = useState<boolean>(false);

    // Dialog states
    const [showCancelRollDialog, setShowCancelRollDialog] = useState<boolean>(false);
    const [winnerToCancel, setWinnerToCancel] = useState<Winner | null>(null);

    // Audio & Stage status
    const [isMuted, setIsMuted] = useState<boolean>(false);
    const [stageConnected, setStageConnected] = useState<boolean>(false);

    // Modals
    const [showImportModal, setShowImportModal] = useState<boolean>(false);
    const [showResetModal, setShowResetModal] = useState<boolean>(false);
    const [importLoading, setImportLoading] = useState<boolean>(false);
    const [importFile, setImportFile] = useState<File | null>(null);
    const [truncateOnImport, setTruncateOnImport] = useState<boolean>(false);
    const [statusMessage, setStatusMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

    // Keep sync with stage
    useEffect(() => {
        let pongTimeout: number | undefined;

        const unsubscribe = sync.subscribe((msg: BroadcastMessage) => {
            if (msg.type === 'STAGE_PONG') {
                setStageConnected(true);
                clearTimeout(pongTimeout);
                pongTimeout = window.setTimeout(() => {
                    setStageConnected(false);
                }, 6000);
            }
        });

        const pingInterval = setInterval(() => {
            sync.send({ type: 'STAGE_PING', payload: { timestamp: Date.now() } });
        }, 3000);

        sync.send({ type: 'STAGE_PING', payload: { timestamp: Date.now() } });

        return () => {
            unsubscribe();
            clearInterval(pingInterval);
            clearTimeout(pongTimeout);
        };
    }, []);

    const showToast = (text: string, type: 'success' | 'error' = 'success') => {
        setStatusMessage({ text, type });
        setTimeout(() => setStatusMessage(null), 4000);
    };

    const handleSelectPrize = (prize: Prize) => {
        if (isRolling) {
            showToast('Tidak dapat mengganti hadiah saat pengacakan sedang berlangsung.', 'error');
            return;
        }
        setSelectedPrize(prize);
        setCurrentCandidate(null);
        setCurrentAuditSignature('');
        sync.send({ type: 'SELECT_PRIZE', payload: { prize } });
    };

    const handleStartRoll = async () => {
        if (!selectedPrize) {
            showToast('Pilih kategori hadiah terlebih dahulu.', 'error');
            return;
        }
        if (selectedPrize.remaining_quantity <= 0) {
            showToast(`Kuota hadiah ${selectedPrize.name} sudah habis.`, 'error');
            return;
        }
        if (stats.eligible_count <= 0) {
            showToast('Tidak ada kupon wajib pajak yang memenuhi syarat undian.', 'error');
            return;
        }

        setLoadingDraw(true);
        try {
            const resp = await axios.post<{ success: boolean; data: DrawCandidateResult }>('/operator/draw', {
                prize_id: selectedPrize.id,
            });

            if (resp.data.success && resp.data.data) {
                const drawData = resp.data.data;
                setCurrentCandidate(drawData.candidate);
                setCurrentAuditSignature(drawData.audit_signature);
                setCurrentSamplePool(drawData.sample_pool);
                setIsRolling(true);

                sound.startDrumroll();
                sync.send({
                    type: 'START_ROLL',
                    payload: {
                        prize: selectedPrize,
                        candidate: drawData.candidate,
                        samplePool: drawData.sample_pool,
                        auditSignature: drawData.audit_signature,
                    },
                });

                showToast(`Pengacakan dimulai untuk hadiah: ${selectedPrize.name}`);
            }
        } catch (err: unknown) {
            let msg = 'Gagal melakukan pengundian.';
            if (axios.isAxiosError(err) && err.response?.data?.message) {
                msg = err.response.data.message;
            }
            showToast(msg, 'error');
        } finally {
            setLoadingDraw(false);
        }
    };

    const handleStopRoll = () => {
        if (!isRolling || !currentCandidate || !selectedPrize) return;

        setIsRolling(false);
        sound.stopDrumroll();
        sound.playLockChime();

        sync.send({
            type: 'STOP_ROLL',
            payload: {
                candidate: currentCandidate,
                prize: selectedPrize,
            },
        });

        showToast(`Pemenang sementara terkunci: ${currentCandidate.tnkb}`);
    };

    const handleConfirmWinner = async () => {
        if (!currentCandidate || !selectedPrize) return;

        setConfirmingWinner(true);
        try {
            const resp = await axios.post<{ success: boolean; winner: Winner; message: string }>('/operator/confirm', {
                prize_id: selectedPrize.id,
                participant_id: currentCandidate.id,
                notes: 'Disahkan sebagai Pemenang Sah.',
            });

            if (resp.data.success && resp.data.winner) {
                const newWinner = resp.data.winner;

                setPrizes(prev => prev.map(p => {
                    if (p.id === selectedPrize.id) {
                        return { ...p, remaining_quantity: Math.max(0, p.remaining_quantity - 1) };
                    }
                    return p;
                }));

                setSelectedPrize(prev => prev ? { ...prev, remaining_quantity: Math.max(0, prev.remaining_quantity - 1) } : null);

                setStats(prev => ({
                    ...prev,
                    eligible_count: Math.max(0, prev.eligible_count - 1),
                    winner_count: prev.winner_count + 1,
                }));

                setRecentWinners(prev => [newWinner, ...prev]);

                sound.playFanfare();
                sync.send({
                    type: 'CONFIRM_WINNER',
                    payload: { winner: newWinner },
                });

                showToast(`Pemenang ${newWinner.tnkb} resmi disahkan!`);
                setCurrentCandidate(null);
                setCurrentAuditSignature('');
            }
        } catch (err: unknown) {
            let msg = 'Gagal mengesahkan pemenang.';
            if (axios.isAxiosError(err) && err.response?.data?.message) {
                msg = err.response.data.message;
            }
            showToast(msg, 'error');
        } finally {
            setConfirmingWinner(false);
        }
    };

    const confirmCancelRoll = () => {
        setIsRolling(false);
        setCurrentCandidate(null);
        setCurrentAuditSignature('');
        sound.stopDrumroll();

        sync.send({ type: 'RESET_DISPLAY' });
        showToast('Hasil undian dibatalkan.');
        setShowCancelRollDialog(false);
    };

    const confirmCancelWinner = async () => {
        if (!winnerToCancel) return;
        const winner = winnerToCancel;

        try {
            const resp = await axios.post<{ success: boolean; message: string }>(`/operator/cancel/${winner.id}`, {
                reason: 'Dibatalkan oleh operator',
            });

            if (resp.data.success) {
                setRecentWinners(prev => prev.filter(w => w.id !== winner.id));
                setPrizes(prev => prev.map(p => {
                    if (p.id === winner.prize_id) {
                        return { ...p, remaining_quantity: p.remaining_quantity + 1 };
                    }
                    return p;
                }));
                setStats(prev => ({
                    ...prev,
                    eligible_count: prev.eligible_count + 1,
                    winner_count: Math.max(0, prev.winner_count - 1),
                }));

                sync.send({ type: 'CANCEL_WINNER', payload: { winnerId: winner.id } });
                showToast(`Pemenang ${winner.tnkb} berhasil dibatalkan.`);
            }
        } catch (err: unknown) {
            let msg = 'Gagal membatalkan pemenang.';
            if (axios.isAxiosError(err) && err.response?.data?.message) {
                msg = err.response.data.message;
            }
            showToast(msg, 'error');
        } finally {
            setWinnerToCancel(null);
        }
    };

    const handleResetAllWinners = async () => {
        try {
            const resp = await axios.post<{ success: boolean; message: string }>('/operator/reset-winners');
            if (resp.data.success) {
                setRecentWinners([]);
                setPrizes(prev => prev.map(p => ({ ...p, remaining_quantity: p.total_quantity })));
                setStats(prev => ({
                    ...prev,
                    eligible_count: prev.total_participants,
                    winner_count: 0,
                }));
                setCurrentCandidate(null);
                sync.send({ type: 'RESET_DISPLAY' });
                setShowResetModal(false);
                showToast('Semua pemenang berhasil direset.');
            }
        } catch {
            showToast('Gagal mereset data pemenang.', 'error');
        }
    };

    const handleUploadExcel = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!importFile) {
            showToast('Pilih berkas Excel terlebih dahulu.', 'error');
            return;
        }

        const formData = new FormData();
        formData.append('file', importFile);
        formData.append('truncate', truncateOnImport ? '1' : '0');

        setImportLoading(true);
        try {
            const resp = await axios.post<{
                success: boolean;
                message: string;
                stats: { total_processed: number; total_inserted: number; total_count: number };
            }>('/operator/import', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });

            if (resp.data.success) {
                setStats(prev => ({
                    ...prev,
                    total_participants: resp.data.stats.total_count,
                    eligible_count: resp.data.stats.total_count,
                    winner_count: truncateOnImport ? 0 : prev.winner_count,
                }));
                if (truncateOnImport) {
                    setRecentWinners([]);
                    setPrizes(prev => prev.map(p => ({ ...p, remaining_quantity: p.total_quantity })));
                }
                setShowImportModal(false);
                setImportFile(null);
                showToast(`Berhasil mengimpor ${resp.data.stats.total_inserted} data Wajib Pajak.`);
            }
        } catch (err: unknown) {
            let msg = 'Gagal mengimpor berkas Excel.';
            if (axios.isAxiosError(err) && err.response?.data?.message) {
                msg = err.response.data.message;
            }
            showToast(msg, 'error');
        } finally {
            setImportLoading(false);
        }
    };

    return (
        <PanelLayout breadcrumbs={transformedBreadcrumbs}>
            <Head title="Ruang Operator - Gebyar Pajak Kendaraan" />

            <div className="flex flex-1 flex-col gap-4 p-4">
                {/* Page Header (Consistent with Laravilt style, no border line) */}
                <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                        <Faders size={26} weight="bold" className="text-muted-foreground" />
                        <h2 className="text-2xl font-bold tracking-tight text-foreground">
                            Ruang Operator
                        </h2>
                    </div>

                    <div className="flex items-center gap-2">
                        {/* Stage Connection Indicator */}
                        <div className={`flex items-center gap-1.5 px-3 py-1 rounded-lg border text-xs font-semibold ${
                            stageConnected 
                                ? 'bg-emerald-50 border-emerald-200 text-emerald-700' 
                                : 'bg-amber-50 border-amber-200 text-amber-700'
                        }`}>
                            <Broadcast size={16} weight="bold" className={stageConnected ? 'animate-pulse text-emerald-600' : 'text-amber-600'} />
                            <span>{stageConnected ? 'Layar Panggung Terhubung' : 'Layar Panggung Standby'}</span>
                        </div>

                        {/* Audio Mute Button */}
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                                const muted = sound.toggleMute();
                                setIsMuted(muted);
                            }}
                            className="bg-white border-slate-200 text-slate-700 hover:bg-slate-100 shadow-2xs"
                            title={isMuted ? 'Nyalakan Audio' : 'Bisukan Audio'}
                        >
                            {isMuted ? <SpeakerSimpleSlash size={18} className="text-destructive" /> : <SpeakerHigh size={18} className="text-emerald-600" />}
                        </Button>

                        {/* Open Stage in New Tab (Monitor 2) */}
                        <Button variant="default" size="sm" asChild className="shadow-xs font-semibold">
                            <a href="/stage" target="_blank" rel="noopener noreferrer">
                                <ArrowSquareOut size={16} weight="bold" />
                                <span>Buka Layar Panggung</span>
                            </a>
                        </Button>
                    </div>
                </div>

                {/* Notification Toast */}
                {statusMessage && (
                    <div className={`px-4 py-2.5 rounded-lg border text-sm font-medium flex items-center gap-2 shadow-sm ${
                        statusMessage.type === 'error'
                            ? 'bg-destructive text-destructive-foreground border-destructive'
                            : 'bg-emerald-600 text-white border-emerald-700'
                    }`}>
                        {statusMessage.type === 'error' ? <Warning size={18} weight="fill" /> : <CheckCircle size={18} weight="fill" />}
                        <span>{statusMessage.text}</span>
                    </div>
                )}

                {/* Main Content Workspace Grid (12 cols) */}
                <div className="grid grid-cols-12 gap-6 w-full">
                
                {/* Left Column: Stats & Prize Selector (4 cols) */}
                <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
                    
                    {/* Stats Widget (Laravilt Dashboard Widget Style) */}
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                            <div>
                                <CardTitle className="text-sm font-semibold">Data Kupon Wajib Pajak</CardTitle>
                                <CardDescription className="text-xs">Database undian aktif</CardDescription>
                            </div>
                            <Button variant="outline" size="sm" onClick={() => setShowImportModal(true)} className="bg-white border-slate-200 text-slate-700 hover:bg-slate-100 shadow-2xs">
                                <UploadSimple size={16} />
                                <span>Impor Excel</span>
                            </Button>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-3 gap-2 pt-2">
                                <div className="rounded-lg border border-border p-3 text-center">
                                    <div className="text-[11px] text-muted-foreground">Total Kupon</div>
                                    <div className="text-xl font-bold font-mono mt-1 text-foreground">
                                        {stats.total_participants.toLocaleString('id-ID')}
                                    </div>
                                </div>
                                <div className="rounded-lg border border-border p-3 text-center">
                                    <div className="text-[11px] text-emerald-500">Tersedia</div>
                                    <div className="text-xl font-bold font-mono mt-1 text-emerald-500">
                                        {stats.eligible_count.toLocaleString('id-ID')}
                                    </div>
                                </div>
                                <div className="rounded-lg border border-border p-3 text-center">
                                    <div className="text-[11px] text-primary">Pemenang</div>
                                    <div className="text-xl font-bold font-mono mt-1 text-primary">
                                        {stats.winner_count.toLocaleString('id-ID')}
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Prize List Widget */}
                    <Card className="flex-1 flex flex-col">
                        <CardHeader className="pb-3 border-b border-border">
                            <div className="flex items-center justify-between">
                                <CardTitle className="text-sm font-semibold flex items-center gap-2">
                                    <Trophy size={18} weight="fill" className="text-primary" />
                                    <span>Daftar Alokasi Hadiah</span>
                                </CardTitle>
                                <span className="text-xs text-muted-foreground">Pilih untuk diundi</span>
                            </div>
                        </CardHeader>
                        <CardContent className="pt-3 flex-1 overflow-y-auto max-h-[500px] space-y-2">
                            {prizes.map((prize) => {
                                const isSelected = selectedPrize?.id === prize.id;
                                const isExhausted = prize.remaining_quantity <= 0;

                                return (
                                    <div
                                        key={prize.id}
                                        onClick={() => !isExhausted && handleSelectPrize(prize)}
                                        className={`p-3 rounded-lg border transition-colors cursor-pointer flex items-center justify-between ${
                                            isSelected 
                                                ? 'bg-accent border-primary ring-1 ring-primary' 
                                                : isExhausted
                                                ? 'opacity-40 bg-muted/30 border-border cursor-not-allowed'
                                                : 'hover:bg-accent/50 border-border'
                                        }`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className={`size-7 rounded-md flex items-center justify-center font-bold text-xs ${
                                                prize.category === 'utama'
                                                    ? 'bg-primary text-primary-foreground'
                                                    : 'bg-secondary text-secondary-foreground border border-border'
                                            }`}>
                                                {prize.order_num}
                                            </div>
                                            <div>
                                                <div className="font-semibold text-sm flex items-center gap-1.5">
                                                    <span>{prize.name}</span>
                                                    {prize.category === 'utama' && (
                                                        <Badge variant="destructive" className="text-[9px] px-1 py-0 uppercase">
                                                            Utama
                                                        </Badge>
                                                    )}
                                                </div>
                                                <div className="text-xs text-muted-foreground">
                                                    Total: {prize.total_quantity} {prize.unit}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="text-right">
                                            <div className={`text-xs font-bold font-mono ${
                                                isExhausted ? 'text-destructive' : 'text-emerald-500'
                                            }`}>
                                                Sisa: {prize.remaining_quantity}
                                            </div>
                                            <div className="text-[10px] text-muted-foreground">
                                                {isExhausted ? 'Habis' : 'Tersedia'}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </CardContent>
                    </Card>
                </div>

                {/* Right Column: Active Draw Stage & Winners (8 cols) */}
                <div className="col-span-12 lg:col-span-8 flex flex-col gap-6">
                    
                    {/* Active Draw Card */}
                    <Card>
                        <CardHeader className="border-b border-border pb-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                                        Target Undian Aktif
                                    </span>
                                    <CardTitle className="text-2xl font-bold flex items-center gap-2 mt-1">
                                        <span>{selectedPrize?.name || 'Pilih Hadiah'}</span>
                                        {selectedPrize?.category === 'utama' && (
                                            <Badge variant="destructive" className="uppercase text-xs">
                                                Hadiah Utama
                                            </Badge>
                                        )}
                                    </CardTitle>
                                </div>
                                <div className="text-right">
                                    <span className="text-xs text-muted-foreground">Sisa Kuota</span>
                                    <div className="text-2xl font-bold font-mono text-emerald-500">
                                        {selectedPrize?.remaining_quantity ?? 0} <span className="text-xs font-normal text-muted-foreground">{selectedPrize?.unit}</span>
                                    </div>
                                </div>
                            </div>
                        </CardHeader>

                        <CardContent className="pt-6">
                            {/* Candidate Display Frame */}
                            <div className="rounded-xl border border-border bg-muted/20 p-8 text-center min-h-[220px] flex flex-col items-center justify-center">
                                {isRolling ? (
                                    <div className="space-y-3">
                                        <div className="inline-flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary animate-spin">
                                            <ArrowClockwise size={22} weight="bold" />
                                        </div>
                                        <div className="text-lg font-bold text-primary tracking-wide animate-pulse">
                                            SEDANG MENGACAK DI LAYAR PANGGUNG...
                                        </div>
                                        <p className="text-xs text-muted-foreground max-w-md mx-auto">
                                            Pengacakan acak kriptografis (CSPRNG) sedang berjalan. Klik "Hentikan & Kunci" saat saksi memberi aba-aba.
                                        </p>
                                    </div>
                                ) : currentCandidate ? (
                                    <div className="space-y-2 w-full">
                                        <Badge variant="secondary" className="mb-2">
                                            Kandidat Terkunci (Menunggu Verifikasi Saksi)
                                        </Badge>
                                        <div className="text-4xl md:text-5xl font-mono font-black tracking-widest text-primary">
                                            {currentCandidate.tnkb}
                                        </div>
                                        <div className="text-2xl font-bold text-foreground">
                                            {currentCandidate.nama_pemilik}
                                        </div>
                                        <div className="text-sm text-muted-foreground max-w-lg mx-auto">
                                            {currentCandidate.alamat}
                                        </div>
                                    </div>
                                ) : (
                                    <div className="space-y-2 text-muted-foreground">
                                        <Trophy size={36} weight="duotone" className="mx-auto opacity-30 text-slate-400" />
                                        <p className="font-semibold text-sm text-foreground">Siap Memulai Pengundian</p>
                                        <p className="text-xs text-muted-foreground">
                                            Pilih hadiah dari daftar sebelah kiri, kemudian klik tombol <strong className="text-foreground">Mulai Putar Roll</strong> di bawah.
                                        </p>
                                    </div>
                                )}
                            </div>

                            {/* 4 Action Buttons in Clean shadcn Layout */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
                                <Button
                                    variant="default"
                                    size="lg"
                                    onClick={handleStartRoll}
                                    disabled={isRolling || loadingDraw || (selectedPrize?.remaining_quantity ?? 0) <= 0}
                                    className="font-semibold"
                                >
                                    <Play size={16} weight="fill" />
                                    <span>{loadingDraw ? 'Mengundi...' : 'Mulai Putar Roll'}</span>
                                </Button>

                                <Button
                                    variant="destructive"
                                    size="lg"
                                    onClick={handleStopRoll}
                                    disabled={!isRolling}
                                    className="font-semibold"
                                >
                                    <Stop size={16} weight="fill" />
                                    <span>Hentikan & Kunci</span>
                                </Button>

                                <Button
                                    variant="secondary"
                                    size="lg"
                                    onClick={handleConfirmWinner}
                                    disabled={!currentCandidate || isRolling || confirmingWinner}
                                    className="font-semibold bg-emerald-600 text-white hover:bg-emerald-500 disabled:opacity-50"
                                >
                                    <CheckCircle size={16} weight="fill" />
                                    <span>{confirmingWinner ? 'Mengesahkan...' : 'Sahkan Pemenang'}</span>
                                </Button>

                                <Button
                                    variant="outline"
                                    size="lg"
                                    onClick={() => setShowCancelRollDialog(true)}
                                    disabled={!currentCandidate && !isRolling}
                                >
                                    <ArrowCounterClockwise size={16} weight="bold" />
                                    <span>Undi Ulang</span>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Confirmed Winners Table Card */}
                    <Card className="flex-1">
                        <CardHeader className="pb-3 border-b border-border flex flex-row items-center justify-between">
                            <div>
                                <CardTitle className="text-sm font-semibold flex items-center gap-2">
                                    <Medal size={18} weight="fill" className="text-primary" />
                                    <span>Daftar Pemenang Sah ({recentWinners.length})</span>
                                </CardTitle>
                                <CardDescription className="text-xs">Daftar pemenang resmi yang telah disahkan</CardDescription>
                            </div>

                            <div className="flex items-center gap-2">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setShowResetModal(true)}
                                    className="text-destructive hover:bg-destructive/10"
                                >
                                    Reset Pemenang
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent className="pt-0 px-0">
                            {recentWinners.length === 0 ? (
                                <div className="text-center py-12 text-xs text-muted-foreground">
                                    Belum ada pemenang yang disahkan.
                                </div>
                            ) : (
                                <div className="overflow-x-auto max-h-72">
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead className="w-12">No</TableHead>
                                                <TableHead>Hadiah</TableHead>
                                                <TableHead>Plat Nomor</TableHead>
                                                <TableHead>Nama Pemilik</TableHead>
                                                <TableHead>Alamat</TableHead>
                                                <TableHead className="w-16 text-right">Aksi</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {recentWinners.map((winner, idx) => (
                                                <TableRow key={winner.id}>
                                                    <TableCell className="font-mono text-muted-foreground text-xs">{idx + 1}</TableCell>
                                                    <TableCell className="font-semibold text-xs text-primary">{winner.prize_name}</TableCell>
                                                    <TableCell className="font-mono font-bold text-xs">{winner.tnkb}</TableCell>
                                                    <TableCell className="font-medium text-xs">{winner.nama_pemilik}</TableCell>
                                                    <TableCell className="text-muted-foreground text-xs max-w-xs truncate">{winner.alamat}</TableCell>
                                                    <TableCell className="text-right">
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            onClick={() => setWinnerToCancel(winner)}
                                                            className="text-muted-foreground hover:text-destructive size-7 p-0"
                                                            title="Batalkan Pemenang"
                                                        >
                                                            <Trash size={16} />
                                                        </Button>
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                </div>
                </div>
            </div>

            {/* Import Excel Dialog */}
            <Dialog open={showImportModal} onOpenChange={setShowImportModal}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2 text-primary font-bold">
                            <UploadSimple size={20} weight="bold" />
                            <span>Impor Data Wajib Pajak</span>
                        </DialogTitle>
                        <DialogDescription>
                            Unggah berkas Excel (.xlsx, .xls, .csv) yang berisi data nomor polisi/TNKB, nama pemilik, dan alamat wajib pajak.
                        </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleUploadExcel} className="space-y-4">
                        <div className="space-y-1.5 pt-2">
                            <label className="text-xs font-semibold text-foreground">Pilih Berkas Excel</label>
                            <Input
                                type="file"
                                accept=".xlsx,.xls,.csv"
                                onChange={(e) => setImportFile(e.target.files?.[0] || null)}
                                className="text-xs cursor-pointer"
                            />
                            <p className="text-[11px] text-muted-foreground">
                                Kolom acuan: <span className="font-mono font-bold text-foreground">TNKB</span>, <span className="font-mono font-bold text-foreground">NAMA PEMILIK</span>, <span className="font-mono font-bold text-foreground">ALAMAT</span>.
                            </p>
                        </div>

                        <label className="flex items-center gap-2.5 p-3 rounded-lg border border-border bg-muted/20 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={truncateOnImport}
                                onChange={(e) => setTruncateOnImport(e.target.checked)}
                                className="size-4 rounded border-border text-destructive focus:ring-destructive"
                            />
                            <div className="text-xs">
                                <div className="font-semibold text-destructive">Kosongkan Data Lama (Reset)</div>
                                <div className="text-muted-foreground text-[10px]">Hapus seluruh data peserta & pemenang sebelum mengimpor</div>
                            </div>
                        </label>

                        <DialogFooter className="pt-2">
                            <Button type="button" variant="outline" size="sm" onClick={() => setShowImportModal(false)}>
                                Batal
                            </Button>
                            <Button type="submit" variant="default" size="sm" disabled={importLoading || !importFile}>
                                {importLoading ? 'Memproses...' : 'Mulai Impor'}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            {/* Reset All Winners Dialog */}
            <Dialog open={showResetModal} onOpenChange={setShowResetModal}>
                <DialogContent className="border-destructive/40">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2 text-destructive font-bold">
                            <Warning size={20} weight="fill" />
                            <span>Konfirmasi Reset Seluruh Pemenang</span>
                        </DialogTitle>
                        <DialogDescription className="leading-relaxed text-xs">
                            Apakah Anda yakin ingin menghapus SELURUH daftar pemenang yang sudah sah? Seluruh kuota hadiah akan dikembalikan ke jumlah awal, dan peserta yang pernah menang akan kembali memenuhi syarat undian.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button variant="outline" size="sm" onClick={() => setShowResetModal(false)}>
                            Batal
                        </Button>
                        <Button variant="destructive" size="sm" onClick={handleResetAllWinners}>
                            Ya, Reset Seluruh Pemenang
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Cancel Roll Dialog */}
            <Dialog open={showCancelRollDialog} onOpenChange={setShowCancelRollDialog}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2 text-amber-600 font-bold">
                            <ArrowCounterClockwise size={20} weight="bold" />
                            <span>Konfirmasi Undi Ulang</span>
                        </DialogTitle>
                        <DialogDescription className="leading-relaxed text-xs">
                            Batalkan hasil undian sementara ini? Layar panggung akan dikembalikan ke status siap diundi.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button variant="outline" size="sm" onClick={() => setShowCancelRollDialog(false)}>
                            Kembali
                        </Button>
                        <Button variant="destructive" size="sm" onClick={confirmCancelRoll}>
                            Ya, Undi Ulang
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Cancel Confirmed Winner Dialog */}
            <Dialog open={winnerToCancel !== null} onOpenChange={(open) => !open && setWinnerToCancel(null)}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2 text-destructive font-bold">
                            <Warning size={20} weight="fill" />
                            <span>Batalkan Pemenang</span>
                        </DialogTitle>
                        <DialogDescription className="leading-relaxed text-xs">
                            Apakah Anda yakin ingin membatalkan pemenang <strong className="text-foreground">{winnerToCancel?.nama_pemilik}</strong> (<span className="font-mono font-bold text-foreground">{winnerToCancel?.tnkb}</span>)? Kuota hadiah <strong className="text-foreground">{winnerToCancel?.prize_name}</strong> akan dikembalikan.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button variant="outline" size="sm" onClick={() => setWinnerToCancel(null)}>
                            Tutup
                        </Button>
                        <Button variant="destructive" size="sm" onClick={confirmCancelWinner}>
                            Ya, Batalkan Pemenang
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </PanelLayout>
    );
}
