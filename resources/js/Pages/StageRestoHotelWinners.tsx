import React, { useEffect } from 'react';
import { Head } from '@inertiajs/react';
import { Trophy, Medal, MapPin } from '@phosphor-icons/react';

type TaxCategory = 'PAJAK RESTORAN' | 'PAJAK HOTEL';
type TaxTier = 'UTAMA' | 'MADYA' | 'PRATAMA';

interface AppreciationWinner {
    rank: 1 | 2 | 3;
    nama_pemenang: string;
    alamat: string;
    hadiah: string;
}

interface CategoryData {
    categoryName: TaxCategory;
    title: string;
    description: string;
    tiers: {
        UTAMA: AppreciationWinner[];
        MADYA: AppreciationWinner[];
        PRATAMA: AppreciationWinner[];
    };
}

const APPRECIATION_DATA: Record<TaxCategory, CategoryData> = {
    'PAJAK RESTORAN': {
        categoryName: 'PAJAK RESTORAN',
        title: 'Penerima Apresiasi Pajak Restoran',
        description: 'Penghargaan Kepatuhan & Tertib Penggunaan Tapping Box Pajak Restoran',
        tiers: {
            UTAMA: [
                {
                    rank: 1,
                    nama_pemenang: 'SOLARIA',
                    alamat: 'Plaza Pekalongan Lantai 1, Jl. Nusantara No. 5, Kel. Keputran, Kec. Pekalongan Timur',
                    hadiah: 'Piagam & Plakat Penghargaan',
                },
                {
                    rank: 2,
                    nama_pemenang: 'MCDONALDS',
                    alamat: 'Jl. Urip Sumoharjo No. 1, Kel. Podosugih, Kec. Pekalongan Barat',
                    hadiah: 'Piagam & Plakat Penghargaan',
                },
                {
                    rank: 3,
                    nama_pemenang: 'WIZZMIE',
                    alamat: 'Jl. Urip Sumoharjo No. 45, Kel. Podosugih, Kec. Pekalongan Barat',
                    hadiah: 'Piagam & Plakat Penghargaan',
                },
            ],
            MADYA: [
                {
                    rank: 1,
                    nama_pemenang: 'JCO DONUT & COFFEE',
                    alamat: 'Plaza Pekalongan Ground Floor, Jl. Nusantara No. 5, Kel. Keputran, Kec. Pekalongan Timur',
                    hadiah: 'Piagam & Plakat Penghargaan',
                },
                {
                    rank: 2,
                    nama_pemenang: 'ROTI O STASIUN',
                    alamat: 'Area Stasiun Besar Pekalongan, Jl. Gajah Mada No. 10, Kel. Bendan, Kec. Pekalongan Barat',
                    hadiah: 'Piagam & Plakat Penghargaan',
                },
                {
                    rank: 3,
                    nama_pemenang: 'RM SARI RAOS',
                    alamat: 'Jl. KH. Mansyur No. 120, Kel. Bendan, Kec. Pekalongan Barat',
                    hadiah: 'Piagam & Plakat Penghargaan',
                },
            ],
            PRATAMA: [
                {
                    rank: 1,
                    nama_pemenang: 'RM. MASDUKI',
                    alamat: 'Jl. Jend. Sudirman No. 165, Kel. Sugihwaras, Kec. Pekalongan Timur',
                    hadiah: 'Piagam & Plakat Penghargaan',
                },
                {
                    rank: 2,
                    nama_pemenang: 'TERAS BALI',
                    alamat: 'Jl. Dr. Cipto Mangunkusumo No. 24, Kel. Keputran, Kec. Pekalongan Timur',
                    hadiah: 'Piagam & Plakat Penghargaan',
                },
                {
                    rank: 3,
                    nama_pemenang: 'CFC PLAZA MATAHARI',
                    alamat: 'Plaza Pekalongan Lantai 2, Jl. Nusantara No. 5, Kel. Keputran, Kec. Pekalongan Timur',
                    hadiah: 'Piagam & Plakat Penghargaan',
                },
            ],
        },
    },
    'PAJAK HOTEL': {
        categoryName: 'PAJAK HOTEL',
        title: 'Penerima Apresiasi Pajak Hotel',
        description: 'Penghargaan Kepatuhan & Tertib Penggunaan Tapping Box Pajak Hotel',
        tiers: {
            UTAMA: [
                {
                    rank: 1,
                    nama_pemenang: 'HOTEL ASTON',
                    alamat: 'Jl. Hasanudin No. 10, Kel. Sugihwaras, Kec. Pekalongan Timur',
                    hadiah: 'Piagam & Plakat Penghargaan',
                },
                {
                    rank: 2,
                    nama_pemenang: 'HOTEL SANTIKA',
                    alamat: 'Jl. Gajah Mada Barat No. 7A, Kel. Kramatsari, Kec. Pekalongan Barat',
                    hadiah: 'Piagam & Plakat Penghargaan',
                },
                {
                    rank: 3,
                    nama_pemenang: 'HOTEL HOWARD JHONSON',
                    alamat: 'Jl. Dr. Cipto Mangunkusumo No. 66, Kel. Poncol, Kec. Pekalongan Timur',
                    hadiah: 'Piagam & Plakat Penghargaan',
                },
            ],
            MADYA: [
                {
                    rank: 1,
                    nama_pemenang: 'HOTEL KHAS',
                    alamat: 'Jl. Dr. Cipto Mangunkusumo No. 73, Kel. Poncol, Kec. Pekalongan Timur',
                    hadiah: 'Piagam & Plakat Penghargaan',
                },
                {
                    rank: 2,
                    nama_pemenang: 'HOTEL NIRWANA',
                    alamat: 'Jl. Dr. Wahidin No. 11, Kel. Poncol, Kec. Pekalongan Timur',
                    hadiah: 'Piagam & Plakat Penghargaan',
                },
                {
                    rank: 3,
                    nama_pemenang: 'HOTEL THE SIDJI',
                    alamat: 'Jl. Dr. Cipto Mangunkusumo No. 66, Kel. Poncol, Kec. Pekalongan Timur',
                    hadiah: 'Piagam & Plakat Penghargaan',
                },
            ],
            PRATAMA: [
                {
                    rank: 1,
                    nama_pemenang: 'PENGINAPAN ALLEGRIA',
                    alamat: 'Jl. Merpati No. 3, Kel. Kandang Panjang, Kec. Pekalongan Utara',
                    hadiah: 'Piagam & Plakat Penghargaan',
                },
                {
                    rank: 2,
                    nama_pemenang: 'HOTEL JAYADIPA',
                    alamat: 'Jl. Barito No. 29, Kel. Panjang Wetan, Kec. Pekalongan Utara',
                    hadiah: 'Piagam & Plakat Penghargaan',
                },
                {
                    rank: 3,
                    nama_pemenang: 'HOTEL DAMAI',
                    alamat: 'Jl. Hayam Wuruk No. 156, Kel. Bendan, Kec. Pekalongan Barat',
                    hadiah: 'Piagam & Plakat Penghargaan',
                },
            ],
        },
    },
};

