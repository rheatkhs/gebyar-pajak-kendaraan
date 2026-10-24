import React, { useState, useEffect, useRef } from 'react';
import { Head, Link } from '@inertiajs/react';
import axios from 'axios';
import { 
    Trophy, 
    Play, 
    Square, 
    CheckCircle2, 
    RotateCcw, 
    ExternalLink, 
    FileText, 
    Upload, 
    AlertTriangle, 
    Car, 
    Users, 
    ShieldCheck, 
    Radio, 
    Volume2, 
    VolumeX,
    Trash2,
    RefreshCw,
    Info,
    Edit3
} from 'lucide-react';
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

export default function Operator({ prizes: initialPrizes, stats: initialStats, recentWinners: initialWinners, recentLogs: initialLogs }: OperatorPageProps) {
    const [prizes, setPrizes] = useState<Prize[]>(initialPrizes);
    const [stats, setStats] = useState(initialStats);
    const [recentWinners, setRecentWinners] = useState<Winner[]>(initialWinners);
    const [selectedPrize, setSelectedPrize] = useState<Prize | null>(initialPrizes.find(p => p.remaining_quantity > 0 && p.is_active) || initialPrizes[0] || null);

    // Roll state
    const [isRolling, setIsRolling] = useState<boolean>(false);
    const [currentCandidate, setCurrentCandidate] = useState<Participant | null>(null);
    const [currentAuditSignature, setCurrentAuditSignature] = useState<string>('');
    const [currentSamplePool, setCurrentSamplePool] = useState<Participant[]>([]);
    const [loadingDraw, setLoadingDraw] = useState<boolean>(false);
    const [confirmingWinner, setConfirmingWinner] = useState<boolean>(false);

    // Verification checklist
    const [witnessNotaris, setWitnessNotaris] = useState<boolean>(true);
    const [witnessPolisi, setWitnessPolisi] = useState<boolean>(true);
    const [witnessDinsos, setWitnessDinsos] = useState<boolean>(true);
    const [verificationNotes, setVerificationNotes] = useState<string>('');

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
        const unsubscribe = sync.subscribe((msg: BroadcastMessage) => {
            if (msg.type === 'STAGE_PONG') {
                setStageConnected(true);
            }
        });

        // Ping stage periodically
        const pingInterval = setInterval(() => {
            sync.send({ type: 'STAGE_PING', payload: { timestamp: Date.now() } });
        }, 3000);

        return () => {
            unsubscribe();
            clearInterval(pingInterval);
        };
    }, []);

    // Show temporary feedback toast
    const showToast = (text: string, type: 'success' | 'error' = 'success') => {
        setStatusMessage({ text, type });
        setTimeout(() => setStatusMessage(null), 4000);
    };

    // Handle select prize
    const handleSelectPrize = (prize: Prize) => {
        if (isRolling) {
            alert('Tidak dapat mengganti hadiah saat roll sedang berlangsung!');
            return;
        }
        setSelectedPrize(prize);
        setCurrentCandidate(null);
        setCurrentAuditSignature('');
        sync.send({ type: 'SELECT_PRIZE', payload: { prize } });
    };

    // 1. START ROLL
    const handleStartRoll = async () => {
        if (!selectedPrize) {
            showToast('Pilih hadiah yang akan diundi terlebih dahulu!', 'error');
            return;
        }
        if (selectedPrize.remaining_quantity <= 0) {
            showToast(`Kuota hadiah ${selectedPrize.name} sudah habis!`, 'error');
            return;
        }
        if (stats.eligible_count <= 0) {
            showToast('Tidak ada peserta yang memenuhi syarat untuk diundi!', 'error');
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

                // Play sound & broadcast to stage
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

                showToast(`Roll panggung dimulai untuk ${selectedPrize.name}!`);
            }
        } catch (err: unknown) {
            let msg = 'Gagal melakukan pengundian acak.';
            if (axios.isAxiosError(err) && err.response?.data?.message) {
                msg = err.response.data.message;
            }
            showToast(msg, 'error');
        } finally {
            setLoadingDraw(false);
        }
    };

    // 2. STOP ROLL / LOCK ON STAGE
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

        showToast(`Pemenang sementara terkunci pada layar panggung: ${currentCandidate.tnkb}`);
    };

    // 3. CONFIRM & OFFICIALLY LOCK WINNER
    const handleConfirmWinner = async () => {
        if (!currentCandidate || !selectedPrize) return;
        if (!witnessNotaris || !witnessPolisi || !witnessDinsos) {
            const proceed = confirm('Perhatian: Salah satu saksi belum dicentang! Lanjutkan pengesahan?');
            if (!proceed) return;
        }

        setConfirmingWinner(true);
        try {
            const resp = await axios.post<{ success: boolean; winner: Winner; message: string }>('/operator/confirm', {
                prize_id: selectedPrize.id,
                participant_id: currentCandidate.id,
                notes: verificationNotes || 'Diverifikasi sah oleh Notaris, Kepolisian, dan Dinsos.',
            });

            if (resp.data.success && resp.data.winner) {
                const newWinner = resp.data.winner;

                // Update local prizes
                setPrizes(prev => prev.map(p => {
                    if (p.id === selectedPrize.id) {
                        return { ...p, remaining_quantity: Math.max(0, p.remaining_quantity - 1) };
                    }
                    return p;
                }));

                // Update selected prize
                setSelectedPrize(prev => prev ? { ...prev, remaining_quantity: Math.max(0, prev.remaining_quantity - 1) } : null);

                // Update stats
                setStats(prev => ({
                    ...prev,
                    eligible_count: Math.max(0, prev.eligible_count - 1),
                    winner_count: prev.winner_count + 1,
                }));

                // Add to recent winners
                setRecentWinners(prev => [newWinner, ...prev]);

                // Play celebration & broadcast to stage
                sound.playFanfare();
                sync.send({
                    type: 'CONFIRM_WINNER',
                    payload: { winner: newWinner },
                });

                showToast(`Pemenang ${newWinner.tnkb} resmi disahkan!`);
                setCurrentCandidate(null);
                setCurrentAuditSignature('');
                setVerificationNotes('');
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

    // 4. CANCEL / RE-ROLL
    const handleCancelRoll = () => {
        if (!confirm('Batalkan hasil undian ini dan kembalikan ke status siap putar?')) return;

        setIsRolling(false);
        setCurrentCandidate(null);
        setCurrentAuditSignature('');
        sound.stopDrumroll();

        sync.send({ type: 'RESET_DISPLAY' });
        showToast('Hasil undian dibatalkan. Siap untuk undian ulang.');
    };

    // 5. CANCEL CONFIRMED WINNER FROM HISTORY
    const handleCancelConfirmedWinner = async (winner: Winner) => {
        const reason = prompt(`Masukkan alasan pembatalan pemenang ${winner.tnkb} (${winner.nama_pemilik}):`, 'Diskualifikasi verifikasi berkas');
        if (!reason) return;

        try {
            const resp = await axios.post<{ success: boolean; message: string }>(`/operator/cancel/${winner.id}`, {
                reason,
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
                showToast(`Pemenang ${winner.tnkb} telah dibatalkan.`);
            }
        } catch (err: unknown) {
            let msg = 'Gagal membatalkan pemenang.';
            if (axios.isAxiosError(err) && err.response?.data?.message) {
                msg = err.response.data.message;
            }
            showToast(msg, 'error');
        }
    };

    // Reset All Winners
    const handleResetAllWinners = async () => {
        if (!confirm('PERINGATAN: Apakah Anda yakin ingin mengosongkan SELURUH data pemenang dan mengembalikan kuota semua hadiah?')) return;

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
                showToast('Seluruh riwayat pemenang berhasil direset!');
            }
        } catch {
            showToast('Gagal mereset data pemenang.', 'error');
        }
    };

    // Handle Excel Import
    const handleUploadExcel = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!importFile) {
            alert('Pilih file Excel (.xlsx / .xls / .csv) terlebih dahulu!');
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
                showToast(`Berhasil mengimpor ${resp.data.stats.total_inserted} data Wajib Pajak!`);
            }
        } catch (err: unknown) {
            let msg = 'Gagal mengimpor file Excel.';
            if (axios.isAxiosError(err) && err.response?.data?.message) {
                msg = err.response.data.message;
            }
            showToast(msg, 'error');
        } finally {
            setImportLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
            <Head title="Control Panel Operator - Gebyar Pajak Kendaraan" />

            {/* Top Navigation Bar */}
            <header className="bg-slate-900/90 border-b border-slate-800 backdrop-blur-md sticky top-0 z-40 px-6 py-3.5 flex items-center justify-between shadow-lg">
                <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center shadow-md shadow-amber-500/20 text-slate-950 font-black">
                        <Trophy className="h-5 w-5" />
                    </div>
                    <div>
                        <h1 className="text-lg font-black tracking-tight text-white flex items-center gap-2">
                            PANEL OPERATOR UNDIAN
                            <span className="text-xs bg-amber-500/20 text-amber-400 border border-amber-500/30 px-2 py-0.5 rounded-full font-mono font-bold">
                                MONITOR 1
                            </span>
                        </h1>
                        <p className="text-xs text-slate-400">Gebyar Hadiah Pajak Kendaraan Bermotor Kota Pekalongan</p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    {/* Stage status */}
                    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-semibold ${
                        stageConnected 
                            ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' 
                            : 'bg-amber-500/10 border-amber-500/30 text-amber-400'
                    }`}>
                        <Radio className={`h-3.5 w-3.5 ${stageConnected ? 'animate-pulse text-emerald-400' : 'text-amber-400'}`} />
                        <span>{stageConnected ? 'Layar Panggung Terhubung' : 'Layar Panggung Standby'}</span>
                    </div>

                    {/* Mute button */}
                    <button
                        onClick={() => {
                            const muted = sound.toggleMute();
                            setIsMuted(muted);
                        }}
                        className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                        title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
                    >
                        {isMuted ? <VolumeX className="h-4 w-4 text-rose-400" /> : <Volume2 className="h-4 w-4 text-emerald-400" />}
                    </button>

                    {/* Stage link */}
                    <a
                        href="/stage"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-md transition-all active:scale-95"
                    >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Buka Layar Panggung (Monitor 2)
                    </a>

                    {/* Berita acara */}
                    <a
                        href="/berita-acara"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-slate-700 transition-all"
                    >
                        <FileText className="h-3.5 w-3.5 text-blue-400" />
                        Berita Acara
                    </a>
                    {/* Laravilt Admin Panel */}
                    <a
                        href="/admin"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-md transition-all"
                    >
                        <ShieldCheck className="h-3.5 w-3.5 text-indigo-200" />
                        Laravilt Admin Panel
                    </a>
                </div>
            </header>

            {/* Notification Toast */}
            {statusMessage && (
                <div className={`fixed top-16 right-6 z-50 px-4 py-3 rounded-xl shadow-2xl border text-sm font-semibold flex items-center gap-2 animate-bounce ${
                    statusMessage.type === 'error'
                        ? 'bg-rose-950 border-rose-800 text-rose-200'
                        : 'bg-emerald-950 border-emerald-800 text-emerald-200'
                }`}>
                    {statusMessage.type === 'error' ? <AlertTriangle className="h-4 w-4 text-rose-400" /> : <CheckCircle2 className="h-4 w-4 text-emerald-400" />}
                    <span>{statusMessage.text}</span>
                </div>
            )}

            {/* Main Content Layout */}
            <main className="flex-1 p-6 grid grid-cols-12 gap-6 max-w-7xl mx-auto w-full">
                
                {/* Left Column: Stats & Prize Selector (4 cols) */}
                <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
                    {/* Stats Widget */}
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-sm font-black uppercase tracking-wider text-slate-400 flex items-center gap-2">
                                <Users className="h-4 w-4 text-amber-500" />
                                Ringkasan Data Kupon
                            </h2>
                            <button
                                onClick={() => setShowImportModal(true)}
                                className="inline-flex items-center gap-1 text-xs bg-slate-800 hover:bg-slate-700 text-amber-400 font-semibold px-2.5 py-1 rounded-lg border border-slate-700 transition-colors"
                            >
                                <Upload className="h-3 w-3" />
                                Impor Excel
                            </button>
                        </div>

                        <div className="grid grid-cols-3 gap-3">
                            <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800/80">
                                <div className="text-xs text-slate-400">Total Kupon</div>
                                <div className="text-xl font-black text-white mt-1 font-mono">{stats.total_participants.toLocaleString('id-ID')}</div>
                            </div>
                            <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800/80">
                                <div className="text-xs text-emerald-400">Tersedia</div>
                                <div className="text-xl font-black text-emerald-400 mt-1 font-mono">{stats.eligible_count.toLocaleString('id-ID')}</div>
                            </div>
                            <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800/80">
                                <div className="text-xs text-amber-400">Pemenang</div>
                                <div className="text-xl font-black text-amber-400 mt-1 font-mono">{stats.winner_count.toLocaleString('id-ID')}</div>
                            </div>
                        </div>
                    </div>

                    {/* Prize List Widget */}
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex-1 flex flex-col">
                        <div className="flex items-center justify-between mb-3">
                            <h2 className="text-sm font-black uppercase tracking-wider text-slate-400 flex items-center gap-2">
                                <Trophy className="h-4 w-4 text-amber-500" />
                                Alokasi Hadiah
                            </h2>
                            <span className="text-xs text-slate-500 font-mono">Pilih untuk diundi</span>
                        </div>

                        <div className="space-y-2.5 overflow-y-auto max-h-[500px] pr-1">
                            {prizes.map((prize) => {
                                const isSelected = selectedPrize?.id === prize.id;
                                const isExhausted = prize.remaining_quantity <= 0;

                                return (
                                    <div
                                        key={prize.id}
                                        onClick={() => !isExhausted && handleSelectPrize(prize)}
                                        className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                                            isSelected 
                                                ? 'bg-amber-500/10 border-amber-500 text-white shadow-lg shadow-amber-500/10 ring-1 ring-amber-500' 
                                                : isExhausted
                                                ? 'bg-slate-950/40 border-slate-800/60 text-slate-500 opacity-60 cursor-not-allowed'
                                                : 'bg-slate-950/70 border-slate-800 hover:border-slate-700 text-slate-200'
                                        }`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs ${
                                                prize.category === 'utama'
                                                    ? 'bg-gradient-to-br from-amber-500 to-amber-700 text-slate-950 font-black'
                                                    : 'bg-slate-800 text-slate-300'
                                            }`}>
                                                {prize.order_num}
                                            </div>
                                            <div>
                                                <div className="font-bold text-sm flex items-center gap-2">
                                                    {prize.name}
                                                    {prize.category === 'utama' && (
                                                        <span className="text-[10px] bg-amber-500/20 text-amber-300 px-1.5 py-0.2 rounded font-black tracking-wide uppercase">
                                                            UTAMA
                                                        </span>
                                                    )}
                                                </div>
                                                <div className="text-xs text-slate-400">
                                                    Total: {prize.total_quantity} {prize.unit}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="text-right">
                                            <div className={`text-sm font-black font-mono ${
                                                isExhausted ? 'text-rose-400' : 'text-emerald-400'
                                            }`}>
                                                Sisa: {prize.remaining_quantity}
                                            </div>
                                            <div className="text-[10px] text-slate-500">
                                                {isExhausted ? 'Habis Terundi' : 'Tersedia'}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Right Column: Draw Controller & Verification (8 cols) */}
                <div className="col-span-12 lg:col-span-8 flex flex-col gap-6">
                    
                    {/* Active Draw Stage Card */}
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
                        {/* Background decorative glow */}
                        <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

                        <div className="flex items-center justify-between border-b border-slate-800/80 pb-4 mb-6">
                            <div>
                                <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">
                                    Target Hadiah Saat Ini
                                </span>
                                <h3 className="text-2xl font-black text-white flex items-center gap-3 mt-0.5">
                                    {selectedPrize?.name || 'Belum Ada Hadiah Dipilih'}
                                    {selectedPrize?.category === 'utama' && (
                                        <span className="text-xs bg-amber-500 text-slate-950 px-2 py-0.5 rounded font-black">
                                            HADIAH UTAMA
                                        </span>
                                    )}
                                </h3>
                            </div>

                            <div className="text-right">
                                <span className="text-xs text-slate-400">Sisa Kuota Hadiah</span>
                                <div className="text-2xl font-black text-emerald-400 font-mono">
                                    {selectedPrize?.remaining_quantity ?? 0} <span className="text-sm font-normal text-slate-400">{selectedPrize?.unit}</span>
                                </div>
                            </div>
                        </div>

                        {/* Interactive Candidate Display Box */}
                        <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 mb-6 text-center relative">
                            {isRolling ? (
                                <div className="py-8">
                                    <div className="inline-block animate-spin text-amber-500 mb-3">
                                        <RefreshCw className="h-10 w-10" />
                                    </div>
                                    <div className="text-xl font-black text-amber-400 uppercase tracking-wider animate-pulse">
                                        SEDANG MENGACAK DI LAYAR PANGGUNG...
                                    </div>
                                    <p className="text-xs text-slate-400 mt-2">
                                        Algoritma CSPRNG backend sedang menjalankan animasi slot machine di Monitor 2.
                                    </p>
                                </div>
                            ) : currentCandidate ? (
                                <div className="py-2 animate-fadeIn">
                                    <div className="inline-block px-3 py-1 bg-amber-500/20 text-amber-400 text-xs font-bold rounded-full mb-3 border border-amber-500/30">
                                        KANDIDAT TERKUNCI (MENUNGGU VERIFIKASI SAKSI)
                                    </div>
                                    <div className="text-4xl md:text-5xl font-black text-white font-mono tracking-wider text-amber-400">
                                        {currentCandidate.tnkb}
                                    </div>
                                    <div className="text-2xl font-bold text-slate-100 mt-2">
                                        {currentCandidate.nama_pemilik}
                                    </div>
                                    <div className="text-sm text-slate-400 mt-1 max-w-lg mx-auto">
                                        {currentCandidate.alamat}
                                    </div>

                                    {currentAuditSignature && (
                                        <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-center gap-2 text-[11px] text-slate-500 font-mono">
                                            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                                            <span>HMAC SHA-256 Audit: {currentAuditSignature.substring(0, 24)}...</span>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <div className="py-10 text-slate-500">
                                    <Car className="h-12 w-12 mx-auto mb-2 opacity-30 text-amber-500" />
                                    <p className="font-semibold text-slate-400">Siap untuk melakukan pengundian</p>
                                    <p className="text-xs text-slate-500 mt-1">Tekan tombol <span className="text-amber-400 font-bold">Mulai Roll</span> di bawah untuk memulai visualisasi panggung.</p>
                                </div>
                            )}
                        </div>

                        {/* Action Buttons */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                            <button
                                onClick={handleStartRoll}
                                disabled={isRolling || loadingDraw || (selectedPrize?.remaining_quantity ?? 0) <= 0}
                                className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-sm shadow-lg shadow-amber-500/20 disabled:opacity-40 disabled:cursor-not-allowed transition-all active:scale-95"
                            >
                                <Play className="h-4 w-4 fill-slate-950" />
                                {loadingDraw ? 'Mengundi...' : 'Mulai Roll'}
                            </button>

                            <button
                                onClick={handleStopRoll}
                                disabled={!isRolling}
                                className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-black text-sm shadow-lg shadow-rose-600/20 disabled:opacity-40 disabled:cursor-not-allowed transition-all active:scale-95"
                            >
                                <Square className="h-4 w-4 fill-white" />
                                Stop / Kunci
                            </button>

                            <button
                                onClick={handleConfirmWinner}
                                disabled={!currentCandidate || isRolling || confirmingWinner}
                                className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-sm shadow-lg shadow-emerald-600/20 disabled:opacity-40 disabled:cursor-not-allowed transition-all active:scale-95"
                            >
                                <CheckCircle2 className="h-4 w-4" />
                                {confirmingWinner ? 'Mengesahkan...' : 'Sahkan Pemenang'}
                            </button>

                            <button
                                onClick={handleCancelRoll}
                                disabled={!currentCandidate && !isRolling}
                                className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-sm border border-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                            >
                                <RotateCcw className="h-4 w-4" />
                                Batalkan / Ulang
                            </button>
                        </div>
                    </div>

                    {/* Witness Verification Panel */}
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
                        <div className="flex items-center justify-between mb-3 border-b border-slate-800 pb-2">
                            <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 flex items-center gap-2">
                                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                                Panel Verifikasi Saksi & Notaris
                            </h3>
                            <span className="text-[11px] text-slate-500">Keterangan resmi berita acara</span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
                            <label className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-950/70 border border-slate-800 cursor-pointer select-none">
                                <input
                                    type="checkbox"
                                    checked={witnessNotaris}
                                    onChange={(e) => setWitnessNotaris(e.target.checked)}
                                    className="w-4 h-4 rounded text-amber-500 focus:ring-amber-500 bg-slate-800 border-slate-700"
                                />
                                <span className="text-xs font-semibold text-slate-200">Saksi Notaris</span>
                            </label>

                            <label className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-950/70 border border-slate-800 cursor-pointer select-none">
                                <input
                                    type="checkbox"
                                    checked={witnessPolisi}
                                    onChange={(e) => setWitnessPolisi(e.target.checked)}
                                    className="w-4 h-4 rounded text-amber-500 focus:ring-amber-500 bg-slate-800 border-slate-700"
                                />
                                <span className="text-xs font-semibold text-slate-200">Saksi Kepolisian</span>
                            </label>

                            <label className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-950/70 border border-slate-800 cursor-pointer select-none">
                                <input
                                    type="checkbox"
                                    checked={witnessDinsos}
                                    onChange={(e) => setWitnessDinsos(e.target.checked)}
                                    className="w-4 h-4 rounded text-amber-500 focus:ring-amber-500 bg-slate-800 border-slate-700"
                                />
                                <span className="text-xs font-semibold text-slate-200">Saksi Dinas Sosial</span>
                            </label>
                        </div>

                        <div>
                            <input
                                type="text"
                                value={verificationNotes}
                                onChange={(e) => setVerificationNotes(e.target.value)}
                                placeholder="Catatan opsional verifikasi berkas atau kondisi fisik KTP/STNK..."
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-amber-500"
                            />
                        </div>
                    </div>

                    {/* Confirmed Winners History Table */}
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex-1">
                        <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-3">
                            <div>
                                <h3 className="text-sm font-black uppercase tracking-wider text-slate-300 flex items-center gap-2">
                                    <Trophy className="h-4 w-4 text-amber-400" />
                                    Daftar Pemenang Sah ({recentWinners.length})
                                </h3>
                                <p className="text-xs text-slate-500">Tercatat resmi dalam Berita Acara Notaris</p>
                            </div>

                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => setShowResetModal(true)}
                                    className="text-xs text-rose-400 hover:text-rose-300 font-semibold px-2.5 py-1 rounded bg-rose-950/40 border border-rose-900/50 transition-colors"
                                >
                                    Reset Pemenang
                                </button>
                                <a
                                    href="/berita-acara/pdf"
                                    className="text-xs bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-3 py-1.5 rounded-lg transition-colors inline-flex items-center gap-1"
                                >
                                    <FileText className="h-3 w-3" />
                                    Cetak PDF
                                </a>
                            </div>
                        </div>

                        <div className="overflow-x-auto max-h-80 overflow-y-auto pr-1">
                            {recentWinners.length === 0 ? (
                                <div className="text-center py-10 text-slate-500 text-xs">
                                    Belum ada pemenang yang disahkan.
                                </div>
                            ) : (
                                <table className="w-full text-left text-xs">
                                    <thead className="bg-slate-950/60 text-slate-400 uppercase tracking-wider font-mono">
                                        <tr>
                                            <th className="py-2.5 px-3">No</th>
                                            <th className="py-2.5 px-3">Hadiah</th>
                                            <th className="py-2.5 px-3">TNKB</th>
                                            <th className="py-2.5 px-3">Nama Pemilik</th>
                                            <th className="py-2.5 px-3">Alamat</th>
                                            <th className="py-2.5 px-3 text-right">Aksi</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-800/60 font-sans">
                                        {recentWinners.map((winner, idx) => (
                                            <tr key={winner.id} className="hover:bg-slate-800/30 transition-colors">
                                                <td className="py-2.5 px-3 font-mono text-slate-500">{idx + 1}</td>
                                                <td className="py-2.5 px-3 font-semibold text-amber-300">
                                                    {winner.prize_name}
                                                </td>
                                                <td className="py-2.5 px-3 font-mono font-bold text-white tracking-wider">
                                                    {winner.tnkb}
                                                </td>
                                                <td className="py-2.5 px-3 font-medium text-slate-200">
                                                    {winner.nama_pemilik}
                                                </td>
                                                <td className="py-2.5 px-3 text-slate-400 max-w-xs truncate">
                                                    {winner.alamat}
                                                </td>
                                                <td className="py-2.5 px-3 text-right">
                                                    <button
                                                        onClick={() => handleCancelConfirmedWinner(winner)}
                                                        className="p-1 rounded hover:bg-rose-950 text-slate-500 hover:text-rose-400 transition-colors"
                                                        title="Batalkan Pemenang"
                                                    >
                                                        <Trash2 className="h-3.5 w-3.5" />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    </div>

                </div>
            </main>

            {/* Import Excel Modal */}
            {showImportModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fadeIn">
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl">
                        <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-3">
                            <h3 className="font-black text-white text-base flex items-center gap-2">
                                <Upload className="h-5 w-5 text-amber-500" />
                                Impor Data Wajib Pajak
                            </h3>
                            <button
                                onClick={() => setShowImportModal(false)}
                                className="text-slate-400 hover:text-white"
                            >
                                ✕
                            </button>
                        </div>

                        <form onSubmit={handleUploadExcel} className="space-y-4">
                            <div>
                                <label className="block text-xs font-semibold text-slate-300 mb-1">
                                    Pilih File Excel (.xlsx, .xls, .csv)
                                </label>
                                <input
                                    type="file"
                                    accept=".xlsx,.xls,.csv"
                                    onChange={(e) => setImportFile(e.target.files?.[0] || null)}
                                    className="w-full text-xs text-slate-400 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-amber-500 file:text-slate-950 hover:file:bg-amber-400 cursor-pointer bg-slate-950 p-2 rounded-xl border border-slate-800"
                                />
                                <p className="text-[11px] text-slate-500 mt-1">
                                    Struktur kolom: <span className="font-mono text-amber-400">TNKB</span>, <span className="font-mono text-amber-400">NAMA PEMILIK</span>, <span className="font-mono text-amber-400">ALAMAT</span>.
                                </p>
                            </div>

                            <label className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-950 border border-slate-800 cursor-pointer select-none">
                                <input
                                    type="checkbox"
                                    checked={truncateOnImport}
                                    onChange={(e) => setTruncateOnImport(e.target.checked)}
                                    className="w-4 h-4 rounded text-rose-500 focus:ring-rose-500 bg-slate-800 border-slate-700"
                                />
                                <div className="text-xs">
                                    <div className="font-bold text-rose-400">Kosongkan Data Lama (Reset)</div>
                                    <div className="text-slate-500 text-[10px]">Hapus peserta & pemenang lama sebelum mengimpor</div>
                                </div>
                            </label>

                            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-800">
                                <button
                                    type="button"
                                    onClick={() => setShowImportModal(false)}
                                    className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 transition-colors"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    disabled={importLoading || !importFile}
                                    className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black transition-colors disabled:opacity-50"
                                >
                                    {importLoading ? 'Memproses File...' : 'Mulai Impor'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Reset Confirmation Modal */}
            {showResetModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fadeIn">
                    <div className="bg-slate-900 border border-rose-900/60 rounded-2xl max-w-md w-full p-6 shadow-2xl">
                        <div className="flex items-center gap-3 text-rose-400 mb-3">
                            <AlertTriangle className="h-6 w-6" />
                            <h3 className="font-black text-white text-base">Konfirmasi Reset Pemenang</h3>
                        </div>
                        <p className="text-xs text-slate-300 mb-4 leading-relaxed">
                            Apakah Anda yakin ingin menghapus seluruh data pemenang yang sudah sah?
                            Seluruh kuota hadiah akan dikembalikan ke jumlah awal, dan peserta yang pernah menang akan kembali memenuhi syarat undian.
                        </p>
                        <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-800">
                            <button
                                onClick={() => setShowResetModal(false)}
                                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 transition-colors"
                            >
                                Batal
                            </button>
                            <button
                                onClick={handleResetAllWinners}
                                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-black transition-colors"
                            >
                                Ya, Reset Seluruh Pemenang
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
