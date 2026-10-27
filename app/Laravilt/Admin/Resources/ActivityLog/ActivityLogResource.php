<?php

namespace App\Laravilt\Admin\Resources\ActivityLog;

use App\Laravilt\Admin\Resources\ActivityLog\Form\ActivityLogForm;
use App\Laravilt\Admin\Resources\ActivityLog\InfoList\ActivityLogInfoList;
use App\Laravilt\Admin\Resources\ActivityLog\Pages\ListActivityLog;
use App\Laravilt\Admin\Resources\ActivityLog\Pages\ViewActivityLog;
use App\Laravilt\Admin\Resources\ActivityLog\Table\ActivityLogTable;
use App\Models\ActivityLog;
use Laravilt\Panel\Resources\Resource;
use Laravilt\Schemas\Schema;
use Laravilt\Tables\Table;

class ActivityLogResource extends Resource
{
    protected static string $model = ActivityLog::class;

    protected static ?string $table = 'activity_log';

    protected static ?string $navigationIcon = 'ClockCounterClockwise';

    protected static ?string $navigationGroup = 'Audit Trail';

    protected static int $navigationSort = 2;

    protected static ?string $label = 'Log Aktivitas';

    protected static ?string $pluralLabel = 'Log Aktivitas';

    public static function getNavigationLabel(): string
    {
        return 'Log Aktivitas';
    }

    public static function form(Schema $schema): Schema
    {
        return ActivityLogForm::configure($schema);
    }

    public static function table(Table $table): Table
    {
        return ActivityLogTable::configure($table);
    }

    public static function infolist(Schema $schema): Schema
    {
        return ActivityLogInfoList::configure($schema);
    }

    public static function getPages(): array
    {
        return [
            'list' => ListActivityLog::route('/'),
            'view' => ViewActivityLog::route('/{record}'),
        ];
    }

    public static function getRelations(): array
    {
        return [
            // Add relation managers here
        ];
    }
}
