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
    Check,
    Desktop,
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
    const [currentDrawResult, setCurrentDrawResult] = useState<DrawCandidateResult | null>(null);
    const [loadingDraw, setLoadingDraw] = useState<boolean>(false);
    const [confirmingWinner, setConfirmingWinner] = useState<boolean>(false);

    // Dialog states
    const [showCancelRollDialog, setShowCancelRollDialog] = useState<boolean>(false);
    const [showConfirmModal, setShowConfirmModal] = useState<boolean>(false);
    const [winnerToCancel, setWinnerToCancel] = useState<Winner | null>(null);

    // Dewan Saksi states
    const [witnessDinsos, setWitnessDinsos] = useState<{ checked: boolean; name: string }>({
        checked: true,
        name: 'Sriyana, S.Sos., M.Si.',
    });
    const [witnessNotaris, setWitnessNotaris] = useState<{ checked: boolean; name: string }>({
        checked: true,
        name: 'Edy Suparno, S.H., M.Kn.',
    });
    const [witnessPolisi, setWitnessPolisi] = useState<{ checked: boolean; name: string }>({
        checked: true,
        name: 'Kompol Miyardi, S.H.',
    });
    const [witnessPanitia, setWitnessPanitia] = useState<{ checked: boolean; name: string }>({
        checked: true,
        name: 'Panitia Samsat / BPKAD',
    });
    const [confirmNotes, setConfirmNotes] = useState<string>('');
    // Audio & Stage status
    const [isMuted, setIsMuted] = useState<boolean>(false);
    const [stageConnected, setStageConnected] = useState<boolean>(false);

    // Modals
    const [showImportModal, setShowImportModal] = useState<boolean>(false);
    const [showResetModal, setShowResetModal] = useState<boolean>(false);
    const [importLoading, setImportLoading] = useState<boolean>(false);
    const [importFile, setImportFile] = useState<File | null>(null);
    const [previewLoading, setPreviewLoading] = useState<boolean>(false);
    const [previewData, setPreviewData] = useState<{
        total_rows: number;
        valid_rows: number;
        skipped_rows: number;
        preview_data: Array<{ tnkb: string; nama_pemilik: string; alamat: string }>;
    } | null>(null);
    const [truncateOnImport, setTruncateOnImport] = useState<boolean>(false);
    const [statusMessage, setStatusMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

    // Keep sync with stage
    useEffect(() => {
        sync.connectSSE();

        let pongTimeout: number | undefined;

        const unsubscribe = sync.subscribe((msg: BroadcastMessage) => {
            if (msg.type === 'STAGE_PONG') {
                setStageConnected(true);
                clearTimeout(pongTimeout);
                pongTimeout = window.setTimeout(() => {
                    setStageConnected(false);
                }, 10000);
            } else if (msg.type === 'START_ROLL') {
                setIsRolling(true);
                if (msg.payload.prize) {
                    setSelectedPrize(msg.payload.prize);
                }
                if (msg.payload.candidate) {
                    setCurrentCandidate(msg.payload.candidate);
                }
                if (msg.payload.samplePool) {
                    setCurrentSamplePool(msg.payload.samplePool);
                }
                if (msg.payload.auditSignature) {
                    setCurrentAuditSignature(msg.payload.auditSignature);
                }
            } else if (msg.type === 'STOP_ROLL') {
                setIsRolling(false);
                if (msg.payload.candidate) {
                    setCurrentCandidate(msg.payload.candidate);
                }
                if (msg.payload.prize) {
                    setSelectedPrize(msg.payload.prize);
                }
                if (msg.payload.auditSignature) {
                    setCurrentAuditSignature(msg.payload.auditSignature);
                }
                showToast(`Pemenang sementara terkunci: ${msg.payload.candidate?.tnkb || 'Pemenang'}`);
            } else if (msg.type === 'CONFIRM_WINNER') {
                setIsRolling(false);
                setCurrentCandidate(null);
                setCurrentAuditSignature('');
                const confirmed = msg.payload.winner;
                setRecentWinners((prev) => {
                    if (prev.some((w) => w.id === confirmed.id)) return prev;
                    return [confirmed, ...prev];
                });
                setPrizes((prev) =>
                    prev.map((p) =>
                        p.id === confirmed.prize_id
                            ? { ...p, remaining_quantity: Math.max(0, p.remaining_quantity - 1) }
                            : p
                    )
                );
            } else if (msg.type === 'CANCEL_WINNER') {
                setRecentWinners((prev) => prev.filter((w) => w.id !== msg.payload.winnerId));
            } else if (msg.type === 'RESET_DISPLAY') {
                setIsRolling(false);
                setCurrentCandidate(null);
                setCurrentAuditSignature('');
                try {
                    sound.stopDrumroll();
                } catch {
                    // Audio Autoplay policy fallback
                }
            } else if (msg.type === 'SELECT_PRIZE') {
                if (!isRolling) {
                    setSelectedPrize(msg.payload.prize);
                    setCurrentCandidate(null);
                    setCurrentAuditSignature('');
                }
            }
        });

        const pingInterval = setInterval(() => {
            sync.send({ type: 'STAGE_PING', payload: { timestamp: Date.now() } });
        }, 5000);

        sync.send({ type: 'STAGE_PING', payload: { timestamp: Date.now() } });

        return () => {
            sync.disconnectSSE();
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
                setCurrentDrawResult(drawData);
                setIsRolling(true);

                sync.send({
                    type: 'START_ROLL',
                    payload: {
                        prize: selectedPrize,
                        candidate: drawData.candidate,
                        samplePool: drawData.sample_pool,
                        auditSignature: drawData.audit_signature,
                        winner_type: drawData.winner_type,
                        unit_number: drawData.unit_number,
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

        sync.send({
            type: 'STOP_ROLL',
            payload: {
                candidate: currentCandidate,
                prize: selectedPrize,
                auditSignature: currentAuditSignature,
            },
        });

        showToast(`Pemenang sementara terkunci: ${currentCandidate.tnkb}`);
    };

    const handleConfirmWinner = async () => {
        if (!currentCandidate || !selectedPrize) return;

        const witnessesList = [
            witnessDinsos.checked ? `Dinas Sosial (${witnessDinsos.name})` : null,
            witnessNotaris.checked ? `Notaris (${witnessNotaris.name})` : null,
            witnessPolisi.checked ? `Kepolisian (${witnessPolisi.name})` : null,
            witnessPanitia.checked ? `Panitia (${witnessPanitia.name})` : null,
        ].filter(Boolean);

        const formattedNotes = [
            `Disahkan Dewan Saksi: ${witnessesList.join(', ')}.`,
            confirmNotes ? `Catatan: ${confirmNotes}` : null,
        ].filter(Boolean).join(' ');

        const witnessesPayload = [
            witnessDinsos.checked ? { agency: 'Dinas Sosial', name: witnessDinsos.name } : null,
            witnessNotaris.checked ? { agency: 'Notaris', name: witnessNotaris.name } : null,
            witnessPolisi.checked ? { agency: 'Kepolisian', name: witnessPolisi.name } : null,
            witnessPanitia.checked ? { agency: 'Panitia', name: witnessPanitia.name } : null,
        ].filter(Boolean);

        setConfirmingWinner(true);
        try {
            const resp = await axios.post<{ success: boolean; winner: Winner; message: string }>('/operator/confirm', {
                prize_id: selectedPrize.id,
                participant_id: currentCandidate.id,
                audit_signature: currentAuditSignature,
                notes: formattedNotes,
                witnesses: witnessesPayload,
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

                sync.send({
                    type: 'CONFIRM_WINNER',
                    payload: { winner: newWinner },
                });

                showToast(`Pemenang ${newWinner.tnkb} resmi disahkan!`);
                setCurrentCandidate(null);
                setCurrentAuditSignature('');
                setShowConfirmModal(false);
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

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null;
        setImportFile(file);
        setPreviewData(null);

        if (!file) {
            return;
        }

        const formData = new FormData();
        formData.append('file', file);
        setPreviewLoading(true);

        try {
            const resp = await axios.post<{
                success: boolean;
                message?: string;
                preview?: {
                    total_rows: number;
                    valid_rows: number;
                    skipped_rows: number;
                    preview_data: Array<{ tnkb: string; nama_pemilik: string; alamat: string }>;
                };
            }>('/operator/import/preview', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    'Accept': 'application/json',
                },
            });

            if (resp.data && resp.data.success && resp.data.preview) {
                setPreviewData(resp.data.preview);
            } else {
                showToast(resp.data?.message || 'Gagal memproses pratinjau berkas.', 'error');
            }
        } catch (err: unknown) {
            let msg = 'Gagal memuat pratinjau berkas.';
            if (axios.isAxiosError(err) && err.response?.data?.message) {
                msg = err.response.data.message;
            }
            showToast(msg, 'error');
        } finally {
            setPreviewLoading(false);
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
                headers: {
                    'Content-Type': 'multipart/form-data',
                    'Accept': 'application/json',
                },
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
            <Head title="Ruang Operator - Gebyar Pajak Kendaraan Bermotor" />

            <div className="flex flex-1 flex-col gap-4 p-4">
                {/* Page Header (Consistent with Laravilt style, no border line) */}
                <div className="flex items-center justify-between mb-2">
                    <div>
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
                            <span>{stageConnected ? 'Layar Undian Terhubung' : 'Layar Undian Standby'}</span>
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
                                <span>Buka Layar Undian</span>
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
                    
                    {/* Prize List Widget */}
                    <Card className="flex-1 flex flex-col">
                        <CardHeader className="pb-3 border-b border-border">
                            <div className="flex items-center justify-between">
                                <CardTitle className="text-sm font-semibold">
                                    Daftar Alokasi Hadiah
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
                                <div className="text-right flex items-center gap-3">
                                    <div>
                                        <span className="text-xs text-muted-foreground">Sisa Kuota</span>
                                        <div className="text-2xl font-bold font-mono text-emerald-500">
                                            {selectedPrize?.remaining_quantity ?? 0} <span className="text-xs font-normal text-muted-foreground">{selectedPrize?.unit}</span>
                                        </div>
                                    </div>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => {
                                            sync.send({ type: 'RESET_DISPLAY' });
                                            showToast('Layar Stage dikembalikan ke mode standby.');
                                        }}
                                        title="Reset Layar Penonton (Stage)"
                                        className="gap-1.5 text-xs h-9 cursor-pointer"
                                    >
                                        <Desktop size={14} weight="bold" />
                                        <span className="hidden sm:inline">Reset Layar</span>
                                    </Button>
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
                                            SEDANG MENGACAK DI LAYAR UNDIAN...
                                        </div>
                                        <p className="text-xs text-muted-foreground max-w-md mx-auto">
                                            Pengacakan acak kriptografis (CSPRNG) sedang berjalan. Klik "Hentikan & Kunci" untuk mengunci pemenang.
                                        </p>
                                    </div>
                                ) : currentCandidate ? (
                                    <div className="space-y-2 w-full">
                                        <Badge variant="secondary" className="mb-2">
                                            Kandidat Terkunci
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
                                    onClick={() => setShowConfirmModal(true)}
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
                                <CardTitle className="text-sm font-semibold">
                                    Daftar Pemenang Sah ({recentWinners.length})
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
                                                    <TableCell className="font-semibold text-xs text-primary">
                                                        <div className="flex flex-col gap-0.5">
                                                            <span className="font-semibold text-foreground">
                                                                {winner.prize_name}
                                                                {winner.unit_number && (winner.prize?.total_quantity ?? 1) > 1 ? ` (Unit ${winner.unit_number})` : ''}
                                                            </span>
                                                            {winner.winner_type === 'cadangan_1' ? (
                                                                <span className="inline-flex w-fit items-center px-1.5 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-blue-100 text-blue-700">
                                                                    Cadangan 1
                                                                </span>
                                                            ) : winner.winner_type === 'cadangan_2' ? (
                                                                <span className="inline-flex w-fit items-center px-1.5 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-purple-100 text-purple-700">
                                                                    Cadangan 2
                                                                </span>
                                                            ) : (
                                                                <span className="inline-flex w-fit items-center px-1.5 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-emerald-100 text-emerald-700">
                                                                    Utama
                                                                </span>
                                                            )}
                                                        </div>
                                                    </TableCell>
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
                <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader className="text-center sm:text-center">
                        <div className="mx-auto mb-3 flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                            <UploadSimple size={26} weight="bold" />
                        </div>
                        <DialogTitle className="text-center text-lg font-bold text-foreground">
                            Impor & Pratinjau Data Wajib Pajak
                        </DialogTitle>
                        <DialogDescription className="text-center text-xs text-muted-foreground leading-relaxed mt-1">
                            Unggah berkas CSV/Excel. Data akan dibersihkan secara otomatis (normalisasi TNKB, pembersihan spasi, validasi data).
                        </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleUploadExcel} className="space-y-4 pt-1">
                        <div className="space-y-1.5 text-start">
                            <label className="text-xs font-semibold text-foreground">Pilih Berkas CSV / Excel</label>
                            <Input
                                type="file"
                                accept=".xlsx,.xls,.csv"
                                onChange={handleFileChange}
                                className="text-xs cursor-pointer"
                            />
                            <p className="text-[11px] text-muted-foreground">
                                Kolom acuan: <span className="font-mono font-bold text-foreground">TNKB</span>, <span className="font-mono font-bold text-foreground">NAMA PEMILIK</span>, <span className="font-mono font-bold text-foreground">ALAMAT</span>.
                            </p>
                        </div>

                        {previewLoading && (
                            <div className="text-center py-4 text-xs text-muted-foreground animate-pulse">
                                Menganalisis & membersihkan data berkas...
                            </div>
                        )}

                        {previewData && (
                            <div className="space-y-3 border border-border rounded-lg p-3 bg-muted/10 text-start">
                                <div className="text-xs font-bold text-foreground flex items-center justify-between">
                                    <span>Hasil Pratinjau & Pembersihan Data</span>
                                    <span className="text-[11px] text-muted-foreground font-normal">Menampilkan sampel {previewData.preview_data.length} dari {previewData.valid_rows} data valid</span>
                                </div>
                                <div className="grid grid-cols-3 gap-2 text-center">
                                    <div className="bg-background p-2 rounded border border-border">
                                        <div className="text-[10px] text-muted-foreground">Total Baris</div>
                                        <div className="text-sm font-bold text-foreground">{previewData.total_rows}</div>
                                    </div>
                                    <div className="bg-background p-2 rounded border border-border">
                                        <div className="text-[10px] text-muted-foreground">Data Valid</div>
                                        <div className="text-sm font-bold text-emerald-600">{previewData.valid_rows}</div>
                                    </div>
                                    <div className="bg-background p-2 rounded border border-border">
                                        <div className="text-[10px] text-muted-foreground">Dilewati / Invalid</div>
                                        <div className="text-sm font-bold text-destructive">{previewData.skipped_rows}</div>
                                    </div>
                                </div>

                                {previewData.preview_data.length > 0 && (
                                    <div className="max-h-48 overflow-y-auto rounded border border-border bg-background">
                                        <Table>
                                            <TableHeader>
                                                <TableRow>
                                                    <TableHead className="text-[11px] py-1.5">TNKB (No. Polisi)</TableHead>
                                                    <TableHead className="text-[11px] py-1.5">Nama Pemilik</TableHead>
                                                    <TableHead className="text-[11px] py-1.5">Alamat</TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                {previewData.preview_data.map((row, idx) => (
                                                    <TableRow key={idx}>
                                                        <TableCell className="text-[11px] font-mono py-1.5 font-semibold">{row.tnkb}</TableCell>
                                                        <TableCell className="text-[11px] py-1.5">{row.nama_pemilik}</TableCell>
                                                        <TableCell className="text-[11px] text-muted-foreground text-[10px] py-1.5 truncate max-w-[200px]">{row.alamat}</TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
                                    </div>
                                )}
                            </div>
                        )}

                        <label className="flex items-center gap-2.5 p-3 rounded-lg border border-border bg-muted/20 cursor-pointer text-start">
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

                        <DialogFooter className="sm:justify-center gap-3 pt-2">
                            <Button type="button" variant="outline" className="px-6" onClick={() => setShowImportModal(false)}>
                                Batal
                            </Button>
                            <Button type="submit" variant="default" className="px-6" disabled={importLoading || !importFile || previewLoading}>
                                {importLoading ? 'Memproses Impor...' : 'Mulai Impor Data'}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            {/* Reset All Winners Dialog (Exact layout of Image #1) */}
            <Dialog open={showResetModal} onOpenChange={setShowResetModal}>
                <DialogContent className="max-w-md">
                    <DialogHeader className="text-center sm:text-center">
                        <div className="mx-auto mb-3 flex size-14 items-center justify-center rounded-full bg-destructive/10 text-destructive">
                            <Trash size={26} weight="bold" />
                        </div>
                        <DialogTitle className="text-center text-lg font-bold text-foreground">
                            Konfirmasi Reset Pemenang
                        </DialogTitle>
                        <DialogDescription className="text-center text-xs text-muted-foreground leading-relaxed mt-1">
                            Apakah Anda yakin ingin menghapus seluruh data pemenang yang sudah sah? Tindakan ini tidak dapat dibatalkan dan seluruh kuota hadiah akan dikembalikan.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter className="sm:justify-center gap-3 mt-4">
                        <Button variant="outline" className="px-6" onClick={() => setShowResetModal(false)}>
                            Batal
                        </Button>
                        <Button variant="destructive" className="px-6" onClick={handleResetAllWinners}>
                            Konfirmasi
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Cancel Roll Dialog (Exact layout of Image #1) */}
            <Dialog open={showCancelRollDialog} onOpenChange={setShowCancelRollDialog}>
                <DialogContent className="max-w-md">
                    <DialogHeader className="text-center sm:text-center">
                        <div className="mx-auto mb-3 flex size-14 items-center justify-center rounded-full bg-amber-500/10 text-amber-600">
                            <ArrowCounterClockwise size={26} weight="bold" />
                        </div>
                        <DialogTitle className="text-center text-lg font-bold text-foreground">
                            Konfirmasi Undi Ulang
                        </DialogTitle>
                        <DialogDescription className="text-center text-xs text-muted-foreground leading-relaxed mt-1">
                            Apakah Anda yakin ingin membatalkan hasil undian sementara ini? Layar undian akan dikembalikan ke status siap diundi.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter className="sm:justify-center gap-3 mt-4">
                        <Button variant="outline" className="px-6" onClick={() => setShowCancelRollDialog(false)}>
                            Batal
                        </Button>
                        <Button variant="destructive" className="px-6 bg-amber-600 hover:bg-amber-500 text-white border-transparent" onClick={confirmCancelRoll}>
                            Konfirmasi
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Cancel Confirmed Winner Dialog (Exact layout of Image #1) */}
            <Dialog open={winnerToCancel !== null} onOpenChange={(open) => !open && setWinnerToCancel(null)}>
                <DialogContent className="max-w-md">
                    <DialogHeader className="text-center sm:text-center">
                        <div className="mx-auto mb-3 flex size-14 items-center justify-center rounded-full bg-destructive/10 text-destructive">
                            <Trash size={26} weight="bold" />
                        </div>
                        <DialogTitle className="text-center text-lg font-bold text-foreground">
                            Konfirmasi Pembatalan Pemenang
                        </DialogTitle>
                        <DialogDescription className="text-center text-xs text-muted-foreground leading-relaxed mt-1">
                            Apakah Anda yakin ingin membatalkan pemenang <strong className="text-foreground">{winnerToCancel?.nama_pemilik}</strong> (<span className="font-mono font-bold text-foreground">{winnerToCancel?.tnkb}</span>)? Kuota hadiah <strong className="text-foreground">{winnerToCancel?.prize_name}</strong> akan dikembalikan.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter className="sm:justify-center gap-3 mt-4">
                        <Button variant="outline" className="px-6" onClick={() => setWinnerToCancel(null)}>
                            Batal
                        </Button>
                        <Button variant="destructive" className="px-6" onClick={confirmCancelWinner}>
                            Konfirmasi
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
            {/* Modal Pengesahan Pemenang & Verifikasi Dewan Saksi */}
            <Dialog open={showConfirmModal} onOpenChange={setShowConfirmModal}>
                <DialogContent className="w-[calc(100vw-2rem)] sm:max-w-2xl lg:max-w-3xl max-h-[95vh] overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden p-5 sm:p-6">
                    <DialogHeader className="text-start space-y-0.5 pb-2.5 border-b border-border">
                        <DialogTitle className="text-base sm:text-lg font-semibold text-foreground">
                            Pengesahan Pemenang & Verifikasi Saksi
                        </DialogTitle>
                        <DialogDescription className="text-xs text-muted-foreground leading-relaxed">
                            Verifikasi keabsahan data pemenang bersama 4 unsur saksi resmi sesuai ketentuan Undian Gratis Berhadiah (UGB).
                        </DialogDescription>
                    </DialogHeader>

                    {currentCandidate && selectedPrize && (
                        <div className="space-y-3 pt-0.5 text-start">
                            {/* Ringkasan Calon Pemenang */}
                            <div className="p-3 sm:p-3.5 rounded-lg border border-border bg-muted/20 space-y-2">
                                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-2">
                                    <div>
                                        <span className="text-[11px] font-medium text-muted-foreground block">Hadiah yang Dimenangkan</span>
                                        <div className="flex items-center gap-1.5">
                                            <span className="text-sm font-bold text-foreground">{selectedPrize.name}</span>
                                            {currentDrawResult?.unit_number && selectedPrize.total_quantity > 1 && (
                                                <span className="text-xs font-semibold text-muted-foreground">Unit {currentDrawResult.unit_number}</span>
                                            )}
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        {currentDrawResult?.winner_type === 'cadangan_1' ? (
                                            <Badge className="text-xs font-semibold uppercase tracking-wider bg-blue-100 text-blue-800 border-blue-300">
                                                Cadangan 1
                                            </Badge>
                                        ) : currentDrawResult?.winner_type === 'cadangan_2' ? (
                                            <Badge className="text-xs font-semibold uppercase tracking-wider bg-purple-100 text-purple-800 border-purple-300">
                                                Cadangan 2
                                            </Badge>
                                        ) : (
                                            <Badge className="text-xs font-semibold uppercase tracking-wider bg-emerald-100 text-emerald-800 border-emerald-300">
                                                Pemenang Utama
                                            </Badge>
                                        )}
                                        <Badge variant="outline" className="text-xs font-semibold uppercase tracking-wider text-primary border-primary/30 bg-primary/5">
                                            Kategori {selectedPrize.category}
                                        </Badge>
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-0.5">
                                    <div>
                                        <span className="text-[11px] text-muted-foreground block">Plat Nomor (TNKB)</span>
                                        <span className="font-mono text-base font-bold text-foreground tracking-wider">{currentCandidate.tnkb}</span>
                                    </div>
                                    <div>
                                        <span className="text-[11px] text-muted-foreground block">Nama Pemilik</span>
                                        <span className="text-xs sm:text-sm font-semibold text-foreground">{currentCandidate.nama_pemilik}</span>
                                    </div>
                                    <div>
                                        <span className="text-[11px] text-muted-foreground block">Alamat</span>
                                        <span className="text-xs text-muted-foreground line-clamp-1 leading-relaxed" title={currentCandidate.alamat}>{currentCandidate.alamat}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Checklist Dewan Saksi Resmi (2x2 Grid) */}
                            <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <span className="text-xs font-semibold text-foreground">Verifikasi Kehadiran Saksi Resmi (4 Pihak)</span>
                                    <span className="text-[11px] text-muted-foreground font-normal">Wajib disaksikan minimal 1 pihak</span>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                    {/* 1. Dinsos */}
                                    <div className="p-2.5 rounded-lg border border-border bg-background space-y-1 shadow-2xs">
                                        <label className="flex items-center gap-2 cursor-pointer select-none">
                                            <input
                                                type="checkbox"
                                                checked={witnessDinsos.checked}
                                                onChange={(e) => setWitnessDinsos(prev => ({ ...prev, checked: e.target.checked }))}
                                                className="size-4 rounded border-border text-primary focus:ring-primary cursor-pointer"
                                            />
                                            <span className="text-xs font-semibold text-foreground">1. Dinas Sosial (Dinsos)</span>
                                        </label>
                                        <Input
                                            type="text"
                                            value={witnessDinsos.name}
                                            onChange={(e) => setWitnessDinsos(prev => ({ ...prev, name: e.target.value }))}
                                            placeholder="Nama Perwakilan Dinas Sosial"
                                            className="text-xs h-8 bg-muted/10"
                                            disabled={!witnessDinsos.checked}
                                        />
                                    </div>

                                    {/* 2. Notaris */}
                                    <div className="p-2.5 rounded-lg border border-border bg-background space-y-1 shadow-2xs">
                                        <label className="flex items-center gap-2 cursor-pointer select-none">
                                            <input
                                                type="checkbox"
                                                checked={witnessNotaris.checked}
                                                onChange={(e) => setWitnessNotaris(prev => ({ ...prev, checked: e.target.checked }))}
                                                className="size-4 rounded border-border text-primary focus:ring-primary cursor-pointer"
                                            />
                                            <span className="text-xs font-semibold text-foreground">2. Notaris (PPAT)</span>
                                        </label>
                                        <Input
                                            type="text"
                                            value={witnessNotaris.name}
                                            onChange={(e) => setWitnessNotaris(prev => ({ ...prev, name: e.target.value }))}
                                            placeholder="Nama Notaris Pembuat Akta"
                                            className="text-xs h-8 bg-muted/10"
                                            disabled={!witnessNotaris.checked}
                                        />
                                    </div>

                                    {/* 3. Kepolisian */}
                                    <div className="p-2.5 rounded-lg border border-border bg-background space-y-1 shadow-2xs">
                                        <label className="flex items-center gap-2 cursor-pointer select-none">
                                            <input
                                                type="checkbox"
                                                checked={witnessPolisi.checked}
                                                onChange={(e) => setWitnessPolisi(prev => ({ ...prev, checked: e.target.checked }))}
                                                className="size-4 rounded border-border text-primary focus:ring-primary cursor-pointer"
                                            />
                                            <span className="text-xs font-semibold text-foreground">3. Kepolisian RI (Polres)</span>
                                        </label>
                                        <Input
                                            type="text"
                                            value={witnessPolisi.name}
                                            onChange={(e) => setWitnessPolisi(prev => ({ ...prev, name: e.target.value }))}
                                            placeholder="Nama / Pangkat Perwakilan Polres"
                                            className="text-xs h-8 bg-muted/10"
                                            disabled={!witnessPolisi.checked}
                                        />
                                    </div>

                                    {/* 4. Panitia Samsat / BPKAD */}
                                    <div className="p-2.5 rounded-lg border border-border bg-background space-y-1 shadow-2xs">
                                        <label className="flex items-center gap-2 cursor-pointer select-none">
                                            <input
                                                type="checkbox"
                                                checked={witnessPanitia.checked}
                                                onChange={(e) => setWitnessPanitia(prev => ({ ...prev, checked: e.target.checked }))}
                                                className="size-4 rounded border-border text-primary focus:ring-primary cursor-pointer"
                                            />
                                            <span className="text-xs font-semibold text-foreground">4. Panitia (Samsat / BPKAD)</span>
                                        </label>
                                        <Input
                                            type="text"
                                            value={witnessPanitia.name}
                                            onChange={(e) => setWitnessPanitia(prev => ({ ...prev, name: e.target.value }))}
                                            placeholder="Nama Ketua / Perwakilan Panitia"
                                            className="text-xs h-8 bg-muted/10"
                                            disabled={!witnessPanitia.checked}
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Catatan Tambahan */}
                            <div className="space-y-1">
                                <label className="text-[11px] font-medium text-muted-foreground">Catatan Verifikasi (Opsional)</label>
                                <Input
                                    type="text"
                                    value={confirmNotes}
                                    onChange={(e) => setConfirmNotes(e.target.value)}
                                    placeholder="Contoh: Berkas identitas valid, disetujui dewan saksi."
                                    className="text-xs h-8"
                                />
                            </div>

                            <DialogFooter className="sm:justify-end gap-2 pt-2.5 border-t border-border">
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setShowConfirmModal(false)}
                                    disabled={confirmingWinner}
                                >
                                    Batal
                                </Button>
                                <Button
                                    type="button"
                                    size="sm"
                                    onClick={handleConfirmWinner}
                                    disabled={confirmingWinner || (!witnessDinsos.checked && !witnessNotaris.checked && !witnessPolisi.checked && !witnessPanitia.checked)}
                                    className="bg-emerald-600 text-white hover:bg-emerald-500 font-semibold px-5 cursor-pointer"
                                >
                                    {confirmingWinner ? 'Mengesahkan...' : 'Sahkan Pemenang Resmi'}
                                </Button>
                            </DialogFooter>
                        </div>
                    )}
                </DialogContent>
            </Dialog>
        </PanelLayout>
    );
}
