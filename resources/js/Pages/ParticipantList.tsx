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

                    <form onSubmit={handleImport} className="space-y-4 pt-1">
                        {successMessage && (
                            <div className="flex items-center gap-2 p-3 rounded-lg bg-emerald-500/10 text-emerald-600 text-xs font-medium border border-emerald-500/20">
                                <CheckCircle size={16} weight="bold" />
                                <span>{successMessage}</span>
                            </div>
                        )}

                        {errorMessage && (
                            <div className="flex items-center gap-2 p-3 rounded-lg bg-destructive/10 text-destructive text-xs font-medium border border-destructive/20">
                                <Warning size={16} weight="bold" />
                                <span>{errorMessage}</span>
                            </div>
                        )}

                        <div className="space-y-1.5 text-start">
                            <label className="text-xs font-semibold text-foreground">Pilih Berkas CSV / Excel</label>
                            <Input
                                type="file"
                                accept=".xlsx,.xls,.csv"
                                onChange={handleFileChange}
                                className="text-xs cursor-pointer"
                            />
                            <p className="text-[11px] text-muted-foreground">
                                Kolom acuan: <span className="font-mono font-bold text-foreground">TNKB / NO_POLISI</span>, <span className="font-mono font-bold text-foreground">NAMA PEMILIK</span>, <span className="font-mono font-bold text-foreground">ALAMAT</span>.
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
                            <Button type="button" variant="outline" className="px-6" onClick={() => setShowModal(false)}>
                                Batal
                            </Button>
                            <Button type="submit" variant="default" className="px-6" disabled={importLoading || !importFile || previewLoading}>
                                {importLoading ? 'Memproses Impor...' : 'Mulai Impor Data'}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </>
    );
}
