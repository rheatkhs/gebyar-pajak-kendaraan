<?php

namespace App\Laravilt\Admin\Resources\Participant\Pages;

use App\Laravilt\Admin\Resources\Participant\ParticipantResource;
use Laravilt\Actions\CreateAction;
use Laravilt\Panel\Pages\ListRecords;

class ListParticipant extends ListRecords
{
    protected static ?string $resource = ParticipantResource::class;

    public function getHeaderActions(): array
    {
        return [
            CreateAction::make(),
        ];
    }
}
