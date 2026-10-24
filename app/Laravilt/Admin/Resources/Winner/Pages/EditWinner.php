<?php

namespace App\Laravilt\Admin\Resources\Winner\Pages;

use App\Laravilt\Admin\Resources\Winner\WinnerResource;
use Laravilt\Actions\DeleteAction;
use Laravilt\Actions\ViewAction;
use Laravilt\Panel\Pages\EditRecord;

class EditWinner extends EditRecord
{
    protected static ?string $resource = WinnerResource::class;

    public function getHeaderActions(): array
    {
        return [
            ViewAction::make(),
            DeleteAction::make(),
        ];
    }
}
