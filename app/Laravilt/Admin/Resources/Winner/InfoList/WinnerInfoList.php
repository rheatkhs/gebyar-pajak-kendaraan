<?php

namespace App\Laravilt\Admin\Resources\Winner\InfoList;

use Laravilt\Infolists\Entries\TextEntry;
use Laravilt\Schemas\Components\Grid;
use Laravilt\Schemas\Components\Section;
use Laravilt\Schemas\Schema;

class WinnerInfoList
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
                                TextEntry::make('prize.name')
                                    ->label('Prize'),

                                TextEntry::make('participant.tnkb')
                                    ->label('Participant'),

                                TextEntry::make('tnkb'),

                                TextEntry::make('nama_pemilik'),

                                TextEntry::make('alamat'),

                                TextEntry::make('prize_name'),

                                TextEntry::make('prize_category'),

                                TextEntry::make('drawn_at')
                                    ->dateTime(),

                                TextEntry::make('is_confirmed'),

                                TextEntry::make('notes'),

                                TextEntry::make('created_at')
                                    ->dateTime(),

                                TextEntry::make('updated_at')
                                    ->dateTime(),
                            ]),
                    ]),
            ]);
    }
}
