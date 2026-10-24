<?php

namespace App\Laravilt\Admin\Resources\DrawLog\Pages;

use App\Laravilt\Admin\Resources\DrawLog\DrawLogResource;
use Laravilt\Panel\Pages\CreateRecord;

class CreateDrawLog extends CreateRecord
{
    protected static ?string $resource = DrawLogResource::class;
}
