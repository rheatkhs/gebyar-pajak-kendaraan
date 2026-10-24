<?php

namespace App\Laravilt\Admin\Resources\DrawLog\Table;

use Laravilt\Actions\BulkActionGroup;
use Laravilt\Actions\DeleteAction;
use Laravilt\Actions\DeleteBulkAction;
use Laravilt\Actions\EditAction;
use Laravilt\Actions\ViewAction;
use Laravilt\Tables\Columns\TextColumn;
use Laravilt\Tables\Table;

class DrawLogTable
{
    public static function configure(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('id')->label('ID')->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),

                TextColumn::make('action')->label('Aksi / Aktivitas')->searchable()->sortable(),

                TextColumn::make('payload')->label('Data Payload')->sortable(),

                TextColumn::make('ip_address')->label('Alamat IP')->sortable(),

                TextColumn::make('user_agent')->label('Perangkat / Browser')->sortable(),

                TextColumn::make('created_at')->label('Waktu Kejadian')->sortable()
                    ->dateTime()
                    ->toggleable(isToggledHiddenByDefault: false),

                TextColumn::make('updated_at')->label('Diperbarui')->sortable()
                    ->dateTime()
                    ->toggleable(isToggledHiddenByDefault: true),
            ])
            ->filters([
                // Add filters here
            ])
            ->recordActions([
                ViewAction::make(),
                EditAction::make(),
                DeleteAction::make(),
            ])
            ->toolbarActions([
                BulkActionGroup::make([
                    DeleteBulkAction::make(),
                ]),
            ])
            ->defaultSort('created_at', 'desc')
            ->paginated([10, 25, 50, 100])
            ->searchable();
    }
}
