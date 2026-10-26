<?php

namespace App\Laravilt\Admin\Pages;

use App\Models\Prize;
use App\Models\Winner;
use Laravilt\Panel\Pages\Page;
use Laravilt\Panel\Panel;

class Stage extends Page
{
    protected static ?string $navigationIcon = 'Tv2';

    protected static ?string $navigationLabel = 'Layar Panggung (LED)';

    protected static ?string $navigationGroup = 'Undian Pajak';

    protected static ?int $navigationSort = 2;

    protected static ?string $slug = 'stage';

    protected static string $view = 'stage';

    public static function getUrl(?Panel $panel = null): string
    {
        return '/stage';
    }

    protected function getInertiaProps(): array
    {
        return [
            'prizes' => Prize::where('is_active', true)->orderBy('order_num')->get(),
            'confirmedWinners' => Winner::with('prize')->latest('drawn_at')->get(),
        ];
    }
}