interface Props {
    category?: TaxCategory;
    initialCategory?: TaxCategory;
}

export default function StageRestoHotelWinners({ category, initialCategory = 'PAJAK RESTORAN' }: Props) {
    const activeCategory: TaxCategory = category || initialCategory;
    const activeData = APPRECIATION_DATA[activeCategory] || APPRECIATION_DATA['PAJAK RESTORAN'];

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
            <Head title={`${activeData.title} - Kota Pekalongan`} />

            {/* Subtle Architectural Background Grid & Ambient Glow */}
            <div
                className="fixed inset-0 pointer-events-none opacity-40"
                style={{
                    backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
                    backgroundSize: '24px 24px',
                }}
            />
            <div className="fixed -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-amber-200/20 blur-[120px] rounded-full pointer-events-none" />

            <div className="relative z-10 max-w-[1680px] mx-auto w-full h-full flex flex-col justify-between gap-3 sm:gap-4">
                {/* Centered Grand Official Header */}
                <header className="text-center shrink-0 pt-1 pb-1">
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 uppercase tracking-tight leading-tight">
                        {activeData.title}
                    </h1>
                    <p className="text-xs sm:text-sm lg:text-base font-bold text-slate-600 uppercase tracking-wider mt-1.5">
                        {activeData.description}
                    </p>
                </header>

                {/* 3 Columns Grid (Wajib Pajak Utama, Madya, Pratama) */}
                <main className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 flex-1 min-h-0 my-1">
                    {/* KOLOM 1: WAJIB PAJAK UTAMA */}
                    <section className="flex flex-col h-full rounded-2xl border-2 border-amber-400/80 bg-gradient-to-b from-amber-50/50 via-white to-white shadow-[0_12px_36px_-10px_rgba(245,158,11,0.12)] p-3.5 sm:p-4 lg:p-5 justify-between min-h-0">
                        {/* Header Kolom */}
                        <div className="bg-[#0B0F17] text-amber-300 rounded-xl px-4 py-2.5 border-2 border-amber-400 shadow-sm flex items-center justify-between shrink-0 mb-3">
                            <div className="flex items-center gap-2">
                                <Trophy size={22} weight="fill" className="text-amber-400" />
                                <span className="font-black text-sm sm:text-base lg:text-lg tracking-wider uppercase font-mono">
                                    WAJIB PAJAK UTAMA
                                </span>
                            </div>
                            <span className="text-xs font-bold px-2.5 py-0.5 rounded bg-amber-400/20 text-amber-300 border border-amber-400/40 uppercase">
                                3 Pemenang
                            </span>
                        </div>

                        {/* 3 Baris Pemenang (Juara 1, 2, 3) */}
                        <div className="flex flex-col gap-3 flex-1 justify-between min-h-0">
                            {activeData.tiers.UTAMA.map((item) => (
                                <WinnerCard key={item.rank} item={item} tier="UTAMA" />
                            ))}
                        </div>
                    </section>

                    {/* KOLOM 2: WAJIB PAJAK MADYA */}
                    <section className="flex flex-col h-full rounded-2xl border-2 border-sky-400/80 bg-gradient-to-b from-sky-50/50 via-white to-white shadow-[0_12px_36px_-10px_rgba(14,165,233,0.12)] p-3.5 sm:p-4 lg:p-5 justify-between min-h-0">
                        {/* Header Kolom */}
                        <div className="bg-[#0B0F17] text-sky-300 rounded-xl px-4 py-2.5 border-2 border-sky-400 shadow-sm flex items-center justify-between shrink-0 mb-3">
                            <div className="flex items-center gap-2">
                                <Medal size={22} weight="fill" className="text-sky-400" />
                                <span className="font-black text-sm sm:text-base lg:text-lg tracking-wider uppercase font-mono">
                                    WAJIB PAJAK MADYA
                                </span>
                            </div>
                            <span className="text-xs font-bold px-2.5 py-0.5 rounded bg-sky-400/20 text-sky-300 border border-sky-400/40 uppercase">
                                3 Pemenang
                            </span>
                        </div>

                        {/* 3 Baris Pemenang (Juara 1, 2, 3) */}
                        <div className="flex flex-col gap-3 flex-1 justify-between min-h-0">
                            {activeData.tiers.MADYA.map((item) => (
                                <WinnerCard key={item.rank} item={item} tier="MADYA" />
                            ))}
                        </div>
                    </section>

                    {/* KOLOM 3: WAJIB PAJAK PRATAMA */}
                    <section className="flex flex-col h-full rounded-2xl border-2 border-slate-400/80 bg-gradient-to-b from-slate-100/60 via-white to-white shadow-[0_12px_36px_-10px_rgba(100,116,139,0.12)] p-3.5 sm:p-4 lg:p-5 justify-between min-h-0">
                        {/* Header Kolom */}
                        <div className="bg-[#0B0F17] text-slate-200 rounded-xl px-4 py-2.5 border-2 border-slate-400 shadow-sm flex items-center justify-between shrink-0 mb-3">
                            <div className="flex items-center gap-2">
                                <Medal size={22} weight="fill" className="text-slate-300" />
                                <span className="font-black text-sm sm:text-base lg:text-lg tracking-wider uppercase font-mono">
                                    WAJIB PAJAK PRATAMA
                                </span>
                            </div>
                            <span className="text-xs font-bold px-2.5 py-0.5 rounded bg-slate-700/50 text-slate-200 border border-slate-500 uppercase">
                                3 Pemenang
                            </span>
                        </div>

                        {/* 3 Baris Pemenang (Juara 1, 2, 3) */}
                        <div className="flex flex-col gap-3 flex-1 justify-between min-h-0">
                            {activeData.tiers.PRATAMA.map((item) => (
                                <WinnerCard key={item.rank} item={item} tier="PRATAMA" />
                            ))}
                        </div>
                    </section>
                </main>

                {/* Sleek Grounded Footer */}
                <footer className="shrink-0 bg-white border border-slate-200/90 rounded-xl px-4 sm:px-6 py-2.5 sm:py-3 shadow-xs flex items-center justify-between">
                    <div className="flex items-center gap-2.5 text-xs sm:text-sm font-extrabold text-slate-800">
                        <Trophy size={18} weight="fill" className="text-amber-500 shrink-0" />
                        <span>Seluruh Pemenang Memperoleh Piagam & Plakat Penghargaan Apresiasi Pajak Daerah Kota Pekalongan</span>
                    </div>
                    <div className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">
                        Pekalongan, 3 Desember 2026
                    </div>
                </footer>
            </div>
        </div>
    );
}

