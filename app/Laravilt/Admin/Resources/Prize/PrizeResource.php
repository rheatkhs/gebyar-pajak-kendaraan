<?php

namespace App\Laravilt\Admin\Resources\Prize;

use App\Laravilt\Admin\Resources\Prize\Form\PrizeForm;
use App\Laravilt\Admin\Resources\Prize\InfoList\PrizeInfoList;
use App\Laravilt\Admin\Resources\Prize\Pages\CreatePrize;
use App\Laravilt\Admin\Resources\Prize\Pages\EditPrize;
use App\Laravilt\Admin\Resources\Prize\Pages\ListPrize;
use App\Laravilt\Admin\Resources\Prize\Pages\ViewPrize;
use App\Laravilt\Admin\Resources\Prize\Table\PrizeTable;
use App\Models\Prize;
use Laravilt\Panel\Resources\Resource;
use Laravilt\Schemas\Schema;
use Laravilt\Tables\Table;

class PrizeResource extends Resource
{
    protected static string $model = Prize::class;

    protected static ?string $table = 'prizes';

    protected static ?string $navigationIcon = 'Trophy';

    protected static ?string $navigationGroup = 'Sistem Undian';

    protected static int $navigationSort = 1;

    protected static ?string $label = 'Hadiah';

    protected static ?string $pluralLabel = 'Alokasi Hadiah';

    public static function getNavigationLabel(): string
    {
        return 'Alokasi Hadiah';
    }

    public static function form(Schema $schema): Schema
    {
        return PrizeForm::configure($schema);
    }

    public static function table(Table $table): Table
    {
        return PrizeTable::configure($table);
    }

    public static function infolist(Schema $schema): Schema
    {
        return PrizeInfoList::configure($schema);
    }

    public static function getPages(): array
    {
        return [
            'list' => ListPrize::route('/'),
            'create' => CreatePrize::route('/create'),
            'edit' => EditPrize::route('/{record}/edit'),
            'view' => ViewPrize::route('/{record}'),
        ];
    }

    public static function getRelations(): array
    {
        return [
            // Add relation managers here
        ];
    }
}
