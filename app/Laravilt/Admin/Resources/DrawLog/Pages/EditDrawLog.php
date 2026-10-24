<?php

namespace App\Laravilt\Admin\Resources\DrawLog\Pages;

use App\Laravilt\Admin\Resources\DrawLog\DrawLogResource;
use Laravilt\Actions\DeleteAction;
use Laravilt\Actions\ViewAction;
use Laravilt\Panel\Pages\EditRecord;

class EditDrawLog extends EditRecord
{
    protected static ?string $resource = DrawLogResource::class;

    public function getHeaderActions(): array
    {
        return [
            ViewAction::make(),
            DeleteAction::make(),
        ];
    }
}