function WinnerCard({ item, tier }: { item: AppreciationWinner; tier: TaxTier }) {
    const isRank1 = item.rank === 1;
    const isRank2 = item.rank === 2;
    const isRank3 = item.rank === 3;

    return (
        <div
            className={`flex-1 flex flex-col justify-between rounded-xl border p-3.5 sm:p-4 transition-all duration-200 ${
                isRank1
                    ? 'border-amber-400 bg-amber-50/40 shadow-sm ring-1 ring-amber-400/30'
                    : isRank2
                    ? 'border-slate-300 bg-slate-50/60 shadow-2xs'
                    : 'border-slate-200 bg-white shadow-2xs'
            }`}
        >
            {/* Top row: Rank badge + Hadiah */}
            <div className="flex items-center justify-between gap-2">
                <span
                    className={`inline-flex items-center px-3 py-0.5 rounded-md text-xs sm:text-[13px] font-black uppercase tracking-wider font-mono shadow-2xs ${
                        isRank1
                            ? 'bg-amber-400 text-slate-950 border border-amber-500'
                            : isRank2
                            ? 'bg-slate-200 text-slate-800 border border-slate-300'
                            : 'bg-amber-100 text-amber-900 border border-amber-200'
                    }`}
                >
                    {isRank1 ? 'JUARA 1' : isRank2 ? 'JUARA 2' : 'JUARA 3'}
                </span>

                <span className="text-[11px] sm:text-xs font-bold text-slate-500 uppercase tracking-tight">
                    {item.hadiah}
                </span>
            </div>

            {/* Middle: Taxpayer / Business Name */}
            <div className="my-auto py-1.5">
                <h3 className="font-black text-lg sm:text-xl lg:text-2xl text-slate-950 uppercase tracking-tight leading-snug line-clamp-1">
                    {item.nama_pemenang}
                </h3>
            </div>

            {/* Bottom: Address */}
            <div className="flex items-start gap-1.5 text-xs sm:text-[13px] font-medium text-slate-600 uppercase leading-snug line-clamp-2">
                <MapPin size={15} weight="fill" className="text-slate-400 shrink-0 mt-0.5" />
                <span className="break-words">{item.alamat}</span>
            </div>
        </div>
    );
}

StageRestoHotelWinners.layout = (page: React.ReactNode) => page;
