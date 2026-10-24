<?php

namespace App\Laravilt\Admin\Resources\Winner\Pages;

use App\Laravilt\Admin\Resources\Winner\WinnerResource;
use Laravilt\Actions\DeleteAction;
use Laravilt\Actions\EditAction;
use Laravilt\Panel\Pages\ViewRecord;

class ViewWinner extends ViewRecord
{
    protected static ?string $resource = WinnerResource::class;

    public function getHeaderActions(): array
    {
        return [
            EditAction::make(),
            DeleteAction::make(),
        ];
    }
}
