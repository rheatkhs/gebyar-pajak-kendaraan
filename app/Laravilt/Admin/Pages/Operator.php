<?php

namespace App\Laravilt\Admin\Pages;

use App\Models\DrawLog;
use App\Models\Participant;
use App\Models\Prize;
use App\Models\Winner;
use Laravilt\Panel\Pages\Page;

class Operator extends Page
{
    protected static ?string $navigationIcon = 'SlidersHorizontal';

    protected static ?string $navigationLabel = 'Ruang Operator';

    protected static ?string $navigationGroup = 'Undian Pajak';

    protected static ?int $navigationSort = 1;

    protected static ?string $slug = 'operator';

    protected static string $view = 'Operator';

    protected function getInertiaProps(): array
    {
        return [
            'prizes' => Prize::orderBy('order_num')->get(),
            'stats' => [
                'total_participants' => Participant::count(),
                'eligible_count' => Participant::where('is_winner', false)->count(),
                'winner_count' => Participant::where('is_winner', true)->count(),
            ],
            'recentWinners' => Winner::with('prize')->latest('drawn_at')->get(),
            'recentLogs' => DrawLog::latest('created_at')->take(15)->get(),
        ];
    }
}
