<?php

namespace App\Laravilt\Admin\Pages;

use App\Models\Winner;
use Laravilt\Panel\Pages\Page;
use Laravilt\Panel\Panel;

class BeritaAcara extends Page
{
    protected static ?string $navigationIcon = 'FileCheck2';

    protected static ?string $navigationLabel = 'Berita Acara Undian';

    protected static ?string $navigationGroup = 'Undian Pajak';

    protected static ?int $navigationSort = 3;

    protected static ?string $slug = 'berita-acara';

    protected static string $view = 'berita-acara';

    public static function getUrl(?Panel $panel = null): string
    {
        return '/berita-acara';
    }

    protected function getInertiaProps(): array
    {
        $winners = Winner::with('prize')
            ->where('is_confirmed', true)
            ->orderBy('prize_category', 'asc')
            ->orderBy('prize_id', 'asc')
            ->orderBy('drawn_at', 'asc')
            ->get();

        return [
            'winners' => $winners,
            'eventDate' => now()->translatedFormat('l, d F Y'),
            'eventTime' => now()->format('H:i'),
            'printedAt' => now()->format('d/m/Y H:i:s'),
        ];
    }
}
