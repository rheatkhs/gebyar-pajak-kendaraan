<?php

namespace App\Laravilt\Admin\Resources\Prize\Pages;

use App\Laravilt\Admin\Resources\Prize\PrizeResource;
use Laravilt\Panel\Pages\CreateRecord;

class CreatePrize extends CreateRecord
{
    protected static ?string $resource = PrizeResource::class;
}
