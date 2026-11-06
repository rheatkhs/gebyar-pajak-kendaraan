<?php

namespace App\Laravilt\Admin\Resources\Participant\Pages;

use App\Laravilt\Admin\Resources\Participant\ParticipantResource;
use Laravilt\Actions\Action;
use Laravilt\Actions\CreateAction;
use Laravilt\Panel\Pages\ListRecords;

class ListParticipant extends ListRecords
{
    protected static ?string $resource = ParticipantResource::class;

    protected static string $view = 'ParticipantList';

    public function getHeaderActions(): array
    {
        return [
            Action::make('import_csv')
                ->label('Impor CSV')
                ->icon('UploadSimple')
                ->color('secondary')
                ->outlined()
                ->extraAttributes([
                    'data-trigger-import' => 'true',
                    'id' => 'btn-trigger-import-csv',
                ]),
            CreateAction::make(),
        ];
    }
}
