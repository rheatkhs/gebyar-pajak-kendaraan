<?php

namespace App\Http\Controllers;

use App\Models\Prize;
use App\Models\Winner;
use Inertia\Inertia;
use Inertia\Response;

class StageController extends Controller
{
    /**
     * Display Stage LED Screen (Monitor 2).
     */
    public function index(): Response
    {
        $prizes = Prize::where('is_active', true)->orderBy('order_num')->get();
        $confirmedWinners = Winner::with('prize')->latest('drawn_at')->get();

        return Inertia::render('Stage', [
            'prizes' => $prizes,
            'confirmedWinners' => $confirmedWinners,
        ]);
    }
}
