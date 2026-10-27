<?php

namespace App\Laravilt\Admin\Resources\ActivityLog\Table;

use Laravilt\Actions\ViewAction;
use Laravilt\Tables\Columns\TextColumn;
use Laravilt\Tables\Table;

class ActivityLogTable
{
    public static function configure(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('id')->label('ID')->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),

                TextColumn::make('created_at')->label('Waktu Kejadian')->sortable()
                    ->dateTime()
                    ->toggleable(isToggledHiddenByDefault: false),

                TextColumn::make('log_name')->label('Modul / Objek')->sortable()->searchable(),

                TextColumn::make('event')->label('Aksi')->sortable(),

                TextColumn::make('description')->label('Deskripsi Aktivitas')->searchable()->sortable(),

                TextColumn::make('causer_name')->label('Pelaku (Admin)')->sortable(),

                TextColumn::make('attribute_changes')->label('Perubahan Nilai (Diff)')
                    ->toggleable(isToggledHiddenByDefault: true),
            ])
            ->filters([
                // Add filters here
            ])
            ->recordActions([
                ViewAction::make(),
            ])
            ->toolbarActions([])
            ->defaultSort('created_at', 'desc')
            ->paginated([10, 25, 50, 100])
            ->searchable();
    }
}
