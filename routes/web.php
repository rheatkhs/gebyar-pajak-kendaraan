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

Route::prefix('operator')->group(function () {
    Route::get('/', function () {
        return redirect()->route('admin.operator');
    })->name('operator');
    Route::post('/draw', [OperatorController::class, 'draw'])->name('operator.draw');
    Route::post('/confirm', [OperatorController::class, 'confirm'])->name('operator.confirm');
    Route::post('/cancel/{winner}', [OperatorController::class, 'cancelWinner'])->name('operator.cancel');
    Route::post('/import', [OperatorController::class, 'import'])->name('operator.import');
    Route::patch('/prizes/{prize}', [OperatorController::class, 'updatePrize'])->name('operator.prize.update');
    Route::post('/reset-winners', [OperatorController::class, 'resetWinners'])->name('operator.reset-winners');
});

Route::get('/stage', [StageController::class, 'index'])->name('stage');

Route::get('/berita-acara', [BeritaAcaraController::class, 'view'])->name('berita-acara.view');
Route::get('/berita-acara/pdf', [BeritaAcaraController::class, 'downloadPdf'])->name('berita-acara.pdf');
