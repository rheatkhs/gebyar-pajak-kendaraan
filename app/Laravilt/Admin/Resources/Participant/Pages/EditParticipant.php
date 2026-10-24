<?php

namespace App\Laravilt\Admin\Resources\Participant\Pages;

use App\Laravilt\Admin\Resources\Participant\ParticipantResource;
use Laravilt\Actions\DeleteAction;
use Laravilt\Actions\ViewAction;
use Laravilt\Panel\Pages\EditRecord;

class EditParticipant extends EditRecord
{
    protected static ?string $resource = ParticipantResource::class;

    public function getHeaderActions(): array
    {
        return [
            ViewAction::make(),
            DeleteAction::make(),
        ];
    }
}
