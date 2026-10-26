<?php

namespace App\Laravilt\Admin\Resources\Participant;

use App\Laravilt\Admin\Resources\Participant\Form\ParticipantForm;
use App\Laravilt\Admin\Resources\Participant\InfoList\ParticipantInfoList;
use App\Laravilt\Admin\Resources\Participant\Pages\CreateParticipant;
use App\Laravilt\Admin\Resources\Participant\Pages\EditParticipant;
use App\Laravilt\Admin\Resources\Participant\Pages\ListParticipant;
use App\Laravilt\Admin\Resources\Participant\Pages\ViewParticipant;
use App\Laravilt\Admin\Resources\Participant\Table\ParticipantTable;
use App\Models\Participant;
use Laravilt\Panel\Resources\Resource;
use Laravilt\Schemas\Schema;
use Laravilt\Tables\Table;

class ParticipantResource extends Resource
{
    protected static string $model = Participant::class;

    protected static ?string $table = 'participants';

    protected static ?string $navigationIcon = 'IdCard';

    protected static ?string $navigationGroup = 'Data Wajib Pajak';

    protected static int $navigationSort = 1;

    protected static ?string $label = 'Wajib Pajak';

    protected static ?string $pluralLabel = 'Data Wajib Pajak';

    public static function getNavigationLabel(): string
    {
        return 'Wajib Pajak (Peserta)';
    }

    public static function form(Schema $schema): Schema
    {
        return ParticipantForm::configure($schema);
    }

    public static function table(Table $table): Table
    {
        return ParticipantTable::configure($table);
    }

    public static function infolist(Schema $schema): Schema
    {
        return ParticipantInfoList::configure($schema);
    }

    public static function getPages(): array
    {
        return [
            'list' => ListParticipant::route('/'),
            'create' => CreateParticipant::route('/create'),
            'edit' => EditParticipant::route('/{record}/edit'),
            'view' => ViewParticipant::route('/{record}'),
        ];
    }

    public static function getRelations(): array
    {
        return [
            // Add relation managers here
        ];
    }
}
