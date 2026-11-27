import React, { useState, useEffect } from 'react';
import { Head } from '@inertiajs/react';
import { CaretLeft, CaretRight } from '@phosphor-icons/react';

const ITEMS_PER_PAGE = 5;

interface RegionalTaxWinner {
    id: number;
    category: 'PAJAK RESTORAN' | 'PAJAK HOTEL' | 'KKPD';
    reference_code: string;
    nama_pemenang: string;
    alamat: string;
    hadiah: string;
    time: string;
    date: string;
}

const SAMPLE_REGIONAL_WINNERS: RegionalTaxWinner[] = [
    {
        id: 1,
        category: 'PAJAK RESTORAN',
        reference_code: 'PAJAK RESTORAN',
        nama_pemenang: 'RM SOP BUNTUT & GARANG ASEM BU LILIS',
        alamat: 'JL. DR. Cipto Mangunkusumo No. 48, Kel. Poncol, Kec. Pekalongan Timur, Kota Pekalongan',
        hadiah: 'SEPEDA MOTOR',
        time: '10:45:12 WIB',
        date: '27 Nov 2026',
    },
    {
        id: 2,
        category: 'PAJAK HOTEL',
        reference_code: 'PAJAK HOTEL',
        nama_pemenang: 'HOTEL SANTIKA PEKALONGAN',
        alamat: 'JL. Gajah Mada Barat No. 7A, Kel. Kramatsari, Kec. Pekalongan Barat, Kota Pekalongan',
        hadiah: 'SMART TV LED 50 INCH',
        time: '10:42:38 WIB',
        date: '27 Nov 2026',
    },
    {
        id: 3,
        category: 'KKPD',
        reference_code: 'KKPD',
        nama_pemenang: 'DINAS KESEHATAN KOTA PEKALONGAN',
        alamat: 'JL. Jetayu No. 1, Kel. Panjang Wetan, Kec. Pekalongan Utara, Kota Pekalongan',
        hadiah: 'LEMARI ES 2 PINTU',
        time: '10:39:05 WIB',
        date: '27 Nov 2026',
    },
    {
        id: 4,
        category: 'PAJAK RESTORAN',
        reference_code: 'PAJAK RESTORAN',
        nama_pemenang: 'NASI MEGONO & SATE HAYAM WURUK',
        alamat: 'JL. Hayam Wuruk No. 112, Kel. Kauman, Kec. Pekalongan Timur, Kota Pekalongan',
        hadiah: 'SEPEDA LISTRIK',
        time: '10:35:44 WIB',
        date: '27 Nov 2026',
    },
    {
        id: 5,
        category: 'PAJAK HOTEL',
        reference_code: 'PAJAK HOTEL',
        nama_pemenang: 'HOTEL HORISON PEKALONGAN',
        alamat: 'JL. Gajah Mada Barat No. 11A, Kel. Tirto, Kec. Pekalongan Barat, Kota Pekalongan',
        hadiah: 'MESIN CUCI FRONT LOADING',
        time: '10:31:19 WIB',
        date: '27 Nov 2026',
    },
    {
        id: 6,
        category: 'KKPD',
        reference_code: 'KKPD',
        nama_pemenang: 'BADAN PENGELOLAAN KEUANGAN DAN ASET DAERAH (BPKAD)',
        alamat: 'JL. Sriwijaya No. 44, Kel. Podosugih, Kec. Pekalongan Barat, Kota Pekalongan',
        hadiah: 'SMART TV LED 43 INCH',
        time: '10:27:50 WIB',
        date: '27 Nov 2026',
    },
    {
        id: 7,
        category: 'PAJAK RESTORAN',
        reference_code: 'PAJAK RESTORAN',
        nama_pemenang: 'KOPI & ROASTERY BATIK KAUMAN',
        alamat: 'JL. Sultan Agung No. 65, Kel. Sugihwaras, Kec. Pekalongan Timur, Kota Pekalongan',
        hadiah: 'SEPEDA GUNUNG (MTB)',
        time: '10:23:15 WIB',
        date: '27 Nov 2026',
    },
    {
        id: 8,
        category: 'PAJAK HOTEL',
        reference_code: 'PAJAK HOTEL',
        nama_pemenang: 'HOTEL DAFAM PEKALONGAN',
        alamat: 'JL. Urip Sumoharjo No. 53, Kel. Podosugih, Kec. Pekalongan Barat, Kota Pekalongan',
        hadiah: 'LEMARI ES 2 PINTU',
        time: '10:19:40 WIB',
        date: '27 Nov 2026',
    },
    {
        id: 9,
        category: 'KKPD',
        reference_code: 'KKPD',
        nama_pemenang: 'DINAS PENDIDIKAN KOTA PEKALONGAN',
        alamat: 'JL. Majapahit No. 7, Kel. Podosugih, Kec. Pekalongan Barat, Kota Pekalongan',
        hadiah: 'MESIN CUCI 2 TABUNG',
        time: '10:15:22 WIB',
        date: '27 Nov 2026',
    },
    {
        id: 10,
        category: 'PAJAK RESTORAN',
        reference_code: 'PAJAK RESTORAN',
        nama_pemenang: 'RM PINDANG TETEL & SOTO TAUTO BANG DUL',
        alamat: 'JL. KH. Mansyur No. 89, Kel. Bendan Kergon, Kec. Pekalongan Barat, Kota Pekalongan',
        hadiah: 'SEPEDA GUNUNG (MTB)',
        time: '10:11:08 WIB',
        date: '27 Nov 2026',
    },
];

