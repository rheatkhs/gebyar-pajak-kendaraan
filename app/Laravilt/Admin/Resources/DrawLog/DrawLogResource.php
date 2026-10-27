<?php

namespace App\Laravilt\Admin\Resources\DrawLog;

use App\Laravilt\Admin\Resources\DrawLog\Form\DrawLogForm;
use App\Laravilt\Admin\Resources\DrawLog\InfoList\DrawLogInfoList;
use App\Laravilt\Admin\Resources\DrawLog\Pages\ListDrawLog;
use App\Laravilt\Admin\Resources\DrawLog\Pages\ViewDrawLog;
use App\Laravilt\Admin\Resources\DrawLog\Table\DrawLogTable;
use App\Models\DrawLog;
use Laravilt\Panel\Resources\Resource;
use Laravilt\Schemas\Schema;
use Laravilt\Tables\Table;

class DrawLogResource extends Resource
{
    protected static string $model = DrawLog::class;

    protected static ?string $table = 'draw_logs';

    protected static ?string $navigationIcon = 'ClipboardList';

    protected static ?string $navigationGroup = 'Audit Trail';

    protected static int $navigationSort = 1;

    protected static ?string $label = 'Audit Undian';

    protected static ?string $pluralLabel = 'Audit Undian';

    public static function getNavigationLabel(): string
    {
        return 'Audit Undian';
    }

    public static function form(Schema $schema): Schema
    {
        return DrawLogForm::configure($schema);
    }

    public static function table(Table $table): Table
    {
        return DrawLogTable::configure($table);
    }

    public static function infolist(Schema $schema): Schema
    {
        return DrawLogInfoList::configure($schema);
    }

    public static function getPages(): array
    {
        return [
            'list' => ListDrawLog::route('/'),
            'view' => ViewDrawLog::route('/{record}'),
        ];
    }

    public static function getRelations(): array
    {
        return [
            // Add relation managers here
        ];
    }
}
