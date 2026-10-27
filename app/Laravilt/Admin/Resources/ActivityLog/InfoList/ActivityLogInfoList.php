<?php

namespace App\Laravilt\Admin\Resources\ActivityLog\InfoList;

use Laravilt\Infolists\Entries\TextEntry;
use Laravilt\Schemas\Components\Grid;
use Laravilt\Schemas\Components\Section;
use Laravilt\Schemas\Schema;

class ActivityLogInfoList
{
    public static function configure(Schema $infolist): Schema
    {
        return $infolist
            ->schema([
                Section::make('Rincian Log Aktivitas')
                    ->schema([
                        Grid::make(2)
                            ->columns(2)
                            ->schema([
                                TextEntry::make('log_name')
                                    ->label('Modul / Objek'),

                                TextEntry::make('event')
                                    ->label('Aksi'),

                                TextEntry::make('description')
                                    ->label('Deskripsi'),

                                TextEntry::make('causer_name')
                                    ->label('Pelaku (Admin)'),

                                TextEntry::make('subject_type')
                                    ->label('Tipe Model Terdampak'),

                                TextEntry::make('subject_id')
                                    ->label('ID Data Terdampak'),

                                TextEntry::make('created_at')
                                    ->label('Waktu Kejadian')
                                    ->dateTime(),

                                TextEntry::make('updated_at')
                                    ->label('Diperbarui')
                                    ->dateTime(),

                                TextEntry::make('attribute_changes')
                                    ->label('Perubahan Nilai (Before vs After)')
                                    ->columnSpan(2),
                            ]),
                    ]),
            ]);
    }
}
