import React, { useState, useEffect } from 'react';
import { router } from '@inertiajs/react';
import LaraviltPage, { type PageProps } from '@laravilt/panel/pages/laravilt/Page';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { UploadSimple, CheckCircle, Warning, CircleNotch } from '@phosphor-icons/react';
import axios from 'axios';

interface PreviewRowItem {
    row?: number;
    tnkb: string;
    nama_pemilik: string;
    alamat: string;
    reason?: string;
}

export default function ParticipantList(props: PageProps) {
    const [showModal, setShowModal] = useState<boolean>(false);
    const [importFile, setImportFile] = useState<File | null>(null);
    const [truncateOnImport, setTruncateOnImport] = useState<boolean>(false);
    const [importLoading, setImportLoading] = useState<boolean>(false);
    const [previewLoading, setPreviewLoading] = useState<boolean>(false);
    const [previewTab, setPreviewTab] = useState<'valid' | 'duplicate'>('valid');
    const [currentPage, setCurrentPage] = useState<number>(1);
    const pageSize = 6;
    const [previewData, setPreviewData] = useState<{
        total_rows: number;
        valid_rows: number;
        skipped_rows: number;
        preview_data: Array<{ row?: number; tnkb: string; nama_pemilik: string; alamat: string }>;
        skipped_data?: Array<{ row: number; tnkb: string; nama_pemilik: string; alamat: string; reason: string }>;
    } | null>(null);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    // Intercept click on the Impor CSV button
    useEffect(() => {
        const handler = (e: MouseEvent) => {
            const btn = (e.target as HTMLElement).closest('button');
            if (btn && (btn.textContent?.includes('Impor CSV') || btn.getAttribute('aria-label')?.includes('Impor CSV') || btn.id === 'btn-trigger-import-csv')) {
                e.preventDefault();
                e.stopPropagation();
                e.stopImmediatePropagation();
                setImportFile(null);
                setPreviewData(null);
                setSuccessMessage(null);
                setErrorMessage(null);
                setShowModal(true);
            }
        };

        document.addEventListener('click', handler, true);
        return () => document.removeEventListener('click', handler, true);
    }, []);

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null;
        setImportFile(file);
        setPreviewData(null);
        setSuccessMessage(null);
        setErrorMessage(null);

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
                    preview_data: Array<{ row?: number; tnkb: string; nama_pemilik: string; alamat: string }>;
                    skipped_data?: Array<{ row: number; tnkb: string; nama_pemilik: string; alamat: string; reason: string }>;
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
                setErrorMessage(resp.data?.message || 'Gagal memproses pratinjau berkas.');
            }
        } catch (err: unknown) {
            let msg = 'Gagal memuat pratinjau berkas.';
            if (axios.isAxiosError(err) && err.response?.data?.message) {
                msg = err.response.data.message;
            } else if (err instanceof Error) {
                msg = err.message;
            }
            setErrorMessage(msg);
        } finally {
            setPreviewLoading(false);
        }
    };

    const handleImport = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!importFile) {
            setErrorMessage('Pilih berkas CSV/Excel terlebih dahulu.');
            return;
        }

        setImportLoading(true);
        setSuccessMessage(null);
        setErrorMessage(null);

        const formData = new FormData();
        formData.append('file', importFile);
        formData.append('truncate', truncateOnImport ? '1' : '0');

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
                setSuccessMessage(`Berhasil mengimpor ${resp.data.stats.total_inserted.toLocaleString()} data Wajib Pajak.`);
                setTimeout(() => {
                    setShowModal(false);
                    router.reload();
                }, 1200);
            } else {
                setErrorMessage(resp.data.message || 'Gagal mengimpor berkas.');
            }
        } catch (err: unknown) {
            let msg = 'Gagal mengimpor berkas.';
            if (axios.isAxiosError(err) && err.response?.data?.message) {
                msg = err.response.data.message;
            } else if (err instanceof Error) {
                msg = err.message;
            }
            setErrorMessage(msg);
        } finally {
            setImportLoading(false);
        }
    };

    return (
        <>
            <LaraviltPage {...props} />

            <Dialog open={showModal} onOpenChange={setShowModal}>
                <DialogContent className="w-[calc(100vw-2rem)] sm:max-w-3xl lg:max-w-4xl max-h-[90vh] overflow-y-auto overflow-x-hidden p-4 sm:p-6 md:p-7">
                    <DialogHeader className="text-start space-y-1 pb-3 border-b border-border">
                        <DialogTitle className="text-base sm:text-lg font-semibold text-foreground">
                            Impor Data Wajib Pajak
                        </DialogTitle>
                        <DialogDescription className="text-xs text-muted-foreground">
                            Unggah berkas CSV atau Excel. Data nomor plat, nama pemilik, dan alamat akan dinormalisasi dan divalidasi secara otomatis.
                        </DialogDescription>
                    </DialogHeader>

                    <form onSubmit={handleImport} className="space-y-4 pt-3">
                        {successMessage && (
                            <div className="flex items-center gap-2 p-3 rounded-md bg-emerald-500/10 text-emerald-600 text-xs font-medium border border-emerald-500/20">
                                <CheckCircle size={16} weight="bold" className="shrink-0" />
                                <span>{successMessage}</span>
                            </div>
                        )}

                        {errorMessage && (
                            <div className="flex items-start gap-2.5 p-3 rounded-md bg-destructive/10 text-destructive text-xs border border-destructive/20 text-start">
                                <Warning size={16} weight="bold" className="shrink-0 mt-0.5" />
                                <span className="leading-relaxed">{errorMessage}</span>
                            </div>
                        )}

                        <div className="space-y-1.5 text-start">
                            <label className="text-xs font-medium text-foreground">Pilih Berkas CSV / Excel</label>
                            <Input
                                type="file"
                                accept=".xlsx,.xls,.csv"
                                onChange={handleFileChange}
                                className="text-xs cursor-pointer bg-background"
                            />
                            <p className="text-[11px] text-muted-foreground">
                                Format didukung: <span className="font-mono text-foreground font-semibold">.csv, .xlsx, .xls</span>. Kolom otomatis dipetakan: <span className="font-mono font-medium text-foreground">TNKB / NO_POLISI, NAMA, ALAMAT</span>.
                            </p>
                        </div>

                        {previewLoading && (
                            <div className="text-center py-6 text-xs text-muted-foreground animate-pulse border border-dashed rounded-lg">
                                Menganalisis berkas dan membersihkan data...
                            </div>
                        )}

                        {previewData && (
                            <div className="space-y-3 border border-border rounded-lg p-3 sm:p-4 bg-muted/20 text-start w-full min-w-0">
                                <div className="text-xs font-semibold text-foreground flex items-center justify-between">
                                    <span>Hasil Pratinjau & Pembersihan Data</span>
                                </div>
                                <div className="grid grid-cols-3 gap-2 sm:gap-3 text-center">
                                    <div className="bg-background p-2.5 sm:p-3 rounded-lg border border-border shadow-xs">
                                        <div className="text-[11px] text-muted-foreground font-medium">Total Baris</div>
                                        <div className="text-base sm:text-lg font-bold text-foreground mt-0.5">{previewData.total_rows.toLocaleString()}</div>
                                    </div>
                                    <div className="bg-background p-2.5 sm:p-3 rounded-lg border border-border shadow-xs">
                                        <div className="text-[11px] text-muted-foreground font-medium">Data Valid (Siap Impor)</div>
                                        <div className="text-base sm:text-lg font-bold text-emerald-600 mt-0.5">{previewData.valid_rows.toLocaleString()}</div>
                                    </div>
                                    <div className="bg-background p-2.5 sm:p-3 rounded-lg border border-border shadow-xs">
                                        <div className="text-[11px] text-muted-foreground font-medium">Dilewati (Duplikat)</div>
                                        <div className="text-base sm:text-lg font-bold text-destructive mt-0.5">{previewData.skipped_rows.toLocaleString()}</div>
                                        <div className="text-[10px] text-muted-foreground">Nomor plat duplikat</div>
                                    </div>
                                </div>

                                {/* Tab selector between Valid and Duplicate Data */}
                                <div className="flex items-center gap-2 pt-1 border-b border-border/80 pb-2">
                                    <button
                                        type="button"
                                        onClick={() => { setPreviewTab('valid'); setCurrentPage(1); }}
                                        className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                                            previewTab === 'valid'
                                                ? 'bg-foreground text-background shadow-xs'
                                                : 'bg-background hover:bg-muted text-muted-foreground border border-border'
                                        }`}
                                    >
                                        Data Valid ({previewData.valid_rows.toLocaleString()})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => { setPreviewTab('duplicate'); setCurrentPage(1); }}
                                        className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                                            previewTab === 'duplicate'
                                                ? 'bg-destructive text-destructive-foreground shadow-xs'
                                                : 'bg-background hover:bg-muted text-muted-foreground border border-border'
                                        }`}
                                    >
                                        Data Duplikat ({previewData.skipped_rows.toLocaleString()})
                                    </button>
                                </div>

                                {previewTab === 'duplicate' && previewData.skipped_rows > 0 && (
                                    <div className="text-[11px] text-muted-foreground bg-background/80 p-2.5 rounded-md border border-border/60 leading-relaxed">
                                        <span className="font-semibold text-foreground">Catatan:</span> Data di bawah ini dilewati karena nomor polisi (TNKB) sudah terdaftar pada baris sebelumnya di dalam berkas.
                                    </div>
                                )}

                                {/* Paginated Table for Valid or Duplicate Data */}
                                {(() => {
                                    const currentItems = previewTab === 'valid'
                                        ? (previewData.preview_data || [])
                                        : (previewData.skipped_data || []);
                                    const totalPages = Math.ceil(currentItems.length / pageSize) || 1;
                                    const paginatedItems = currentItems.slice((currentPage - 1) * pageSize, currentPage * pageSize);

                                    return (
                                        <div className="space-y-2">
                                            <div className="max-h-64 overflow-y-auto overflow-x-auto rounded-lg border border-border bg-background w-full">
                                                <Table className="w-full min-w-[550px]">
                                                    <TableHeader>
                                                        <TableRow>
                                                            <TableHead className="text-xs py-2 bg-muted/40 font-semibold w-24">Baris</TableHead>
                                                            <TableHead className="text-xs py-2 bg-muted/40 font-semibold w-36">TNKB (No. Polisi)</TableHead>
                                                            <TableHead className="text-xs py-2 bg-muted/40 font-semibold w-48">Nama Pemilik</TableHead>
                                                            <TableHead className="text-xs py-2 bg-muted/40 font-semibold">Alamat</TableHead>
                                                            {previewTab === 'duplicate' && (
                                                                <TableHead className="text-xs py-2 bg-muted/40 font-semibold w-56">Keterangan</TableHead>
                                                            )}
                                                        </TableRow>
                                                    </TableHeader>
                                                    <TableBody>
                                                        {paginatedItems.length === 0 ? (
                                                            <TableRow>
                                                                <TableCell colSpan={previewTab === 'duplicate' ? 5 : 4} className="text-center py-6 text-xs text-muted-foreground">
                                                                    Tidak ada data untuk ditampilkan.
                                                                </TableCell>
                                                            </TableRow>
                                                        ) : (
                                                            paginatedItems.map((item: PreviewRowItem, idx: number) => (
                                                                <TableRow key={idx}>
                                                                    <TableCell className="text-xs py-2 font-mono text-muted-foreground">
                                                                        #{item.row || ((currentPage - 1) * pageSize + idx + 1)}
                                                                    </TableCell>
                                                                    <TableCell className="text-xs font-mono py-2 font-semibold text-foreground whitespace-nowrap">
                                                                        {item.tnkb}
                                                                    </TableCell>
                                                                    <TableCell className="text-xs py-2 font-medium max-w-[160px] truncate">
                                                                        {item.nama_pemilik}
                                                                    </TableCell>
                                                                    <TableCell className="text-xs text-muted-foreground py-2 max-w-[240px] truncate" title={item.alamat}>
                                                                        {item.alamat}
                                                                    </TableCell>
                                                                    {previewTab === 'duplicate' && (
                                                                        <TableCell className="text-xs py-2 text-destructive font-medium">
                                                                            {item.reason}
                                                                        </TableCell>
                                                                    )}
                                                                </TableRow>
                                                            ))
                                                        )}
                                                    </TableBody>
                                                </Table>
                                            </div>

                                            {totalPages > 1 && (
                                                <div className="flex items-center justify-between text-xs pt-1 px-1">
                                                    <span className="text-muted-foreground text-[11px]">
                                                        Menampilkan {((currentPage - 1) * pageSize) + 1} - {Math.min(currentPage * pageSize, currentItems.length)} dari {currentItems.length} data
                                                    </span>
                                                    <div className="flex items-center gap-1.5">
                                                        <Button
                                                            type="button"
                                                            variant="outline"
                                                            size="sm"
                                                            className="h-7 text-xs px-2.5"
                                                            disabled={currentPage === 1}
                                                            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                                        >
                                                            Sebelumnya
                                                        </Button>
                                                        <span className="text-[11px] font-medium px-2">
                                                            {currentPage} / {totalPages}
                                                        </span>
                                                        <Button
                                                            type="button"
                                                            variant="outline"
                                                            size="sm"
                                                            className="h-7 text-xs px-2.5"
                                                            disabled={currentPage >= totalPages}
                                                            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                                                        >
                                                            Berikutnya
                                                        </Button>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    );
                                })()}
                            </div>
                        )}
                        {importLoading && (
                            <div className="space-y-2 p-3.5 rounded-lg border border-primary/30 bg-primary/5 text-start animate-in fade-in">
                                <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                                    <CircleNotch size={16} className="animate-spin text-primary shrink-0" />
                                    <span>Memproses dan mengimpor data via OpenSpout streaming...</span>
                                </div>
                                <p className="text-[11px] text-muted-foreground">
                                    Sistem sedang membaca berkas secara streaming dan menyimpan ke database. Mohon tunggu sejenak.
                                </p>
                            </div>
                        )}

                        <label className="flex items-start gap-3 p-3 rounded-lg border border-border bg-muted/20 hover:bg-muted/30 cursor-pointer transition-colors text-start">
                            <input
                                type="checkbox"
                                checked={truncateOnImport}
                                disabled={importLoading}
                                onChange={(e) => setTruncateOnImport(e.target.checked)}
                                className="mt-0.5 size-4 rounded border-border text-primary focus:ring-primary disabled:opacity-50"
                            />
                            <div className="text-xs space-y-0.5">
                                <div className="font-medium text-foreground">Kosongkan Data Lama (Reset)</div>
                                <div className="text-muted-foreground text-[11px]">Hapus seluruh data peserta & riwayat pemenang sebelum mengimpor</div>
                            </div>
                        </label>

                        <DialogFooter className="sm:justify-end gap-2 pt-3 border-t border-border">
                            <Button type="button" variant="outline" size="sm" disabled={importLoading} onClick={() => setShowModal(false)}>
                                Batal
                            </Button>
                            <Button type="submit" variant="default" size="sm" disabled={importLoading || !importFile || previewLoading}>
                                {importLoading ? (
                                    <span className="flex items-center gap-1.5">
                                        <CircleNotch size={14} className="animate-spin" />
                                        <span>Memproses Impor...</span>
                                    </span>
                                ) : (
                                    'Mulai Impor Data'
                                )}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </>
    );
}
