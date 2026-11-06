import { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import AppLogoIcon from '@/components/app-logo-icon';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
    Sparkle,
    ShieldCheck,
    Cpu,
    Gift,
    Television,
    BookOpen,
    ArrowRight,
    CheckCircle,
    Lightning,
    LockKey,
    Database,
    Shuffle,
    FileText,
    Check,
    Question,
    CaretRight,
    ArrowSquareOut,
    Play,
    SlidersHorizontal,
    Code,
    Devices,
    Certificate,
} from '@phosphor-icons/react';

export default function Panduan() {
    const [activeTab, setActiveTab] = useState<'tentang' | 'teknologi' | 'algoritma' | 'alur' | 'faq'>('tentang');

    return (
        <div className="min-h-screen bg-slate-50/70 text-slate-900 font-sans selection:bg-primary/20 selection:text-primary">
            <Head title="Panduan & Penjelasan Sistem - Gebyar Pajak Kendaraan Bermotor" />

            {/* Top Navigation Bar */}
            <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200/80">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="flex aspect-square size-9 items-center justify-center rounded-lg bg-slate-100 border border-slate-200 shadow-2xs">
                            <AppLogoIcon className="size-6" />
                        </div>
                        <div>
                            <span className="font-bold text-base text-foreground tracking-tight">GPKB</span>
                            <span className="hidden sm:inline-block text-xs text-muted-foreground ml-2 pl-2 border-l border-slate-300">
                                Dokumentasi & Panduan Aplikasi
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

            {/* Hero Section */}
            <section className="relative overflow-hidden bg-white border-b border-slate-200 py-16 sm:py-20">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent pointer-events-none" />
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-4">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-wide">
                        <BookOpen size={15} weight="fill" />
                        <span>PANDUAN & DOKUMENTASI TEKNIS SISTEM</span>
                    </div>

                    <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                        Gebyar Pajak Kendaraan Bermotor
                    </h1>

                    <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
                        Sistem pengundian apresiasi digital resmi Kota Pekalongan dengan integritas kriptografis CSPRNG, sinkronisasi panggung dual-screen real-time, dan jejak audit digital anti-manipulasi.
                    </p>

                    {/* Quick navigation anchor pills */}
                    <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
                        {[
                            { id: 'tentang', label: 'Tentang Aplikasi', icon: Sparkle },
                            { id: 'teknologi', label: 'Teknologi & Stack', icon: Cpu },
                            { id: 'algoritma', label: 'Algoritma & Kriptografi', icon: LockKey },
                            { id: 'alur', label: 'Alur Penggunaan', icon: SlidersHorizontal },
                            { id: 'faq', label: 'Tanya Jawab (FAQ)', icon: Question },
                        ].map((tab) => {
                            const Icon = tab.icon;
                            const isActive = activeTab === tab.id;
                            return (
                                <button
                                    key={tab.id}
                                    onClick={() => {
                                        setActiveTab(tab.id as any);
                                        const el = document.getElementById(tab.id);
                                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                                    }}
                                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                                        isActive
                                            ? 'bg-slate-900 text-white shadow-xs'
                                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80'
                                    }`}
                                >
                                    <Icon size={14} weight={isActive ? 'fill' : 'bold'} />
                                    <span>{tab.label}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Main Content Sections */}
            <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
                {/* 1. Tentang Aplikasi */}
                <section id="tentang" className="scroll-mt-24 space-y-6">
                    <div className="flex items-center gap-2.5 text-primary">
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
                            Sistem ini mentransformasi metode pengundian konvensional (kupon fisik/kertas gulung) yang rentan terhadap keterbatasan kapasitas, kerusakan fisik, serta persepsi publik yang kurang transparan, menjadi sistem digital berbasis sains komputasi yang terverifikasi, akurat, dan dapat dipertanggungjawabkan secara terbuka di hadapan saksi legal dan masyarakat luas.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                        <Card className="border-slate-200/80 shadow-2xs">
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

                        <Card className="border-slate-200/80 shadow-2xs">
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

                        <Card className="border-slate-200/80 shadow-2xs">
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
                <section id="teknologi" className="scroll-mt-24 space-y-6">
                    <div className="flex items-center gap-2.5 text-primary">
                        <Cpu size={22} weight="fill" />
                        <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                            2. Tumpukan Teknologi (Tech Stack)
                        </h2>
                    </div>

                    <p className="text-sm text-slate-600">
                        Aplikasi ini dibangun menggunakan kombinasi teknologi modern generasi terbaru yang memadukan keandalan komputasi backend tingkat enterprise dan performa rendering visual frontend ultra-responsif:
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Backend */}
                        <div className="p-5 rounded-xl border border-slate-200 bg-white shadow-2xs space-y-3">
                            <div className="flex items-center gap-2.5 text-slate-900 font-bold text-sm">
                                <div className="size-7 rounded-md bg-rose-50 text-rose-600 flex items-center justify-center">
                                    <Database size={16} weight="fill" />
                                </div>
                                <span>Backend Engine & Arsitektur</span>
                            </div>
                            <ul className="text-xs text-slate-600 space-y-2 leading-relaxed">
                                <li>
                                    <strong className="text-slate-900">Laravel 13 & PHP 8.5:</strong> Pondasi backend enterprise dengan arsitektur bersih, type-safety ketat, dan manajemen dependensi modern.
                                </li>
                                <li>
                                    <strong className="text-slate-900">OpenSpout (Box/Spout):</strong> Parser streaming berkas Excel (.xlsx/.csv) berdaya hemat memori, mampu membaca ratusan ribu data wajib pajak dalam hitungan detik tanpa resiko <em>Out of Memory</em>.
                                </li>
                                <li>
                                    <strong className="text-slate-900">Spatie Activitylog:</strong> Otomasi pencatatan audit perubahan data (*diff before & after*) pada setiap aksi admin.
                                </li>
                            </ul>
                        </div>

                        {/* Frontend */}
                        <div className="p-5 rounded-xl border border-slate-200 bg-white shadow-2xs space-y-3">
                            <div className="flex items-center gap-2.5 text-slate-900 font-bold text-sm">
                                <div className="size-7 rounded-md bg-blue-50 text-blue-600 flex items-center justify-center">
                                    <Code size={16} weight="fill" />
                                </div>
                                <span>Frontend & Reactive Interface</span>
                            </div>
                            <ul className="text-xs text-slate-600 space-y-2 leading-relaxed">
                                <li>
                                    <strong className="text-slate-900">React 19 & Inertia.js:</strong> Pengalaman aplikasi berbasis komponen modern (*Single Page Application*) dengan perutean server-side tanpa latensi API boilerplate.
                                </li>
                                <li>
                                    <strong className="text-slate-900">TypeScript:</strong> Penjaminan keabsahan tipe data (*type safety*) antar interface backend dan state visual panggung.
                                </li>
                                <li>
                                    <strong className="text-slate-900">Tailwind CSS v4:</strong> Sistem desain utilitas modern dan teroptimasi untuk performa rendering grafis tinggi.
                                </li>
                            </ul>
                        </div>

                        {/* Dual-Screen Sync */}
                        <div className="p-5 rounded-xl border border-slate-200 bg-white shadow-2xs space-y-3">
                            <div className="flex items-center gap-2.5 text-slate-900 font-bold text-sm">
                                <div className="size-7 rounded-md bg-violet-50 text-violet-600 flex items-center justify-center">
                                    <Devices size={16} weight="fill" />
                                </div>
                                <span>Sinkronisasi Dual-Screen Mandiri</span>
                            </div>
                            <ul className="text-xs text-slate-600 space-y-2 leading-relaxed">
                                <li>
                                    <strong className="text-slate-900">BroadcastChannel API:</strong> Saluran komunikasi peer-to-peer antar tab browser dengan latensi di bawah 5 milidetik tanpa memerlukan koneksi internet atau server websocket eksternal.
                                </li>
                                <li>
                                    <strong className="text-slate-900">LocalStorage Event Bus:</strong> Mekanisme redundansi (*fallback*) otomatis jika browser membutuhkan penjaminan kontinuitas status antar layar.
                                </li>
                            </ul>
                        </div>

                        {/* Audio & Visual Animation */}
                        <div className="p-5 rounded-xl border border-slate-200 bg-white shadow-2xs space-y-3">
                            <div className="flex items-center gap-2.5 text-slate-900 font-bold text-sm">
                                <div className="size-7 rounded-md bg-amber-50 text-amber-600 flex items-center justify-center">
                                    <Lightning size={16} weight="fill" />
                                </div>
                                <span>Visual & Audio Interaktif Panggung</span>
                            </div>
                            <ul className="text-xs text-slate-600 space-y-2 leading-relaxed">
                                <li>
                                    <strong className="text-slate-900">Kurva Deselerasi Fisika:</strong> Algoritma perlambatan putaran plat nomor slot-machine dengan interval progresif (50ms $\rightarrow$ 460ms) untuk menciptakan ketegangan dramatis panggung.
                                </li>
                                <li>
                                    <strong className="text-slate-900">Web Audio API Synth:</strong> Pembangkitan audio efek putaran (drumroll, tick pelambatan, audio kemenangan) berbasis synthesizer internal browser secara instan tanpa delay buffer.
                                </li>
                            </ul>
                        </div>
                    </div>
                </section>

                {/* 3. Algoritma Pengacakan & Kriptografi */}
                <section id="algoritma" className="scroll-mt-24 space-y-6">
                    <div className="flex items-center gap-2.5 text-primary">
                        <LockKey size={22} weight="fill" />
                        <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                            3. Algoritma Pengacakan & Keamanan Kriptografis
                        </h2>
                    </div>

                    <div className="p-6 rounded-2xl border border-slate-200 bg-white space-y-5 shadow-sm">
                        <div className="space-y-2">
                            <h3 className="text-base font-bold text-slate-900">
                                Mengapa Menggunakan CSPRNG (random_int)?
                            </h3>
                            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                                Dalam sistem undian berkeadilan, fungsi pengacak acak standar seperti <code className="bg-slate-100 text-rose-600 px-1 py-0.5 rounded">rand()</code> atau <code className="bg-slate-100 text-rose-600 px-1 py-0.5 rounded">mt_rand()</code> <strong>DILARANG</strong> karena keduanya merupakan Pseudo-Random Number Generator (PRNG) sederhana yang mengandalkan seed berbasis waktu (waktu server). Pola putaran PRNG sederhana dapat diprediksi (*predictable state*).
                            </p>
                            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                                GPKB menerapkan <strong>CSPRNG (Cryptographically Secure Pseudo-Random Number Generator)</strong> bawaan kernel sistem operasi melalui fungsi PHP <code className="bg-slate-100 text-emerald-700 px-1 py-0.5 rounded font-bold">random_int()</code>. Fungsi ini memanfaatkan <em>entropy pool</em> tingkat perangkat keras (pada Windows: CryptGenRandom / BCryptGenRandom, pada Linux: <code>/dev/urandom</code>), sehingga angka acak yang dihasilkan tidak memiliki bias atau pola berulang.
                            </p>
                        </div>

                        {/* Math Box */}
                        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-2">
                            <div className="font-semibold text-slate-900 flex items-center gap-1.5">
                                <Check size={14} className="text-emerald-600 font-bold" />
                                <span>Probabilitas Acak Seragam (Uniform Distribution):</span>
                            </div>
                            <p className="font-mono text-slate-800 bg-white p-2.5 rounded border border-slate-200">
                                P(Pemenang = Peserta ke-i) = 1 / N_eligible
                            </p>
                            <p className="text-[11px] text-muted-foreground">
                                Di mana <strong>N_eligible</strong> adalah total peserta aktif yang belum pernah memenangkan hadiah pada event ini. Setiap kupon memiliki kesempatan mutlak yang identik.
                            </p>
                        </div>

                        <div className="space-y-2 pt-2 border-t border-slate-100">
                            <h3 className="text-base font-bold text-slate-900">
                                Tanda Tangan Digital Hash (HMAC-SHA256)
                            </h3>
                            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                                Setiap kali undian dikunci dan diputuskan, server membangkitkan <strong>HMAC (Hash-based Message Authentication Code)</strong> menggunakan algoritma SHA-256 yang mengikat gabungan:
                            </p>
                            <div className="bg-slate-900 text-slate-200 p-3.5 rounded-lg font-mono text-[11px] overflow-x-auto leading-relaxed">
                                signature = HMAC_SHA256(participant_id + prize_id + timestamp_ms + random_seed, APP_SECRET_KEY)
                            </div>
                            <p className="text-xs text-slate-600 leading-relaxed">
                                Tanda tangan ini tersimpan ke dalam tabel <code>draw_logs</code>. Jika sewaktu-waktu ada pihak yang mencoba mengubah data di database, hash yang diverifikasi tidak akan cocok (*tamper detection*).
                            </p>
                        </div>
                    </div>
                </section>

                {/* 4. Alur Penggunaan Aplikasi */}
                <section id="alur" className="scroll-mt-24 space-y-6">
                    <div className="flex items-center gap-2.5 text-primary">
                        <SlidersHorizontal size={22} weight="fill" />
                        <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                            4. Alur Penggunaan Aplikasi (Workflow)
                        </h2>
                    </div>

                    <p className="text-sm text-slate-600">
                        Alur pelaksanaan dari persiapan data awal hingga pengesahan pemenang di panggung:
                    </p>

                    <div className="space-y-4">
                        {[
                            {
                                step: 'Langkah 1',
                                title: 'Persiapan & Impor Data Wajib Pajak',
                                desc: 'Admin mengunggah berkas Excel/CSV data wajib pajak taat pajak melalui menu Wajib Pajak atau tombol Impor Excel di Ruang Operator. Sistem OpenSpout memproses baris demi baris secara streaming dan memvalidasi keabsahan data tanpa membebani server.',
                                icon: Database,
                                badge: 'Persiapan',
                            },
                            {
                                step: 'Langkah 2',
                                title: 'Konfigurasi Alokasi Hadiah',
                                desc: 'Panitia memeriksa dan mengatur kuota hadiah pada menu Alokasi Hadiah (misalnya: Sepeda Motor, Lemari Es, Smart TV, dll.), menentukan jumlah unit, serta nomor urut pengundian.',
                                icon: Gift,
                                badge: 'Alokasi',
                            },
                            {
                                step: 'Langkah 3',
                                title: 'Persiapan Dual-Screen (Operator & Layar Undian)',
                                desc: 'Laptop operator membuka Ruang Operator (/admin/operator). Pada monitor kedua atau videotron panggung, buka Layar Undian (/stage) dan tekan tombol F11 untuk mode layar penuh. Indikator di laptop operator otomatis berubah hijau: "Layar Undian Terhubung".',
                                icon: Devices,
                                badge: 'Sinkronisasi',
                            },
                            {
                                step: 'Langkah 4',
                                title: 'Pelaksanaan Putaran Undian di Panggung',
                                desc: 'Operator memilih hadiah yang akan diundi, lalu mengklik "Mulai Putar Roll". Layar panggung seketika berputar kencang disertai efek audio drumroll. Saat diinstruksikan saksi, operator menekan "Hentikan & Kunci". Animasi melambat secara bertahap hingga plat nomor pemenang terkunci.',
                                icon: Play,
                                badge: 'Live Stage',
                            },
                            {
                                step: 'Langkah 5',
                                title: 'Pengesahan Pemenang & Pencatatan Sah',
                                desc: 'Setelah plat nomor dan nama pemenang terbukti sah, operator menekan "Sahkan Pemenang". Sistem secara otomatis menandai peserta tersebut sebagai pemenang (tidak dapat menang dua kali), mengurangi kuota hadiah tersisa, dan mencatat audit hash HMAC-SHA256.',
                                icon: CheckCircle,
                                badge: 'Penyelesaian',
                            },
                        ].map((item, index) => {
                            const Icon = item.icon;
                            return (
                                <div
                                    key={index}
                                    className="p-5 rounded-xl border border-slate-200 bg-white shadow-2xs flex flex-col sm:flex-row items-start gap-4 transition-all hover:border-slate-300"
                                >
                                    <div className="size-10 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center shrink-0 font-bold text-sm border border-slate-200">
                                        {index + 1}
                                    </div>
                                    <div className="space-y-1.5 flex-1">
                                        <div className="flex items-center gap-2">
                                            <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                                                {item.step}
                                            </span>
                                            <Badge variant="outline" className="text-[10px] px-1.5 py-0 border-slate-300">
                                                {item.badge}
                                            </Badge>
                                        </div>
                                        <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
                                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </section>

                {/* 5. Tanya Jawab (FAQ) */}
                <section id="faq" className="scroll-mt-24 space-y-6">
                    <div className="flex items-center gap-2.5 text-primary">
                        <Question size={22} weight="fill" />
                        <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                            5. Tanya Jawab & Keamanan (FAQ)
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-5 rounded-xl border border-slate-200 bg-white space-y-2 shadow-2xs">
                            <h4 className="text-sm font-bold text-slate-900">
                                Apakah peserta yang sama bisa memenangkan dua hadiah?
                            </h4>
                            <p className="text-xs text-slate-600 leading-relaxed">
                                <strong>Tidak bisa.</strong> Begitu seorang peserta disahkan memenangkan hadiah, flag database <code className="bg-slate-100 px-1 py-0.5 rounded text-primary">is_winner</code> langsung berubah menjadi <code className="bg-slate-100 px-1 py-0.5 rounded text-emerald-700">true</code>. Sistem otomatis mengecualikannya dari seluruh pengundian kategori berikutnya.
                            </p>
                        </div>

                        <div className="p-5 rounded-xl border border-slate-200 bg-white space-y-2 shadow-2xs">
                            <h4 className="text-sm font-bold text-slate-900">
                                Bagaimana jika internet terputus di tengah acara panggung?
                            </h4>
                            <p className="text-xs text-slate-600 leading-relaxed">
                                <strong>Undian tetap berjalan normal.</strong> Sinkronisasi antara Ruang Operator dan Layar Undian menggunakan Web BroadcastChannel lokal antar tab browser pada perangkat yang sama atau jaringan lokal, sehingga tidak tergantung pada kestabilan internet luar.
                            </p>
                        </div>

                        <div className="p-5 rounded-xl border border-slate-200 bg-white space-y-2 shadow-2xs">
                            <h4 className="text-sm font-bold text-slate-900">
                                Bagaimana jika ada hasil undian yang dibatalkan oleh saksi?
                            </h4>
                            <p className="text-xs text-slate-600 leading-relaxed">
                                Operator dapat menekan tombol <strong>"Batalkan Undian"</strong>. Kupon peserta akan dikembalikan ke status berhak undi, kuota hadiah tidak berkurang, dan tindakan pembatalan tersebut dicatat di audit log untuk transparansi.
                            </p>
                        </div>

                        <div className="p-5 rounded-xl border border-slate-200 bg-white space-y-2 shadow-2xs">
                            <h4 className="text-sm font-bold text-slate-900">
                                Di mana dokumen Berita Acara dapat diakses?
                            </h4>
                            <p className="text-xs text-slate-600 leading-relaxed">
                                Seluruh daftar pemenang yang telah disahkan tersimpan rapi pada menu <strong>Pemenang Sah</strong> dan Berita Acara Pengundian resmi berformat PDF siap cetak dapat diunduh langsung untuk ditandatangani para saksi.
                            </p>
                        </div>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="border-t border-slate-200 bg-white py-10 text-center text-xs text-slate-500 space-y-2">
                <p className="font-semibold text-slate-700">
                    Gebyar Pajak Kendaraan Bermotor (GPKB) Kota Pekalongan &copy; {new Date().getFullYear()}
                </p>
                <p className="text-slate-400">
                    Sistem Pengundian Kriptografis Berkeadilan &bullet; BPKAD & UPPD SAMSAT Kota Pekalongan
                </p>
                <div className="pt-2 flex items-center justify-center gap-4 text-primary font-medium">
                    <Link href="/admin" className="hover:underline">Panel Admin</Link>
                    <span>&bull;</span>
                    <a href="/stage" target="_blank" rel="noopener noreferrer" className="hover:underline">Layar Undian</a>
                    <span>&bull;</span>
                    <a href="#tentang" className="hover:underline">Kembali ke Atas</a>
                </div>
            </footer>
        </div>
    );
}