export default function StageRegionalWinners() {
    const [winners] = useState<RegionalTaxWinner[]>(SAMPLE_REGIONAL_WINNERS);
    const [currentPage, setCurrentPage] = useState<number>(1);

    const totalPages = Math.max(1, Math.ceil(winners.length / ITEMS_PER_PAGE));
    const safeCurrentPage = Math.min(currentPage, totalPages);
    const startIndex = (safeCurrentPage - 1) * ITEMS_PER_PAGE;
    const paginatedWinners = winners.slice(startIndex, startIndex + ITEMS_PER_PAGE);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                event.preventDefault();
                window.location.href = '/stage';
            } else if (event.key === 'ArrowLeft') {
                event.preventDefault();
                setCurrentPage((prev) => Math.max(1, prev - 1));
            } else if (event.key === 'ArrowRight') {
                event.preventDefault();
                setCurrentPage((prev) => Math.min(totalPages, prev + 1));
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [totalPages]);

    return (
        <div className="min-h-dvh w-full bg-slate-50 text-slate-950 flex flex-col px-6 py-8 sm:px-10 sm:py-10 md:px-14 md:py-12 select-none font-sans relative selection:bg-amber-400 selection:text-slate-950">
            <Head title="Daftar Pemenang Pajak Resto / Hotel / KKPD - Kota Pekalongan" />

            {/* Subtle Architectural Background Grid */}
            <div
                className="fixed inset-0 pointer-events-none opacity-45"
                style={{
                    backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
                    backgroundSize: '24px 24px',
                }}
            />

            <div className="relative z-10 max-w-[1440px] mx-auto w-full flex-1 flex flex-col gap-8">
                {/* Centered Official Event Header */}
                <header className="text-center space-y-2 shrink-0">
                    <p className="text-xs sm:text-base md:text-lg font-extrabold tracking-wider uppercase text-slate-700">
                        Gebyar Pajak Daerah Kota Pekalongan Tahun 2026
                    </p>
                    <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-slate-950 uppercase tracking-tight leading-none">
                        Daftar Pemenang Pajak Resto / Hotel / KKPD
                    </h1>
                </header>

                {/* Official Winners Table (5 Items Per Page) */}
                <main className="flex-1 flex flex-col">
                    <div className="bg-white rounded-2xl border border-slate-200 shadow-[0_20px_48px_-12px_rgba(15,23,42,0.08)] overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b border-slate-800 bg-slate-950 text-white text-xs sm:text-sm font-extrabold uppercase tracking-wider">
                                        <th className="py-4 sm:py-5 px-4 sm:px-6 w-16 text-center">No</th>
                                        <th className="py-4 sm:py-5 px-4 sm:px-6 w-52 whitespace-nowrap">Kategori Pajak</th>
                                        <th className="py-4 sm:py-5 px-4 sm:px-6 w-64 sm:w-80">Nama Pemenang</th>
                                        <th className="py-4 sm:py-5 px-4 sm:px-6 min-w-[300px]">Alamat</th>
                                        <th className="py-4 sm:py-5 px-4 sm:px-6 w-56 whitespace-nowrap">Hadiah</th>
                                        <th className="py-4 sm:py-5 px-4 sm:px-6 w-44 text-right whitespace-nowrap">Waktu Undian</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-200">
                                    {paginatedWinners.map((winner, index) => {
                                        const globalIndex = startIndex + index;
                                        const isLatest = globalIndex === 0;

                                        return (
                                            <tr
                                                key={winner.id}
                                                className={`transition-colors duration-300 align-middle ${
                                                    isLatest
                                                        ? 'bg-amber-50/70'
                                                        : index % 2 === 1
                                                        ? 'bg-slate-50/50'
                                                        : 'bg-white'
                                                }`}
                                            >
                                                {/* Global Sequence Number */}
                                                <td className="py-4 sm:py-5 px-4 sm:px-6 text-center font-mono font-black text-sm sm:text-base text-slate-700 tabular-nums">
                                                    {globalIndex + 1}
                                                </td>

                                                {/* Tax Category Plaque */}
                                                <td className="py-4 sm:py-5 px-4 sm:px-6 whitespace-nowrap">
                                                    <span
                                                        className={`inline-block font-mono font-black text-xs sm:text-sm tracking-wider px-3.5 py-1.5 rounded-lg border-2 tabular-nums shadow-2xs ${
                                                            isLatest
                                                                ? 'bg-[#0B0F17] text-amber-300 border-amber-400'
                                                                : 'bg-[#0B0F17] text-white border-slate-800'
                                                        }`}
                                                    >
                                                        {winner.reference_code}
                                                    </span>
                                                </td>

                                                {/* Winner / Taxpayer Name */}
                                                <td className="py-4 sm:py-5 px-4 sm:px-6">
                                                    <div className="font-black text-slate-950 text-base sm:text-lg tracking-tight uppercase leading-snug">
                                                        {winner.nama_pemenang}
                                                    </div>
                                                </td>

                                                {/* Full Unclamped Address */}
                                                <td className="py-4 sm:py-5 px-4 sm:px-6">
                                                    <div className="font-semibold text-slate-700 text-sm sm:text-base uppercase leading-relaxed whitespace-normal break-words">
                                                        {winner.alamat}
                                                    </div>
                                                </td>

                                                {/* Prize Name */}
                                                <td className="py-4 sm:py-5 px-4 sm:px-6 whitespace-nowrap">
                                                    <span className="inline-flex items-center px-3.5 py-1.5 rounded-lg bg-slate-100 border border-slate-200 text-slate-900 font-extrabold text-xs sm:text-sm uppercase tracking-wide">
                                                        {winner.hadiah}
                                                    </span>
                                                </td>

                                                {/* Drawn Timestamp */}
                                                <td className="py-4 sm:py-5 px-4 sm:px-6 text-right whitespace-nowrap">
                                                    <div className="font-mono font-bold text-sm sm:text-base text-slate-900 tabular-nums">
                                                        {winner.time}
                                                    </div>
                                                    <div className="text-xs font-semibold text-slate-500 tabular-nums mt-0.5">
                                                        {winner.date}
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination Bar (5 Items Per Page) */}
                        {totalPages > 1 && (
                            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-200 bg-slate-50/80 px-6 py-4">
                                <div className="text-xs sm:text-sm font-bold text-slate-600 tabular-nums">
                                    Menampilkan <span className="font-black text-slate-950">{startIndex + 1}</span>–
                                    <span className="font-black text-slate-950">
                                        {Math.min(startIndex + ITEMS_PER_PAGE, winners.length)}
                                    </span>{' '}
                                    dari <span className="font-black text-slate-950">{winners.length}</span> Pemenang
                                </div>

                                <div className="inline-flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                                        disabled={safeCurrentPage <= 1}
                                        aria-label="Halaman Sebelumnya"
                                        className="inline-flex items-center gap-1.5 rounded-xl bg-white border border-slate-200 hover:border-slate-300 px-3.5 py-2 text-xs sm:text-sm font-extrabold text-slate-800 shadow-2xs transition-colors cursor-pointer disabled:opacity-40 disabled:pointer-events-none"
                                    >
                                        <CaretLeft size={15} weight="bold" />
                                        <span>Sebelumnya</span>
                                    </button>

                                    <div className="inline-flex items-center gap-1 px-1">
                                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                                            <button
                                                key={page}
                                                type="button"
                                                onClick={() => setCurrentPage(page)}
                                                className={`h-9 min-w-9 px-2.5 rounded-xl font-mono text-xs sm:text-sm font-black tabular-nums transition-colors cursor-pointer ${
                                                    page === safeCurrentPage
                                                        ? 'bg-slate-950 text-white shadow-xs'
                                                        : 'bg-white border border-slate-200 hover:bg-slate-100 text-slate-700'
                                                }`}
                                            >
                                                {page}
                                            </button>
                                        ))}
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                                        disabled={safeCurrentPage >= totalPages}
                                        aria-label="Halaman Berikutnya"
                                        className="inline-flex items-center gap-1.5 rounded-xl bg-white border border-slate-200 hover:border-slate-300 px-3.5 py-2 text-xs sm:text-sm font-extrabold text-slate-800 shadow-2xs transition-colors cursor-pointer disabled:opacity-40 disabled:pointer-events-none"
                                    >
                                        <span>Berikutnya</span>
                                        <CaretRight size={15} weight="bold" />
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </main>
            </div>
        </div>
    );
}
