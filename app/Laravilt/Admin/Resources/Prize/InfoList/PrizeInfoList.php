<?php

namespace App\Laravilt\Admin\Resources\Prize\InfoList;

use Laravilt\Infolists\Entries\TextEntry;
use Laravilt\Schemas\Components\Grid;
use Laravilt\Schemas\Components\Section;
use Laravilt\Schemas\Schema;

class PrizeInfoList
{
    public static function configure(Schema $infolist): Schema
    {
        return $infolist
            ->schema([
                Section::make('Information')
                    ->schema([
                        Grid::make(2)
                            ->columns(2)
                            ->schema([
                                TextEntry::make('category'),

                                TextEntry::make('name'),

                                TextEntry::make('unit'),

                                TextEntry::make('total_quantity'),

                                TextEntry::make('remaining_quantity'),

                                TextEntry::make('order_num'),

                                TextEntry::make('is_active'),

                                TextEntry::make('created_at')
                                    ->dateTime(),

                                TextEntry::make('updated_at')
                                    ->dateTime(),
                            ]),
                    ]),
            ]);
    }
}
