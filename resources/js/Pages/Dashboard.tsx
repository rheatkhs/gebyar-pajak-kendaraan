import { Head, Link } from '@inertiajs/react';
import PanelLayout from '@laravilt/panel/layouts/PanelLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import {
    Television,
    Gift,
    Trophy,
    Motorcycle,
    Sparkle,
    CheckCircle,
    ArrowRight,
    ArrowSquareOut,
    Play,
} from '@phosphor-icons/react';

interface BreadcrumbItem {
    label: string;
    url: string | null;
}

interface PrizeItem {
    id: number;
    name: string;
    category: string;
    unit: string;
    total_quantity: number;
    remaining_quantity: number;
    drawn_quantity: number;
    percentage: number;
    is_active: boolean;
}

interface WinnerItem {
    id: number;
    tnkb: string;
    nama_pemilik: string;
    alamat: string;
    prize_name: string;
    drawn_at: string;
}

interface DashboardProps {
    title?: string;
    breadcrumbs?: BreadcrumbItem[];
    stats: {
        total_participants: number;
        eligible_count: number;
        total_prizes: number;
        remaining_prizes: number;
        drawn_prizes: number;
        confirmed_winners_count: number;
    };
    prizes: PrizeItem[];
    recentWinners: WinnerItem[];
}

