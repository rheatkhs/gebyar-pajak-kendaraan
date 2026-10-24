<?php

namespace App\Laravilt\Admin\Resources\Prize\Pages;

use App\Laravilt\Admin\Resources\Prize\PrizeResource;
use Laravilt\Actions\DeleteAction;
use Laravilt\Actions\ViewAction;
use Laravilt\Panel\Pages\EditRecord;

class EditPrize extends EditRecord
{
    protected static ?string $resource = PrizeResource::class;

    public function getHeaderActions(): array
    {
        return [
            ViewAction::make(),
            DeleteAction::make(),
        ];
    }
}
