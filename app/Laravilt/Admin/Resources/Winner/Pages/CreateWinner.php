<?php

namespace App\Laravilt\Admin\Resources\Winner\Pages;

use App\Laravilt\Admin\Resources\Winner\WinnerResource;
use Laravilt\Panel\Pages\CreateRecord;

class CreateWinner extends CreateRecord
{
    protected static ?string $resource = WinnerResource::class;
}
