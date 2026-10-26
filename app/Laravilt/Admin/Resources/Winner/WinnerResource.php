<?php

namespace App\Laravilt\Admin\Resources\Winner;

use App\Laravilt\Admin\Resources\Winner\Form\WinnerForm;
use App\Laravilt\Admin\Resources\Winner\InfoList\WinnerInfoList;
use App\Laravilt\Admin\Resources\Winner\Pages\CreateWinner;
use App\Laravilt\Admin\Resources\Winner\Pages\EditWinner;
use App\Laravilt\Admin\Resources\Winner\Pages\ListWinner;
use App\Laravilt\Admin\Resources\Winner\Pages\ViewWinner;
use App\Laravilt\Admin\Resources\Winner\Table\WinnerTable;
use App\Models\Winner;
use Laravilt\Panel\Resources\Resource;
use Laravilt\Schemas\Schema;
use Laravilt\Tables\Table;

class WinnerResource extends Resource
{
    protected static string $model = Winner::class;

    protected static ?string $table = 'winners';

    protected static ?string $navigationIcon = 'Trophy';

    protected static ?string $navigationGroup = 'Sistem Undian';

    protected static int $navigationSort = 2;

    protected static ?string $label = 'Pemenang';

    protected static ?string $pluralLabel = 'Pemenang Sah';

    public static function getNavigationLabel(): string
    {
        return 'Pemenang Sah';
    }

    public static function form(Schema $schema): Schema
    {
        return WinnerForm::configure($schema);
    }

    public static function table(Table $table): Table
    {
        return WinnerTable::configure($table);
    }

    public static function infolist(Schema $schema): Schema
    {
        return WinnerInfoList::configure($schema);
    }

    public static function getPages(): array
    {
        return [
            'list' => ListWinner::route('/'),
            'create' => CreateWinner::route('/create'),
            'edit' => EditWinner::route('/{record}/edit'),
            'view' => ViewWinner::route('/{record}'),
        ];
    }

    public static function getRelations(): array
    {
        return [
            // Add relation managers here
        ];
    }
}
