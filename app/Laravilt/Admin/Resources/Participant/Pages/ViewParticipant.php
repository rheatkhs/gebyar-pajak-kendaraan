<?php

namespace App\Laravilt\Admin\Resources\Participant\Pages;

use App\Laravilt\Admin\Resources\Participant\ParticipantResource;
use Laravilt\Actions\DeleteAction;
use Laravilt\Actions\EditAction;
use Laravilt\Panel\Pages\ViewRecord;

class ViewParticipant extends ViewRecord
{
    protected static ?string $resource = ParticipantResource::class;

    public function getHeaderActions(): array
    {
        return [
            EditAction::make(),
            DeleteAction::make(),
        ];
    }
}
