<?php

namespace App\Laravilt\Admin\Resources\DrawLog\Pages;

use App\Laravilt\Admin\Resources\DrawLog\DrawLogResource;
use Laravilt\Actions\DeleteAction;
use Laravilt\Actions\EditAction;
use Laravilt\Panel\Pages\ViewRecord;

class ViewDrawLog extends ViewRecord
{
    protected static ?string $resource = DrawLogResource::class;

    public function getHeaderActions(): array
    {
        return [
            EditAction::make(),
            DeleteAction::make(),
        ];
    }
}
