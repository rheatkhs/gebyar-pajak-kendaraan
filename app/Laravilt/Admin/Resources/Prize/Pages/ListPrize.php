<?php

namespace App\Laravilt\Admin\Resources\Prize\Pages;

use App\Laravilt\Admin\Resources\Prize\PrizeResource;
use Laravilt\Actions\CreateAction;
use Laravilt\Panel\Pages\ListRecords;

class ListPrize extends ListRecords
{
    protected static ?string $resource = PrizeResource::class;

    public function getHeaderActions(): array
    {
        return [
            CreateAction::make(),
        ];
    }
}