export default function Dashboard({
    title = 'Dashboard',
    breadcrumbs,
    stats,
    prizes = [],
    recentWinners = [],
}: DashboardProps) {
    const transformedBreadcrumbs = breadcrumbs
        ? breadcrumbs.map((item) => ({
              title: item.label,
              href: item.url || '#',
          }))
        : [{ title: 'Dashboard', href: '/admin' }];

    const overallDrawnPercent =
        stats.total_prizes > 0
            ? Math.round((stats.drawn_prizes / stats.total_prizes) * 100)
            : 0;

    return (
        <PanelLayout breadcrumbs={transformedBreadcrumbs}>
            <Head title={`${title} - GPKB`} />

            <div className="flex flex-1 flex-col gap-6 p-4">
                {/* Page Top Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-1">
                    <div>
                        <h2 className="text-2xl font-bold tracking-tight text-foreground">
                            Dashboard
                        </h2>
                        <p className="text-xs md:text-sm text-muted-foreground mt-0.5">
                            Sistem Pengundian Hadiah Gebyar Pajak Kendaraan Bermotor Kota Pekalongan
                        </p>
                    </div>

                    <div className="flex items-center gap-2.5">
                        <Button variant="outline" size="sm" asChild className="shadow-2xs font-medium">
                            <a href="/stage" target="_blank" rel="noopener noreferrer">
                                <Television size={16} weight="bold" />
                                <span>Buka Layar Undian</span>
                                <ArrowSquareOut size={14} className="text-muted-foreground" />
                            </a>
                        </Button>

                        <Button variant="default" size="sm" asChild className="shadow-xs font-semibold">
                            <Link href="/admin/operator">
                                <Play size={16} weight="fill" />
                                <span>Masuk Ruang Operator</span>
                            </Link>
                        </Button>
                    </div>
                </div>

                {/* Hero / Overview Welcome Card */}
                <div className="relative overflow-hidden rounded-2xl border border-border/80 bg-gradient-to-br from-card via-card to-muted/30 p-6 shadow-sm">
                    <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div className="space-y-2 max-w-2xl">
                            <h1 className="text-xl md:text-2xl font-black text-foreground tracking-tight">
                                Gebyar Pajak Kendaraan Bermotor 2026
                            </h1>
                            <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                                Portal terpadu pengundian apresiasi bagi Wajib Pajak Taat Kota Pekalongan. Dilengkapi pengacakan CSPRNG berkeadilan, audit hash kriptografis HMAC SHA-256, dan sinkronisasi dual-screen real-time.
                            </p>
                        </div>

                        {/* Event Progress Summary Pill */}
                        <div className="flex flex-col items-start md:items-end justify-center gap-1.5 p-4 rounded-xl bg-background/80 border border-border/60 shadow-2xs min-w-[200px]">
                            <span className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider">
                                Progres Keseluruhan Undian
                            </span>
                            <div className="flex items-baseline gap-2">
                                <span className="text-2xl font-black text-foreground">
                                    {overallDrawnPercent}%
                                </span>
                                <span className="text-xs text-muted-foreground">
                                    ({stats.drawn_prizes}/{stats.total_prizes} Terundi)
                                </span>
                            </div>
                            <Progress value={overallDrawnPercent} className="h-1.5 w-full mt-1" />
                        </div>
                    </div>
                </div>

                {/* 4 Metric KPI Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {/* Total Wajib Pajak */}
                    <Card className="shadow-2xs border-border/80 hover:border-border transition-colors">
                        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                            <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                                Wajib Pajak (Peserta)
                            </CardTitle>
                            <div className="size-8 rounded-lg bg-blue-500/10 text-blue-600 flex items-center justify-center">
                                <Motorcycle size={18} weight="fill" />
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-extrabold text-foreground">
                                {stats.total_participants.toLocaleString('id-ID')}
                            </div>
                            <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                                <span className="text-emerald-600 font-semibold">{stats.eligible_count.toLocaleString('id-ID')}</span>
                                <span>kupon berhak diundi</span>
                            </p>
                        </CardContent>
                    </Card>

                    {/* Total Alokasi Hadiah */}
                    <Card className="shadow-2xs border-border/80 hover:border-border transition-colors">
                        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                            <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                                Total Alokasi Hadiah
                            </CardTitle>
                            <div className="size-8 rounded-lg bg-amber-500/10 text-amber-600 flex items-center justify-center">
                                <Gift size={18} weight="fill" />
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-extrabold text-foreground">
                                {stats.total_prizes} <span className="text-sm font-normal text-muted-foreground">Unit</span>
                            </div>
                            <p className="text-xs text-muted-foreground mt-1">
                                Terbagi dalam {prizes.length} kategori hadiah
                            </p>
                        </CardContent>
                    </Card>

                    {/* Pemenang Terkonfirmasi */}
                    <Card className="shadow-2xs border-border/80 hover:border-border transition-colors">
                        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                            <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                                Pemenang Sah (Resmi)
                            </CardTitle>
                            <div className="size-8 rounded-lg bg-emerald-500/10 text-emerald-600 flex items-center justify-center">
                                <Trophy size={18} weight="fill" />
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-extrabold text-emerald-600">
                                {stats.confirmed_winners_count} <span className="text-sm font-normal text-muted-foreground">Pemenang</span>
                            </div>
                            <p className="text-xs text-muted-foreground mt-1">
                                Kupon pemenang resmi & sah
                            </p>
                        </CardContent>
                    </Card>

                    {/* Sisa Kuota Undian */}
                    <Card className="shadow-2xs border-border/80 hover:border-border transition-colors">
                        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                            <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                                Sisa Kuota Undian
                            </CardTitle>
                            <div className="size-8 rounded-lg bg-violet-500/10 text-violet-600 flex items-center justify-center">
                                <Sparkle size={18} weight="fill" />
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-extrabold text-foreground">
                                {stats.remaining_prizes} <span className="text-sm font-normal text-muted-foreground">Kuota</span>
                            </div>
                            <p className="text-xs text-muted-foreground mt-1">
                                {stats.remaining_prizes === 0 ? 'Semua hadiah telah terundi' : 'Menunggu pelaksanaan undian'}
                            </p>
                        </CardContent>
                    </Card>
                </div>

                {/* Progres Pengundian Hadiah (Full Width Card) */}
                <Card className="shadow-2xs border-border/80">
                    <CardHeader className="flex flex-row items-center justify-between pb-3 border-b border-border">
                        <div>
                            <CardTitle className="text-sm font-semibold">
                                Progres Pengundian per Hadiah
                            </CardTitle>
                            <CardDescription className="text-xs mt-0.5">
                                Status kuota dan persentase keterundian masing-masing kategori
                            </CardDescription>
                        </div>
                        <Button variant="ghost" size="sm" asChild className="text-xs text-muted-foreground hover:text-foreground">
                            <Link href="/admin/prizes">
                                <span>Kelola Hadiah</span>
                                <ArrowRight size={14} />
                            </Link>
                        </Button>
                    </CardHeader>

                    <CardContent className="p-0">
                        <div className="divide-y divide-border/60">
                            {prizes.length === 0 ? (
                                <div className="p-6 text-center text-xs text-muted-foreground">
                                    Belum ada data hadiah yang didaftarkan.
                                </div>
                            ) : (
                                prizes.map((prize) => {
                                    const isDone = prize.remaining_quantity === 0;
                                    return (
                                        <div
                                            key={prize.id}
                                            className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-muted/20 transition-colors"
                                        >
                                            <div className="space-y-1 flex-1">
                                                <div className="flex items-center gap-2">
                                                    <span className="font-semibold text-sm text-foreground">
                                                        {prize.name}
                                                    </span>
                                                    <Badge
                                                        variant="outline"
                                                        className={`text-[10px] uppercase font-mono px-2 py-0 ${
                                                            prize.category === 'utama'
                                                                ? 'border-amber-400 text-amber-700 bg-amber-50'
                                                                : 'border-slate-200 text-slate-600'
                                                        }`}
                                                    >
                                                        {prize.category}
                                                    </Badge>
                                                </div>
                                                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                                                    <span>Total: <strong className="text-foreground">{prize.total_quantity} {prize.unit}</strong></span>
                                                    <span>•</span>
                                                    <span>Terundi: <strong className="text-emerald-600">{prize.drawn_quantity}</strong></span>
                                                    <span>•</span>
                                                    <span>Sisa: <strong className="text-foreground">{prize.remaining_quantity}</strong></span>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-4 sm:w-56">
                                                <div className="flex-1 space-y-1">
                                                    <div className="flex justify-between text-[11px] text-muted-foreground font-mono">
                                                        <span>{prize.percentage}%</span>
                                                        <span>{prize.drawn_quantity}/{prize.total_quantity}</span>
                                                    </div>
                                                    <Progress value={prize.percentage} className="h-1.5" />
                                                </div>

                                                <div className="shrink-0">
                                                    {isDone ? (
                                                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                                                            <CheckCircle size={12} weight="fill" />
                                                            Selesai
                                                        </span>
                                                    ) : (
                                                        <span className="inline-flex items-center text-[11px] font-medium text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">
                                                            Tersedia
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })
                            )}
                        </div>
                    </CardContent>
                </Card>

                {/* Bottom Section: Recent Confirmed Winners (Full Width) */}
                <Card className="shadow-2xs border-border/80">
                    <CardHeader className="flex flex-row items-center justify-between pb-3 border-b border-border">
                        <div>
                            <CardTitle className="text-sm font-semibold">
                                Pemenang Sah Terkini
                            </CardTitle>
                            <CardDescription className="text-xs mt-0.5">
                                Data pemenang yang telah disahkan secara legal
                            </CardDescription>
                        </div>
                        <Button variant="ghost" size="sm" asChild className="text-xs text-muted-foreground hover:text-foreground">
                            <Link href="/admin/winners">
                                <span>Lihat Semua ({stats.confirmed_winners_count})</span>
                                <ArrowRight size={14} />
                            </Link>
                        </Button>
                    </CardHeader>

                    <CardContent className="p-0">
                        {recentWinners.length === 0 ? (
                            <div className="p-8 text-center text-xs text-muted-foreground">
                                Belum ada pemenang yang diundi dan disahkan.
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <Table>
                                    <TableHeader>
                                        <TableRow className="hover:bg-transparent">
                                            <TableHead className="w-12 text-center text-xs">No</TableHead>
                                            <TableHead className="text-xs">Plat Nomor (TNKB)</TableHead>
                                            <TableHead className="text-xs">Nama Pemilik</TableHead>
                                            <TableHead className="text-xs">Alamat</TableHead>
                                            <TableHead className="text-xs">Hadiah</TableHead>
                                            <TableHead className="text-xs text-end">Waktu Sah</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {recentWinners.map((winner, idx) => (
                                            <TableRow key={winner.id} className="text-xs">
                                                <TableCell className="text-center font-mono text-muted-foreground">
                                                    {idx + 1}
                                                </TableCell>
                                                <TableCell className="font-mono font-bold text-foreground">
                                                    {winner.tnkb}
                                                </TableCell>
                                                <TableCell className="font-medium text-foreground">
                                                    {winner.nama_pemilik}
                                                </TableCell>
                                                <TableCell className="text-muted-foreground truncate max-w-[200px]">
                                                    {winner.alamat}
                                                </TableCell>
                                                <TableCell className="font-semibold text-primary">
                                                    {winner.prize_name}
                                                </TableCell>
                                                <TableCell className="text-end text-muted-foreground font-mono text-[11px]">
                                                    {winner.drawn_at}
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </PanelLayout>
    );
}
