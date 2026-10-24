<?php

namespace App\Laravilt\Admin\Resources\Participant\Pages;

use App\Laravilt\Admin\Resources\Participant\ParticipantResource;
use Laravilt\Panel\Pages\CreateRecord;

class CreateParticipant extends CreateRecord
{
    protected static ?string $resource = ParticipantResource::class;
}
