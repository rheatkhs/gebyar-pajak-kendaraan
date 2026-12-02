import React, { useEffect } from 'react';
import { Head } from '@inertiajs/react';
import { Trophy, MapPin } from '@phosphor-icons/react';

interface KkpdAppreciationWinner {
    rank: 1 | 2 | 3;
    nama_instansi: string;
    alamat: string;
}

const KKPD_WINNERS: KkpdAppreciationWinner[] = [
    {
        rank: 1,
        nama_instansi: 'DINAS KESEHATAN KOTA PEKALONGAN',
        alamat: 'Jl. Jetayu No. 1, Kel. Panjang Wetan, Kec. Pekalongan Utara, Kota Pekalongan',
    },
    {
        rank: 2,
        nama_instansi: 'BADAN PENDAPATAN KEUANGAN DAN ASET DAERAH',
        alamat: 'Jl. Sriwijaya No. 44, Kel. Podosugih, Kec. Pekalongan Barat, Kota Pekalongan',
    },
    {
        rank: 3,
        nama_instansi: 'DINAS PENDIDIKAN KOTA PEKALONGAN',
        alamat: 'Jl. Majapahit No. 7, Kel. Podosugih, Kec. Pekalongan Barat, Kota Pekalongan',
    },
];

export default function StageKkpdWinners() {
    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape' || event.key === 'w' || event.key === 'W') {
                event.preventDefault();
                window.location.href = '/stage/winners';
            } else if (event.key === 'r' || event.key === 'R') {
                event.preventDefault();
                window.location.href = '/stage/resto';
            } else if (event.key === 'h' || event.key === 'H') {
                event.preventDefault();
                window.location.href = '/stage/hotel';
            } else if (event.key === 'k' || event.key === 'K') {
                event.preventDefault();
                window.location.href = '/stage/kkpd';
            } else if (event.key === 'f' || event.key === 'F') {
                event.preventDefault();
                if (!document.fullscreenElement) {
                    document.documentElement.requestFullscreen().catch(() => {});
                } else {
                    document.exitFullscreen().catch(() => {});
                }
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, []);

    return (
        <div className="h-screen max-h-screen min-h-screen w-full bg-slate-50 text-slate-950 flex flex-col justify-between p-4 sm:p-6 lg:p-7 select-none font-sans overflow-hidden relative selection:bg-amber-400 selection:text-slate-950">
            <Head title="Penerima Apresiasi KKPD - Kota Pekalongan" />

            {/* Subtle Architectural Background Grid & Ambient Glow */}
            <div
                className="fixed inset-0 pointer-events-none opacity-40"
                style={{
                    backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
                    backgroundSize: '24px 24px',
                }}
            />
            <div className="fixed -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-amber-200/20 blur-[120px] rounded-full pointer-events-none" />

            <div className="relative z-10 max-w-[1120px] mx-auto w-full h-full flex flex-col justify-between gap-3 sm:gap-4">
                {/* Centered Grand Official Header */}
                <header className="text-center shrink-0 pt-1 pb-1">
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 uppercase tracking-tight leading-tight">
                        Penerima Apresiasi KKPD
                    </h1>
                </header>

                {/* Single Showcase Container matching Resto/Hotel Style */}
                <main className="flex-1 min-h-0 my-1 flex flex-col">
                    <section className="flex flex-col h-full rounded-2xl border-2 border-amber-400/80 bg-gradient-to-b from-amber-50/50 via-white to-white shadow-[0_12px_36px_-10px_rgba(245,158,11,0.12)] p-4 sm:p-5 lg:p-6 justify-between min-h-0">
                        {/* Header Kolom */}
                        <div className="bg-[#0B0F17] text-amber-300 rounded-xl px-5 py-3 border-2 border-amber-400 shadow-sm flex items-center justify-center shrink-0 mb-4">
                            <div className="flex items-center gap-2.5">
                                <Trophy size={24} weight="fill" className="text-amber-400" />
                                <span className="font-black text-base sm:text-lg lg:text-xl tracking-wider uppercase font-mono">
                                    KARTU KREDIT PEMERINTAH DAERAH (OPD / INSTANSI)
                                </span>
                            </div>
                        </div>

                        {/* 3 Baris Pemenang (Peringkat 1, 2, 3) */}
                        <div className="flex flex-col gap-3.5 flex-1 justify-between min-h-0">
                            {KKPD_WINNERS.map((item) => (
                                <WinnerCard key={item.rank} item={item} />
                            ))}
                        </div>
                    </section>
                </main>

                {/* Sleek Grounded Footer */}
                <footer className="shrink-0 text-center py-1">
                    <span className="text-xs font-mono font-bold uppercase tracking-widest text-slate-400">
                        Pekalongan, 3 Desember 2026
                    </span>
                </footer>
            </div>
        </div>
    );
}

function WinnerCard({ item }: { item: KkpdAppreciationWinner }) {
    const isRank1 = item.rank === 1;
    const isRank2 = item.rank === 2;

    return (
        <div
            className={`flex-1 flex flex-col justify-between rounded-xl border p-4 sm:p-5 transition-all duration-200 ${
                isRank1
                    ? 'border-amber-400 bg-amber-50/40 shadow-sm ring-1 ring-amber-400/30'
                    : isRank2
                    ? 'border-slate-300 bg-slate-50/60 shadow-2xs'
                    : 'border-slate-200 bg-white shadow-2xs'
            }`}
        >
            {/* Top row: Rank badge */}
            <div className="flex items-center justify-between">
                <span
                    className={`inline-flex items-center px-3.5 py-0.5 rounded-md text-xs sm:text-sm font-black uppercase tracking-wider font-mono shadow-2xs ${
                        isRank1
                            ? 'bg-amber-400 text-slate-950 border border-amber-500'
                            : isRank2
                            ? 'bg-slate-200 text-slate-800 border border-slate-300'
                            : 'bg-amber-100 text-amber-900 border border-amber-200'
                    }`}
                >
                    {isRank1 ? 'PERINGKAT 1' : isRank2 ? 'PERINGKAT 2' : 'PERINGKAT 3'}
                </span>
            </div>

            {/* Middle: Institution / OPD Name */}
            <div className="my-auto py-1.5">
                <h3 className="font-black text-xl sm:text-2xl lg:text-3xl text-slate-950 uppercase tracking-tight leading-snug line-clamp-1">
                    {item.nama_instansi}
                </h3>
            </div>

            {/* Bottom: Address */}
            <div className="flex items-start gap-1.5 text-xs sm:text-sm font-medium text-slate-600 uppercase leading-snug line-clamp-2">
                <MapPin size={16} weight="fill" className="text-slate-400 shrink-0 mt-0.5" />
                <span className="break-words">{item.alamat}</span>
            </div>
        </div>
    );
}

StageKkpdWinners.layout = (page: React.ReactNode) => page;
