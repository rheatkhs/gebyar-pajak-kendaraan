<?php

namespace App\Laravilt\Admin\Resources\ActivityLog\Pages;

use App\Laravilt\Admin\Resources\ActivityLog\ActivityLogResource;
use Laravilt\Panel\Pages\ListRecords;

class ListActivityLog extends ListRecords
{
    protected static ?string $resource = ActivityLogResource::class;

    public function getHeaderActions(): array
    {
        return [];
    }
}
