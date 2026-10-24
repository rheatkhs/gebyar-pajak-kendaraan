<?php

namespace App\Laravilt\Admin\Resources\Winner\Pages;

use App\Laravilt\Admin\Resources\Winner\WinnerResource;
use Laravilt\Actions\CreateAction;
use Laravilt\Panel\Pages\ListRecords;

class ListWinner extends ListRecords
{
    protected static ?string $resource = WinnerResource::class;

    public function getHeaderActions(): array
    {
        return [
            CreateAction::make(),
        ];
    }
}
