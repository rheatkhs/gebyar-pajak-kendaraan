import React, { useState, useEffect } from 'react';
import { Head } from '@inertiajs/react';
import type { StagePageProps, Winner, BroadcastMessage } from '@/types';
import { sync } from '@/utils/sync';

function formatTnkb(raw: string): string {
    if (!raw || raw.trim() === '') return 'G ---- --';
    const cleaned = raw.trim().replace(/\s+/g, '');
    const match = cleaned.match(/^([A-Z]{1,2})(\d+)([A-Z]+)$/i);
    if (match) {
        return `${match[1].toUpperCase()} ${match[2]} ${match[3].toUpperCase()}`;
    }
    return raw.trim().toUpperCase();
}

function formatWibDateTime(dateStr?: string): { time: string; date: string } {
    if (!dateStr) {
        return { time: '-', date: '-' };
    }
    const d = new Date(dateStr);
    if (Number.isNaN(d.getTime())) {
        return { time: dateStr, date: '' };
    }
    const time =
        new Intl.DateTimeFormat('id-ID', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false,
            timeZone: 'Asia/Jakarta',
        })
            .format(d)
            .replace(/\./g, ':') + ' WIB';

    const date = new Intl.DateTimeFormat('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        timeZone: 'Asia/Jakarta',
    }).format(d);

    return { time, date };
}

export default function StageWinners({ confirmedWinners: initialWinners = [] }: StagePageProps) {
    const [winners, setWinners] = useState<Winner[]>(initialWinners);
    const [latestFlashId, setLatestFlashId] = useState<number | null>(null);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                event.preventDefault();
                window.location.href = '/stage';
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, []);

    useEffect(() => {
        sync.connectSSE();

        const unsubscribe = sync.subscribe((msg: BroadcastMessage) => {
            if (msg.type === 'STAGE_PING') {
                sync.send({ type: 'STAGE_PONG', payload: { isConnected: true } });
            } else if (msg.type === 'CONFIRM_WINNER') {
                const win = msg.payload.winner;
                if (win) {
                    setWinners((prev) => {
                        const filtered = prev.filter((w) => w.id !== win.id);
                        return [win, ...filtered];
                    });
                    setLatestFlashId(win.id);
                }
            } else if (msg.type === 'CANCEL_WINNER') {
                setWinners((prev) => prev.filter((w) => w.id !== msg.payload.winnerId));
            }
        });

        sync.send({ type: 'STAGE_PONG', payload: { isConnected: true } });

        return () => {
            sync.disconnectSSE();
            unsubscribe();
        };
    }, []);

    return (
        <div className="min-h-dvh w-full bg-slate-50 text-slate-950 flex flex-col px-6 py-8 sm:px-10 sm:py-10 md:px-14 md:py-12 select-none font-sans relative selection:bg-amber-400 selection:text-slate-950">
            <Head title="Daftar Pemenang Undian - Gebyar Pajak Kendaraan Bermotor Kota Pekalongan" />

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
                        Gebyar Pajak Kendaraan Bermotor Kota Pekalongan Tahun 2026
                    </p>
                    <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-slate-950 uppercase tracking-tight leading-none">
                        Daftar Pemenang Undian
                    </h1>
                </header>

                {/* Official Winners Table */}
                <main className="flex-1">
                    <div className="bg-white rounded-2xl border border-slate-200 shadow-[0_20px_48px_-12px_rgba(15,23,42,0.08)] overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b border-slate-800 bg-slate-950 text-white text-xs sm:text-sm font-extrabold uppercase tracking-wider">
                                        <th className="py-4 sm:py-5 px-4 sm:px-6 w-16 text-center">No</th>
                                        <th className="py-4 sm:py-5 px-4 sm:px-6 w-52 whitespace-nowrap">No. Polisi (TNKB)</th>
                                        <th className="py-4 sm:py-5 px-4 sm:px-6 w-64 sm:w-72">Nama Pemilik</th>
                                        <th className="py-4 sm:py-5 px-4 sm:px-6 min-w-[300px]">Alamat</th>
                                        <th className="py-4 sm:py-5 px-4 sm:px-6 w-56 whitespace-nowrap">Hadiah</th>
                                        <th className="py-4 sm:py-5 px-4 sm:px-6 w-44 text-right whitespace-nowrap">Waktu Undian</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-200">
                                    {winners.length === 0 ? (
                                        <tr>
                                            <td
                                                colSpan={6}
                                                className="py-20 px-6 text-center text-slate-500 text-base sm:text-lg font-semibold"
                                            >
                                                Belum ada data pemenang undian yang disahkan.
                                            </td>
                                        </tr>
                                    ) : (
                                        winners.map((winner, index) => {
                                            const isLatest = index === 0;
                                            const isNewlyArrived = winner.id === latestFlashId;
                                            const { time, date } = formatWibDateTime(winner.drawn_at || winner.created_at);
                                            const prizeName = winner.prize?.name || winner.prize_name;

                                            return (
                                                <tr
                                                    key={winner.id}
                                                    className={`transition-colors duration-300 align-middle ${
                                                        isLatest
                                                            ? 'bg-amber-50/70'
                                                            : index % 2 === 1
                                                            ? 'bg-slate-50/50'
                                                            : 'bg-white'
                                                    } ${isNewlyArrived ? 'animate-fadeIn' : ''}`}
                                                >
                                                    {/* Sequence Number */}
                                                    <td className="py-4 sm:py-5 px-4 sm:px-6 text-center font-mono font-black text-sm sm:text-base text-slate-700 tabular-nums">
                                                        {index + 1}
                                                    </td>

                                                    {/* TNKB Plate Plaque */}
                                                    <td className="py-4 sm:py-5 px-4 sm:px-6 whitespace-nowrap">
                                                        <span
                                                            className={`inline-block font-mono font-black text-base sm:text-lg tracking-wider px-4 py-1.5 rounded-lg border-2 tabular-nums shadow-2xs ${
                                                                isLatest
                                                                    ? 'bg-[#0B0F17] text-amber-300 border-amber-400'
                                                                    : 'bg-[#0B0F17] text-white border-slate-800'
                                                            }`}
                                                        >
                                                            {formatTnkb(winner.tnkb)}
                                                        </span>
                                                    </td>

                                                    {/* Owner Name */}
                                                    <td className="py-4 sm:py-5 px-4 sm:px-6">
                                                        <div className="font-black text-slate-950 text-base sm:text-lg tracking-tight uppercase leading-snug">
                                                            {winner.nama_pemilik}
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
                                                            {prizeName}
                                                        </span>
                                                    </td>

                                                    {/* Drawn Timestamp */}
                                                    <td className="py-4 sm:py-5 px-4 sm:px-6 text-right whitespace-nowrap">
                                                        <div className="font-mono font-bold text-sm sm:text-base text-slate-900 tabular-nums">
                                                            {time}
                                                        </div>
                                                        {date && (
                                                            <div className="text-xs font-semibold text-slate-500 tabular-nums mt-0.5">
                                                                {date}
                                                            </div>
                                                        )}
                                                    </td>
                                                </tr>
                                            );
                                        })
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
