<?php

use App\Http\Controllers\BeritaAcaraController;
use App\Http\Controllers\OperatorController;
use App\Http\Controllers\StageController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    if (auth()->check()) {
        return redirect()->route('admin.dashboard');
    }

    return redirect()->route('admin.login');
})->name('home');

Route::get('/welcome', function () {
    return Inertia\Inertia::render('welcome');
})->name('welcome');

Route::get('/operator', function () {
    return redirect()->route('admin.operator');
})->name('operator');

Route::prefix('operator')->middleware('auth')->group(function () {
    Route::post('/draw', [OperatorController::class, 'draw'])->name('operator.draw');
    Route::post('/confirm', [OperatorController::class, 'confirm'])->name('operator.confirm');
    Route::post('/cancel/{winner}', [OperatorController::class, 'cancelWinner'])->name('operator.cancel');
    Route::post('/import', [OperatorController::class, 'import'])->name('operator.import');
    Route::post('/import/preview', [OperatorController::class, 'previewImport'])->name('operator.import.preview');
    Route::post('/import/batch', [OperatorController::class, 'importBatch'])->name('operator.import.batch');
    Route::patch('/prizes/{prize}', [OperatorController::class, 'updatePrize'])->name('operator.prize.update');
    Route::post('/reset-winners', [OperatorController::class, 'resetWinners'])->name('operator.reset-winners');
    Route::post('/sync', [OperatorController::class, 'sync'])->name('operator.sync');
    Route::get('/winners/{winner}/bast', [OperatorController::class, 'printBast'])->name('operator.winner.bast');
    Route::get('/winners-bast-global', [OperatorController::class, 'printGlobalBast'])->name('operator.winners.bast-global');
});
Route::get('/panduan', function () {
    return Inertia\Inertia::render('Panduan');
})->name('panduan');

Route::get('/stage', [StageController::class, 'index'])->name('stage');
Route::get('/stage/winners', [StageController::class, 'winners'])->name('stage.winners');
Route::get('/stage/resto', [StageController::class, 'restoWinners'])->name('stage.resto');
Route::get('/stage/hotel', [StageController::class, 'hotelWinners'])->name('stage.hotel');
Route::get('/stage/resto-hotel', [StageController::class, 'restoHotelWinners'])->name('stage.resto-hotel');
Route::get('/stage/kkpd', [StageController::class, 'kkpdWinners'])->name('stage.kkpd');
Route::get('/stage/resto-hotel-kkpd', [StageController::class, 'restoHotelWinners'])->name('stage.regional-winners');
Route::get('/stage/stream', [StageController::class, 'stream'])->name('stage.stream');
Route::get('/stage/poll', [StageController::class, 'poll'])->name('stage.poll');
Route::post('/stage/sync', [StageController::class, 'sync'])->name('stage.sync');
Route::post('/stage/draw', [StageController::class, 'draw'])->name('stage.draw');
Route::post('/stage/confirm', [StageController::class, 'confirm'])->name('stage.confirm');

Route::get('/berita-acara', [BeritaAcaraController::class, 'view'])->name('berita-acara');
Route::get('/berita-acara/pdf', [BeritaAcaraController::class, 'downloadPdf'])->name('berita-acara.pdf');
// Prevent deletion of database notifications (read-only audit history)
Route::delete('/admin/notifications/{id}', function () {
    return response()->json(['message' => 'Notifikasi bersifat riwayat permanen dan tidak dapat dihapus.'], 403);
});
Route::delete('/admin/notifications', function () {
    return response()->json(['message' => 'Notifikasi bersifat riwayat permanen dan tidak dapat dihapus.'], 403);
});
