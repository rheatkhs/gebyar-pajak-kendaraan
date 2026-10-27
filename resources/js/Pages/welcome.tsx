import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    Award,
    Car,
    ExternalLink,
    FileText,
    LayoutDashboard,
    Play,
    ShieldCheck,
    Sparkles,
    Trophy,
    Tv,
    Users,
} from 'lucide-react';
import type { User } from '@/types';

export default function Welcome() {
    const pageProps = usePage().props as Record<string, unknown>;
    const auth = pageProps.auth as { user?: User } | undefined;
    const user = auth?.user;

    const portals = [
        {
            title: 'Layar Undian (Monitor 2)',
            subtitle: 'Live LED Display Videotron',
            description: 'Tampilan animasi roll slot machine interaktif berkeadilan (CSPRNG), efek suara panggung Howler, dan selebrasi confetti.',
            url: '/stage',
            icon: Tv,
            badge: 'LIVE STAGE',
            badgeColor: 'bg-rose-500/20 text-rose-400 border-rose-500/30',
            buttonLabel: 'Buka Layar Undian',
            buttonColor: 'bg-amber-500 hover:bg-amber-400 text-slate-950 font-black',
            external: true,
        },
        {
            title: 'Panel Kontrol Operator (Monitor 1)',
            subtitle: 'Dual-Screen Stage Controller',
            description: 'Kontrol roll undian real-time, penguncian pemenang sementara, checklist verifikasi saksi Notaris/Dinsos, dan impor data.',
            url: '/admin/operator',
            icon: Play,
            badge: 'OPERATOR',
            badgeColor: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
            buttonLabel: 'Buka Panel Operator',
            buttonColor: 'bg-slate-800 hover:bg-slate-700 text-white font-bold border border-slate-700',
            external: true,
        },
        {
            title: 'Laravilt Admin Panel',
            subtitle: 'Modern Admin Framework',
            description: 'Kelola data master Wajib Pajak, stok hadiah, daftar pemenang sah, dan riwayat audit trail menggunakan panel Laravilt.',
            url: '/admin',
            icon: LayoutDashboard,
            badge: 'LARAVILT v1.1',
            badgeColor: 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30',
            buttonLabel: user ? 'Masuk ke Dashboard Admin' : 'Login Admin Panel',
            buttonColor: 'bg-indigo-600 hover:bg-indigo-500 text-white font-bold',
            external: false,
        },
        {
            title: 'Berita Acara Pengundian',
            subtitle: 'Dokumen Legalitas Notaris',
            description: 'Cetak dan unduh Berita Acara Pengundian Hadiah resmi berformat PDF berstandar A4 siap ditandatangani para saksi.',
            url: '/berita-acara',
            icon: FileText,
            badge: 'LEGAL DOKUMEN',
            badgeColor: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
            buttonLabel: 'Lihat Berita Acara',
            buttonColor: 'bg-slate-800 hover:bg-slate-700 text-emerald-400 font-bold border border-emerald-500/30',
            external: true,
        },
    ];

    const stats = [
        { label: 'Algoritma Pengacakan', value: 'CSPRNG Adil', icon: ShieldCheck },
        { label: 'Sinkronisasi Layar', value: '< 50ms Realtime', icon: Sparkles },
        { label: 'Admin Framework', value: 'Laravilt React 19', icon: LayoutDashboard },
        { label: 'Dokumentasi Legalitas', value: 'Ekspor PDF Notaris', icon: FileText },
    ];

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-black">
            <Head title="Gebyar Pajak Kendaraan Bermotor - Kota Pekalongan" />

            {/* Navigation Header */}
            <header className="border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md sticky top-0 z-40 px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-slate-950 font-black shadow-lg shadow-amber-500/20">
                        <Trophy className="h-5 w-5" />
                    </div>
                    <div>
                        <h1 className="text-base md:text-lg font-black tracking-tight text-white flex items-center gap-2">
                            GEBYAR PAJAK KENDARAAN
                            <span className="text-[10px] bg-amber-500/20 text-amber-400 border border-amber-500/30 px-2 py-0.5 rounded-full font-mono font-bold">
                                PEKALONGAN 2026
                            </span>
                        </h1>
                        <p className="text-xs text-slate-400">BPKAD KOTA PEKALONGAN & UPPD/SAMSAT KOTA PEKALONGAN</p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    {user ? (
                        <a
                            href="/admin"
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md transition-all"
                        >
                            <LayoutDashboard className="h-4 w-4" />
                            <span>Dashboard Admin ({user.name})</span>
                        </a>
                    ) : (
                        <a
                            href="/admin/login"
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 font-semibold text-xs transition-colors"
                        >
                            <span>Masuk Admin</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                        </a>
                    )}
                </div>
            </header>

            {/* Hero Section */}
            <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-12 flex flex-col justify-center">
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider mb-4">
                        <Sparkles className="h-3.5 w-3.5" />
                        SISTEM UNDIAN DIGITAL TERINTEGRASI LARAVILT
                    </div>
                    <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight uppercase">
                        Undian Hadiah Pajak Kendaraan Bermotor
                    </h2>
                    <p className="mt-4 text-slate-400 text-sm md:text-base leading-relaxed">
                        Sistem pengundian panggung live stage dengan keamanan acak kriptografis (CSPRNG), visualisasi dual-screen tanpa latency, dan panel manajemen data berbasis Laravilt.
                    </p>

                    {/* Quick Stats Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-8">
                        {stats.map((s, idx) => {
                            const Icon = s.icon;
                            return (
                                <div key={idx} className="bg-slate-900/60 border border-slate-800/80 p-3.5 rounded-2xl text-left">
                                    <Icon className="h-4 w-4 text-amber-400 mb-1.5" />
                                    <div className="text-xs text-slate-400">{s.label}</div>
                                    <div className="text-sm font-bold text-white font-mono mt-0.5">{s.value}</div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Portal Access Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {portals.map((p, idx) => {
                        const Icon = p.icon;
                        return (
                            <div
                                key={idx}
                                className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl hover:border-slate-700 transition-all flex flex-col justify-between relative overflow-hidden group"
                            >
                                <div>
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="h-12 w-12 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center text-amber-400 shadow-inner group-hover:scale-105 transition-transform">
                                            <Icon className="h-6 w-6" />
                                        </div>
                                        <span className={`text-[10px] font-mono font-bold px-2.5 py-1 rounded-full border ${p.badgeColor}`}>
                                            {p.badge}
                                        </span>
                                    </div>
                                    <h3 className="text-xl font-bold text-white group-hover:text-amber-400 transition-colors">
                                        {p.title}
                                    </h3>
                                    <p className="text-xs font-semibold text-slate-400 mt-0.5">{p.subtitle}</p>
                                    <p className="text-xs text-slate-400/90 mt-3 leading-relaxed">
                                        {p.description}
                                    </p>
                                </div>

                                <div className="mt-6 pt-4 border-t border-slate-800/80">
                                    <a
                                        href={p.url}
                                        target={p.external ? '_blank' : undefined}
                                        rel={p.external ? 'noreferrer' : undefined}
                                        className={`w-full py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 shadow-md transition-all active:scale-95 ${p.buttonColor}`}
                                    >
                                        <span>{p.buttonLabel}</span>
                                        {p.external ? <ExternalLink className="h-3.5 w-3.5" /> : <ArrowRight className="h-3.5 w-3.5" />}
                                    </a>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </main>

            {/* Footer */}
            <footer className="border-t border-slate-900 py-6 text-center text-xs text-slate-500">
                <p>&copy; 2026 Badan Pengelola Pendapatan, Keuangan & Aset Daerah Kota Pekalongan. Didukung oleh Laravilt & Laravel.</p>
            </footer>
        </div>
    );
}
