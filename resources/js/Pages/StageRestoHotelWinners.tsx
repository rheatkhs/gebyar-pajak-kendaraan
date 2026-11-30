import React, { useState, useEffect } from 'react';
import { Head } from '@inertiajs/react';
import { CaretLeft, CaretRight, Trophy, Storefront, Buildings } from '@phosphor-icons/react';

const ITEMS_PER_PAGE = 6;

type TaxCategory = 'PAJAK RESTORAN' | 'PAJAK HOTEL';
type AwardTier = 'PLATINUM' | 'GOLD' | 'SILVER';

interface RestoHotelTaxWinner {
    id: number;
    category: TaxCategory;
    nama_pemenang: string;
    tier: AwardTier;
    predikat: string;
    alamat: string;
    hadiah: string;
    date: string;
}

const OFFICIAL_APPRECIATION_RECIPIENTS: RestoHotelTaxWinner[] = [
    // --- WAJIB PAJAK RESTORAN ---
    {
        id: 1,
        category: 'PAJAK RESTORAN',
        nama_pemenang: 'SOLARIA',
        tier: 'PLATINUM',
        predikat: 'Wajib Pajak Teladan Utama',
        alamat: 'Plaza Pekalongan Lantai 1, Jl. Nusantara No. 5, Kel. Keputran, Kec. Pekalongan Timur, Kota Pekalongan',
        hadiah: 'PIAGAM & PLAKAT PENGHARGAAN',
        date: '3 Des 2026',
    },
    {
        id: 2,
        category: 'PAJAK RESTORAN',
        nama_pemenang: 'MCDONALDS',
        tier: 'PLATINUM',
        predikat: 'Wajib Pajak Teladan Utama',
        alamat: 'Jl. Urip Sumoharjo No. 1, Kel. Podosugih, Kec. Pekalongan Barat, Kota Pekalongan',
        hadiah: 'PIAGAM & PLAKAT PENGHARGAAN',
        date: '3 Des 2026',
    },
    {
        id: 3,
        category: 'PAJAK RESTORAN',
        nama_pemenang: 'WIZZMIE',
        tier: 'PLATINUM',
        predikat: 'Wajib Pajak Teladan Utama',
        alamat: 'Jl. Urip Sumoharjo No. 45, Kel. Podosugih, Kec. Pekalongan Barat, Kota Pekalongan',
        hadiah: 'PIAGAM & PLAKAT PENGHARGAAN',
        date: '3 Des 2026',
    },
    {
        id: 4,
        category: 'PAJAK RESTORAN',
        nama_pemenang: 'JCO DONUT & COFFEE',
        tier: 'GOLD',
        predikat: 'Wajib Pajak Teladan Madya',
        alamat: 'Plaza Pekalongan Ground Floor, Jl. Nusantara No. 5, Kel. Keputran, Kec. Pekalongan Timur, Kota Pekalongan',
        hadiah: 'PIAGAM & PLAKAT PENGHARGAAN',
        date: '3 Des 2026',
    },
    {
        id: 5,
        category: 'PAJAK RESTORAN',
        nama_pemenang: 'ROTI O STASIUN',
        tier: 'GOLD',
        predikat: 'Wajib Pajak Teladan Madya',
        alamat: 'Area Stasiun Besar Pekalongan, Jl. Gajah Mada No. 10, Kel. Bendan, Kec. Pekalongan Barat, Kota Pekalongan',
        hadiah: 'PIAGAM & PLAKAT PENGHARGAAN',
        date: '3 Des 2026',
    },
    {
        id: 6,
        category: 'PAJAK RESTORAN',
        nama_pemenang: 'RM SARI RAOS',
        tier: 'GOLD',
        predikat: 'Wajib Pajak Teladan Madya',
        alamat: 'Jl. KH. Mansyur No. 120, Kel. Bendan, Kec. Pekalongan Barat, Kota Pekalongan',
        hadiah: 'PIAGAM & PLAKAT PENGHARGAAN',
        date: '3 Des 2026',
    },
    {
        id: 7,
        category: 'PAJAK RESTORAN',
        nama_pemenang: 'RM. MASDUKI',
        tier: 'SILVER',
        predikat: 'Wajib Pajak Teladan Pratama',
        alamat: 'Jl. Jend. Sudirman No. 165, Kel. Sugihwaras, Kec. Pekalongan Timur, Kota Pekalongan',
        hadiah: 'PIAGAM & PLAKAT PENGHARGAAN',
        date: '3 Des 2026',
    },
    {
        id: 8,
        category: 'PAJAK RESTORAN',
        nama_pemenang: 'TERAS BALI',
        tier: 'SILVER',
        predikat: 'Wajib Pajak Teladan Pratama',
        alamat: 'Jl. Dr. Cipto Mangunkusumo No. 24, Kel. Keputran, Kec. Pekalongan Timur, Kota Pekalongan',
        hadiah: 'PIAGAM & PLAKAT PENGHARGAAN',
        date: '3 Des 2026',
    },
    {
        id: 9,
        category: 'PAJAK RESTORAN',
        nama_pemenang: 'CFC PLAZA MATAHARI',
        tier: 'SILVER',
        predikat: 'Wajib Pajak Teladan Pratama',
        alamat: 'Plaza Pekalongan Lantai 2, Jl. Nusantara No. 5, Kel. Keputran, Kec. Pekalongan Timur, Kota Pekalongan',
        hadiah: 'PIAGAM & PLAKAT PENGHARGAAN',
        date: '3 Des 2026',
    },

    // --- WAJIB PAJAK HOTEL ---
    {
        id: 10,
        category: 'PAJAK HOTEL',
        nama_pemenang: 'HOTEL ASTON',
        tier: 'PLATINUM',
        predikat: 'Wajib Pajak Teladan Utama',
        alamat: 'Jl. Hasanudin No. 10, Kel. Sugihwaras, Kec. Pekalongan Timur, Kota Pekalongan',
        hadiah: 'PIAGAM & PLAKAT PENGHARGAAN',
        date: '3 Des 2026',
    },
    {
        id: 11,
        category: 'PAJAK HOTEL',
        nama_pemenang: 'HOTEL SANTIKA',
        tier: 'PLATINUM',
        predikat: 'Wajib Pajak Teladan Utama',
        alamat: 'Jl. Gajah Mada Barat No. 7A, Kel. Kramatsari, Kec. Pekalongan Barat, Kota Pekalongan',
        hadiah: 'PIAGAM & PLAKAT PENGHARGAAN',
        date: '3 Des 2026',
    },
    {
        id: 12,
        category: 'PAJAK HOTEL',
        nama_pemenang: 'HOTEL HOWARD JHONSON',
        tier: 'PLATINUM',
        predikat: 'Wajib Pajak Teladan Utama',
        alamat: 'Jl. Dr. Cipto Mangunkusumo No. 66, Kel. Poncol, Kec. Pekalongan Timur, Kota Pekalongan',
        hadiah: 'PIAGAM & PLAKAT PENGHARGAAN',
        date: '3 Des 2026',
    },
    {
        id: 13,
        category: 'PAJAK HOTEL',
        nama_pemenang: 'HOTEL KHAS',
        tier: 'GOLD',
        predikat: 'Wajib Pajak Teladan Madya',
        alamat: 'Jl. Dr. Cipto Mangunkusumo No. 73, Kel. Poncol, Kec. Pekalongan Timur, Kota Pekalongan',
        hadiah: 'PIAGAM & PLAKAT PENGHARGAAN',
        date: '3 Des 2026',
    },
    {
        id: 14,
        category: 'PAJAK HOTEL',
        nama_pemenang: 'HOTEL NIRWANA',
        tier: 'GOLD',
        predikat: 'Wajib Pajak Teladan Madya',
        alamat: 'Jl. Dr. Wahidin No. 11, Kel. Poncol, Kec. Pekalongan Timur, Kota Pekalongan',
        hadiah: 'PIAGAM & PLAKAT PENGHARGAAN',
        date: '3 Des 2026',
    },
    {
        id: 15,
        category: 'PAJAK HOTEL',
        nama_pemenang: 'HOTEL THE SIDJI',
        tier: 'GOLD',
        predikat: 'Wajib Pajak Teladan Madya',
        alamat: 'Jl. Dr. Cipto Mangunkusumo No. 66, Kel. Poncol, Kec. Pekalongan Timur, Kota Pekalongan',
        hadiah: 'PIAGAM & PLAKAT PENGHARGAAN',
        date: '3 Des 2026',
    },
    {
        id: 16,
        category: 'PAJAK HOTEL',
        nama_pemenang: 'PENGINAPAN ALLEGRIA',
        tier: 'SILVER',
        predikat: 'Wajib Pajak Teladan Pratama',
        alamat: 'Jl. Merpati No. 3, Kel. Kandang Panjang, Kec. Pekalongan Utara, Kota Pekalongan',
        hadiah: 'PIAGAM & PLAKAT PENGHARGAAN',
        date: '3 Des 2026',
    },
    {
        id: 17,
        category: 'PAJAK HOTEL',
        nama_pemenang: 'HOTEL JAYADIPA',
        tier: 'SILVER',
        predikat: 'Wajib Pajak Teladan Pratama',
        alamat: 'Jl. Barito No. 29, Kel. Panjang Wetan, Kec. Pekalongan Utara, Kota Pekalongan',
        hadiah: 'PIAGAM & PLAKAT PENGHARGAAN',
        date: '3 Des 2026',
    },
    {
        id: 18,
        category: 'PAJAK HOTEL',
        nama_pemenang: 'HOTEL DAMAI',
        tier: 'SILVER',
        predikat: 'Wajib Pajak Teladan Pratama',
        alamat: 'Jl. Hayam Wuruk No. 156, Kel. Bendan, Kec. Pekalongan Barat, Kota Pekalongan',
        hadiah: 'PIAGAM & PLAKAT PENGHARGAAN',
        date: '3 Des 2026',
    },
];

