<?php

namespace App\Http\Controllers;

use App\Models\Winner;
use Barryvdh\DomPDF\Facade\Pdf;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Http\Response as HttpResponse;
use Illuminate\View\View;

class BeritaAcaraController extends Controller
{
    /**
     * Display printable HTML view of Berita Acara.
     */
    public function view(Request $request): View
    {
        $winners = Winner::with('prize')
            ->where('is_confirmed', true)
            ->orderBy('prize_category', 'asc')
            ->orderBy('prize_id', 'asc')
            ->orderBy('unit_number', 'asc')
            ->orderBy('drawn_at', 'asc')
            ->get();

        Carbon::setLocale('id');
        $eventCarbon = Carbon::create(2026, 12, 3);
        $eventDate = $eventCarbon->translatedFormat('l, j F Y');
        $eventDateShort = $eventCarbon->translatedFormat('j F Y');
        $eventTime = '09:00';

        return view('berita-acara', [
            'winners' => $winners,
            'eventDate' => $eventDate,
            'eventDateShort' => $eventDateShort,
            'eventTime' => $eventTime,
            'eventYear' => '2026',
            'eventMonth' => '12',
            'printedAt' => now()->format('d/m/Y H:i:s'),
        ]);
    }

    /**
     * Download or stream PDF of Berita Acara.
     */
    public function downloadPdf(Request $request): HttpResponse
    {
        $winners = Winner::with('prize')
            ->where('is_confirmed', true)
            ->orderBy('prize_category', 'asc')
            ->orderBy('prize_id', 'asc')
            ->orderBy('unit_number', 'asc')
            ->orderBy('drawn_at', 'asc')
            ->get();

        Carbon::setLocale('id');
        $eventCarbon = Carbon::create(2026, 12, 3);
        $eventDate = $eventCarbon->translatedFormat('l, j F Y');
        $eventDateShort = $eventCarbon->translatedFormat('j F Y');
        $eventTime = '09:00';

        $pdf = Pdf::loadView('berita-acara-pdf', [
            'winners' => $winners,
            'eventDate' => $eventDate,
            'eventDateShort' => $eventDateShort,
            'eventTime' => $eventTime,
            'eventYear' => '2026',
            'eventMonth' => '12',
            'printedAt' => now()->format('d/m/Y H:i:s'),
        ])->setPaper('a4', 'portrait');

        return $pdf->download('Berita_Acara_Undian_Pajak_Kendaraan_Pekalongan_'.date('Ymd_His').'.pdf');
    }
}
