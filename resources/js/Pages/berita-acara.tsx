import React from 'react';
import { Head, Link } from '@inertiajs/react';
import {
    FileText,
    Download,
    Printer,
    ArrowLeft,
    ShieldCheck,
    CheckCircle2,
    Calendar,
    Clock,
    LayoutDashboard
} from 'lucide-react';
import type { Winner } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

interface BeritaAcaraProps {
    winners?: Winner[];
    eventDate?: string;
    eventTime?: string;
    printedAt?: string;
}

export default function BeritaAcara({
    winners = [],
    eventDate = new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }),
    eventTime = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
    printedAt = new Date().toLocaleString('id-ID')
}: BeritaAcaraProps) {
    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="min-h-screen bg-background text-foreground font-sans">
            <Head title="Berita Acara Undian - Gebyar Pajak Kendaraan" />

            {/* Header with Actions */}
            <header className="sticky top-0 z-40 border-b border-border bg-card/90 backdrop-blur-md px-4 sm:px-6 py-3 print:hidden">
                <div className="max-w-5xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Link href="/admin">
                            <Button variant="ghost" size="sm" className="h-8 gap-1.5">
                                <ArrowLeft className="w-4 h-4" />
                                <span>Kembali ke Admin</span>
                            </Button>
                        </Link>
                        <div className="h-4 w-px bg-border" />
                        <div className="flex items-center gap-2">
                            <FileText className="w-4 h-4 text-primary" />
                            <span className="text-sm font-semibold">Berita Acara Resmi</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={handlePrint}
                            className="h-8 gap-1.5"
                        >
                            <Printer className="w-4 h-4" />
                            <span>Cetak</span>
                        </Button>
                        <a href="/berita-acara/pdf" target="_blank" rel="noopener noreferrer">
                            <Button size="sm" className="h-8 gap-1.5">
                                <Download className="w-4 h-4" />
                                <span>Unduh PDF</span>
                            </Button>
                        </a>
                    </div>
                </div>
            </header>

            {/* Document Content */}
            <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 print:p-0 print:max-w-none">
                <Card className="border border-border shadow-sm print:border-none print:shadow-none p-6 sm:p-10 space-y-8 bg-card">
                    {/* Kop Surat Resmi */}
                    <div className="text-center border-b-2 border-foreground/80 pb-6 space-y-1">
                        <h2 className="text-sm font-bold tracking-widest uppercase text-muted-foreground">
                            PEMERINTAH KOTA PEKALONGAN
                        </h2>
                        <h1 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-foreground">
                            BADAN PENGELOLA KEUANGAN DAN ASET DAERAH (BPKAD) KOTA PEKALONGAN
                        </h1>
                        <p className="text-xs text-muted-foreground">
                            Jl. Sriwijaya No.44, Podosugih, Kec. Pekalongan Bar., Kota Pekalongan, Jawa Tengah 51111 &bull; Website: bpkad.pekalongankota.go.id
                        </p>
                        <p className="text-xs font-bold text-foreground pt-1">
                            Bekerjasama dengan UPPD/SAMSAT KOTA PEKALONGAN
                        </p>
                        <p className="text-xs text-muted-foreground">
                            Jl. Gajah Mada Bar. No.125, Tirto, Kec. Pekalongan Bar., Kota Pekalongan, Jawa Tengah 51118
                        </p>
                    </div>

                    {/* Judul Berita Acara */}
                    <div className="text-center space-y-1">
                        <h3 className="text-base sm:text-lg font-bold tracking-tight uppercase underline underline-offset-4">
                            BERITA ACARA PENGUNDIAN HADIAH
                        </h3>
                        <p className="text-xs font-mono text-muted-foreground">
                            Nomor: 973 / BA-UNDIAN / PEKALONGAN / {new Date().getFullYear()}
                        </p>
                    </div>

                    {/* Pembuka */}
                    <div className="text-xs sm:text-sm text-foreground/90 leading-relaxed text-justify space-y-2">
                        <p>
                            Pada hari ini, <strong>{eventDate}</strong> bertempat di Ruang Utama Pemerintah Kota Pekalongan,
                            telah dilaksanakan Pengundian Hadiah <strong>Gebyar Pajak Kendaraan Bermotor</strong> Tahun Anggaran {new Date().getFullYear()} dengan disaksikan oleh pihak Notaris, Kepolisian, Dinas Sosial, dan Pejabat BPKAD Kota Pekalongan.
                        </p>
                        <p>
                            Pengundian dilaksanakan secara terbuka, transparan, dan menggunakan sistem pengacakan digital
                            berbasis Cryptographically Secure Pseudo-Random Number Generator (CSPRNG) yang telah diverifikasi dan diaudit.
                        </p>
                    </div>

                    {/* Tabel Pemenang Sah */}
                    <div className="space-y-3">
                        <div className="flex items-center justify-between">
                            <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                                Lampiran: Daftar Pemenang Sah ({winners.length} Orang)
                            </h4>
                            <span className="text-[11px] font-mono text-muted-foreground">
                                Dicetak: {printedAt}
                            </span>
                        </div>

                        <div className="rounded-lg border border-border overflow-hidden">
                            <Table>
                                <TableHeader>
                                    <TableRow className="bg-muted/30">
                                        <TableHead className="w-10 text-center text-xs font-bold">No</TableHead>
                                        <TableHead className="text-xs font-bold">Hadiah</TableHead>
                                        <TableHead className="text-xs font-bold">Nomor Polisi (TNKB)</TableHead>
                                        <TableHead className="text-xs font-bold">Nama Pemenang</TableHead>
                                        <TableHead className="text-xs font-bold">Alamat</TableHead>
                                        <TableHead className="text-xs font-bold text-center">Waktu Undi</TableHead>
                                        <TableHead className="text-xs font-bold text-center">Status</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {winners.length === 0 ? (
                                        <TableRow>
                                            <TableCell colSpan={7} className="text-center py-8 text-xs text-muted-foreground">
                                                Belum ada pemenang yang disahkan.
                                            </TableCell>
                                        </TableRow>
                                    ) : (
                                        winners.map((w, i) => (
                                            <TableRow key={w.id} className="text-xs">
                                                <TableCell className="text-center font-mono">{i + 1}</TableCell>
                                                <TableCell className="font-semibold text-primary">{w.prize_name}</TableCell>
                                                <TableCell className="font-mono font-bold">{w.tnkb}</TableCell>
                                                <TableCell className="font-medium">{w.nama_pemilik}</TableCell>
                                                <TableCell className="text-muted-foreground truncate max-w-[200px]">{w.alamat}</TableCell>
                                                <TableCell className="text-center font-mono text-muted-foreground">
                                                    {new Date(w.drawn_at).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                                                </TableCell>
                                                <TableCell className="text-center">
                                                    <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                                                        SAH
                                                    </span>
                                                </TableCell>
                                            </TableRow>
                                        ))
                                    )}
                                </TableBody>
                            </Table>
                        </div>
                    </div>

                    {/* Penutup & Tanda Tangan Saksi */}
                    <div className="pt-6 space-y-6">
                        <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed text-justify">
                            Demikian Berita Acara ini dibuat dengan sebenar-benarnya dalam keadaan sehat walafiat tanpa ada paksaan dari pihak manapun untuk dipergunakan sebagaimana mestinya.
                        </p>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center pt-4">
                            <div className="space-y-16">
                                <span className="text-xs font-semibold text-muted-foreground">Saksi Notaris</span>
                                <div>
                                    <div className="border-b border-foreground/60 w-32 mx-auto" />
                                    <span className="text-[11px] text-muted-foreground mt-1 block">Notaris PPAT</span>
                                </div>
                            </div>

                            <div className="space-y-16">
                                <span className="text-xs font-semibold text-muted-foreground">Saksi Kepolisian</span>
                                <div>
                                    <div className="border-b border-foreground/60 w-32 mx-auto" />
                                    <span className="text-[11px] text-muted-foreground mt-1 block">Polres Pekalongan Kota</span>
                                </div>
                            </div>

                            <div className="space-y-16">
                                <span className="text-xs font-semibold text-muted-foreground">Saksi Dinas Sosial</span>
                                <div>
                                    <div className="border-b border-foreground/60 w-32 mx-auto" />
                                    <span className="text-[11px] text-muted-foreground mt-1 block">Dinsos Kota Pekalongan</span>
                                </div>
                            </div>

                            <div className="space-y-16">
                                <span className="text-xs font-semibold text-muted-foreground">Kepala BPKAD</span>
                                <div>
                                    <div className="border-b border-foreground/60 w-32 mx-auto" />
                                    <span className="text-[11px] text-muted-foreground mt-1 block">BPKAD Kota Pekalongan</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </Card>
            </main>
        </div>
    );
}
