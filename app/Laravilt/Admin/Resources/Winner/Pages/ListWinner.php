<?php

namespace App\Laravilt\Admin\Resources\Winner\Pages;

use App\Laravilt\Admin\Resources\Winner\WinnerResource;
use Laravilt\Actions\Action;
use Laravilt\Actions\CreateAction;
use Laravilt\Panel\Pages\ListRecords;

class ListWinner extends ListRecords
{
    protected static ?string $resource = WinnerResource::class;

    public function getHeaderActions(): array
    {
        return [
            Action::make('print_global_bast')
                ->label('Cetak Berita Acara Utama')
                ->icon('FileText')
                ->color('success')
                ->url(route('operator.winners.bast-global'))
                ->openUrlInNewTab(true)
                ->method('GET'),
            CreateAction::make(),
        ];
    }
}
