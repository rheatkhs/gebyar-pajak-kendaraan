<?php

namespace App\Laravilt\Admin\Resources\Prize\Pages;

use App\Laravilt\Admin\Resources\Prize\PrizeResource;
use Laravilt\Actions\DeleteAction;
use Laravilt\Actions\EditAction;
use Laravilt\Panel\Pages\ViewRecord;

class ViewPrize extends ViewRecord
{
    protected static ?string $resource = PrizeResource::class;

    public function getHeaderActions(): array
    {
        return [
            EditAction::make(),
            DeleteAction::make(),
        ];
    }
}
