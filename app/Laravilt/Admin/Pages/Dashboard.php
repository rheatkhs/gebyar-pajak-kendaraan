<?php

namespace App\Laravilt\Admin\Pages;

use App\Models\Participant;
use App\Models\Prize;
use App\Models\Winner;
use Inertia\Inertia;
use Laravilt\Panel\Pages\Dashboard as BaseDashboard;

class Dashboard extends BaseDashboard
{
    protected static string $view = 'Dashboard';

    public function render(?string $component = null)
    {
        $component = $component ?? static::$view;

        $totalParticipants = Participant::count();
        $eligibleCount = Participant::where('is_winner', false)->count();
        $totalPrizes = (int) Prize::sum('total_quantity');
        $remainingPrizes = (int) Prize::sum('remaining_quantity');
        $drawnPrizes = max(0, $totalPrizes - $remainingPrizes);
        $confirmedWinnersCount = Winner::where('is_confirmed', true)->count();

        $prizes = Prize::orderBy('order_num')->get()->map(function ($prize) {
            $drawn = max(0, $prize->total_quantity - $prize->remaining_quantity);
            $percent = $prize->total_quantity > 0 ? (int) round(($drawn / $prize->total_quantity) * 100) : 0;

            return [
                'id' => $prize->id,
                'name' => $prize->name,
                'category' => $prize->category,
                'unit' => $prize->unit,
                'total_quantity' => $prize->total_quantity,
                'remaining_quantity' => $prize->remaining_quantity,
                'drawn_quantity' => $drawn,
                'percentage' => $percent,
                'is_active' => $prize->is_active,
            ];
        });

        $recentWinners = Winner::with('prize')
            ->where('is_confirmed', true)
            ->latest('drawn_at')
            ->take(5)
            ->get()
            ->map(function ($w) {
                return [
                    'id' => $w->id,
                    'tnkb' => $w->tnkb,
                    'nama_pemilik' => $w->nama_pemilik,
                    'alamat' => $w->alamat,
                    'prize_name' => $w->prize_name ?? $w->prize?->name,
                    'drawn_at' => $w->drawn_at?->format('d M Y, H:i') ?? $w->created_at?->format('d M Y, H:i'),
                ];
            });

        return Inertia::render($component, [
            'title' => 'Dashboard',
            'breadcrumbs' => $this->getBreadcrumbs(),
            'stats' => [
                'total_participants' => $totalParticipants,
                'eligible_count' => $eligibleCount,
                'total_prizes' => $totalPrizes,
                'remaining_prizes' => $remainingPrizes,
                'drawn_prizes' => $drawnPrizes,
                'confirmed_winners_count' => $confirmedWinnersCount,
            ],
            'prizes' => $prizes,
            'recentWinners' => $recentWinners,
        ]);
    }
}