export default function StageRestoHotelWinners() {
    const [selectedTab, setSelectedTab] = useState<'ALL' | TaxCategory>('ALL');
    const [currentPage, setCurrentPage] = useState<number>(1);

    const filteredWinners = OFFICIAL_APPRECIATION_RECIPIENTS.filter((item) => {
        if (selectedTab === 'ALL') return true;
        return item.category === selectedTab;
    });

    const totalPages = Math.max(1, Math.ceil(filteredWinners.length / ITEMS_PER_PAGE));
    const safeCurrentPage = Math.min(currentPage, totalPages);
    const startIndex = (safeCurrentPage - 1) * ITEMS_PER_PAGE;
    const paginatedWinners = filteredWinners.slice(startIndex, startIndex + ITEMS_PER_PAGE);

    const handleTabChange = (tab: 'ALL' | TaxCategory) => {
        setSelectedTab(tab);
        setCurrentPage(1);
    };

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                event.preventDefault();
                window.location.href = '/stage/winners';
            } else if (event.key === 'ArrowLeft') {
                event.preventDefault();
                setCurrentPage((prev) => Math.max(1, prev - 1));
            } else if (event.key === 'ArrowRight') {
                event.preventDefault();
                setCurrentPage((prev) => Math.min(totalPages, prev + 1));
            } else if (event.key === 'k' || event.key === 'K') {
                event.preventDefault();
                window.location.href = '/stage/kkpd';
            } else if (event.key === '1') {
                event.preventDefault();
                handleTabChange('ALL');
            } else if (event.key === '2') {
                event.preventDefault();
                handleTabChange('PAJAK RESTORAN');
            } else if (event.key === '3') {
                event.preventDefault();
                handleTabChange('PAJAK HOTEL');
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [totalPages]);

    return (
        <div className="min-h-dvh w-full bg-slate-50 text-slate-950 flex flex-col px-6 py-8 sm:px-10 sm:py-10 md:px-14 md:py-12 select-none font-sans relative selection:bg-amber-400 selection:text-slate-950">
            <Head title="Penerima Apresiasi Pajak Restoran & Hotel - Kota Pekalongan" />

            {/* Subtle Architectural Background Grid */}
            <div
                className="fixed inset-0 pointer-events-none opacity-45"
                style={{
                    backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
                    backgroundSize: '24px 24px',
                }}
            />

            <div className="relative z-10 max-w-[1440px] mx-auto w-full flex-1 flex flex-col gap-6">
                {/* Centered Official Event Header */}
                <header className="text-center space-y-2 shrink-0">
                    <p className="text-xs sm:text-base md:text-lg font-extrabold tracking-wider uppercase text-slate-700">
                        Gebyar Pajak Daerah Kota Pekalongan Tahun 2026
                    </p>
                    <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-slate-950 uppercase tracking-tight leading-none">
                        Penerima Apresiasi Pajak Restoran & Hotel
                    </h1>
                </header>

                {/* Filter Tabs */}
                <div className="flex items-center justify-center gap-2 shrink-0">
                    <button
                        type="button"
                        onClick={() => handleTabChange('ALL')}
                        className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm tracking-wide transition-all cursor-pointer shadow-2xs ${
                            selectedTab === 'ALL'
                                ? 'bg-slate-950 text-white shadow-md'
                                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                        }`}
                    >
                        <Trophy size={18} weight="bold" />
                        <span>Semua ({OFFICIAL_APPRECIATION_RECIPIENTS.length})</span>
                    </button>
                    <button
                        type="button"
                        onClick={() => handleTabChange('PAJAK RESTORAN')}
                        className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm tracking-wide transition-all cursor-pointer shadow-2xs ${
                            selectedTab === 'PAJAK RESTORAN'
                                ? 'bg-amber-500 text-slate-950 font-black shadow-md'
                                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                        }`}
                    >
                        <Storefront size={18} weight="bold" />
                        <span>Pajak Restoran (9)</span>
                    </button>
                    <button
                        type="button"
                        onClick={() => handleTabChange('PAJAK HOTEL')}
                        className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm tracking-wide transition-all cursor-pointer shadow-2xs ${
                            selectedTab === 'PAJAK HOTEL'
                                ? 'bg-cyan-600 text-white font-black shadow-md'
                                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                        }`}
                    >
                        <Buildings size={18} weight="bold" />
                        <span>Pajak Hotel (9)</span>
                    </button>
                </div>

                {/* Official Winners Table (6 Items Per Page) */}
                <main className="flex-1 flex flex-col">
                    <div className="bg-white rounded-2xl border border-slate-200 shadow-[0_20px_48px_-12px_rgba(15,23,42,0.08)] overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b border-slate-800 bg-slate-950 text-white text-xs sm:text-sm font-extrabold uppercase tracking-wider">
                                        <th className="py-4 sm:py-5 px-4 sm:px-6 w-16 text-center">No</th>
                                        <th className="py-4 sm:py-5 px-4 sm:px-6 w-48 whitespace-nowrap">Kategori Pajak</th>
                                        <th className="py-4 sm:py-5 px-4 sm:px-6 w-64 sm:w-72">Wajib Pajak</th>
                                        <th className="py-4 sm:py-5 px-4 sm:px-6 w-60 whitespace-nowrap">Kategori Penghargaan</th>
                                        <th className="py-4 sm:py-5 px-4 sm:px-6 min-w-[280px]">Alamat</th>
                                        <th className="py-4 sm:py-5 px-4 sm:px-6 w-56 whitespace-nowrap">Bentuk Apresiasi</th>
                                        <th className="py-4 sm:py-5 px-4 sm:px-6 w-36 text-right whitespace-nowrap">Tanggal</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-200">
                                    {paginatedWinners.map((winner, index) => {
                                        const globalIndex = startIndex + index;

                                        return (
                                            <tr
                                                key={winner.id}
                                                className={`transition-colors duration-300 align-middle ${
                                                    index % 2 === 1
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
                                                            winner.category === 'PAJAK RESTORAN'
                                                                ? 'bg-[#0B0F17] text-amber-300 border-amber-400'
                                                                : 'bg-[#0B0F17] text-cyan-300 border-cyan-400'
                                                        }`}
                                                    >
                                                        {winner.category}
                                                    </span>
                                                </td>

                                                {/* Winner / Taxpayer Name */}
                                                <td className="py-4 sm:py-5 px-4 sm:px-6">
                                                    <div className="font-black text-slate-950 text-base sm:text-lg tracking-tight uppercase leading-snug">
                                                        {winner.nama_pemenang}
                                                    </div>
                                                </td>

                                                {/* Award Category (Platinum / Gold / Silver) */}
                                                <td className="py-4 sm:py-5 px-4 sm:px-6 whitespace-nowrap">
                                                    <div className="flex flex-col gap-1">
                                                        <span
                                                            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider w-fit border shadow-2xs ${
                                                                winner.tier === 'PLATINUM'
                                                                    ? 'bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-indigo-200 border-indigo-400/60'
                                                                    : winner.tier === 'GOLD'
                                                                    ? 'bg-gradient-to-r from-amber-950 via-yellow-950 to-amber-950 text-amber-300 border-amber-400/70'
                                                                    : 'bg-gradient-to-r from-slate-800 via-zinc-800 to-slate-800 text-slate-200 border-slate-300/60'
                                                            }`}
                                                        >
                                                            <Trophy
                                                                size={14}
                                                                weight="fill"
                                                                className={
                                                                    winner.tier === 'PLATINUM'
                                                                        ? 'text-indigo-300'
                                                                        : winner.tier === 'GOLD'
                                                                        ? 'text-amber-400'
                                                                        : 'text-slate-300'
                                                                }
                                                            />
                                                            <span>Kategori {winner.tier}</span>
                                                        </span>
                                                        <span className="text-[11px] font-bold text-slate-600">
                                                            {winner.predikat}
                                                        </span>
                                                    </div>
                                                </td>

                                                {/* Full Unclamped Address */}
                                                <td className="py-4 sm:py-5 px-4 sm:px-6">
                                                    <div className="font-semibold text-slate-700 text-sm sm:text-base uppercase leading-relaxed whitespace-normal break-words">
                                                        {winner.alamat}
                                                    </div>
                                                </td>

                                                {/* Prize / Appreciation Award */}
                                                <td className="py-4 sm:py-5 px-4 sm:px-6 whitespace-nowrap">
                                                    <span className="inline-flex items-center px-3 py-1.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 font-extrabold text-xs sm:text-sm uppercase tracking-wide">
                                                        {winner.hadiah}
                                                    </span>
                                                </td>

                                                {/* Date */}
                                                <td className="py-4 sm:py-5 px-4 sm:px-6 text-right whitespace-nowrap">
                                                    <div className="font-mono font-bold text-sm sm:text-base text-slate-900 tabular-nums">
                                                        {winner.date}
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination Bar */}
                        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-200 bg-slate-50/80 px-6 py-4">
                            <div className="text-xs sm:text-sm font-bold text-slate-600 tabular-nums">
                                Menampilkan <span className="font-black text-slate-950">{startIndex + 1}</span>–
                                <span className="font-black text-slate-950">
                                    {Math.min(startIndex + ITEMS_PER_PAGE, filteredWinners.length)}
                                </span>{' '}
                                dari <span className="font-black text-slate-950">{filteredWinners.length}</span> Penerima Apresiasi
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
                    </div>
                </main>
            </div>
        </div>
    );
}

StageRestoHotelWinners.layout = (page: React.ReactNode) => page;
