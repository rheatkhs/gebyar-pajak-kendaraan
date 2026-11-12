import { useState, useEffect } from 'react';
import { Head, Link } from '@inertiajs/react';
import AppLogoIcon from '@/components/app-logo-icon';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
    Sparkle,
    ShieldCheck,
    Cpu,
    Gift,
    Television,
    BookOpen,
    ArrowRight,
    Check,
    CheckCircle,
    LockKey,
    Database,
    Shuffle,
    Question,
    ArrowSquareOut,
    Play,
    SlidersHorizontal,
    Code,
    Devices,
} from '@phosphor-icons/react';

export default function Panduan() {
    const [activeSection, setActiveSection] = useState<string>('tentang');

    useEffect(() => {
        const handleScroll = () => {
            const sections = ['tentang', 'teknologi', 'algoritma', 'alur', 'faq'];
            const scrollPosition = window.scrollY + 200;

            for (const sectionId of sections) {
                const el = document.getElementById(sectionId);
                if (el) {
                    const top = el.offsetTop;
                    const height = el.offsetHeight;
                    if (scrollPosition >= top && scrollPosition < top + height) {
                        setActiveSection(sectionId);
                        break;
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (id: string) => {
        setActiveSection(id);
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const navItems = [
        { id: 'tentang', label: '1. Penjelasan Sistem', icon: Sparkle },
        { id: 'teknologi', label: '2. Tumpukan Teknologi', icon: Cpu },
        { id: 'algoritma', label: '3. Algoritma & CSPRNG', icon: LockKey },
        { id: 'alur', label: '4. Alur Penggunaan (Workflow)', icon: SlidersHorizontal },
        { id: 'faq', label: '5. Tanya Jawab (FAQ)', icon: Question },
    ];

    return (
        <div className="min-h-screen bg-slate-50/50 text-slate-900 font-sans selection:bg-primary/20 selection:text-primary">
            <Head title="Dokumentasi & Panduan Sistem - Gebyar Pajak Kendaraan Bermotor" />

            {/* Top Navigation Bar */}
            <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="flex aspect-square size-9 items-center justify-center rounded-lg bg-slate-100 border border-slate-200 shadow-2xs">
                            <AppLogoIcon className="size-6" />
                        </div>
                        <div>
                            <span className="font-bold text-base text-foreground tracking-tight">GPKB</span>
                            <span className="hidden sm:inline-block text-xs text-muted-foreground ml-2 pl-2 border-l border-slate-300">
                                Dokumentasi Resmi Sistem Undian
                            </span>
                        </div>
                    </div>

                    <div className="flex items-center gap-2.5">
                        <Button variant="outline" size="sm" asChild className="hidden sm:inline-flex text-xs font-medium">
                            <a href="/stage" target="_blank" rel="noopener noreferrer">
                                <Television size={15} weight="bold" />
                                <span>Layar Undian</span>
                                <ArrowSquareOut size={13} className="text-muted-foreground" />
                            </a>
                        </Button>

                        <Button variant="default" size="sm" asChild className="text-xs font-semibold shadow-xs">
                            <Link href="/admin">
                                <span>Masuk Admin</span>
                                <ArrowRight size={14} />
                            </Link>
                        </Button>
                    </div>
                </div>
            </header>

            {/* Documentation Layout Container with Sidebar */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                    
                    {/* Left Sidebar Navigation */}
                    <aside className="hidden lg:block lg:col-span-3 sticky top-24 space-y-6">
                        <div className="p-4 rounded-xl border border-slate-200/80 bg-white shadow-2xs space-y-4">
                            <div className="flex items-center gap-2 px-2 text-xs font-bold text-slate-400 uppercase tracking-wider">
                                <BookOpen size={14} weight="bold" />
                                <span>Daftar Isi Dokumentasi</span>
                            </div>
                            <nav className="space-y-1">
                                {navItems.map((item) => {
                                    const Icon = item.icon;
                                    const isActive = activeSection === item.id;
                                    return (
                                        <button
                                            key={item.id}
                                            onClick={() => scrollToSection(item.id)}
                                            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-all text-start cursor-pointer ${
                                                isActive
                                                    ? 'bg-primary text-primary-foreground font-semibold shadow-2xs'
                                                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                                            }`}
                                        >
                                            <Icon size={16} weight={isActive ? 'fill' : 'bold'} />
                                            <span className="truncate">{item.label}</span>
                                        </button>
                                    );
                                })}
                            </nav>
                        </div>

                        <div className="p-4 rounded-xl border border-primary/20 bg-primary/5 space-y-2.5 text-start">
                            <div className="text-xs font-bold text-primary flex items-center gap-1.5">
                                <ShieldCheck size={16} weight="fill" />
                                <span>Keamanan Terverifikasi</span>
                            </div>
                            <p className="text-[11px] text-slate-600 leading-relaxed">
                                Seluruh proses pengundian menggunakan kernel CSPRNG kernel OS dengan HMAC-SHA256 tamper detection.
                            </p>
                        </div>
                    </aside>

                    {/* Right Main Content Area */}
                    <main className="lg:col-span-9 space-y-16">
                        
                        {/* Mobile Navigation Dropdown Pills */}
                        <div className="block lg:hidden overflow-x-auto pb-2 flex gap-2">
                            {navItems.map((item) => {
                                const isActive = activeSection === item.id;
                                return (
                                    <button
                                        key={item.id}
                                        onClick={() => scrollToSection(item.id)}
                                        className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 ${
                                            isActive ? 'bg-primary text-primary-foreground' : 'bg-white border border-slate-200 text-slate-600'
                                        }`}
                                    >
                                        {item.label}
                                    </button>
                                );
                            })}
                        </div>

                        {/* 1. Tentang Aplikasi */}
                        <section id="tentang" className="scroll-mt-24 space-y-6 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200/80 shadow-2xs">
                            <div className="flex items-center gap-2.5 text-primary border-b border-slate-100 pb-4">
                                <Sparkle size={22} weight="fill" />
                                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                                    1. Penjelasan Sistem Aplikasi
                                </h2>
                            </div>

                            <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed text-sm sm:text-base space-y-4">
                                <p>
                                    <strong>Gebyar Pajak Kendaraan Bermotor (GPKB)</strong> adalah platform sistem informasi dan eksekusi pengundian hadiah resmi yang dirancang untuk memberikan apresiasi setinggi-tingginya kepada para wajib pajak yang telah memenuhi kewajiban pembayaran Pajak Kendaraan Bermotor (PKB) tepat waktu di wilayah Kota Pekalongan.
                                </p>
                                <p>
                                    Sistem ini mentransformasi metode pengundian konvensional (kupon fisik/kertas gulung) yang rentan terhadap keterbatasan kapasitas dan transparansi, menjadi sistem digital berbasis sains komputasi yang terverifikasi, akurat, dan dapat dipertanggungjawabkan di hadapan saksi legal.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                                <Card className="border-slate-200/80 shadow-2xs bg-slate-50/50">
                                    <CardHeader className="pb-2">
                                        <div className="size-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center mb-1">
                                            <ShieldCheck size={20} weight="fill" />
                                        </div>
                                        <CardTitle className="text-sm font-semibold text-slate-900">Transparansi Mutlak</CardTitle>
                                    </CardHeader>
                                    <CardContent className="text-xs text-slate-600 leading-relaxed">
                                        Pengundian ditampilkan secara langsung di layar besar (videotron panggung) dengan animasi slot machine dinamis tanpa manipulasi.
                                    </CardContent>
                                </Card>

                                <Card className="border-slate-200/80 shadow-2xs bg-slate-50/50">
                                    <CardHeader className="pb-2">
                                        <div className="size-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center mb-1">
                                            <Shuffle size={20} weight="fill" />
                                        </div>
                                        <CardTitle className="text-sm font-semibold text-slate-900">Keadilan Matematis</CardTitle>
                                    </CardHeader>
                                    <CardContent className="text-xs text-slate-600 leading-relaxed">
                                        Setiap nomor TNKB yang memenuhi kualifikasi memiliki probabilitas acak yang sama persis untuk terpilih oleh kernel kriptografi.
                                    </CardContent>
                                </Card>

                                <Card className="border-slate-200/80 shadow-2xs bg-slate-50/50">
                                    <CardHeader className="pb-2">
                                        <div className="size-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center mb-1">
                                            <LockKey size={20} weight="fill" />
                                        </div>
                                        <CardTitle className="text-sm font-semibold text-slate-900">Jejak Audit Hukum</CardTitle>
                                    </CardHeader>
                                    <CardContent className="text-xs text-slate-600 leading-relaxed">
                                        Setiap putaran undian ditandatangani kode hash HMAC-SHA256 yang tersimpan permanen di database dan tidak dapat diedit ulang.
                                    </CardContent>
                                </Card>
                            </div>
                        </section>

                        {/* 2. Teknologi & Stack */}
                        <section id="teknologi" className="scroll-mt-24 space-y-6 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200/80 shadow-2xs">
                            <div className="flex items-center gap-2.5 text-primary border-b border-slate-100 pb-4">
                                <Cpu size={22} weight="fill" />
                                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                                    2. Tumpukan Teknologi (Tech Stack)
                                </h2>
                            </div>

                            <p className="text-sm text-slate-600">
                                Aplikasi ini dibangun menggunakan kombinasi teknologi modern generasi terbaru yang memadukan keandalan komputasi backend tingkat enterprise dan performa rendering visual frontend ultra-responsif:
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="p-5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3">
                                    <div className="flex items-center gap-2.5 text-slate-900 font-bold text-sm">
                                        <div className="size-7 rounded-md bg-rose-50 text-rose-600 flex items-center justify-center">
                                            <Database size={16} weight="fill" />
                                        </div>
                                        <span>Backend Engine & Arsitektur</span>
                                    </div>
                                    <ul className="text-xs text-slate-600 space-y-2 leading-relaxed">
                                        <li>
                                            <strong className="text-slate-900">Laravel 13 & PHP 8.5:</strong> Pondasi backend enterprise dengan arsitektur bersih dan type-safety ketat.
                                        </li>
                                        <li>
                                            <strong className="text-slate-900">OpenSpout:</strong> Parser streaming berkas Excel/CSV berdaya hemat memori, mampu membaca 80.000+ data dalam hitungan detik.
                                        </li>
                                        <li>
                                            <strong className="text-slate-900">Spatie Activitylog:</strong> Otomasi pencatatan audit perubahan data pada setiap aksi admin.
                                        </li>
                                    </ul>
                                </div>

                                <div className="p-5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3">
                                    <div className="flex items-center gap-2.5 text-slate-900 font-bold text-sm">
                                        <div className="size-7 rounded-md bg-blue-50 text-blue-600 flex items-center justify-center">
                                            <Code size={16} weight="fill" />
                                        </div>
                                        <span>Frontend & Reactive Interface</span>
                                    </div>
                                    <ul className="text-xs text-slate-600 space-y-2 leading-relaxed">
                                        <li>
                                            <strong className="text-slate-900">React 19 & Inertia.js:</strong> Pengalaman SPA modern tanpa latensi API boilerplate.
                                        </li>
                                        <li>
                                            <strong className="text-slate-900">TypeScript:</strong> Penjaminan keabsahan tipe data antar interface backend dan visual panggung.
                                        </li>
                                        <li>
                                            <strong className="text-slate-900">Tailwind CSS v4:</strong> Sistem desain utilitas modern teroptimasi grafis tinggi.
                                        </li>
                                    </ul>
                                </div>

                                <div className="p-5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3">
                                    <div className="flex items-center gap-2.5 text-slate-900 font-bold text-sm">
                                        <div className="size-7 rounded-md bg-violet-50 text-violet-600 flex items-center justify-center">
                                            <Devices size={16} weight="fill" />
                                        </div>
                                        <span>Sinkronisasi Dual-Screen Mandiri</span>
                                    </div>
                                    <ul className="text-xs text-slate-600 space-y-2 leading-relaxed">
                                        <li>
                                            <strong className="text-slate-900">BroadcastChannel API:</strong> Komunikasi peer-to-peer antar tab browser dengan latensi di bawah 5ms tanpa internet.
                                        </li>
                                    </ul>
                                </div>

                                <div className="p-5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3">
                                    <div className="flex items-center gap-2.5 text-slate-900 font-bold text-sm">
                                        <div className="size-7 rounded-md bg-amber-50 text-amber-600 flex items-center justify-center">
                                            <Sparkle size={16} weight="fill" />
                                        </div>
                                        <span>Visual & Audio Interaktif Panggung</span>
                                    </div>
                                    <ul className="text-xs text-slate-600 space-y-2 leading-relaxed">
                                        <li>
                                            <strong className="text-slate-900">Kurva Deselerasi Fisika:</strong> Algoritma perlambatan slot-machine progresif menciptakan ketegangan dramatis.
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </section>

                        {/* 3. Algoritma Pengacakan & Kriptografi */}
                        <section id="algoritma" className="scroll-mt-24 space-y-6 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200/80 shadow-2xs">
                            <div className="flex items-center gap-2.5 text-primary border-b border-slate-100 pb-4">
                                <LockKey size={22} weight="fill" />
                                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                                    3. Algoritma Pengacakan & Keamanan Kriptografis
                                </h2>
                            </div>

                            <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
                                <p>
                                    GPKB menerapkan <strong>CSPRNG (Cryptographically Secure Pseudo-Random Number Generator)</strong> kernel OS melalui fungsi PHP <code className="bg-slate-100 text-emerald-700 px-1 py-0.5 rounded font-bold font-mono">random_int()</code>. Fungsi ini memanfaatkan <em>entropy pool</em> tingkat perangkat keras, sehingga angka acak yang dihasilkan tidak memiliki bias atau pola berulang.
                                </p>

                                {/* Comparative Analysis Table */}
                                <div className="space-y-2 pt-2">
                                    <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                                        Analisis Komparatif: CSPRNG vs. Algoritma Pengacakan Konvensional
                                    </h3>
                                    <div className="rounded-xl border border-slate-200 overflow-hidden bg-white">
                                        <table className="w-full text-left text-xs">
                                            <thead>
                                                <tr className="bg-slate-100/80 text-slate-900 font-bold border-b border-slate-200">
                                                    <th className="p-3">Parameter Evaluasi</th>
                                                    <th className="p-3 text-emerald-700">CSPRNG (Digunakan GPKB)</th>
                                                    <th className="p-3 text-rose-600">PRNG Standar (rand / mt_rand)</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-slate-200">
                                                <tr>
                                                    <td className="p-3 font-semibold text-slate-900">Sumber Angka</td>
                                                    <td className="p-3">Entropy Pool Kernel OS (Hardware Noise)</td>
                                                    <td className="p-3">Rumus Matematika Linier (Waktu Server)</td>
                                                </tr>
                                                <tr>
                                                    <td className="p-3 font-semibold text-slate-900">Prediktabilitas</td>
                                                    <td className="p-3 font-medium text-emerald-700">Mustahil diprediksi (Cryptographically Secure)</td>
                                                    <td className="p-3 text-rose-600">Rentan ditebak jika diketahui state awal</td>
                                                </tr>
                                                <tr>
                                                    <td className="p-3 font-semibold text-slate-900">Kepatuhan Hukum & UGB</td>
                                                    <td className="p-3 font-medium text-emerald-700">Sangat Ideal & Sah secara Hukum Publik</td>
                                                    <td className="p-3 text-rose-600">Berisiko gugatan hukum & manipulasi</td>
                                                </tr>
                                                <tr>
                                                    <td className="p-3 font-semibold text-slate-900">Distribusi Peluang</td>
                                                    <td className="p-3">Seragam mutlak (Uniform Distribution $1/N$)</td>
                                                    <td className="p-3">Potensi bias modulo pada rentang besar</td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </div>

                                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-2">
                                    <div className="font-semibold text-slate-900 flex items-center gap-1.5">
                                        <Check size={14} className="text-emerald-600 font-bold" />
                                        <span>Probabilitas Acak Seragam (Uniform Distribution):</span>
                                    </div>
                                    <p className="font-mono text-slate-800 bg-white p-2.5 rounded border border-slate-200">
                                        P(Pemenang = Peserta ke-i) = 1 / N_eligible
                                    </p>
                                </div>
                                <div className="space-y-2 pt-2">
                                    <h3 className="text-base font-bold text-slate-900">
                                        Tanda Tangan Digital Hash (HMAC-SHA256)
                                    </h3>
                                    <p>
                                        Setiap kali undian dikunci, server membangkitkan <strong>HMAC-SHA256</strong> yang mengikat data pemenang, waktu, dan kunci rahasia aplikasi:
                                    </p>
                                    <div className="bg-slate-900 text-slate-200 p-3.5 rounded-lg font-mono text-[11px] overflow-x-auto leading-relaxed">
                                        signature = HMAC_SHA256(participant_id + prize_id + timestamp_ms + random_seed, APP_SECRET_KEY)
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* 4. Alur Penggunaan */}
                        <section id="alur" className="scroll-mt-24 space-y-6 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200/80 shadow-2xs">
                            <div className="flex items-center gap-2.5 text-primary border-b border-slate-100 pb-4">
                                <SlidersHorizontal size={22} weight="fill" />
                                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                                    4. Alur Penggunaan Aplikasi (Workflow)
                                </h2>
                            </div>

                            <div className="space-y-4">
                                {[
                                    {
                                        step: 'Langkah 1',
                                        title: 'Persiapan & Impor Data Wajib Pajak',
                                        desc: 'Admin mengunggah berkas Excel/CSV melalui menu Wajib Pajak dengan fitur Pratinjau & Pembersihan Data otomatis (normalisasi TNKB, penyaringan duplikat plat nomor). Proses impor menggunakan Chunked Streaming berkecepatan tinggi dengan Live Progress Bar.',
                                        icon: Database,
                                        badge: 'Persiapan',
                                    },
                                    {
                                        step: 'Langkah 2',
                                        title: 'Konfigurasi Alokasi Hadiah',
                                        desc: 'Panitia mengatur kuota hadiah pada menu Alokasi Hadiah (Sepeda Motor, Lemari Es, dll.), menentukan jumlah unit, serta nomor urut pengundian.',
                                        icon: Gift,
                                        badge: 'Alokasi',
                                    },
                                    {
                                        step: 'Langkah 3',
                                        title: 'Persiapan Dual-Screen (Operator & Layar Undian)',
                                        desc: 'Buka Ruang Operator (/admin/operator) di laptop admin, dan Layar Undian (/stage) di videotron panggung utama. Tekan F11 untuk mode layar penuh.',
                                        icon: Devices,
                                        badge: 'Sinkronisasi',
                                    },
                                    {
                                        step: 'Langkah 4',
                                        title: 'Pelaksanaan Putaran Undian di Panggung',
                                        desc: 'Operator memilih hadiah dan mengklik "Mulai Putar Roll". Saat diinstruksikan saksi, operator menekan "Hentikan & Kunci" hingga plat nomor pemenang terkunci.',
                                        icon: Play,
                                        badge: 'Live Stage',
                                    },
                                    {
                                        step: 'Langkah 5',
                                        title: 'Pengesahan Pemenang & Verifikasi 4 Dewan Saksi',
                                        desc: 'Operator mengklik "Sahkan Pemenang", memverifikasi kehadiran 4 unsur saksi (Dinas Sosial, Notaris, Kepolisian, Panitia), lalu mencetak Berita Acara BAST PDF.',
                                        icon: CheckCircle,
                                        badge: 'Penyelesaian',
                                    },
                                ].map((item, index) => (
                                    <div
                                        key={index}
                                        className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 flex items-start gap-4"
                                    >
                                        <div className="size-9 rounded-xl bg-white text-slate-800 flex items-center justify-center shrink-0 font-bold text-xs border border-slate-200 shadow-2xs">
                                            {index + 1}
                                        </div>
                                        <div className="space-y-1 flex-1">
                                            <div className="flex items-center gap-2">
                                                <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                                                    {item.step}
                                                </span>
                                                <Badge variant="outline" className="text-[10px] px-1.5 py-0 border-slate-300 bg-white">
                                                    {item.badge}
                                                </Badge>
                                            </div>
                                            <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                                            <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* 5. Tanya Jawab (FAQ) */}
                        <section id="faq" className="scroll-mt-24 space-y-6 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200/80 shadow-2xs">
                            <div className="flex items-center gap-2.5 text-primary border-b border-slate-100 pb-4">
                                <Question size={22} weight="fill" />
                                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                                    5. Tanya Jawab & Keamanan (FAQ)
                                </h2>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-1.5">
                                    <h4 className="text-xs font-bold text-slate-900">
                                        Apakah peserta yang sama bisa memenangkan dua hadiah?
                                    </h4>
                                    <p className="text-xs text-slate-600 leading-relaxed">
                                        <strong>Tidak bisa.</strong> Begitu peserta disahkan menang, sistem otomatis mengecualikannya dari pengundian kategori berikutnya.
                                    </p>
                                </div>

                                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-1.5">
                                    <h4 className="text-xs font-bold text-slate-900">
                                        Siapa saja pihak yang memverifikasi pengesahan pemenang?
                                    </h4>
                                    <p className="text-xs text-slate-600 leading-relaxed">
                                        Sesuai ketentuan UGB, diverifikasi oleh 4 unsur saksi resmi: <strong>Dinas Sosial</strong>, <strong>Notaris</strong>, <strong>Kepolisian</strong>, dan <strong>Panitia</strong>.
                                    </p>
                                </div>

                                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-1.5">
                                    <h4 className="text-xs font-bold text-slate-900">
                                        Bagaimana jika internet terputus di tengah acara?
                                    </h4>
                                    <p className="text-xs text-slate-600 leading-relaxed">
                                        <strong>Undian tetap berjalan normal.</strong> Sinkronisasi layar menggunakan BroadcastChannel lokal antar tab tanpa tergantung internet luar.
                                    </p>
                                </div>

                                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-1.5">
                                    <h4 className="text-xs font-bold text-slate-900">
                                        Di mana dokumen Berita Acara (BAST) diakses?
                                    </h4>
                                    <p className="text-xs text-slate-600 leading-relaxed">
                                        Dapat dicetak langsung per pemenang di menu <strong>Pemenang Sah</strong> (ikon printer BAST) dengan format resmi PDF siap meterai.
                                    </p>
                                </div>
                            </div>
                        </section>

                    </main>
                </div>
            </div>

            {/* Footer */}
            <footer className="border-t border-slate-200 bg-white py-10 text-center text-xs text-slate-500 space-y-2 mt-12">
                <p className="font-semibold text-slate-700">
                    Gebyar Pajak Kendaraan Bermotor (GPKB) Kota Pekalongan &copy; {new Date().getFullYear()}
                </p>
                <p className="text-slate-400">
                    Sistem Pengundian Kriptografis Berkeadilan &bullet; BPKAD & UPPD SAMSAT Kota Pekalongan
                </p>
            </footer>
        </div>
    );
}
