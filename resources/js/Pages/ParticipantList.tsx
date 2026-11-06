import React, { useState, useEffect } from 'react';
import { router } from '@inertiajs/react';
import LaraviltPage, { type PageProps } from '@laravilt/panel/pages/laravilt/Page';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { UploadSimple, CheckCircle, Warning } from '@phosphor-icons/react';
import axios from 'axios';

export default function ParticipantList(props: PageProps) {
    const [showModal, setShowModal] = useState<boolean>(false);
    const [importFile, setImportFile] = useState<File | null>(null);
    const [truncateOnImport, setTruncateOnImport] = useState<boolean>(false);
    const [importLoading, setImportLoading] = useState<boolean>(false);
    const [previewLoading, setPreviewLoading] = useState<boolean>(false);
    const [previewData, setPreviewData] = useState<{
        total_rows: number;
        valid_rows: number;
        skipped_rows: number;
        preview_data: Array<{ tnkb: string; nama_pemilik: string; alamat: string }>;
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
                preview: {
                    total_rows: number;
                    valid_rows: number;
                    skipped_rows: number;
                    preview_data: Array<{ tnkb: string; nama_pemilik: string; alamat: string }>;
                };
            }>('/operator/import/preview', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });

            if (resp.data.success) {
                setPreviewData(resp.data.preview);
            }
        } catch (err: unknown) {
            let msg = 'Gagal memuat pratinjau berkas.';
            if (axios.isAxiosError(err) && err.response?.data?.message) {
                msg = err.response.data.message;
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

        const formData = new FormData();
        formData.append('file', importFile);
        formData.append('truncate', truncateOnImport ? '1' : '0');

        setImportLoading(true);
        setSuccessMessage(null);
        setErrorMessage(null);

        try {
            const resp = await axios.post<{
                success: boolean;
                message: string;
                stats: { total_processed: number; total_inserted: number; total_count: number };
            }>('/operator/import', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });

            if (resp.data.success) {
                setSuccessMessage(`Berhasil mengimpor ${resp.data.stats.total_inserted} data Wajib Pajak.`);
                setTimeout(() => {
                    setShowModal(false);
                    router.reload();
                }, 1200);
            }
        } catch (err: unknown) {
            let msg = 'Gagal mengimpor berkas.';
            if (axios.isAxiosError(err) && err.response?.data?.message) {
                msg = err.response.data.message;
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
                                    <span className="text-xs text-muted-foreground font-normal">Sampel {previewData.preview_data.length} dari {previewData.valid_rows.toLocaleString()} baris valid</span>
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

                                {previewData.skipped_rows > 0 && (
                                    <div className="text-[11px] text-muted-foreground bg-background/80 p-2.5 rounded-md border border-border/60 leading-relaxed">
                                        <span className="font-semibold text-foreground">Catatan:</span> Sebanyak <strong>{previewData.skipped_rows.toLocaleString()} data dilewati</strong> secara otomatis karena nomor polisi (TNKB) sudah terdaftar pada baris sebelumnya di dalam berkas.
                                    </div>
                                )}
                                {previewData.preview_data.length > 0 && (
                                    <div className="max-h-60 overflow-y-auto overflow-x-auto rounded-lg border border-border bg-background w-full">
                                        <Table className="w-full min-w-[550px]">
                                            <TableHeader>
                                                <TableRow>
                                                    <TableHead className="text-xs py-2 bg-muted/40 font-semibold w-36">TNKB (No. Polisi)</TableHead>
                                                    <TableHead className="text-xs py-2 bg-muted/40 font-semibold w-52">Nama Pemilik</TableHead>
                                                    <TableHead className="text-xs py-2 bg-muted/40 font-semibold">Alamat</TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                {previewData.preview_data.map((row, idx) => (
                                                    <TableRow key={idx}>
                                                        <TableCell className="text-xs font-mono py-2 font-semibold text-foreground whitespace-nowrap">{row.tnkb}</TableCell>
                                                        <TableCell className="text-xs py-2 font-medium max-w-[180px] truncate">{row.nama_pemilik}</TableCell>
                                                        <TableCell className="text-xs text-muted-foreground py-2 max-w-[280px] truncate" title={row.alamat}>{row.alamat}</TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
                                    </div>
                                )}
                            </div>
                        )}

                        <label className="flex items-start gap-3 p-3 rounded-lg border border-border bg-muted/20 hover:bg-muted/30 cursor-pointer transition-colors text-start">
                            <input
                                type="checkbox"
                                checked={truncateOnImport}
                                onChange={(e) => setTruncateOnImport(e.target.checked)}
                                className="mt-0.5 size-4 rounded border-border text-primary focus:ring-primary"
                            />
                            <div className="text-xs space-y-0.5">
                                <div className="font-medium text-foreground">Kosongkan Data Lama (Reset)</div>
                                <div className="text-muted-foreground text-[11px]">Hapus seluruh data peserta & riwayat pemenang sebelum mengimpor</div>
                            </div>
                        </label>

                        <DialogFooter className="sm:justify-end gap-2 pt-3 border-t border-border">
                            <Button type="button" variant="outline" size="sm" onClick={() => setShowModal(false)}>
                                Batal
                            </Button>
                            <Button type="submit" variant="default" size="sm" disabled={importLoading || !importFile || previewLoading}>
                                {importLoading ? 'Memproses Impor...' : 'Mulai Impor Data'}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </>
    );
}
