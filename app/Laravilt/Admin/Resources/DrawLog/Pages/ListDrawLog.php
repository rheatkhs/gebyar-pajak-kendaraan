<?php

namespace App\Laravilt\Admin\Resources\DrawLog\Pages;

use App\Laravilt\Admin\Resources\DrawLog\DrawLogResource;
use Laravilt\Actions\CreateAction;
use Laravilt\Panel\Pages\ListRecords;

class ListDrawLog extends ListRecords
{
    protected static ?string $resource = DrawLogResource::class;

    public function getHeaderActions(): array
    {
        return [
            CreateAction::make(),
        ];
    }
}
